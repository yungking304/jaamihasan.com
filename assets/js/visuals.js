/* Visuals page.
   To add work: run `python3 tools/add_media.py <file>` and paste what it prints into MEDIA,
   or add a YouTube link to YOUTUBE. Everything on the page is built from these two lists. */

// YouTube: paste the video link (or just its ID). Everything else is optional.
const ALL_IN = ['Shot', 'Edited', 'Produced', 'Recorded', 'Mixed', 'Mastered'];
const YOUTUBE = [
  // { url: 'https://youtu.be/VIDEO_ID', title: 'Video title', artist: 'Artist', credits: ['Shot', 'Edited'], body: 'Sony a7 III', lens: '...', note: 'One line on the shoot.' },
  { url: 'https://www.youtube.com/watch?v=PH3pu0UZK5U', title: "Tippin'", artist: 'D. Love ft. Puntin', credits: ALL_IN,
    note: 'Official music video. Produced, recorded, mixed and mastered the record, then shot and cut the video.' },
  { url: 'https://www.youtube.com/watch?v=HhvcTp16Bb0', title: 'Brain', artist: 'D. Love', credits: ALL_IN,
    note: 'Music video. Song and visuals both built end to end in house.' },
  { url: 'https://www.youtube.com/watch?v=QgqKJ08Eueo', title: 'Automatic', artist: 'King J ft. Fhat Mak, D. Love & Trapp', credits: ALL_IN,
    note: 'My first music video, and still my favorite song. From the production to the final export, every stage came out of King J Production.' },
];

