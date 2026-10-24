/*
 * Swarm hero — thermal reveal
 * --------------------------------------------------------------------------
 * Hovering (or pressing, on touch) opens a circular window onto a thermal
 * state of the same artwork. The foliage also breathes: each clump was
 * segmented offline and rotates rigidly about the point where it meets the
 * metal, so leaves keep their shape instead of smearing.
 *
 * Decorative. No keyboard path and nothing exposed to assistive tech by
 * design; the artwork carries no information the page does not also state.
 *
 * Usage:
 *   import { mountThermalHero } from './hero-reveal.js';
 *   const hero = mountThermalHero(document.querySelector('.art-landing-hero'), {
 *     sources: [
 *       { media: '(max-width: 767px)', image: '/hero/mobile.webp',
 *         pivot: '/hero/mobile-pivot.png', flowers: '/hero/mobile-flowers.png' },
 *       { image: '/hero/landing-hero-2x.webp',
 *         pivot: '/hero/pivot.png',  flowers: '/hero/flowers.png' }
 *     ]
 *   });
 *   // hero.destroy() on unmount
 *
 * The host element keeps its CSS background. This module overlays a canvas and
 * copies the host's computed background-size and background-position, so the
 * crop always matches whatever the stylesheet does at the current breakpoint.
 * If WebGL is unavailable the canvas is removed and the CSS background shows
 * through unchanged.
 */

/* Tuned 2026-10-24 against the tonality the live page renders (mean
   luminance ~27, highlights topping out near 245). These are the signed-off
   values. If the hero asset is ever replaced with a brighter master, the heat
   will blow out: correct the base with `exposure`, not by detuning the heat. */
export const DEFAULTS = {
  /* reveal */
  diameter: 488, feather: 43, smoothing: 0, fadeIn: 170, fadeOut: 250,
  /* thermal flow */
  heat: 1.60, flowSpeed: 2.00, directionality: 0.08, density: 1.00, width: 0.00,
  pulse: 0.15, turbulence: 0.15, trail: 0.00, branching: 0.41,
  /* context */
  ecoCoupling: 0.50, halo: 0.58, readability: 0.60, flowerGuard: 1.00, ecoGuard: 1.00,
  /* how orange the heat is, independent of how bright it is. 1.00 = full */
  saturation: 1.00,
  /* how much of the artwork's own shading survives the glow.
     0 = the glow floods the shadows flat, 1 = the grooves stay dark */
  shadows: 0.70,
  /* ecology */
  breeze: 0.56, gusts: 0.30, grain: 4, flex: 1.50, hangBias: 1.40, edgeFlutter: 3.00,
  /* void */
  moteCount: 59, moteBrightness: 1.10, moteDrift: 3.00,
  /* base tonality: 1.00 = the image exactly as served. Only change these if
     the hero asset is brighter than the one these values were tuned on. */
  exposure: 1.00, baseGamma: 1.00,
  /* self-demonstration hint */
  hint: true, hintStrength: 0.70, hintDuration: 3.4, hintTravel: 0.30, hintDelay: 1.1,
  /* touch: hold this long before the reveal opens, so scrolling does not trigger it */
  touchHoldMs: 150
};

const VERT = 'attribute vec2 a;varying vec2 vUv;void main(){vUv=a*.5+.5;gl_Position=vec4(a,0.,1.);}';

const FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uBase, uMask, uFlow, uEcoTex, uPivot, uFlowerTex;
uniform vec2 uRes, uMouse, uFlowSize;
uniform float uTime, uRadius, uTauMax, uATime, uBreeze, uGust, uFlutter, uFeather, uReveal, uSway, uGuard, uGrain, uFlex, uFlower;
uniform vec3 uMarks[48];   /* x, y, radius in uv; radius 0 = empty slot */
uniform float uMarkCount;
uniform float uHeat, uDir, uDensity, uWidth, uPulse, uTurb, uTrail, uBranch, uEco, uHalo, uRead;
uniform float uExposure, uBaseGamma, uSat, uForm;
varying vec2 vUv;

/* Swarm orange scale (brand-tokens.md): 800 burnt, 500 core, 400 canonical, 300, 200 */
const vec3 C800 = vec3(.451, .173, .008);
const vec3 C500 = vec3(.839, .380, .043);
const vec3 C400 = vec3(.957, .478, .125);
const vec3 C300 = vec3(.969, .612, .353);
const vec3 C200 = vec3(.988, .851, .753);

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x),
             mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float fbm3(vec2 p){
  float s = 0., a = .5;
  for (int i = 0; i < 3; i++){ s += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }
  return s / .875;
}
/* gust envelope: fast onset, long tail, travelling across the frame */
float gust(float t, float period, float offset, float x){
  float ph = mod(t + offset - x * 1.5, period);
  return (1. - exp(-ph * 6.)) * exp(-ph * 1.1) / .6;
}
vec3 ramp(float x){
  vec3 c = mix(C800, C500, smoothstep(0., .35, x));
  c = mix(c, C400, smoothstep(.3, .6, x));
  c = mix(c, C300, smoothstep(.55, .85, x));
  return mix(c, C200, smoothstep(.82, 1., x));
}

/* transport field: tau = travel distance from the entry point (16-bit, filtered by hand),
   ed = distance to the chrome surface in mask pixels */
