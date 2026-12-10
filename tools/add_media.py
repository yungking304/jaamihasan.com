#!/usr/bin/env python3
"""Add a photo or video to the Visuals page.

Usage:
  python3 tools/add_media.py PATH [--title "..."] [--start SECONDS] [--slowmo]

What it does:
  1. Reads the camera specs from the file (macOS Spotlight EXIF for photos,
     ffprobe + Sony's embedded XML for XAVC video).
  2. Writes web-sized copies into assets/visuals/ (originals are never touched).
  3. Prints an entry you paste into the MEDIA list in assets/js/visuals.js.
     Fill in anything it could not read (lens on video, location, role).

Needs: ffmpeg/ffprobe (brew install ffmpeg). macOS for photos (uses sips + mdls).
"""
import argparse, json, os, re, subprocess, sys
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "visuals")

BODIES = {  # Sony model codes -> marketing names
    "ILCE-6000": "Sony a6000", "ILCE-6300": "Sony a6300", "ILCE-6400": "Sony a6400",
    "ILCE-6500": "Sony a6500", "ILCE-6600": "Sony a6600", "ILCE-6700": "Sony a6700",
    "ILCE-7M3": "Sony a7 III", "ILCE-7M4": "Sony a7 IV", "ILCE-7SM3": "Sony a7S III",
    "ILCE-7RM3": "Sony a7R III", "ILCE-7RM4": "Sony a7R IV", "ILCE-7RM5": "Sony a7R V",
    "ILCE-7CM2": "Sony a7C II", "ILME-FX3": "Sony FX3", "ILME-FX30": "Sony FX30",
    "ZV-E10": "Sony ZV-E10", "ZV-E1": "Sony ZV-E1",
}
LENSES = {  # third-party lenses that report a generic name to the body
    "Sony E 28-75mm F2.8-2.8": "Tamron 28-75mm F2.8 Di III", "E 28-75mm F2.8-2.8": "Tamron 28-75mm F2.8 Di III",
}
APSC = {"ILCE-6000", "ILCE-6300", "ILCE-6400", "ILCE-6500", "ILCE-6600", "ILCE-6700", "ILME-FX30", "ZV-E10"}


def run(*cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True).stdout


def slug(path):
    return re.sub(r"[^a-z0-9]+", "-", os.path.splitext(os.path.basename(path))[0].lower()).strip("-")


def shutter(sec):
    if sec >= 0.5:
        return f'{sec:g}"'
    return f"1/{round(1 / sec)}"


def photo(path, a):
    keys = ["AcquisitionModel", "LensModel", "FocalLength", "FocalLength35mm", "FNumber",
            "ExposureTimeSeconds", "ISOSpeed", "ContentCreationDate", "PixelWidth", "PixelHeight"]
    raw = run("mdls", *sum([["-name", "kMDItem" + k] for k in keys], []), path)
    m = {}
    for line in raw.splitlines():
        k, _, v = line.partition("=")
        v = v.strip().strip('"')
        m[k.strip().replace("kMDItem", "")] = None if v == "(null)" else v
    name = slug(path)
    os.makedirs(os.path.join(OUT, "photos"), exist_ok=True)
    for size, suffix, q in ((2400, "", "82"), (1100, "-sm", "78")):
        dst = os.path.join(OUT, "photos", f"{name}{suffix}.jpg")
        run("sips", "-Z", str(size), "-s", "format", "jpeg", "-s", "formatOptions", q, path, "--out", dst)
    model = m.get("AcquisitionModel") or ""
    fl = float(m["FocalLength"]) if m.get("FocalLength") else None
    eq = float(m["FocalLength35mm"]) if m.get("FocalLength35mm") else None
    entry = {
        "type": "photo", "id": name, "title": a.title or name,
        "src": f"assets/visuals/photos/{name}.jpg", "thumb": f"assets/visuals/photos/{name}-sm.jpg",
        "w": int(m["PixelWidth"]), "h": int(m["PixelHeight"]),
        "body": BODIES.get(model, model), "sensor": "APS-C" if model in APSC else "Full frame",
        "lens": LENSES.get(m.get("LensModel"), m.get("LensModel")), "focal": fl and round(fl), "focal35": eq and round(eq),
        "aperture": m.get("FNumber") and float(m["FNumber"]),
        "shutter": m.get("ExposureTimeSeconds") and shutter(float(m["ExposureTimeSeconds"])),
        "iso": m.get("ISOSpeed") and int(float(m["ISOSpeed"])),
        "date": (m.get("ContentCreationDate") or "")[:10],
    }
    return entry