const MEDIA = [
  { type: 'video', id: 'c0061', title: 'Daylight Performance — Music Video',
    note: 'Run-and-gun music video coverage in hard spring daylight: wide, medium and detail inserts from one body, cut-ready at 24p.',
    src: 'assets/visuals/video/c0061.mp4', loop: 'assets/visuals/video/c0061-loop.mp4', poster: 'assets/visuals/video/c0061.jpg',
    body: 'Sony a6000', sensor: 'APS-C', res: '1080p · 1920×1080', fps: '23.976p', codec: 'XAVC S · H.264 · 4:2:0 8-bit',
    bitrate: '50 Mbps', audio: 'Beat: “Destiny” (140 BPM) · prod. King J · performance vocals removed', duration: 132.1, date: '2021-03-21' },
  { type: 'video', id: 'c0049', title: 'Mic Check — Studio Performance',
    note: 'Single-camera performance piece in a blacked-out room. One key light, the black wall left to fall off to near-black, the subject framed for a vertical crop as well.',
    src: 'assets/visuals/video/c0049.mp4', loop: 'assets/visuals/video/c0049-loop.mp4', poster: 'assets/visuals/video/c0049.jpg',
    body: 'Sony a7 III', sensor: 'Full frame', res: '4K UHD · 3840×2160', fps: '29.97p', codec: 'XAVC S · H.264 · 4:2:0 8-bit',
    bitrate: '100 Mbps', profile: 'Rec.709', audio: 'Muted for the web (explicit lyrics)', duration: 108.1, date: '2023-02-25' },
  { type: 'video', id: 'c0245', title: 'Collector Shelf — 120fps Product B-roll',
    note: 'Slow push across a collectibles display, shot at 120fps in a flat picture profile for grading latitude. Shown here ungraded, straight from the camera.',
    src: 'assets/visuals/video/c0245.mp4', loop: 'assets/visuals/video/c0245-loop.mp4', poster: 'assets/visuals/video/c0245.jpg',
    body: 'Sony a7 III', sensor: 'Full frame', res: '1080p · 1920×1080', fps: '119.88p', codec: 'XAVC S · H.264 · 4:2:0 8-bit',
    bitrate: '100 Mbps', slowmo: '119.88p conformed to 23.976p (5× slower)', profile: 'Flat picture profile · ungraded', duration: 13.5, date: '2024-08-30' },

  { type: 'photo', id: 'dsc00637', title: 'Brick & Plaid',
    note: 'Late-afternoon light raking across a painted brick wall. Stopped down to ƒ/4 to keep the chain, hood and texture sharp.',
    src: 'assets/visuals/photos/dsc00637.jpg', thumb: 'assets/visuals/photos/dsc00637-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a7 III', sensor: 'Full frame', lens: 'Tamron 28-75mm F2.8 Di III', focal: 51, focal35: 51, aperture: 4, shutter: '1/200', iso: 100, date: '2024-02-03' },
  { type: 'photo', id: 'dsc00205', title: 'Rooftop Whites',
    note: 'Top-floor parking deck at golden hour. 1/2000 to hold the highlights in the all-white outfits against open sky.',
    src: 'assets/visuals/photos/dsc00205.jpg', thumb: 'assets/visuals/photos/dsc00205-sm.jpg', w: 4000, h: 6000,
    body: 'Sony a6000', sensor: 'APS-C', lens: 'Sony FE 50mm F1.8', focal: 50, focal35: 75, aperture: 4.5, shutter: '1/2000', iso: 100, date: '2018-11-23' },
  { type: 'photo', id: 'dsc00151', title: 'Throne',
    note: 'White-on-white studio set. Exposed for the dress while keeping the carving in the throne; the green beads are the only color in the frame.',
    src: 'assets/visuals/photos/dsc00151.jpg', thumb: 'assets/visuals/photos/dsc00151-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a7 III', sensor: 'Full frame', lens: 'Tamron 28-75mm F2.8 Di III', focal: 50, focal35: 50, aperture: 4, shutter: '1/160', iso: 320, date: '2023-07-29' },
  { type: 'photo', id: 'dsc00631', title: 'Skyline Overlook',
    note: 'Same afternoon as Brick & Plaid. Head down, downtown soft behind him at 54mm.',
    src: 'assets/visuals/photos/dsc00631.jpg', thumb: 'assets/visuals/photos/dsc00631-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a7 III', sensor: 'Full frame', lens: 'Tamron 28-75mm F2.8 Di III', focal: 54, focal35: 54, aperture: 4.5, shutter: '1/160', iso: 100, date: '2024-02-03' },
  { type: 'photo', id: 'dsc00040', title: 'Lakeside, Two-Up',
    note: 'Layered portrait: one subject sharp in the foreground, the second held soft behind, with the water as a clean backdrop.',
    src: 'assets/visuals/photos/dsc00040.jpg', thumb: 'assets/visuals/photos/dsc00040-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a6000', sensor: 'APS-C', lens: 'Sony FE 50mm F1.8', focal: 50, focal35: 75, aperture: 4, shutter: '1/160', iso: 160, date: '2018-10-27' },
  { type: 'photo', id: 'dsc00597', title: 'Lakers 24', feature: true,
    note: 'Shot from the ground so the tower frames him. f/5 keeps the chain and jersey crisp against open sky.',
    src: 'assets/visuals/photos/dsc00597.jpg', thumb: 'assets/visuals/photos/dsc00597-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a7 III', sensor: 'Full frame', lens: 'Tamron 28-75mm F2.8 Di III', focal: 59, focal35: 59, aperture: 5, shutter: '1/125', iso: 100, date: '2024-02-03' },
  { type: 'photo', id: 'dsc00236', title: 'Mirror',
    note: 'Composed through the mirror, with focus on the reflection and her shoulder left soft in the foreground.',
    src: 'assets/visuals/photos/dsc00236.jpg', thumb: 'assets/visuals/photos/dsc00236-sm.jpg', w: 4000, h: 6000,
    body: 'Sony a7 III', sensor: 'Full frame', lens: 'Tamron 28-75mm F2.8 Di III', focal: 75, focal35: 75, aperture: 4, shutter: '1/160', iso: 250, date: '2023-07-29' },
  { type: 'photo', id: 'dsc00077', title: 'The Lineup', half: true,
    note: 'Three-person group on the waterfront, backlit with the sun behind the trees, exposed for skin.',
    src: 'assets/visuals/photos/dsc00077.jpg', thumb: 'assets/visuals/photos/dsc00077-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a6000', sensor: 'APS-C', lens: 'Sony FE 50mm F1.8', focal: 50, focal35: 75, aperture: 4, shutter: '1/160', iso: 200, date: '2018-10-27' },
  { type: 'photo', id: 'dsc00169', title: 'Autumn Bench', half: true,
    note: 'Seated duo against fall color. Short telephoto compression pulls the foliage in behind them.',
    src: 'assets/visuals/photos/dsc00169.jpg', thumb: 'assets/visuals/photos/dsc00169-sm.jpg', w: 6000, h: 4000,
    body: 'Sony a6000', sensor: 'APS-C', lens: 'Sony FE 50mm F1.8', focal: 50, focal35: 75, aperture: 4, shutter: '1/160', iso: 160, date: '2018-11-23' },
];