float unpackTau(vec4 t){ return (t.r * 65280. + t.g * 255.) / 65535.; }
vec2 transport(vec2 uv){
  vec2 p = uv * uFlowSize - .5, i = floor(p), f = p - i, s = 1. / uFlowSize;
  vec4 a = texture2D(uFlow, (i + vec2(.5, .5)) * s), b = texture2D(uFlow, (i + vec2(1.5, .5)) * s);
  vec4 c = texture2D(uFlow, (i + vec2(.5, 1.5)) * s), d = texture2D(uFlow, (i + vec2(1.5, 1.5)) * s);
  float tau = mix(mix(unpackTau(a), unpackTau(b), f.x), mix(unpackTau(c), unpackTau(d), f.x), f.y);
  float ed = mix(mix(a.b, b.b, f.x), mix(c.b, d.b, f.x), f.y);
  return vec2(tau * uTauMax, ed * 255. / 6.);
}

void main(){
  /* foliage breeze: one displacement, applied to every sample, so the resolved and
     thermal states are read from the same moved pixel and registration cannot drift */
  vec2 duv = vec2(0.);
  if (uBreeze > .001){
    vec3 ec0 = texture2D(uEcoTex, vUv).rgb;
    /* ec0.r is the generous foliage mask, ec0.b the strict one. The baked pivot field is
       already zero away from the clusters, so gating on the generous mask moves the whole
       canopy while the bake still keeps the motion off the metal. */
    float cov = max(ec0.b, ec0.r * .85);
    if (cov > .01){
      /* Each foliage cluster was segmented offline and given a pivot where it meets
         the metal. pv.rg is this pixel's offset from that pivot, pv.b a per-cluster
         phase, pv.a how freely the cluster hangs. The displacement below is a rigid
         rotation about the pivot: it preserves shape exactly, so a leaf cannot melt. */
      vec4 pv = texture2D(uPivot, vUv);
      vec2 off = (pv.rg - .5) / 1.6;
      float phase = pv.b * 6.2832;
      float hang  = pv.a;

      float g = gust(uATime, 11., 0., vUv.x)
              + gust(uATime, 14.5, 5.2, vUv.x) * .8
              + gust(uATime, 8.5, 2.7, vUv.x) * .55;
      float env = .40 + min(g, 1.4) * uGust * .60;

      /* two incommensurate periods per cluster, so no two settle into a rhythm */
      float w1 = 1.05 + fract(pv.b * 7.13) * .55;
      float w2 = w1 * .413;
      /* uSway biases how much the held masses join in: <1 lets them move, >1 pins them */
      float hw = pow(max(hang, .001), uSway);
      float th = (sin(uATime * w1 + phase) * .72 + sin(uATime * w2 + phase * 2.3) * .28)
                 * uBreeze * .25 * hw * env;

      float c = cos(th), sn = sin(th);
      vec2 rot = vec2(off.x * c - off.y * sn, off.x * sn + off.y * c);
      /* Rotation alone has a fixed point at the pivot, so every cluster left a frozen
         patch in the middle of the canopy. A real cluster also sways bodily as the branch
         it hangs from flexes. Translation + rotation is still a rigid motion, so shape is
         preserved, and the fixed point disappears. */
      float tph = phase + 1.1;
      vec2 flex = vec2(sin(uATime * w1 + tph) * .8 + sin(uATime * w2 * 1.7 + tph) * .2,
                       cos(uATime * w1 * .87 + tph) * .5)
                  * uFlex * .010 * hw * env * uBreeze;
      vec2 d = (rot - off) + flex;

      /* a little edge flutter on the held masses, where rigid rotation alone is static */
      if (uFlutter > .001){
        vec2 q = vUv * uGrain;
        vec2 dr = vec2(uATime * .55, uATime * -.42);
        float f1 = noise(q + dr) - .5;
        float f2 = noise(q * 1.7 - dr * 1.3 + 19.) - .5;
        d += vec2(f1, f2) * uFlutter * uBreeze * .0012 * env * (1. - hang * .6);
      }
      duv = vec2(d.x, d.y * uRes.x / uRes.y) * cov;
    }
  }
  vec2 suv = vUv + duv;
  vec4 base = texture2D(uBase, suv);
  /* Base exposure. 1.0 leaves the artwork exactly as the site serves it, which
     is the normal case. It exists because the thermal values were tuned
     against the tonality the live page renders; a brighter source clips, and a
     clipped base has no headroom for the heat to read against. */
  base.rgb = pow(clamp(base.rgb * uExposure, 0., 1.), vec3(uBaseGamma));
  vec2 px = vUv * uRes;
  /* the circle and its feather are resolved here, not by a CSS mask, so the
     breeze stays continuous across the edge */
  float rv = uReveal * smoothstep(uRadius, uRadius - max(uFeather, .5), length(px - uMouse));
  if (rv < .002){ gl_FragColor = base; return; }
  /* mask: r = structure, g = interior depth, b = ecology proximity, a = foliage cover */
  vec4 m = texture2D(uMask, suv);
  float flower = clamp(texture2D(uFlowerTex, suv).r * 1.5, 0., 1.);
  /* flowers marked by hand, which the automatic detector missed */
  for (int k = 0; k < 48; k++){
    if (float(k) >= uMarkCount) break;
    vec3 mk = uMarks[k];
    vec2 dv = (suv - mk.xy) * vec2(uRes.x / uRes.y, 1.);
    flower = max(flower, 1. - smoothstep(mk.z * .55, mk.z, length(dv)));
  }
  flower *= uFlower;
  if (m.r < .004){ gl_FragColor = base; return; }

  float lum = dot(base.rgb, vec3(.2126, .7152, .0722));
  float eco = m.b, cover = texture2D(uEcoTex, suv).r;
  float thick = smoothstep(.45, .95, m.g);
  /* heat lives in the metal only: never in the void, the foliage, or the dark moss bed beneath it */
  float bed = smoothstep(.35, .75, eco) * (1. - smoothstep(.1, .3, lum));
  float metal = m.r * max(smoothstep(.02, .09, lum), smoothstep(.25, .5, m.g))
              * clamp(1. - max(max(cover * mix(1., 1.7, uGuard), bed), flower), 0., 1.);

  vec2 tr = transport(suv);
  float tau = tr.x, ed = tr.y;
  vec2 P = px / uRes.y * 6.;

  /* turbulence jitters the transport coordinates; it never changes the direction of travel */
  tau += uTurb * (noise(P * 1.3 + vec2(0., uTime * .35)) - .5) * 28.;
  ed  += uTurb * (noise(P * 2.2 - vec2(uTime * .3, 0.)) - .5) * 3.5;

  /* conduits: lines at set depths beneath the chrome surface; branching lets them wander, split and merge */
  float wander = uBranch * (fbm3(vec2(tau * .02, ed * .1) + uTime * .03) - .5) * 2.4;
  float spacing = mix(9., 3.2, uDensity);
  float q = ed / spacing + wander;
  float id = floor(q);
  float lat = abs(fract(q) - .5) * spacing;
  float w = mix(.3, 1.7, uWidth);
  float core = 1. - smoothstep(w * .5, w * .5 + .7, lat);
  float halo = 1. - smoothstep(0., w * .5 + 2. + 3.5 * uHalo, lat);

  /* which conduits carry current right now: more of them near the ecology */
  float r0 = hash(vec2(id, 7.1));
  float busy = step(r0, mix(.3, .95, uDensity) + eco * uEco * .4);

  /* packets travel away from the entry point: sharp head, decaying tail, faint residue after passage */
  float k = mix(.008, .022, uDensity) * (.75 + .5 * hash(vec2(id, 3.3)));
  float v = 18. + 12. * hash(vec2(id, 5.7));
  float g = 1. - fract((tau - uTime * v) * k + r0 * 7.);
  float trail = mix(.08, .58, uTrail);
  float packet = exp(-g / trail) * smoothstep(0., .01, g);
  float residue = exp(-g / (trail * 3.5)) * .3 * uTrail;
  float current = core * busy * (packet + residue);
  float warmth = halo * busy * (packet * .5 + residue);

  /* directionality blends diffuse ambient warmth with routed current */
  float diffuse = smoothstep(.4, .85, fbm3(P * .9 + vec2(uTime * .05, -uTime * .04)));
  float routed = fbm3(vec2(tau * .01 - uTime * .25, ed * .15));
  float flowT = mix(diffuse * .7, current, uDir);
  /* thick masses pool: broad, slow warmth drifting along the same routes instead of fine conduits */
  float pool = thick * smoothstep(.3, .85, mix(diffuse, routed, uDir));
  float ambient = .08 + .1 * thick + .3 * pool;

  /* conduits read clearly only where the chrome narrows */
  float gain = mix(1.15, .3, thick) * (1. + eco * uEco * .8);
  float pulse = 1. + uPulse * .6 * sin(uTime * 1.7 + diffuse * 2.5);
  float T = (ambient + eco * uEco * .12 + flowT * gain) * pulse * uHeat * metal;
  float H = (warmth * uHalo * 1.3 + ambient * .5) * uHeat * metal;

  /* readability: one global gain and contrast, the motion is unchanged */
  float R = mix(.6, 1.6, uRead);
  T = clamp(pow(clamp(T * R, 0., 2.), mix(1.25, .8, uRead)), 0., 1.);
  H = clamp(H * R, 0., 1.);

  /* bright inner heat -> softly warmed chrome -> cool polished chrome */
  float spec = smoothstep(.75, 1., lum);
  float warm = clamp(H + T * .7, 0., 1.) * (1. - .5 * spec);   /* highlights stay chrome, not peach */
  vec3 tint = mix(vec3(1.), vec3(1., .66, .42), smoothstep(.03, .6, warm));
  vec3 chrome = base.rgb * tint * (1. + .22 * smoothstep(.15, .7, warm));
  float glow = smoothstep(.12, .9, T) * (1. - .35 * spec);
  /* The chrome tint above is multiplicative, so it keeps the artwork's own
     shading. The glow below is additive, and additive light lands equally on a
     lit face and on the dark groove beside it: the form flattens into a white
     mass. Ride the glow on the base's own luminance so the grooves stay dark
     and the shape survives the heat. 0 = flood it (the old behaviour). */
  /* A power curve rather than a threshold: the chrome runs from about .13 in
     the grooves to 1.0 on the lit faces, and any fixed cutoff either spares
     the whole surface or kills the glow outright. pow() keeps the lit faces
     (.95 -> .91) while dropping the grooves hard (.37 -> .17), and it rescales
     by itself if the hero asset's tonality changes. */
  float form = mix(1., pow(clamp(lum, 0., 1.), 1.8), uForm);
  vec3 col = chrome + ramp(T * .95) * glow * 1.15 * form;
  col = mix(col, max(col, base.rgb), spec * .5);
  /* foliage stays green, lit only faintly from the current beneath it */
  /* Green foliage lit from beneath reads as warmed; a white flower given the same
     multiplicative tint turns orange, because a pale pixel shifts far further than a
     saturated one. Damp the tint on pale, unsaturated foliage so the flowers stay white. */
  float sat2 = max(max(base.r, base.g), base.b) - min(min(base.r, base.g), base.b);
  float pale = smoothstep(.38, .68, lum) * (1. - smoothstep(.06, .18, sat2));
  col = mix(col, base.rgb * (1. + vec3(.28, .1, 0.) * eco * uEco * flowT * uHeat * m.r
            * (1. - .6 * uGuard) * (1. - pale * .88) * (1. - flower * .9)), max(cover, flower));
  /* Orange intensity. Everything above decides how BRIGHT the heat is; this
     decides how ORANGE it is. Take what the heat added over the untouched
     artwork, and pull that difference toward its own luminance. 1.0 leaves the
     colour alone; lower desaturates the heat without touching its brightness,
     its contrast, or the artwork underneath. */
  vec3 add = col - base.rgb;
  add = mix(vec3(dot(add, vec3(.2126, .7152, .0722))), add, uSat);
  col = base.rgb + add;
  gl_FragColor = vec4(mix(base.rgb, min(col, vec3(1.)), rv), 1.);
}`;


/* ---------------------------------------------------------------- fields --
 * Derived from the artwork once, at load. The heavy part (a Dijkstra pass over
 * the structure) runs on a 480px grid and costs ~60ms; the ecology fields run
 * on a 1440px grid because the heat has to stop exactly at a leaf edge.
 * ------------------------------------------------------------------------ */
function sm(e0, e1, x){ var t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }
  
function box(s, d, w, h, r, horiz){
    var len = horiz ? w : h, lines = horiz ? h : w, step = horiz ? 1 : w, k = 1 / (2 * r + 1);
    for (var l = 0; l < lines; l++){
      var o = horiz ? l * w : l, acc = 0, i;
      for (i = -r; i <= r; i++) acc += s[o + Math.min(Math.max(i, 0), len - 1) * step];
      for (i = 0; i < len; i++){
        d[o + i * step] = acc * k;
        acc += s[o + Math.min(i + r + 1, len - 1) * step] - s[o + Math.max(i - r, 0) * step];
      }
    }
  }
  
function blur(src, w, h, r){
    var a = new Float32Array(src), b = new Float32Array(w * h);
    for (var p = 0; p < 3; p++){ box(a, b, w, h, r, true); box(b, a, w, h, r, false); }
    return a;
  }
  
function chamfer(inside, w, h){
    var n = w * h, d = new Float32Array(n), x, y, i, v, BIG = 1e6;
    for (i = 0; i < n; i++) d[i] = inside[i] ? BIG : 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++){
      i = y * w + x; if (!d[i]) continue;
      v = d[i];
      if (x > 0) v = Math.min(v, d[i - 1] + 3);
      if (y > 0){
        v = Math.min(v, d[i - w] + 3);
        if (x > 0) v = Math.min(v, d[i - w - 1] + 4);
        if (x < w - 1) v = Math.min(v, d[i - w + 1] + 4);
      }
      d[i] = v;
    }
    for (y = h - 1; y >= 0; y--) for (x = w - 1; x >= 0; x--){
      i = y * w + x; if (!d[i]) continue;
      v = d[i];
      if (x < w - 1) v = Math.min(v, d[i + 1] + 3);
      if (y < h - 1){
        v = Math.min(v, d[i + w] + 3);
        if (x < w - 1) v = Math.min(v, d[i + w + 1] + 4);
        if (x > 0) v = Math.min(v, d[i + w - 1] + 4);
      }
      d[i] = v;
    }
    for (i = 0; i < n; i++) d[i] = d[i] >= BIG ? 0 : d[i] / 3;
    return d;
  }
  
function geodesic(pass, cost, ed, w, h){
    /* Float64 to match the heap keys exactly: with Float32, rounding makes settled pixels look unsettled forever */
    var n = w * h, dist = new Float64Array(n), i, x, y, e;
    for (i = 0; i < n; i++) dist[i] = Infinity;
    var hk = new Float64Array(4096), hv = new Int32Array(4096), size = 0;
    function push(k, v){
      if (size === hk.length){
        var nk = new Float64Array(size * 2), nv = new Int32Array(size * 2);
        nk.set(hk); nv.set(hv); hk = nk; hv = nv;
      }
      var j = size++;
      while (j > 0){ var p = (j - 1) >> 1; if (hk[p] <= k) break; hk[j] = hk[p]; hv[j] = hv[p]; j = p; }
      hk[j] = k; hv[j] = v;
    }
    function pop(){
      var top = hv[0], k = hk[--size], v = hv[size], j = 0;
      for (;;){
        var c = 2 * j + 1; if (c >= size) break;
        if (c + 1 < size && hk[c + 1] < hk[c]) c++;
        if (hk[c] >= k) break;
        hk[j] = hk[c]; hv[j] = hv[c]; j = c;
      }
      hk[j] = k; hv[j] = v;
      return top;
    }
    var DX = [1, -1, 0, 0, 1, 1, -1, -1], DY = [0, 0, 1, -1, 1, -1, 1, -1];
    function spread(src){
      dist[src] = 0; push(0, src);
      while (size){
        var key = hk[0], ci = pop();
        if (key > dist[ci]) continue;
        var cx = ci % w, cy = (ci - cx) / w;
        for (var d = 0; d < 8; d++){
          var nx = cx + DX[d], ny = cy + DY[d];
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          var ni = ny * w + nx;
          if (!pass[ni]) continue;
          var nd = dist[ci] + (d < 4 ? 1 : 1.4142) * .5 * (cost[ci] + cost[ni]);
          if (nd < dist[ni]){ dist[ni] = nd; push(nd, ni); }
        }
      }
    }
    /* first source: the thickest point where the structure meets the frame */
    var best = -1, bestEd = 0;
    for (x = 0; x < w; x++) for (e = 0; e < 2; e++){
      i = (e ? h - 1 : 0) * w + x;
      if (pass[i] && ed[i] > bestEd){ bestEd = ed[i]; best = i; }
    }
    for (y = 0; y < h; y++) for (e = 0; e < 2; e++){
      i = y * w + (e ? w - 1 : 0);
      if (pass[i] && ed[i] > bestEd){ bestEd = ed[i]; best = i; }
    }
    for (var guard = 0; guard < 24 && best >= 0; guard++){
      spread(best);
      /* any disconnected piece gets its own source at its thickest point */
      best = -1; bestEd = -1;
      for (i = 0; i < n; i++) if (pass[i] && dist[i] === Infinity && ed[i] > bestEd){ bestEd = ed[i]; best = i; }
    }
    /* carry values a few pixels into the void so edge filtering stays clean */
    for (var k2 = 0; k2 < 4; k2++){
      var next = new Float64Array(dist);
      for (y = 0; y < h; y++) for (x = 0; x < w; x++){
        i = y * w + x; if (dist[i] !== Infinity) continue;
        var m = Infinity;
        if (x > 0) m = Math.min(m, dist[i - 1]);
        if (x < w - 1) m = Math.min(m, dist[i + 1]);
        if (y > 0) m = Math.min(m, dist[i - w]);
        if (y < h - 1) m = Math.min(m, dist[i + w]);
        next[i] = m;
      }
      dist = next;
    }
    for (i = 0; i < n; i++) if (dist[i] === Infinity) dist[i] = 0;
    return dist;
  }
  /* mask: r = structure, g = interior depth, b = ecology proximity, a = foliage cover
     flow: rg = travel distance (16 bit), b = distance to the chrome surface */
  
function buildFields(px, w, h){
    var n = w * h, i;
    var solid = new Float32Array(n), leaf = new Float32Array(n), loose = new Float32Array(n);
    for (i = 0; i < n; i++){
      var r = px[i * 4] / 255, g = px[i * 4 + 1] / 255, b = px[i * 4 + 2] / 255;
      /* greenness relative to brightness: dark olive moss is clearly green, neutral/bronze chrome is not */
      var lum = .2126 * r + .7152 * g + .0722 * b, rel = (g - Math.max(r, b)) / Math.max(lum, .03);
      leaf[i] = sm(.06, .18, rel) * sm(.015, .05, lum);
      loose[i] = sm(.035, .11, rel) * sm(.01, .03, lum);
      solid[i] = Math.max(sm(.06, .16, lum), leaf[i]);
    }
    /* grown slightly so the dark gaps and moss bed between leaves count as foliage too */
    var cover = blur(loose, w, h, 3);
    var body = blur(solid, w, h, 3), st = new Float32Array(n);
    for (i = 0; i < n; i++) st[i] = sm(.3, .62, body[i]);
    /* depth: a tight blur finds the core of every span, however thin; a wide blur keeps thick masses hottest */
    var near = blur(st, w, h, 4), inner = blur(st, w, h, 12), eco = blur(leaf, w, h, 14), mi = 0, me = 0;
    for (i = 0; i < n; i++){ if (inner[i] > mi) mi = inner[i]; if (eco[i] > me) me = eco[i]; }
    /* foliage cover, resolved tight: the heat has to stop at the leaf edge, not near it */
    var cv2 = new Float32Array(n), tight = blur(loose, w, h, 1);
    for (i = 0; i < n; i++) cv2[i] = Math.max(sm(.10, .38, cover[i]), sm(.06, .26, tight[i]), leaf[i]);
    var mask = new Uint8Array(n * 4), inside = new Uint8Array(n), cost = new Float32Array(n);
    for (i = 0; i < n; i++){
      var depth = Math.min(1, .6 * near[i] + .4 * inner[i] / (mi || 1)) * st[i];
      mask[i * 4]     = 255 * st[i];
      mask[i * 4 + 1] = 255 * depth;
      mask[i * 4 + 2] = 255 * Math.min(1, eco[i] / ((me || 1) * .55));
      mask[i * 4 + 3] = 255 * cv2[i];
      inside[i] = st[i] > .4 ? 1 : 0;
      cost[i] = 1 + 1.1 * sm(.45, .95, depth);
    }

    /* lightly smoothed so conduit lines follow the span rather than every dent in the surface */
    var ed = blur(chamfer(inside, w, h), w, h, 2), tau = geodesic(inside, cost, ed, w, h), tauMax = 1;
    for (i = 0; i < n; i++) if (tau[i] > tauMax) tauMax = tau[i];
    var flow = new Uint8Array(n * 4);
    for (i = 0; i < n; i++){
      var q = Math.round(tau[i] / tauMax * 65535);
      flow[i * 4] = q >> 8; flow[i * 4 + 1] = q & 255;
      flow[i * 4 + 2] = Math.min(255, Math.round(ed[i] * 6)); flow[i * 4 + 3] = 255;
    }
    return {w:w, h:h, mask:mask, flow:flow, tauMax:tauMax};
  }

  /* cover and lever arm decide where the heat stops and how a plant pivots, so they are
     resolved finely. They cost two blurs and a chamfer, no routing, so the grid can be large. */
  function buildEco(im){
    var w = Math.min(1440, im.naturalWidth), h = Math.max(1, Math.round(w * im.naturalHeight / im.naturalWidth));
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    var px = c.getContext('2d').getImageData(0, 0, w, h).data, n = w * h, i;
    var leaf = new Float32Array(n), loose = new Float32Array(n), solid = new Float32Array(n);
    for (i = 0; i < n; i++){
      var r = px[i*4]/255, g = px[i*4+1]/255, b = px[i*4+2]/255;
      var lum = .2126*r + .7152*g + .0722*b, rel = (g - Math.max(r, b)) / Math.max(lum, .03);
      leaf[i]  = sm(.06, .18, rel) * sm(.015, .05, lum);
      loose[i] = sm(.035, .11, rel) * sm(.01, .03, lum);
      solid[i] = Math.max(sm(.06, .16, lum), leaf[i]);
    }
    /* bright and not green: chrome. Blurred, it becomes a keep-out field for the displacement. */
    var neut = new Float32Array(n), lumA = new Float32Array(n);
    for (i = 0; i < n; i++){
      var r2 = px[i*4]/255, g2 = px[i*4+1]/255, b2 = px[i*4+2]/255;
      var l2 = .2126*r2 + .7152*g2 + .0722*b2, rel2 = (g2 - Math.max(r2, b2)) / Math.max(l2, .03);
      lumA[i] = l2;
      neut[i] = sm(.14, .40, l2) * (1 - sm(.03, .11, rel2));
    }
    var soft = blur(loose, w, h, 3), tight = blur(loose, w, h, 1), body = blur(solid, w, h, 3);
    var metalN = blur(neut, w, h, 2);
    var cover = new Float32Array(n), move = new Float32Array(n), held = new Uint8Array(n);
    for (i = 0; i < n; i++){
      /* generous: the heat must stop before the leaf edge, so it errs outward */
      cover[i] = Math.max(sm(.10, .38, soft[i]), sm(.06, .26, tight[i]), leaf[i]);
      /* strict: only pixels that are plant and nothing else are allowed to move */
      /* tight blur, no metal, and nothing bright: a displaced specular highlight reads as moving chrome */
      move[i] = Math.max(0, Math.min(1, sm(.22, .55, tight[i])
                                        * (1 - sm(.06, .28, metalN[i]))
                                        * (1 - sm(.40, .68, lumA[i]))));
      held[i] = (sm(.3, .62, body[i]) > .45 && cover[i] < .35) ? 0 : 1;
    }
    /* The white flowers inside the moss are neutral and bright, which is the chrome
       signature, so the heat claimed them. A flower is a small neutral speck ringed by
       foliage; chrome is a neutral expanse. Two blurs tell them apart: how much foliage
       surrounds a pixel, and how much neutral there is locally. */
    var around = blur(cover, w, h, 9);
    var dens = blur(neut, w, h, 10);
    for (i = 0; i < n; i++){
      var r3 = px[i*4]/255, g3 = px[i*4+1]/255, b3 = px[i*4+2]/255;
      var l3 = .2126*r3 + .7152*g3 + .0722*b3;
      var rel3 = (g3 - Math.max(r3, b3)) / Math.max(l3, .03);
      /* the flowers are a fixed property of the artwork and come from the baked mask;
         this only keeps the heat off the soft neutral fringe immediately around them */
      var bright = sm(.20, .34, l3) * (1 - sm(.04, .11, rel3)) * (1 - sm(.34, .68, dens[i]));
      cover[i] = Math.max(cover[i], sm(.32, .62, around[i]) * bright);
    }
    /* distance from the metal that holds a plant up, through foliage and void alike:
       0 where a leaf meets the structure, 1 at a free hanging tip */
    var lever = chamfer(held, w, h), HS = w * .075, out = new Uint8Array(n * 4);
    for (i = 0; i < n; i++){
      out[i*4]     = 255 * cover[i];                                        /* heat keep-out */
      out[i*4 + 1] = move[i] > .05 ? 255 * Math.min(1, lever[i] / HS) : 0;   /* lever arm */
      out[i*4 + 2] = 255 * move[i];                                          /* what may move */
      out[i*4 + 3] = 255;
    }
    return {w:w, h:h, eco:out};
  }
  function buildMask(im){
    var w = 480, h = Math.max(1, Math.round(w * im.naturalHeight / im.naturalWidth));
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var cx2 = c.getContext('2d'); cx2.drawImage(im, 0, 0, w, h);
    return buildFields(cx2.getImageData(0, 0, w, h).data, w, h);
  }



/* --------------------------------------------------------------- helpers -- */
function pickSource(sources) {
  for (const s of sources) if (s.media && matchMedia(s.media).matches) return s;
  return sources.find(s => !s.media) || sources[sources.length - 1];
}

function loadImage(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('hero asset failed: ' + url));
    im.src = url;
  });
}

/* Replicate the host's CSS background geometry so the canvas crops identically.
   Handles background-size cover/contain/percentages and any background-position. */
function backgroundRect(host, iw, ih) {
  const cs = getComputedStyle(host);
  const W = host.clientWidth, H = host.clientHeight;
  const size = cs.backgroundSize || 'cover';
  let w, h;
  if (size === 'cover' || size === 'contain') {
    const s = size === 'cover' ? Math.max(W / iw, H / ih) : Math.min(W / iw, H / ih);
    w = iw * s; h = ih * s;
  } else {
    const parts = size.split(/\s+/);
    const ax = parts[0], ay = parts[1] || 'auto';
    const toPx = (v, basis, nat) =>
      v === 'auto' ? null : v.endsWith('%') ? parseFloat(v) / 100 * basis : parseFloat(v);
    w = toPx(ax, W, iw); h = toPx(ay, H, ih);
    if (w == null && h == null) { w = iw; h = ih; }
    else if (w == null) w = h * iw / ih;
    else if (h == null) h = w * ih / iw;
  }
  const pos = (cs.backgroundPosition || '50% 50%').split(/\s+/);
  const place = (v, free) => v.endsWith('%') ? parseFloat(v) / 100 * free : parseFloat(v) || 0;
  return { x: place(pos[0] || '50%', W - w), y: place(pos[1] || pos[0] || '50%', H - h), w, h };
}

/* ----------------------------------------------------------------- mount -- */
export function mountThermalHero(host, opts = {}) {
  if (!host) return null;
  const P = Object.assign({}, DEFAULTS, opts.params);
  const sources = opts.sources || [];
  if (!sources.length) { console.warn('[hero] no sources given'); return null; }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'thermal-hero-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false })
          || canvas.getContext('experimental-webgl', { alpha: true });
  if (!gl) { canvas.remove(); return null; }   /* CSS background stays visible */

  let prog, U = {}, tex = {}, ready = false, raf = 0, destroyed = false;
  let bw = 0, bh = 0, rect = null, dpr = 1;
  let marks = opts.flowerMarks || [];

  function shader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('[hero]', gl.getShaderInfoLog(sh)); return null;
    }
    return sh;
  }
  function texture(unit, filter) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }

  async function boot() {
    const src = pickSource(sources);
    let base, pivot, flowers;
    try {
      [base, pivot, flowers] = await Promise.all([
        loadImage(src.image), loadImage(src.pivot), loadImage(src.flowers)
      ]);
    } catch (e) { console.warn('[hero]', e.message); canvas.remove(); return; }
    if (destroyed) return;

    prog = gl.createProgram();
    const vs = shader(gl.VERTEX_SHADER, VERT), fs = shader(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { canvas.remove(); return; }
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[hero]', gl.getProgramInfoLog(prog)); canvas.remove(); return;
    }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    ['uBase','uMask','uFlow','uEcoTex','uPivot','uFlowerTex','uRes','uMouse','uFlowSize',
     'uTime','uRadius','uTauMax','uHeat','uDir','uDensity','uWidth','uPulse','uTurb','uTrail',
     'uBranch','uEco','uHalo','uRead','uExposure','uBaseGamma','uSat','uForm','uATime','uBreeze','uGust','uFlutter','uFeather',
     'uReveal','uSway','uGuard','uGrain','uFlex','uFlower','uMarkCount']
      .forEach(k => U[k] = gl.getUniformLocation(prog, k));
    U.uMarks = gl.getUniformLocation(prog, 'uMarks[0]');   /* arrays need the [0] */

    tex.base = texture(0, gl.LINEAR);
    tex.mask = texture(1, gl.LINEAR);
    tex.flow = texture(2, gl.NEAREST);   /* packed, interpolated in the shader */
    tex.eco  = texture(3, gl.LINEAR);
    tex.piv  = texture(4, gl.LINEAR);
    tex.flw  = texture(5, gl.LINEAR);
    gl.uniform1i(U.uBase, 0); gl.uniform1i(U.uMask, 1); gl.uniform1i(U.uFlow, 2);
    gl.uniform1i(U.uEcoTex, 3); gl.uniform1i(U.uPivot, 4); gl.uniform1i(U.uFlowerTex, 5);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    const k = Math.min(1, 2048 / base.naturalWidth);
    bw = Math.round(base.naturalWidth * k);
    bh = Math.round(base.naturalHeight * k);

    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex.base);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, base);
    gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, tex.piv);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pivot);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, tex.flw);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, flowers);

    const F = buildMask(base), E = buildEco(base);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex.mask);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, F.w, F.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, F.mask);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tex.flow);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, F.w, F.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, F.flow);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex.eco);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, E.w, E.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, E.eco);
    gl.uniform2f(U.uFlowSize, F.w, F.h);
    gl.uniform1f(U.uTauMax, F.tauMax);

    ready = true;
    layout();
    host.classList.add('thermal-hero-ready');   /* CSS hides the plain background */
    if (P.hint && !reduced.matches) hintTimer = setTimeout(startHint, P.hintDelay * 1000);
    raf = requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------- layout -- */
  function layout() {
    if (!ready) return;
    rect = backgroundRect(host, bw, bh);
    dpr = Math.min(devicePixelRatio || 1, 2);
    let w = Math.round(rect.w * dpr), h = Math.round(rect.h * dpr);
    const budget = 2.2e6;                       /* keep the fragment cost sane */
    if (w * h > budget) {
      const s = Math.sqrt(budget / (w * h));
      w = Math.round(w * s); h = Math.round(h * s);
    }
    canvas.width = w; canvas.height = h;
    canvas.style.left = rect.x + 'px';
    canvas.style.top = rect.y + 'px';
    canvas.style.width = rect.w + 'px';
    canvas.style.height = rect.h + 'px';
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U.uRes, rect.w, rect.h);
  }

  /* ------------------------------------------------------------ pointer -- */
  let tx = 0, ty = 0, cx = 0, cy = 0, target = 0, reveal = 0, active = false;
  let holdTimer = 0, hintTimer = 0, hint = null;

  const at = e => {
    const r = host.getBoundingClientRect();
    tx = e.clientX - r.left - rect.x;
    ty = e.clientY - r.top - rect.y;
  };
  const snap = e => { at(e); cx = tx; cy = ty; };

  function onEnter(e) { if (e.pointerType === 'touch' || !rect) return; snap(e); active = true; stopHint(); }
  function onMove(e)  {
    if (!rect) return;
    if (e.pointerType === 'touch') { if (active) at(e); return; }
    if (!active) { snap(e); active = true; stopHint(); return; }
    at(e);
  }
  function onLeave(e) { if (e.pointerType === 'touch') return; active = false; }
  function onDown(e) {
    if (e.pointerType !== 'touch' || !rect) return;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { snap(e); active = true; stopHint(); }, P.touchHoldMs);
  }
  function onUp(e) { if (e.pointerType === 'touch') { clearTimeout(holdTimer); active = false; } }
  function onBlur() { active = false; }

  host.addEventListener('pointerenter', onEnter);
  host.addEventListener('pointermove', onMove, { passive: true });
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('pointerdown', onDown, { passive: true });
  host.addEventListener('pointerup', onUp);
  host.addEventListener('pointercancel', onUp);
  addEventListener('blur', onBlur);

  /* --------------------------------------------------- the hint, once -- */
  function startHint() { hint = { t: 0 }; }
  function stopHint() { clearTimeout(hintTimer); hint = null; }

  /* ---------------------------------------------------------------- loop -- */
  /* The hero is at the top of a long page. Once the visitor has scrolled past
     it there is nothing to draw, so the loop idles rather than burning a GPU
     frame every 16ms behind the fold. Same when the tab is hidden. */
  let inView = true, tabVisible = true, onscreen = true;
  function wake() {
    const was = onscreen;
    onscreen = inView && tabVisible;
    if (!onscreen) { active = false; }
    /* drop the accumulated clock so the first frame back does not jump */
    if (!was && onscreen) last = 0;
  }
  const io = ('IntersectionObserver' in window)
    ? new IntersectionObserver(es => { inView = es[es.length - 1].isIntersecting; wake(); },
                               { threshold: 0 })
    : null;
  if (io) io.observe(host);
  const onVis = () => { tabVisible = !document.hidden; wake(); };
  document.addEventListener('visibilitychange', onVis);

  let t = 0, atime = 0, sim = 9, last = 0;
  function loop(now) {
    if (destroyed) return;
    raf = requestAnimationFrame(loop);
    if (!ready || !onscreen) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (!reduced.matches) { sim += dt * P.flowSpeed; atime += dt; }

    if (hint) {
      hint.t += dt;
      const u = Math.min(hint.t / P.hintDuration, 1);
      const e = u < .5 ? 4*u*u*u : 1 - Math.pow(-2*u + 2, 3) / 2;
      cx = tx = rect.w * (.5 - P.hintTravel / 2 + P.hintTravel * e);
      cy = ty = rect.h * (.46 + .06 * Math.sin(e * Math.PI));
      target = u < .86 ? P.hintStrength : 0;
      if (u >= 1) hint = null;
    } else {
      target = active ? 1 : 0;
    }

    const a = (reduced.matches || P.smoothing === 0) ? 1 : 1 - 0.95 * (P.smoothing / 100);
    cx += (tx - cx) * a; cy += (ty - cy) * a;
    const step = reduced.matches ? 1 : dt / ((target > reveal ? P.fadeIn : P.fadeOut) / 1000);
    reveal += Math.max(-1, Math.min(1, target - reveal)) * Math.min(step, 1);
    reveal = Math.max(0, Math.min(1, reveal));

    const s = rect.w / bw;
    gl.uniform2f(U.uMouse, cx / s, bh - cy / s);
    gl.uniform1f(U.uRadius, (P.diameter / 2) / s);
    gl.uniform1f(U.uFeather, Math.min(P.feather, P.diameter / 2 - 1) / s);
    gl.uniform1f(U.uReveal, reveal);
    gl.uniform1f(U.uTime, sim);
    gl.uniform1f(U.uATime, atime);
    gl.uniform1f(U.uBreeze, reduced.matches ? 0 : P.breeze);
    gl.uniform1f(U.uGust, P.gusts);
    gl.uniform1f(U.uFlutter, P.edgeFlutter);
    gl.uniform1f(U.uGrain, P.grain);
    gl.uniform1f(U.uFlex, P.flex);
    gl.uniform1f(U.uSway, P.hangBias);
    gl.uniform1f(U.uGuard, P.ecoGuard);
    gl.uniform1f(U.uFlower, P.flowerGuard);
    gl.uniform1f(U.uHeat, P.heat);
    gl.uniform1f(U.uDir, P.directionality);
    gl.uniform1f(U.uDensity, P.density);
    gl.uniform1f(U.uWidth, P.width);
    gl.uniform1f(U.uPulse, P.pulse);
    gl.uniform1f(U.uTurb, P.turbulence);
    gl.uniform1f(U.uTrail, P.trail);
    gl.uniform1f(U.uBranch, P.branching);
    gl.uniform1f(U.uEco, P.ecoCoupling);
    gl.uniform1f(U.uHalo, P.halo);
    gl.uniform1f(U.uRead, P.readability);
    gl.uniform1f(U.uExposure, P.exposure);
    gl.uniform1f(U.uBaseGamma, P.baseGamma);
    gl.uniform1f(U.uSat, P.saturation);
    gl.uniform1f(U.uForm, P.shadows);
    const buf = new Float32Array(48 * 3);
    for (let i = 0; i < Math.min(marks.length, 48); i++) {
      buf[i*3] = marks[i][0]; buf[i*3+1] = marks[i][1]; buf[i*3+2] = marks[i][2];
    }
    gl.uniform3fv(U.uMarks, buf);
    gl.uniform1f(U.uMarkCount, Math.min(marks.length, 48));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /* ------------------------------------------------------------- resize -- */
  const ro = ('ResizeObserver' in window) ? new ResizeObserver(layout) : null;
  if (ro) ro.observe(host); else addEventListener('resize', layout);
  const mqs = sources.filter(s => s.media).map(s => matchMedia(s.media));
  const onMq = () => { ready = false; host.classList.remove('thermal-hero-ready'); boot(); };
  mqs.forEach(m => m.addEventListener('change', onMq));

  boot();

  return {
    get params() { return P; },
    set(k, v) { P[k] = v; },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      clearTimeout(holdTimer); clearTimeout(hintTimer);
      if (ro) ro.disconnect(); else removeEventListener('resize', layout);
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      mqs.forEach(m => m.removeEventListener('change', onMq));
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointerup', onUp);
      host.removeEventListener('pointercancel', onUp);
      removeEventListener('blur', onBlur);
      host.classList.remove('thermal-hero-ready');
      canvas.remove();
    }
  };
}
