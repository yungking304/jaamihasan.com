#!/usr/bin/env python3
"""Make a flat-vs-graded pair for the Visuals page's comparison slider.

Usage:
  python3 tools/make_grade_pair.py CLIP --start S --end E --lut LUT.cube [--lift 0.6] [--id name]
  python3 tools/make_grade_pair.py CLIP --start S --end E --grade "FFMPEG_FILTERS" [--id name]

Use --grade for footage that isn't S-Log (e.g. HLG), where a log LUT doesn't fit.

Writes assets/visuals/grade/<id>.mp4: one silent 1280x1440 video with the flat
camera image on top and the LUT-graded image underneath, frame-for-frame the
same, so the page can wipe between them without the halves drifting.
High-frame-rate clips (50p and up) are conformed to 23.976p slow motion.
Also writes <id>.jpg, a half-and-half poster shown before the video loads.
"""
import argparse, os, subprocess
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "visuals", "grade")
W, H = 1280, 720


def poster(video, at):
    """Half-and-half still matching the slider: graded on the left, flat on the right."""
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{at:.2f}", "-i", video, "-frames:v", "1",
                    "-filter_complex", f"[0:v]split[a][b];[a]crop={W//2}:{H}:0:{H}[l];"
                    f"[b]crop={W//2}:{H}:{W//2}:0[r];[l][r]hstack",
                    "-q:v", "3", os.path.splitext(video)[0] + ".jpg"], check=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("clip")
    p.add_argument("--start", type=float, required=True)
    p.add_argument("--end", type=float, required=True, help="end time in the source clip")
    g = p.add_mutually_exclusive_group(required=True)
    g.add_argument("--lut")
    g.add_argument("--grade", help="ffmpeg filter chain used instead of a LUT")
    p.add_argument("--lift", type=float, help="midtone lift before the LUT for dark shots, e.g. 0.6")
    p.add_argument("--id")
    a = p.parse_args()
    name = a.id or os.path.splitext(os.path.basename(a.clip))[0].lower().replace(" ", "-")
    os.makedirs(OUT, exist_ok=True)
    fps = float(Fraction(subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate",
         "-of", "csv=p=0", a.clip], capture_output=True, text=True, check=True).stdout.strip()))
    slow = fps / (24000 / 1001) if fps > 50 else 1
    lift = f"curves=all='0/0 0.5/{a.lift} 1/1'," if a.lift else ""
    if a.lut:
        lut = a.lut.replace("\\", "\\\\").replace(":", "\\:").replace("'", "\\'")
        grade = f"{lift}lut3d='{lut}'"
    else:
        grade = a.grade
    conform = f"setpts=(PTS-STARTPTS)*{slow:.4f},fps=24000/1001," if slow > 1 else "setpts=PTS-STARTPTS,"
    fc = (f"[0:v]{conform}"
          f"scale={W}:{H}:in_range=full:out_range=full:flags=lanczos,format=rgb24,split[f][g];"
          f"[g]{grade}[gg];"
          f"[f][gg]vstack=inputs=2,scale=out_range=tv,format=yuv420p[v]")
    dst = os.path.join(OUT, f"{name}.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a.start), "-t", f"{a.end - a.start:.3f}", "-i", a.clip,
                    "-filter_complex", fc, "-map", "[v]", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "21",
                    "-profile:v", "high", "-movflags", "+faststart", dst], check=True)
    poster(dst, (a.end - a.start) * slow / 2)
    dur = (a.end - a.start) * slow
    print(f"{name}: {dur:.1f}s{' (%.1fx slow motion)' % slow if slow > 1 else ''} -> {dst}")


if __name__ == "__main__":
    main()