// Flat vs graded: each file stacks the flat frame (top) over the graded frame (bottom).
// Make new ones with tools/make_grade_pair.py. All shot on the a7 III in a flat picture profile.
const GRADES = [
  { id: 'c0343-2', title: 'Vocal Session', src: 'assets/visuals/grade/c0343-2.mp4', poster: 'assets/visuals/grade/c0343-2.jpg',
    format: '1080p', fps: '59.94p', slow: '2.5× slow motion', date: '2022-04-02',
    note: 'Warm practicals in the booth. The grade pulls the shadows down and lets skin and the exit sign carry the color.' },
  { id: 'c0338', title: 'The Window', src: 'assets/visuals/grade/c0338.mp4', poster: 'assets/visuals/grade/c0338.jpg',
    format: '4K', fps: '23.976p', date: '2022-06-11',
    note: 'Hard backlight through sheer curtains. Flat keeps the window from clipping; the grade turns him into a silhouette.' },
  { id: 'c0015', title: 'Lowrider & Mural', src: 'assets/visuals/grade/c0015.mp4', poster: 'assets/visuals/grade/c0015.jpg',
    format: '1080p', fps: '119.88p', slow: '5× slow motion', date: '2023-02-04',
    note: 'Midday sun at a car show. The grade adds density to the sky and sits the baby-blue paint back into a film palette.' },
  { id: 'c0159', title: 'Neon Slingshots', src: 'assets/visuals/grade/c0159.mp4', poster: 'assets/visuals/grade/c0159.jpg',
    format: '4K', fps: '29.97p', date: '2024-04-13',
    note: 'Night tracking shot lit only by the bikes. Lifted a touch before the LUT so the underglow holds without crushing the street.' },
  { id: 'c0353', title: 'Details', src: 'assets/visuals/grade/c0353.mp4', poster: 'assets/visuals/grade/c0353.jpg',
    format: '1080p', fps: '119.88p', slow: '5× slow motion', date: '2022-06-11',
    note: 'Low-key insert of hands, rings and the watch, with the warm edge light kept and the black shirt left to go to black.' },
  { id: 'c0004', title: 'Shark Hood', wide: true, src: 'assets/visuals/grade/c0004.mp4', poster: 'assets/visuals/grade/c0004.jpg',
    format: '1080p', fps: '119.88p', slow: '5× slow motion', date: '2022-01-09',
    note: "Overcast court shot in HLG, not S-Log, so it's a hand grade instead of the LUT: more contrast and saturation so the red camo jumps off the grey sky." },
  { id: 'c0008', title: 'Skyline', src: 'assets/visuals/grade/c0008.mp4', poster: 'assets/visuals/grade/c0008.jpg',
    format: '1080p', fps: '119.88p', slow: '5× slow motion', date: '2026-02-15',
    note: 'Performance against the downtown skyline. The flat file holds the clouds; the grade gives the city its contrast back.' },
  { id: 'c0005', title: 'Hat & Flannel', src: 'assets/visuals/grade/c0005.mp4', poster: 'assets/visuals/grade/c0005.jpg',
    format: '1080p', fps: '119.88p', slow: '5× slow motion', date: '2023-01-28',
    note: 'Interview-style portrait on a grey seamless. Lifted a touch before the LUT so the skin stays open while the backdrop gains depth.' },
  { id: 'c0137', title: 'The Cake', src: 'assets/visuals/grade/c0137.mp4', poster: 'assets/visuals/grade/c0137.jpg',
    format: '4K', fps: '29.97p', date: '2024-04-06',
    note: 'Slow tilt down a wedding cake in a dark reception hall. The flat file is murky; the grade brings out the cream and blush in the flowers.' },
  { id: 'c0389', title: 'Teal Backdrop', src: 'assets/visuals/grade/c0389.mp4', poster: 'assets/visuals/grade/c0389.jpg',
    format: '1080p', fps: '59.94p', slow: '2.5× slow motion', date: '2022-06-11',
    note: 'Single key on a painted teal backdrop for the Curvesyde Cook Up Café release.' },
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover:hover)').matches;
const fNum = a => 'ƒ/' + (+a).toString();
const fmtDate = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '';
const fmtDur = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const mp = (w, h) => Math.round(w * h / 1e6) + 'MP';
const shortBody = b => (b || '').replace('Sony ', '');
const ytId = u => { const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(u) ? u : null); };

