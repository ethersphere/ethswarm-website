// Playback for the Swarm website animations (Inside Swarm, Run a Node), shared by every file.
// An animation waits on its finished picture, dimmed under a play control, and plays once when
// asked: no loop (Gasper, 19 Oct). The control is Andrea's (#29): a black disc with a 1px white
// edge, centred, with no label and nothing in the corner. While it plays the control is gone;
// hovering brings up pause in the same disc, and a paused one shows play on hover. It ends on
// the finished picture with a replay mark. The dim arrives and leaves with the control. A tap
// on the picture plays and pauses, since a phone has no hover. Off screen or in a hidden tab it
// holds where it is. `?t=<seconds>` still draws that one frame, without controls, for stills.
//
// The graphic supplies: canvas, frame(t) to draw time t, resize(), still (the finished picture)
// and end (the last moment before its closing fade). `marks` (the step starts) is no longer used.
(() => {
  const ICONS = {
    // Its box centred on the disc, then 4 to the right: centred mathematically, a triangle reads
    // as sitting left (Andrea, #29).
    play: '<path d="M4.25 3.5v9l7.5-4.5z" fill="currentColor" transform="translate(3.2 0)"/>',
    pause: '<path d="M5.5 4v8M10.5 4v8" stroke="currentColor" stroke-width="1.5"/>',
    replay: '<path d="M3.5 8a4.5 4.5 0 1 0 1.32-3.18M3.5 3v2.5H6" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  // The control in each state: icon and accessible name.
  const CUE = {
    ready: ['play', 'Play the animation'],
    playing: ['pause', 'Pause the animation'],
    paused: ['play', 'Resume the animation'],
    ended: ['replay', 'Play the animation again'],
  };

  // Colours are the site's tokens written out (this page is a standalone file shown in a frame):
  // white is text/primary. The dim leaves the still at 35%.
  const style = document.createElement('style');
  style.textContent = `
    .sp-player { position:relative; }
    .sp-cue { position:absolute; inset:0; display:grid; place-items:center; padding:0; border:0;
      background:rgba(0,0,0,0.65); cursor:pointer; opacity:1; transition:opacity 150ms; }
    .sp-player[data-state=playing] .sp-cue, .sp-player[data-state=paused] .sp-cue { opacity:0; }
    @media (hover:hover) {
      .sp-player[data-state=playing]:hover .sp-cue, .sp-player[data-state=paused]:hover .sp-cue { opacity:1; }
    }
    @media (hover:none) { .sp-player[data-state=paused] .sp-cue { opacity:1; } }
    .sp-player[data-quiet] .sp-cue { opacity:0; }
    .sp-cue:focus-visible { outline:none; opacity:1 !important; }
    .sp-disc { width:56px; height:56px; display:grid; place-items:center; border-radius:50%;
      background:#000; color:#F2F2F2; border:1px solid #F2F2F2; }
    .sp-cue:focus-visible .sp-disc { outline:2px solid #F2F2F2; outline-offset:3px; }
    .sp-disc svg { width:20px; height:20px; display:block; overflow:visible; }`;
  document.head.appendChild(style);

  window.swarmPlayer = function swarmPlayer({ canvas, frame, resize, still, end }) {
    const params = new URLSearchParams(location.search);
    const fixed = params.has('t') ? parseFloat(params.get('t')) : null;
    let state = 'ready'; // ready | playing | paused | ended
    let visible = true, clock = 0, last = null, raf = 0;

    const holder = canvas.parentElement;
    holder.classList.add('sp-player');
    const cue = document.createElement('button');
    cue.type = 'button';
    cue.className = 'sp-cue';

    const paint = () => frame(state === 'ready' ? still : state === 'ended' ? end : clock);
    function controls() {
      holder.dataset.state = state;
      if (state === 'ended') delete holder.dataset.quiet;
      const [icon, label] = CUE[state];
      cue.innerHTML = `<span class="sp-disc"><svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[icon]}</svg></span>`;
      cue.setAttribute('aria-label', label);
    }
    const loop = (now) => {
      if (last !== null) clock += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (clock >= end) {
        clock = end; raf = 0; state = 'ended'; frame(end); controls();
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
      controls(); update();
    }
    // The control covers the picture, so a click or tap anywhere on it plays and pauses. The
    // click itself makes the control go; it comes back once the pointer moves on the picture.
    let from = null;
    cue.addEventListener('click', (event) => {
      toggle();
      if (event.detail > 0 && state !== 'ended') { holder.dataset.quiet = ''; from = [event.clientX, event.clientY]; }
    });
    holder.addEventListener('pointermove', (event) => {
      if (from && Math.hypot(event.clientX - from[0], event.clientY - from[1]) > 8) { delete holder.dataset.quiet; from = null; }
    });
    holder.addEventListener('pointerleave', () => { delete holder.dataset.quiet; from = null; });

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
      if (fixed === null) { controls(); holder.append(cue); }
      update();
      document.documentElement.dataset.ready = '1';
    });
  };
})();
