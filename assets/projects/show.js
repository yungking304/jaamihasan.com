(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const region = document.querySelector('.rotation');
  const slides = document.querySelector('#slides');
  const toggle = document.querySelector('#rotate');
  const clip = document.querySelector('.feature-game video');
  let index = 0, timer, visible = false, hovering = false, paused = motion.matches;
  let resumeClip = !motion.matches;
  function advance(step) {
    const items = slides.children;
    items[index].hidden = true;
    index = (index + step + items.length) % items.length;
    items[index].hidden = false;
    document.querySelector('#position').textContent =
      [index + 1, items.length].map(n => String(n).padStart(2,'0')).join(' / ');
  }
  function schedule() {
    clearInterval(timer);
    toggle.textContent = paused ? 'Play' : 'Pause';
    slides.setAttribute('aria-live', paused ? 'polite' : 'off');
    if (visible && !hovering && !paused && !document.hidden) timer = setInterval(() => advance(1), 7000);
  }
  function stop() {
    paused = true;
    schedule();
  }
  toggle.onclick = () => { paused = !paused; schedule(); };
  document.querySelector('#back').onclick = () => { stop(); advance(-1); };
  document.querySelector('#forward').onclick = () => { stop(); advance(1); };
  slides.addEventListener('focusin', stop);
  slides.addEventListener('pointerenter', e => { hovering = e.pointerType === "mouse"; schedule(); });
  slides.addEventListener("pointerleave", () => { hovering = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) { stop(); resumeClip = false; clip.pause(); }
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(region);
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (resumeClip) clip.play().catch(() => {});
    } else if (clip.currentTime > 0) {
      resumeClip = !clip.paused;
      clip.pause();
    }
  }).observe(clip);
  schedule();
})();