/* ---------- header stats + HUD timecode ---------- */
const photos = MEDIA.filter(m => m.type === 'photo'), videos = MEDIA.filter(m => m.type === 'video');
const yts = YOUTUBE.map(y => ({ ...y, vid: ytId(y.url || y.id) })).filter(y => y.vid);
const bodies = new Set(MEDIA.map(m => m.body).concat(yts.map(y => y.body)).filter(Boolean));
const lenses = new Set(MEDIA.map(m => m.lens).concat(yts.map(y => y.lens)).filter(Boolean));
$('#vhStats').innerHTML = [
  yts.length && [yts.length, 'YouTube'], [videos.length, 'Films'], [photos.length, 'Stills'], [bodies.size, 'Bodies'], lenses.size && [lenses.size, 'Lenses'],
].filter(Boolean).map(([n, l]) => `<div><b>${String(n).padStart(2, '0')}<em>.</em></b><span>${l}</span></div>`).join('');

const hv = $('.vh-video'), tc = $('#hudTc');
$('.vh-hud').innerHTML = '<span class="rec">REC</span><span id="hudTc">00:00:00:00</span><span>1080p</span><span>30p</span><span>King J Production</span>';
if (motionOK) { hv.play().catch(() => {}); } else hv.removeAttribute('loop');
(function tick() {
  const t = hv.currentTime || 0, f = Math.floor((t % 1) * 30), s = Math.floor(t);
  const el = $('#hudTc'); if (el) el.textContent = `00:00:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
  if (motionOK) requestAnimationFrame(tick);
})();

/* ---------- build sections ---------- */
let n = 1;
if (yts.length) {
  $('#youtube').hidden = false; $('[data-f=youtube]').hidden = false; n++;
  $('#ytGrid').innerHTML = yts.map((y, i) => `
    <div class="card-w reveal" data-delay="${i % 2}">
      <button class="tile-v yt" data-yt="${esc(y.vid)}" aria-label="Play ${esc(y.title || 'video')} on YouTube">
        <img src="https://i.ytimg.com/vi/${esc(y.vid)}/maxresdefault.jpg" alt="" loading="lazy" data-ytthumb>
        <span class="corners"></span><span class="ytlogo"></span>
        <span class="hud top"><span class="rec">YOUTUBE</span><span>${i === 0 ? '<span class="badge feat-b">★ Featured</span> ' : ''}${y.credits && y.credits.length >= 6 ? '<span class="badge">Song + video · end to end</span>' : y.role ? `<span class="badge">${esc(y.role)}</span>` : ''}</span></span>
      </button>
      <div class="meta"><h3>${esc(y.title || '')}${y.artist ? ` <span class="artist">${esc(y.artist)}</span>` : ''}</h3>${y.body ? `<small>${esc(shortBody(y.body))}${y.lens ? ' · ' + esc(y.lens) : ''}</small>` : ''}</div>
      ${y.credits ? `<div class="chips-s credits">${y.credits.map(c => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
      ${y.note ? `<p class="sp-note" style="margin-top:10px">${esc(y.note)}</p>` : ''}
    </div>`).join('');
  // YouTube serves a grey 120px placeholder (not an error) when there's no HD thumbnail
  document.querySelectorAll('[data-ytthumb]').forEach(img => {
    const fallback = () => { if (!img.src.includes('hqdefault')) img.src = img.src.replace('maxresdefault', 'hqdefault'); };
    img.addEventListener('error', fallback);
    img.addEventListener('load', () => { if (img.naturalWidth <= 120) fallback(); });
    if (img.complete && img.naturalWidth && img.naturalWidth <= 120) fallback();
  });
  document.querySelectorAll('[data-yt]').forEach(b => b.addEventListener('click', () => {
    if (b.querySelector('iframe')) return;
    b.insertAdjacentHTML('beforeend', `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`);
  }));
}
$('#motion .n').textContent = String(n++).padStart(2, '0');
$('#color .n').textContent = String(n++).padStart(2, '0');
$('#stills .n').textContent = String(n).padStart(2, '0');

$('#moGrid').innerHTML = videos.map((v, i) => `
  <div class="card-w reveal" data-delay="${i % 2}">
    <button class="tile-v vid" data-i="${MEDIA.indexOf(v)}" aria-label="Open ${esc(v.title)}">
      <img src="${v.poster}" alt="${esc(v.title)}" loading="lazy">
      <video muted playsinline loop preload="none" data-src="${v.loop}"></video>
      <span class="corners"></span><span class="play"></span>
      <span class="hud top"><span class="rec">${esc(v.fps)}</span><span>${i === 0 ? '<span class="badge feat-b">★ Featured</span> ' : ''}<span class="badge">${esc(v.res.split(' ·')[0])}</span></span></span>
      <span class="hud bot"><span class="g">${esc(shortBody(v.body))}</span><span>${esc(v.codec.split(' · ')[0])}</span><span>${esc(v.bitrate)}</span>${v.slowmo ? '<span class="g">SLOW-MO</span>' : ''}<span>${fmtDur(v.duration)}</span></span>
    </button>
    <div class="meta"><h3>${esc(v.title)}</h3><small>${esc(shortBody(v.body))} · ${esc(v.fps)} · ${fmtDate(v.date)}</small></div>
  </div>`).join('');

// first landscape is featured wide; portraits stand tall beside it
$('#stGrid').innerHTML = photos.map((p, i) => `
  <div class="card-w reveal ${p.h > p.w ? 'tall' : i === 0 || p.feature ? 'feat' : p.half ? 'half' : ''}" data-delay="${i % 2}">
    <button class="tile-v" data-i="${MEDIA.indexOf(p)}" aria-label="Open ${esc(p.title)}">
      <img src="${p.thumb}" alt="${esc(p.title)}" width="${p.w}" height="${p.h}" loading="lazy">
      <span class="corners"></span>
      <span class="hud top"><span class="ttl">${esc(p.title)}</span><span class="badge">${fmtDate(p.date)}</span></span>
      <span class="hud bot"><span class="g">${esc(shortBody(p.body))}</span><span>${p.focal}mm</span><span>${fNum(p.aperture)}</span><span>${esc(p.shutter)}</span><span>ISO ${p.iso}</span></span>
    </button>
  </div>`).join('');

/* ---------- flat vs graded gwipe ----------
   One <video> holds both versions stacked; a canvas draws the flat half, then the graded
   half clipped to the left of the handle, so the two can never drift out of sync. */
$('#grGrid').innerHTML = GRADES.map((g, i) => `
  <div class="card-w reveal${g.wide ? ' wide' : ''}" data-delay="${i % 2}">
    <div class="gwipe" data-g="${i}" style="--x:50%">
      <img class="gwipe-poster" src="${g.poster}" alt="${esc(g.title)}: flat on the right, graded on the left" loading="lazy">
      <canvas aria-hidden="true"></canvas>
      <video muted playsinline loop preload="none" data-src="${g.src}"></video>
      <span class="corners"></span>
      <span class="hud top"><span class="rec">${esc(g.fps)}</span><span>${i === 0 ? '<span class="badge feat-b">★ Featured</span> ' : ''}<span class="badge">${esc(g.format)}</span></span></span>
      <span class="wl wl-l">Graded</span><span class="wl wl-r">Flat</span>
      <div class="gwipe-line"><button class="gwipe-knob" role="slider" aria-label="Compare flat and graded: ${esc(g.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50% graded"><i></i><i></i></button></div>
    </div>
    <div class="meta"><h3>${esc(g.title)}</h3><small>a7 III · ${esc(g.fps)}${g.slow ? ' · ' + esc(g.slow) : ''} · ${fmtDate(g.date)}</small></div>
    <p class="sp-note" style="margin-top:8px">${esc(g.note)}</p>
  </div>`).join('');

document.querySelectorAll('.gwipe').forEach(el => {
  const v = el.querySelector('video'), cv = el.querySelector('canvas'), ctx = cv.getContext('2d'), knob = el.querySelector('.gwipe-knob');
  let x = .5, ready = false, raf = 0, swept = false, dragging = false;
  const size = () => { const r = el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.min(1280, Math.round(r.width * d)); cv.height = Math.round(cv.width * 9 / 16); };
  const draw = () => {
    if (!ready) return;
    const W = v.videoWidth, H = v.videoHeight / 2, cw = cv.width, ch = cv.height;
    ctx.drawImage(v, 0, 0, W, H, 0, 0, cw, ch);                       // flat (top half of the file)
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cw * x, ch); ctx.clip();
    ctx.drawImage(v, 0, H, W, H, 0, 0, cw, ch);                        // graded (bottom half), left of the line
    ctx.restore();
  };
  const loop = () => { draw(); raf = v.paused ? 0 : (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(loop) : requestAnimationFrame(loop)); };
  const set = nx => {
    x = Math.max(0, Math.min(1, nx)); el.style.setProperty('--x', (x * 100).toFixed(2) + '%');
    el.classList.toggle('hide-l', x < .14); el.classList.toggle('hide-r', x > .86);
    const pc = Math.round(x * 100); knob.setAttribute('aria-valuenow', pc); knob.setAttribute('aria-valuetext', pc + '% graded'); draw();
  };
  const load = () => { if (!v.src) { v.src = v.dataset.src; v.load(); } };
  v.addEventListener('loadeddata', () => { ready = true; size(); el.classList.add('is-live'); draw(); });
  v.addEventListener('play', () => { if (!raf) loop(); });
  v.addEventListener('seeked', draw);
  addEventListener('resize', () => { if (ready) { size(); draw(); } });

  // drag anywhere on the frame
  const at = e => { const r = el.getBoundingClientRect(); set((e.clientX - r.left) / r.width); };
  el.addEventListener('pointerdown', e => { if (e.button) return; dragging = true; swept = true; el.setPointerCapture(e.pointerId); el.classList.add('drag'); load(); at(e); });
  el.addEventListener('pointermove', e => { if (dragging) at(e); });
  const up = () => { dragging = false; el.classList.remove('drag'); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  knob.addEventListener('keydown', e => {
    const k = { ArrowLeft: -.05, ArrowRight: .05, Home: -1, End: 1 }[e.key];
    if (k === undefined) return; e.preventDefault(); swept = true; load(); set(Math.abs(k) === 1 ? (k < 0 ? 0 : 1) : x + k);
  });

  // a one-time sweep the first time it's on screen shows people it's interactive
  const sweep = () => {
    if (swept || !motionOK) return; swept = true;
    const t0 = performance.now(), path = t => t < .45 ? .5 + .4 * Math.sin(t / .45 * Math.PI / 2) : t < 1.2 ? .9 - .8 * ((t - .45) / .75) : .1 + .4 * Math.min(1, (t - 1.2) / .5);
    const step = now => { if (dragging) return; const t = (now - t0) / 1000; set(path(t)); if (t < 1.7) requestAnimationFrame(step); else set(.5); };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { load(); if (motionOK) v.play().catch(() => {}); if (en.intersectionRatio > .55) sweep(); }
      else v.pause();
    }), { threshold: [0, .55], rootMargin: '200px 0px' }).observe(el);
  } else load();
});

