// Playback for the Swarm website animations (Inside Swarm, Run a Node), shared by every file.
// An animation waits on its finished picture, dimmed under a play control, and plays once when
// asked: no loop (Gasper, 19 Oct). The control is Andrea's (#29): a black disc with a 1px white
// edge, centred, with no label and nothing in the corner (Hi-fi Pages 7986:5069). While it plays the control is gone;
// hovering brings up pause in the same disc, and a paused one shows play on hover. It ends on
// the finished picture with a replay mark. The dim arrives and leaves with the control. A tap
// on the picture plays and pauses, since a phone has no hover. Off screen or in a hidden tab it
// holds where it is. `?t=<seconds>` still draws that one frame, without controls, for stills.
//
// The graphic supplies: canvas, frame(t) to draw time t, resize(), still (the finished picture)
// and end (the last moment before its closing fade). `marks` (the step starts) is no longer used.
(() => {
  // Andrea's "Animation control" (Hi-fi Pages 7986:5069), drawn on its 72px disc: the triangle's
  // box sits 4 right of centre, since centred mathematically it reads as sitting left.
  const ICONS = {
    play: '<path d="M28 22 52 36 28 50Z" fill="currentColor"/>',
    pause: '<path d="M29 26h4v20h-4zM39 26h4v20h-4z" fill="currentColor"/>',
    replay: '<path d="M38.26 23.2C44.47 24.29 49 29.69 49 36s-4.53 11.71-10.74 12.8c-6.22 1.1-12.32-2.43-14.48-8.35-2.15-5.93.26-12.55 5.72-15.71" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M23.786 22.845 32.964 22.742 28.286 30.639Z" fill="currentColor"/>',
  };
  // The control in each state: icon and accessible name.
  const CUE = {
    ready: ['play', 'Play the animation'],
    playing: ['pause', 'Pause the animation'],
    paused: ['play', 'Resume the animation'],
    ended: ['replay', 'Play the animation again'],
  };

  // Colours are the site's tokens written out (this page is a standalone file shown in a frame):
  // white is text/primary, the hovered disc bg/surface. The dim is page black at 35%, and every
  // change of state fades over 0.18s, ease in and out, as the prototype.
  const style = document.createElement('style');
  style.textContent = `
    .sp-player { position:relative; }
    .sp-cue { position:absolute; inset:0; display:grid; place-items:center; padding:0; border:0;
      background:rgba(0,0,0,0.35); color:#F2F2F2; cursor:pointer; opacity:1;
      transition:opacity 180ms cubic-bezier(0.42,0,0.58,1); }
    .sp-player[data-state=playing] .sp-cue, .sp-player[data-state=paused] .sp-cue { opacity:0; }
    @media (hover:hover) {
      .sp-player[data-state=playing]:hover .sp-cue, .sp-player[data-state=paused]:hover .sp-cue { opacity:1; }
    }
    @media (hover:none) { .sp-player[data-state=paused] .sp-cue { opacity:1; } }
    .sp-player[data-quiet] .sp-cue { opacity:0; }
    .sp-cue:focus-visible { outline:none; opacity:1 !important; }
    .sp-disc { width:72px; height:72px; display:block; overflow:visible; }
    .sp-disc circle { fill:#000; stroke:#F2F2F2; transition:fill 180ms cubic-bezier(0.42,0,0.58,1); }
    @media (hover:hover) { .sp-player:not([data-state=ended]) .sp-cue:hover .sp-disc circle { fill:#101411; } }
    .sp-cue:focus-visible .sp-disc { outline:2px solid #F2F2F2; outline-offset:3px; border-radius:50%; }`;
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
      cue.innerHTML = `<svg class="sp-disc" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="35.5"/>${ICONS[icon]}</svg>`;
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