def sony_xml(path):
    size = os.path.getsize(path)
    with open(path, "rb") as fh:
        blobs = [fh.read(4_000_000)]
        fh.seek(max(0, size - 4_000_000))
        blobs.append(fh.read())
    for b in blobs:
        i = b.find(b"<NonRealTimeMeta")
        if i >= 0:
            return b[i:b.find(b"</NonRealTimeMeta>", i)].decode("utf-8", "ignore")
    return ""


def video(path, a):
    info = json.loads(run("ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", path))
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    has_audio = any(s["codec_type"] == "audio" for s in info["streams"])
    dur = float(info["format"]["duration"])
    fps = float(Fraction(v["r_frame_rate"]))
    xml = sony_xml(path)
    model = (re.search(r'modelName="([^"]+)"', xml) or [None, ""])[1]
    lens = (re.search(r'<Lens modelName="([^"]+)"', xml) or [None, None])[1]
    slow = a.slowmo and fps > 50
    factor = fps / (24000 / 1001) if slow else 1
    name = slug(path)
    d = os.path.join(OUT, "video")
    os.makedirs(d, exist_ok=True)
    start = a.start if a.start is not None else min(dur * 0.2, max(0, dur - 8))
    speed = [f"setpts={factor:.4f}*PTS", "fps=24000/1001"] if slow else []
    clip_src = 8 / factor if slow else 8
    enc = ["-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart"]
    # muted hover preview
    run("ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", f"{clip_src:.3f}", "-i", path, "-an",
        "-vf", ",".join(speed + ["scale=1280:-2"]), *enc, "-crf", "27", os.path.join(d, f"{name}-loop.mp4"))
    # full clip for the lightbox
    audio = ["-c:a", "aac", "-b:a", "160k"] if has_audio and not slow else ["-an"]
    run("ffmpeg", "-v", "error", "-y", "-i", path, "-vf", ",".join(speed + ["scale=1920:-2"]), *enc,
        "-crf", "24", "-maxrate", "2800k", "-bufsize", "5600k", *audio, os.path.join(d, f"{name}.mp4"))
    run("ffmpeg", "-v", "error", "-y", "-ss", str(start + 1), "-i", path, "-frames:v", "1", "-q:v", "3",
        "-vf", "scale=1600:-2", os.path.join(d, f"{name}.jpg"))
    res = {2160: "4K UHD", 1080: "1080p", 720: "720p"}.get(int(v["height"]), f'{v["height"]}p')
    nice_fps = "23.976" if abs(fps - 23.976) < .01 else f"{fps:.2f}".rstrip("0").rstrip(".")
    entry = {
        "type": "video", "id": name, "title": a.title or name,
        "src": f"assets/visuals/video/{name}.mp4", "loop": f"assets/visuals/video/{name}-loop.mp4",
        "poster": f"assets/visuals/video/{name}.jpg",
        "body": BODIES.get(model, model or None), "lens": lens,
        "sensor": ("APS-C" if model in APSC else "Full frame") if model else None,
        "res": f'{res} · {v["width"]}×{v["height"]}', "fps": f"{nice_fps}p",
        "codec": "XAVC S · H.264 · 4:2:0 8-bit" if "XAVC" in info["format"].get("tags", {}).get("major_brand", "") else f'{v["codec_name"].upper()}',
        "bitrate": f'{round(int(info["format"]["bit_rate"]) / 1e6)} Mbps',
        "duration": round(dur, 1),
        "slowmo": f"{nice_fps}p conformed to 23.976p ({factor:.0f}× slower)" if slow else None,
        "date": info["format"].get("tags", {}).get("creation_time", "")[:10],
    }
    return entry


def main():
    p = argparse.ArgumentParser()
    p.add_argument("path")
    p.add_argument("--title")
    p.add_argument("--start", type=float, help="where the 8s hover preview starts (seconds)")
    p.add_argument("--slowmo", action="store_true", help="conform high-frame-rate footage to 23.976p")
    a = p.parse_args()
    ext = os.path.splitext(a.path)[1].lower()
    entry = video(a.path, a) if ext in (".mp4", ".mov", ".mts", ".m4v") else photo(a.path, a)
    entry = {k: v for k, v in entry.items() if v not in (None, "")}
    print(json.dumps(entry, indent=2, ensure_ascii=False) + ",")


if __name__ == "__main__":
    sys.exit(main())