/* kit: built from what the files say was used */
const kitMap = {};
MEDIA.forEach(m => { if (!m.body) return; (kitMap[m.body] ||= { sensor: m.sensor, n: 0, lens: new Set() }); kitMap[m.body].n++; if (m.lens) kitMap[m.body].lens.add(m.lens); });
const lensMap = {};
MEDIA.forEach(m => { if (m.lens) { (lensMap[m.lens] ||= []).push(m.focal); } });
$('#kit').innerHTML = `
  <div><div class="num">Kit</div><h2>What it was shot on</h2>
  <p>Pulled from the metadata of the files on this page, not from a wish list. Started on an APS-C a6000 with a fast 50, moved to the full-frame a7 III for 4K and 120fps.</p></div>
  <div class="kit-list">
    ${Object.entries(kitMap).map(([b, k]) => `<div class="kit-item"><small>Body</small><b>${esc(b)}</b><span>${esc(k.sensor)} · ${k.n} piece${k.n > 1 ? 's' : ''} here</span></div>`).join('')}
    ${Object.entries(lensMap).map(([l, f]) => `<div class="kit-item"><small>Lens</small><b>${esc(l)}</b><span>Used at ${[...new Set(f)].map(x => x + 'mm').join(', ')}</span></div>`).join('')}
  </div>`;

