// Playback for the Swarm website animations (Inside Swarm, Run a Node), shared by every file.
// An animation waits on its finished picture with a play button and plays once when asked: no
// loop (Gasper, 19 Oct). It ends on the finished picture with a replay button, and can be paused
// while it plays. Off screen or in a hidden tab it holds where it is. `?t=<seconds>` still draws
// that one frame, without a button, for stills and exports.
//
// The graphic supplies: canvas, frame(t) to draw time t, resize(), still (the finished picture)
// and end (the last moment before its closing fade).
(() => {
  const ICONS = {
    play: '<path d="M5 3.5v9l7.5-4.5z" fill="currentColor"/>',
    pause: '<path d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="1.5"/>',
    replay: '<path d="M3.5 8a4.5 4.5 0 1 0 1.32-3.18M3.5 3v2.5H6" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  const LABELS = { play: 'Play the animation', pause: 'Pause the animation', replay: 'Play the animation again' };

  const style = document.createElement('style');
  style.textContent = `
    .sp-player { position:relative; }
    .sp-play { position:absolute; right:12px; bottom:12px; width:32px; height:32px; display:grid; place-items:center;
      padding:0; border:1px solid #313A34; background:#000; color:#F2F2F2; cursor:pointer; }
    .sp-play:hover { border-color:#6F7872; background:#101411; }
    .sp-play:focus-visible { outline:2px solid #F2F2F2; outline-offset:2px; }
    .sp-play svg { width:16px; height:16px; display:block; }
    .sp-player canvas { cursor:pointer; }`;
  document.head.appendChild(style);

  window.swarmPlayer = function swarmPlayer({ canvas, frame, resize, still, end }) {
    const params = new URLSearchParams(location.search);
    const fixed = params.has('t') ? parseFloat(params.get('t')) : null;
    let state = 'ready'; // ready | playing | paused | ended
    let visible = true, clock = 0, last = null, raf = 0;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sp-play';
    const holder = canvas.parentElement;
    holder.classList.add('sp-player');

    const paint = () => frame(state === 'ready' || state === 'ended' ? (state === 'ready' ? still : end) : clock);
    function icon() {
      const kind = state === 'playing' ? 'pause' : state === 'ended' ? 'replay' : 'play';
      button.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[kind]}</svg>`;
      button.setAttribute('aria-label', LABELS[kind]);
    }
    const loop = (now) => {
      if (last !== null) clock += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (clock >= end) {
        clock = end; raf = 0; state = 'ended'; frame(end); icon();
        return;
      }
      frame(clock);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf) { last = null; raf = requestAnimationFrame(loop); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    function update() {
      stop();
      if (fixed !== null) return frame(fixed);
      if (state === 'playing' && visible && !document.hidden) start(); else paint();
    }
    function toggle() {
      if (state === 'playing') state = 'paused';
      else { if (state !== 'paused') clock = 0; state = 'playing'; }
      icon(); update();
    }
    button.addEventListener('click', (event) => { event.stopPropagation(); toggle(); });
    canvas.addEventListener('click', toggle);

    const ready = document.fonts && document.fonts.load ? document.fonts.load('12px "JetBrains Mono"').catch(() => {}) : Promise.resolve();
    ready.then(() => {
      resize();
      new ResizeObserver(() => {
        resize();
        if (raf) return;
        if (fixed !== null) frame(fixed);
        else paint();
      }).observe(canvas);
      if ('IntersectionObserver' in window) new IntersectionObserver((e) => { visible = e[0].isIntersecting; update(); }).observe(canvas);
      document.addEventListener('visibilitychange', update);
      if (fixed === null) { icon(); holder.appendChild(button); }
      update();
      document.documentElement.dataset.ready = '1';
    });
  };
})();
