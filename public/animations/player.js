// Playback for the Swarm website animations (Inside Swarm, Run a Node), shared by every file.
// An animation waits on its finished picture, dimmed under a large play control, and plays once
// when asked: no loop (Gasper, 19 Oct). It ends on the finished picture with "Play again"; while
// it plays, the corner carries the step it is on ("3 / 5"), a way back one step, and pause. Off screen or in a hidden tab it holds where
// it is. `?t=<seconds>` still draws that one frame, without controls, for stills and exports.
//
// The graphic supplies: canvas, frame(t) to draw time t, resize(), still (the finished picture)
// and end (the last moment before its closing fade).
(() => {
  const ICONS = {
    play: '<path d="M5 3.5v9l7.5-4.5z" fill="currentColor"/>',
    pause: '<path d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="1.5"/>',
    back: '<path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
    replay: '<path d="M3.5 8a4.5 4.5 0 1 0 1.32-3.18M3.5 3v2.5H6" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  // What the big control says while the animation is not playing: icon, text, accessible name.
  const CUE = {
    ready: ['play', 'Play', 'Play the animation'],
    paused: ['play', 'Resume', 'Resume the animation'],
    ended: ['replay', 'Play again', 'Play the animation again'],
  };

  // Colours are the site's tokens written out: this page is a standalone file shown in a frame.
  // The big control sits centred on a dimmed picture so it reads as "this is a video", drawn
  // like the site's secondary action: page black, a line/strong edge, text/primary mark; on
  // hover bg/surface and a light/edge border (Gasper, 19 Oct: subtle, no orange; Andrea to design).
  const style = document.createElement('style');
  style.textContent = `
    .sp-player { position:relative; }
    .sp-cue { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center;
      gap:12px; padding:0; border:0; background:rgba(0,0,0,0.45); color:#B5B5B5; cursor:pointer;
      font:500 12px/16px "JetBrains Mono", ui-monospace, monospace; letter-spacing:0.04em; text-transform:uppercase; }
    .sp-cue[hidden] { display:none; }
    .sp-disc { width:56px; height:56px; display:grid; place-items:center; background:#000; color:#F2F2F2;
      border:1px solid #6F7872; transition:background-color 150ms, border-color 150ms; }
    .sp-cue:hover { color:#F2F2F2; }
    .sp-cue:hover .sp-disc { background:#101411; border-color:#979E7C; }
    .sp-cue:active .sp-disc { background:#1E2621; }
    .sp-cue:focus-visible { outline:none; }
    .sp-cue:focus-visible .sp-disc { outline:2px solid #F2F2F2; outline-offset:3px; }
    .sp-disc svg { width:20px; height:20px; display:block; }
    .sp-bar { position:absolute; right:12px; bottom:12px; display:flex; align-items:center; gap:8px; }
    .sp-bar[hidden] { display:none; }
    .sp-step { font:400 12px/16px "JetBrains Mono", ui-monospace, monospace; color:#B5B5B5; padding:0 4px;
      background:#000; font-variant-numeric:tabular-nums; }
    .sp-btn { width:32px; height:32px; display:grid; place-items:center;
      padding:0; border:1px solid #313A34; background:#000; color:#F2F2F2; cursor:pointer; }
    .sp-btn:hover { border-color:#6F7872; background:#101411; }
    .sp-btn:focus-visible { outline:2px solid #F2F2F2; outline-offset:2px; }
    .sp-btn svg { width:16px; height:16px; display:block; }
    .sp-player canvas { cursor:pointer; }`;
  document.head.appendChild(style);

  window.swarmPlayer = function swarmPlayer({ canvas, frame, resize, still, end, marks = [] }) {
    const params = new URLSearchParams(location.search);
    const fixed = params.has('t') ? parseFloat(params.get('t')) : null;
    let state = 'ready'; // ready | playing | paused | ended
    let visible = true, clock = 0, last = null, raf = 0;

    const holder = canvas.parentElement;
    holder.classList.add('sp-player');
    const cue = document.createElement('button');
    cue.type = 'button';
    cue.className = 'sp-cue';
    // While it plays, the corner shows where it is and a way back (Andrea, #22): "3 / 5" is the
    // numbered caption on screen, and the back mark returns to the start of that step, or to
    // the step before when it has only just begun.
    const button = (label, icon) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sp-btn';
      b.setAttribute('aria-label', label);
      b.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[icon]}</svg>`;
      return b;
    };
    const bar = document.createElement('div');
    bar.className = 'sp-bar';
    const back = button('Back one step', 'back');
    const step = document.createElement('span');
    step.className = 'sp-step';
    step.setAttribute('aria-live', 'off');
    const pause = button('Pause the animation', 'pause');
    if (marks.length > 1) bar.append(back, step);
    bar.append(pause);
    const at = () => { let i = 0; marks.forEach((m, k) => { if (clock >= m - 0.01) i = k; }); return i; };
    let shown = -1;
    const position = () => {
      if (marks.length < 2) return;
      const i = at();
      if (i !== shown) { shown = i; step.textContent = `${i + 1} / ${marks.length}`; }
    };

    const paint = () => frame(state === 'ready' ? still : state === 'ended' ? end : clock);
    function controls() {
      const playing = state === 'playing';
      cue.hidden = playing;
      bar.hidden = !playing;
      position();
      if (!playing) {
        const [icon, text, label] = CUE[state];
        cue.innerHTML = `<span class="sp-disc"><svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[icon]}</svg></span><span>${text}</span>`;
        cue.setAttribute('aria-label', label);
      }
    }
    const loop = (now) => {
      if (last !== null) clock += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (clock >= end) {
        clock = end; raf = 0; state = 'ended'; frame(end); controls();
        return;
      }
      frame(clock);
      position();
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
      const focused = document.activeElement === cue || document.activeElement === pause;
      if (state === 'playing') state = 'paused';
      else { if (state !== 'paused') clock = 0; state = 'playing'; }
      controls(); update();
      // keep the keyboard on whichever control is now showing
      if (focused) (state === 'playing' ? pause : cue).focus();
    }
    cue.addEventListener('click', toggle);
    pause.addEventListener('click', (event) => { event.stopPropagation(); toggle(); });
    back.addEventListener('click', (event) => {
      event.stopPropagation();
      const i = at();
      clock = clock - marks[i] > 1.2 ? marks[i] : marks[Math.max(0, i - 1)];
      last = null;
      position();
      if (!raf) paint();
    });
    bar.addEventListener('click', (event) => event.stopPropagation());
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
      if (fixed === null) { controls(); holder.append(cue, bar); }
      update();
      document.documentElement.dataset.ready = '1';
    });
  };
})();