/* ---------- hover / in-view previews ---------- */
if (!canHover) $('#moLead').textContent = 'Clips roll as you scroll. Tap for the full clip and its spec sheet.';
function setPlaying(btn, on) {
  const v = btn.querySelector('video'); if (!v) return;
  if (on) { if (!v.src) v.src = v.dataset.src; v.play().then(() => btn.classList.add('playing')).catch(() => {}); }
  else { v.pause(); btn.classList.remove('playing'); }
}
document.querySelectorAll('.tile-v.vid').forEach(b => {
  if (!motionOK) return;
  if (canHover) { b.addEventListener('mouseenter', () => setPlaying(b, true)); b.addEventListener('mouseleave', () => setPlaying(b, false)); }
});
if (motionOK && !canHover && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => setPlaying(e.target, e.intersectionRatio > .6)), { threshold: [0, .6, 1] });
  document.querySelectorAll('.tile-v.vid').forEach(b => io.observe(b));
}

/* ---------- filter tabs ---------- */
document.querySelectorAll('.vtabs button').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.vtabs button').forEach(x => x.setAttribute('aria-selected', x === t));
  const f = t.dataset.f;
  document.querySelectorAll('.vsec[data-kind]').forEach(s => {
    const empty = s.dataset.kind === 'youtube' && !yts.length;
    s.hidden = empty || (f !== 'all' && s.dataset.kind !== f);
  });
  $('.kit-sec').hidden = f !== 'all';
  const top = $('.vtabs-wrap').getBoundingClientRect().top + scrollY - 58;
  if (scrollY > top) scrollTo({ top, behavior: motionOK ? 'smooth' : 'auto' });
}));

/* ---------- lightbox with spec sheet ---------- */
const lb = $('#lb'), stage = $('#lbStage'), spec = $('#lbSpec');
let cur = -1, lastFocus = null;

function iris(a) {
  const r = Math.max(5, Math.min(36, 42 * 1.4 / a)), pts = [];
  for (let k = 0; k < 7; k++) { const t = k / 7 * Math.PI * 2 - Math.PI / 2 + .2; pts.push((48 + r * Math.cos(t)).toFixed(1) + ',' + (48 + r * Math.sin(t)).toFixed(1)); }
  return `<svg class="iris" viewBox="0 0 96 96" aria-hidden="true"><defs><radialGradient id="irisGlow"><stop offset="0" stop-color="#fff3d2"/><stop offset="1" stop-color="#d4a64a"/></radialGradient></defs>
    <circle class="blades" cx="48" cy="48" r="42"/>${[...Array(7)].map((_, k) => `<line x1="48" y1="48" x2="${48 + 42 * Math.cos(k / 7 * 6.283)}" y2="${48 + 42 * Math.sin(k / 7 * 6.283)}" stroke="rgba(240,207,134,.18)"/>`).join('')}
    <polygon class="hole" points="${pts.join(' ')}"/><circle class="ring" cx="48" cy="48" r="44"/></svg>`;
}
function flScale(f, eq) {
  const lo = Math.log(12), hi = Math.log(200), pos = x => ((Math.log(x) - lo) / (hi - lo) * 100).toFixed(1) + '%';
  return `<div class="fl-scale"><div>FOCAL LENGTH</div><div class="bar"><span class="mk" style="left:${pos(f)}"></span>${eq && eq !== f ? `<span class="mk eq" style="left:${pos(eq)}"></span>` : ''}</div>
    <div class="ticks"><span>12</span><span>24</span><span>35</span><span>50</span><span>85</span><span>135</span><span>200</span></div>
    <div class="lg"><span><i style="background:var(--gold2)"></i>${f}mm actual</span>${eq && eq !== f ? `<span><i style="background:var(--teal)"></i>${eq}mm equiv.</span>` : ''}</div></div>`;
}
const row = (k, v) => v ? `<li><span>${k}</span><b>${esc(v)}</b></li>` : '';

function render(i) {
  const m = MEDIA[i]; cur = i;
  if (m.type === 'photo') {
    stage.innerHTML = `<img src="${m.src}" alt="${esc(m.title)}">`;
    spec.innerHTML = `<div class="sp-kicker">Still · Spec sheet</div><div class="sp-title">${esc(m.title)}</div><div class="sp-sub">${esc(m.body)} · ${fmtDate(m.date)}</div>
      ${m.note ? `<p class="sp-note">${esc(m.note)}</p>` : ''}
      <div class="sp-tri"><div><b>${fNum(m.aperture)}</b><span>Aperture</span></div><div><b>${esc(m.shutter)}</b><span>Shutter</span></div><div><b>${m.iso}</b><span>ISO</span></div></div>
      <div class="sp-viz">${iris(m.aperture)}${flScale(m.focal, m.focal35)}</div>
      <ul class="sp-rows">${row('Body', m.body)}${row('Sensor', m.sensor)}${row('Lens', m.lens)}${row('Focal', m.focal35 && m.focal35 !== m.focal ? `${m.focal}mm (${m.focal35}mm full-frame equiv.)` : m.focal + 'mm')}
      ${row('Exposure', `${fNum(m.aperture)} · ${m.shutter}s · ISO ${m.iso}`)}${row('Resolution', `${m.w}×${m.h} · ${mp(m.w, m.h)}`)}${row('Captured', fmtDate(m.date))}</ul>`;
  } else {
    stage.innerHTML = `<video src="${m.src}" poster="${m.poster}" controls playsinline ${motionOK ? 'autoplay' : ''}></video>`;
    spec.innerHTML = `<div class="sp-kicker">Motion · Spec sheet</div><div class="sp-title">${esc(m.title)}</div><div class="sp-sub">${esc(m.body)} · ${fmtDate(m.date)}</div>
      ${m.note ? `<p class="sp-note">${esc(m.note)}</p>` : ''}
      <div class="sp-tri"><div><b>${esc(m.res.split(' ·')[0].replace(' UHD', ''))}</b><span>Resolution</span></div><div><b>${esc(m.fps)}</b><span>Frame rate</span></div><div><b>${esc(m.bitrate.replace(' Mbps', ''))}</b><span>Mbps</span></div></div>
      <ul class="sp-rows">${row('Body', m.body)}${row('Sensor', m.sensor)}${row('Lens', m.lens)}${row('Format', m.res)}${row('Frame rate', m.fps)}${row('Slow motion', m.slowmo)}
      ${row('Codec', m.codec)}${row('Bitrate', m.bitrate)}${row('Picture', m.profile)}${row('Audio', m.audio)}${row('Runtime', fmtDur(m.duration) + (m.slowmo ? ' (real time)' : ''))}${row('Captured', fmtDate(m.date))}</ul>
      <p class="sp-count">Web playback is a 1080p re-encode. Originals are camera files.</p>`;
  }
  spec.insertAdjacentHTML('beforeend', `<div class="sp-count">${String(i + 1).padStart(2, '0')} / ${String(MEDIA.length).padStart(2, '0')} · ← → to browse · Esc to close</div>`);
}
function openLb(i) {
  lastFocus = document.activeElement;
  document.querySelectorAll('.tile-v.playing').forEach(b => setPlaying(b, false));
  render(i); lb.hidden = false; document.body.classList.add('lb-on');
  requestAnimationFrame(() => lb.classList.add('open')); $('.lb-x').focus();
}
function closeLb() {
  lb.classList.remove('open'); document.body.classList.remove('lb-on');
  setTimeout(() => { lb.hidden = true; stage.innerHTML = ''; }, 300);
  lastFocus && lastFocus.focus();
}
const step = d => render((cur + d + MEDIA.length) % MEDIA.length);
document.querySelectorAll('.tile-v[data-i]').forEach(b => b.addEventListener('click', () => openLb(+b.dataset.i)));
$('.lb-x').addEventListener('click', closeLb);
$('.lb-nav.prev').addEventListener('click', () => step(-1));
$('.lb-nav.next').addEventListener('click', () => step(1));
lb.addEventListener('click', e => { if (e.target === lb || e.target === stage) closeLb(); });
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'Tab') { // keep focus inside the viewer
    const f = [...lb.querySelectorAll('button,video,iframe')].filter(x => !x.hidden);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
