"use client";

import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { HERO_MEDIA } from "@/lib/presswork";

export interface RisographMetrics {
  offX: number;
  offY: number;
  lensX: number;
  lensY: number;
  lensR: number;
  mode: number;
  rough: number;
}

export interface RisographHandle {
  hold: (x: number | null, y?: number) => void;
  setScroll: (scrollProgress: number) => void;
}

interface RisographStageProps {
  paperColor: string;
  inkAColor: string;
  inkBColor: string;
  onReady?: () => void;
  onWebGLUnsupported?: () => void;
  onGeometry?: (geom: { imgW: number; imgH: number; left: number; top: number }) => void;
  onPass?: () => void;
  onFrame?: (metrics: RisographMetrics) => void;
}

function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const VERT_SRC = `#version 300 es
in vec2 p;
out vec2 vUv;
void main() {
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0., 1.);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uA;
uniform vec2 uRes, uVid, uFocus, uPtr, uOff, uPassD, uPaperA, uPaperB;
uniform float uZoom, uTime, uDpr, uLensR, uLens, uOFill, uMode, uRough, uScroll, uPassX, uBurst, uSeed, uInkK;
uniform vec3 uPaper, uInkA, uInkB;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(hash(i), hash(i + vec2(1, 0)), f.x),
    mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x),
    f.y
  );
}

vec3 raw(vec2 uv, float lod) {
  vec2 c = vec2(clamp(uv.x, 0., 1.), clamp(uv.y, 0., 1.));
  return textureLod(uA, c, lod).rgb;
}

float inside(vec2 uv) {
  return step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
}

// Ink coverage: paper #EAE5DC has r ~ 0.918, deep ink has r ~ 0.09.
float densL(vec2 uv, float lod) {
  float d = clamp((0.885 - raw(uv, lod).r) / 0.72, 0., 1.) * inside(uv);
  return d;
}

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float screenDot(vec2 fc, float d, float cell, float ang) {
  vec2 g = (rot(ang) * fc) / cell;
  vec2 f = fract(g) - .5;
  float r = sqrt(clamp(d, 0., 1.)) * .6;
  float aa = 1.1 / cell;
  return smoothstep(r + aa, r - aa, length(f));
}

float screenLine(vec2 fc, float d, float cell, float ang) {
  vec2 g = (rot(ang) * fc) / cell;
  float f = abs(fract(g.y) - .5);
  float w = clamp(d, 0., 1.) * .5;
  float aa = 1.1 / cell;
  return smoothstep(w + aa, w - aa, f);
}

vec2 loupeMode(int k, vec2 fc, vec2 uvB, vec2 uvO, float cell, float dpr) {
  float dA = densL(uvB, 2.2), dO = densL(uvO, 2.2) * .9;
  if (k == 0) return vec2(screenDot(fc, dA, cell, .2618), screenDot(fc, dO, cell, 1.309));
  if (k == 1) return vec2(screenLine(fc, dA, cell * .72, .7854), screenLine(fc, dO, cell * .72, -.2618));
  if (k == 2) {
    float g = (1.25 + 1.4 * uRough) * dpr;
    vec2 id = floor(fc / g);
    float nA = hash(id + uSeed), nO = hash(id + 17.3 + uSeed);
    return vec2(smoothstep(nA - .05, nA + .05, pow(dA, 1.15)), smoothstep(nO - .05, nO + .05, dO * .85));
  }
  float big = cell * 1.85;
  float dO2 = densL(uvO + vec2(-.011, .008), 2.4) * .9;
  return vec2(screenDot(fc, dA, big, .2618), screenDot(fc + vec2(big * .38, -big * .22), dO2, big, .2618));
}

void main() {
  float ar = uRes.x / uRes.y, vr = uVid.x / uVid.y;
  vec2 s = ar > vr ? vec2(1., vr / ar) : vec2(ar / vr, 1.);
  vec2 uv = (vUv - .5) * s / uZoom + uFocus;
  vec2 fc = vUv * uRes;
  float dpr = uDpr;

  // Scroll scrubs rotation, zoom, and plate separation symmetrically.
  vec2 rel = (uv - uFocus) * vec2(vr, 1.);
  rel = rot(-uScroll * .12) * rel / (1. + uScroll * .16);
  uv = uFocus + rel / vec2(vr, 1.);
  vec2 sep = vec2(0., .07 * uScroll);

  // Subtle living breath on lower cloak & background mist when idle
  float windMask = smoothstep(.42, .05, uv.y);
  uv.x += sin(uTime * 1.15 + uv.y * 9.0) * 0.0022 * windMask;

  // Roller sweep across sheet
  float sw = vUv.x + (vUv.y - .5) * .14;
  float swept = smoothstep(uPassX + .012, uPassX - .012, sw);
  float behind = max(0., uPassX - sw);
  float wet = (uPassX > -.5 && uPassX < 1.6) ? exp(-behind * 7.) * swept : 0.;
  float band = (uPassX > -.5 && uPassX < 1.6) ? exp(-pow((sw - uPassX) / .016, 2.)) : 0.;

  vec2 uvB = uv - sep;
  vec2 uvO = uv - uOff - uPassD * swept + sep;

  vec2 q = (vUv - (uPtr * .5 + .5)) * uRes;
  float dd = length(q) / min(uRes.x, uRes.y);
  float L = smoothstep(uLensR, uLensR - .012, dd) * uLens;

  float inkK = uInkK * (1. + .22 * wet);
  float dB = densL(uvB, 0.) * inkK;
  float cA = screenDot(fc, smoothstep(.08, .92, dB), 4.6 * dpr, .2618);
  cA = max(cA, smoothstep(.62, .96, dB));

  float sil = smoothstep(.08, .38, densL(uvO, 3.0));
  float tone = densL(uvO, 2.0);
  float cO = screenDot(fc, uOFill * (.4 + .6 * tone) * inkK, 5.4 * dpr, 1.309) * sil;
  float fringe = sil * (1. - smoothstep(.08, .5, densL(uvB, 2.0)));
  cO = max(cO, fringe * .9);

  if (L > .001) {
    float cell = 11. * dpr * (1. + .85 * uRough);
    vec2 j = (vec2(vnoise(fc / (5. * dpr)), vnoise(fc / (5. * dpr) + 7.)) - .5) * uRough * .006;
    float m = mod(uMode, 4.);
    int k0 = int(floor(m));
    int k1 = int(mod(floor(m) + 1., 4.));
    float f = fract(m);
    vec2 a0 = loupeMode(k0, fc, uvB + j, uvO - j, cell, dpr);
    vec2 lp = a0;
    if (f > .001) {
      vec2 a1 = loupeMode(k1, fc, uvB + j, uvO - j, cell, dpr);
      float n = vnoise(fc / (16. * dpr) + uSeed);
      float wipe = smoothstep(n - .1, n + .1, f * 1.24 - .12);
      lp = mix(a0, a1, wipe);
    }
    lp *= inkK;
    cA = mix(cA, lp.x, L);
    cO = mix(cO, lp.y, L);
  }

  float mott = .86 + .14 * vnoise(fc / (2.2 * dpr));
  float speck = 1. - .55 * smoothstep(.93, .99, hash(floor(fc / (1.2 * dpr))));
  cA *= mott * speck;
  cO *= (.9 + .1 * vnoise(fc / (2.8 * dpr) + 9.)) * speck;

  vec2 pf = fc - mix(uPaperA, uPaperB, swept) * dpr;
  vec3 col = uPaper * (1. - .05 * vnoise(pf / (46. * dpr)) - .03 * vnoise(pf / (7. * dpr)));
  vec2 pc = pf / (34. * dpr);
  vec2 id = floor(pc);
  float hh = hash(id);
  if (hh > .78) {
    vec2 ctr = vec2(.2 + .6 * hash(id + 7.), .2 + .6 * hash(id + 13.));
    float a = hash(id + 3.) * 6.2832;
    vec2 d = fract(pc) - ctr;
    vec2 dir = vec2(cos(a), sin(a));
    float t = clamp(dot(d, dir), -.14, .14);
    float dist = length(d - dir * t);
    col *= 1. - .22 * smoothstep(.012, .0, dist) * (.5 + .5 * hash(id + 21.));
  }

  // Two-ink overprint (multiply)
  col *= mix(vec3(1.), uInkA, clamp(cA, 0., 1.));
  col *= mix(vec3(1.), uInkB, clamp(cO, 0., 1.));

  if (uBurst > .01) {
    vec2 sc = fc / (3. * dpr);
    vec2 sid = floor(sc);
    float h1 = hash(sid + uSeed * 3.1);
    float near = exp(-abs(sw - uPassX) * 5.) * step(sw, uPassX + .02);
    float th = 1. - .012 * uBurst * near;
    if (h1 > th) {
      float rr = .18 + .3 * hash(sid + 5.);
      float dot1 = smoothstep(rr, rr - .08, length(fract(sc) - .5));
      vec3 ink = hash(sid + 9.) > .55 ? uInkB : uInkA;
      col *= mix(vec3(1.), ink, dot1 * .9);
    }
  }

  col *= 1. - .085 * band;
  col += .035 * exp(-pow((sw - uPassX - .02) / .006, 2.)) * step(-.5, uPassX);

  float ring = smoothstep(uLensR + .003, uLensR, dd) - smoothstep(uLensR, uLensR - .003, dd);
  col = mix(col, uInkB * .9, clamp(ring * uLens * 1.6, 0., 1.));

  vec2 dv = vUv - .5;
  col *= 1. - .07 * smoothstep(.35, .95, length(dv * vec2(1., 1.2)));
  col += (hash(fc / (dpr * .9) + floor(uTime * 8.) * 3.1) - .5) * .028;

  o = vec4(col, 1.);
}`;

function computeView(width: number, height: number) {
  const copy = document.querySelector(".hero-copy");
  const copyRect = copy?.getBoundingClientRect();
  const heroRect = copy?.closest(".hero")?.getBoundingClientRect();
  const copyW = copyRect && heroRect ? copyRect.right - copyRect.left : width * 0.45;

  if (width < 700) {
    const pad = 0.2 * Math.min(width, height);
    const copyH = copyRect && heroRect ? copyRect.bottom - copyRect.top : height * 0.7;
    const minY = Math.min(height - pad * 0.7, copyH + pad * 0.35);
    return {
      tx: 0.62,
      ty: 0.86,
      headPx: width * 1.18,
      lensR: 0.2,
      wander: { x0: pad * 0.7, x1: width - pad * 0.4, y0: minY, y1: Math.max(minY, height - pad * 0.6) },
    };
  }
  if (width / height < 1.15) {
    const pad = 0.17 * Math.min(width, height);
    return {
      tx: 0.64,
      ty: 0.64,
      headPx: width * 1.02,
      lensR: 0.17,
      wander: { x0: width * 0.35, x1: width - pad * 0.5, y0: height * 0.3, y1: height - pad * 0.6 },
    };
  }
  const headPx = Math.min(width * 0.66, height * 1.02);
  const lensR = 0.16;
  const px = lensR * Math.min(width, height);
  return {
    tx: 0.72,
    ty: 0.61,
    headPx,
    lensR,
    wander: { x0: Math.min(width * 0.58, copyW + px * 0.55), x1: width - px * 0.45, y0: px + 70, y1: height - px * 0.5 },
  };
}

export const RisographStage = forwardRef<RisographHandle, RisographStageProps>(function RisographStage(
  { paperColor, inkAColor, inkBColor, onReady, onWebGLUnsupported, onGeometry, onPass, onFrame },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const holdRef = useRef<{ x: number; y: number } | null>(null);
  const holdStartRef = useRef(0);
  const scrollRef = useRef(0);
  const colorsRef = useRef({
    paper: hexToVec3(paperColor),
    inkA: hexToVec3(inkAColor),
    inkB: hexToVec3(inkBColor),
  });

  const callbacksRef = useRef({ onReady, onWebGLUnsupported, onGeometry, onPass, onFrame });
  callbacksRef.current = { onReady, onWebGLUnsupported, onGeometry, onPass, onFrame };

  useEffect(() => {
    colorsRef.current = {
      paper: hexToVec3(paperColor),
      inkA: hexToVec3(inkAColor),
      inkB: hexToVec3(inkBColor),
    };
  }, [paperColor, inkAColor, inkBColor]);

  useImperativeHandle(ref, () => ({
    hold(x, y = 0) {
      holdRef.current = x === null ? null : { x, y };
      holdStartRef.current = performance.now();
    },
    setScroll(scrollProgress) {
      scrollRef.current = scrollProgress;
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) {
      canvas.style.display = "none";
      callbacksRef.current.onWebGLUnsupported?.();
      return;
    }

    const compileShader = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) throw new Error("Shader alloc failed");
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(sh) || "Shader compile error");
      }
      return sh;
    };

    const program = gl.createProgram();
    if (!program) return;
    const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const locP = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(locP);
    gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    const uLoc = (name: string) => uniforms[name] ?? (uniforms[name] = gl.getUniformLocation(program, name));

    const texA = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texA);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([234, 229, 220, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(uLoc("uA"), 0);

    let imageLoaded = false;
    const img = new Image();
    img.crossOrigin = "anonymous";

    let dpr = 1;
    let maxDpr = Math.min(window.devicePixelRatio || 1, 2);
    let geom: {
      imgW: number;
      imgH: number;
      left: number;
      top: number;
      w: number;
      h: number;
      subject: { x: number; y: number; r: number };
    } | null = null;
    let wander = { x0: 0, x1: 1, y0: 0, y1: 1 };
    let zoom = 1;
    let focus: [number, number] = [0.5, 0.5];
    let lensR = 0.17;
    const cal = { cx: 0.67, cyUp: 0.52, headH: 0.96 };

    const updateSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const rect = canvas.getBoundingClientRect();
      const cw = Math.max(2, Math.round(rect.width * dpr));
      const ch = Math.max(2, Math.round(rect.height * dpr));
      canvas.width = cw;
      canvas.height = ch;
      gl.viewport(0, 0, cw, ch);

      const w = rect.width || 1;
      const h = rect.height || 1;
      const v = computeView(w, h);
      lensR = v.lensR;
      const vw = img.naturalWidth || 1920;
      const vh = img.naturalHeight || 1080;
      const vr = vw / vh;
      const ar = w / h;
      const s = ar > vr ? [1, vr / ar] : [ar / vr, 1];
      zoom = ((v.headPx / cal.headH) * s[1]) / h;
      focus = [cal.cx - ((v.tx - 0.5) * s[0]) / zoom, cal.cyUp - ((1 - v.ty - 0.5) * s[1]) / zoom];
      const imgW = (w * zoom) / s[0];
      const imgH = (h * zoom) / s[1];
      geom = {
        imgW,
        imgH,
        left: 0.5 * w - focus[0] * imgW,
        top: 0.5 * h - (1 - focus[1]) * imgH,
        w,
        h,
        subject: { x: v.tx * w, y: v.ty * h, r: v.headPx / 2 },
      };
      const rPx = lensR * Math.min(w, h);
      wander = v.wander ?? { x0: rPx, x1: w - rPx, y0: rPx, y1: h - rPx };
      callbacksRef.current.onGeometry?.({ imgW, imgH, left: geom.left, top: geom.top });
    };

    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texA);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      imageLoaded = true;
      updateSize();
    };
    img.src = HERO_MEDIA.image;

    const ro = new ResizeObserver(updateSize);
    ro.observe(canvas);
    updateSize();

    const parent = canvas.parentElement || canvas;
    let lastPtrTs = -1e9;
    let lensX = 0;
    let lensY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let lensInit = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ptrX = e.clientX - rect.left;
      ptrY = e.clientY - rect.top;
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        lastPtrTs = performance.now();
      }
    };
    parent.addEventListener("pointermove", onPointerMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    const rest: { x: number; y: number } = { x: HERO_MEDIA.restOffset[0], y: HERO_MEDIA.restOffset[1] };
    const off: { x: number; y: number } = { x: rest.x, y: rest.y };
    let vx = 0;
    let vy = 0;
    let slowFrames = 0;
    let modeAcc = 0;
    let rough = 0;
    let idleWeight = 0;

    const passDur = 1.5;
    let nextPass = reducedMotion ? Number.POSITIVE_INFINITY : 3.2;
    let passT = -1;
    let burst = 0;
    let seed = 1;
    const passDelta = { x: 0, y: 0 };
    const paperA = { x: 0, y: 0 };
    const paperB = { x: 0, y: 0 };

    let rafId = 0;
    let prevTs = performance.now();
    const startTs = prevTs;
    let disposed = false;
    let readySent = false;

    const tick = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);

      const now = performance.now();
      const dt = Math.max(0, Math.min(0.05, (now - prevTs) / 1000));
      prevTs = now;
      if (!visible || document.hidden) return;

      const elapsed = (now - startTs) / 1000;
      const userActive = now - lastPtrTs < 2600;
      idleWeight += ((userActive ? 0 : 1) - idleWeight) * (1 - Math.exp(-dt * 1.2));

      let targetX = 0;
      let targetY = 0;
      if (userActive) {
        targetX = ptrX;
        targetY = ptrY;
      } else if (geom) {
        const sub = geom.subject;
        const amp = reducedMotion ? 0 : 1;
        targetX = sub.x + sub.r * (0.45 * Math.sin(elapsed * 0.31) + 0.2 * Math.sin(elapsed * 0.83 + 2.1)) * amp - sub.r * 0.1;
        targetY = sub.y + sub.r * (0.36 * Math.sin(elapsed * 0.47 + 1.3) + 0.15 * Math.sin(elapsed * 1.13)) * amp - sub.r * 0.12;
        targetX = Math.max(wander.x0, Math.min(wander.x1, targetX));
        targetY = Math.max(wander.y0, Math.min(wander.y1, targetY));
      }

      if (!lensInit && geom) {
        lensX = targetX;
        lensY = targetY;
        lensInit = true;
      }

      const follow = 1 - Math.exp(-(userActive ? 14 : 2.4) * dt);
      const prevLX = lensX;
      const prevLY = lensY;
      lensX += (targetX - lensX) * follow;
      lensY += (targetY - lensY) * follow;

      const moved = Math.hypot(lensX - prevLX, lensY - prevLY);
      const speed = dt > 0 ? moved / dt : 0;
      const roughTarget = Math.min(1, Math.max(0, (speed - 350) / 1900));
      rough += (roughTarget - rough) * (1 - Math.exp(-dt * (roughTarget > rough ? 10 : 1.6)));

      if (!reducedMotion || userActive) {
        modeAcc += moved / 600 + (reducedMotion ? 0 : dt * 0.045);
      }
      const mFloor = Math.floor(modeAcc);
      const mFrac = modeAcc - mFloor;
      const smoothFrac = (() => {
        const t = Math.max(0, (mFrac - 0.72) / 0.28);
        return t * t * (3 - 2 * t);
      })();
      const modeVal = mFloor + smoothFrac;

      if (elapsed > nextPass && passT < 0) {
        passT = 0;
        seed = 1 + Math.random() * 40;
        const nextOffX = HERO_MEDIA.restOffset[0] + (Math.random() - 0.5) * 0.006;
        const nextOffY = HERO_MEDIA.restOffset[1] + (Math.random() - 0.5) * 0.004;
        passDelta.x = nextOffX - rest.x;
        passDelta.y = nextOffY - rest.y;
        paperB.x = paperA.x + (Math.random() - 0.5) * 3;
        paperB.y = paperA.y + (Math.random() - 0.5) * 2;
        burst = 1;
        callbacksRef.current.onPass?.();
      }

      let passX = -1;
      if (passT >= 0) {
        passT += dt;
        const p = Math.min(1, passT / passDur);
        passX = -0.12 + (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2) * 1.52;
        if (p >= 1) {
          rest.x += passDelta.x;
          rest.y += passDelta.y;
          off.x += passDelta.x;
          off.y += passDelta.y;
          passDelta.x = passDelta.y = 0;
          paperA.x = paperB.x;
          paperA.y = paperB.y;
          passT = -1;
          passX = -1;
          nextPass = elapsed + 6 + Math.random() * 2;
        }
      } else {
        burst = Math.max(0, burst - dt * 1.4);
      }

      let targetOffX: number = rest.x;
      let targetOffY: number = rest.y;
      if (!reducedMotion) {
        const sway = 1 + idleWeight * 1.8;
        targetOffX += (Math.sin(elapsed * 0.9) * 0.0016 + Math.sin(elapsed * 0.23 + 0.5) * 0.0012 * idleWeight) * sway;
        targetOffY += (Math.sin(elapsed * 0.7 + 1.1) * 0.0011 + Math.sin(elapsed * 0.19) * 0.0009 * idleWeight) * sway;
      }
      if (holdRef.current && now - holdStartRef.current >= 0) {
        targetOffX = holdRef.current.x;
        targetOffY = holdRef.current.y;
      }

      const k = 90;
      const damp = holdRef.current ? 16 : 7.5;
      const subDt = dt / 4;
      for (let s = 0; s < 4; s++) {
        vx += ((targetOffX - off.x) * k - vx * damp) * subDt;
        vy += ((targetOffY - off.y) * k - vy * damp) * subDt;
        off.x += vx * subDt;
        off.y += vy * subDt;
      }
      if (!isFinite(off.x) || !isFinite(off.y)) {
        off.x = targetOffX;
        off.y = targetOffY;
        vx = vy = 0;
      }

      const inkK = reducedMotion ? 1 : 1 + (0.07 * Math.sin(elapsed * 1.15) - 0.02) * idleWeight;

      if (imageLoaded) {
        const rect = canvas.getBoundingClientRect();
        const cw = rect.width || 1;
        const ch = rect.height || 1;

        gl.uniform2f(uLoc("uRes"), canvas.width, canvas.height);
        gl.uniform2f(uLoc("uVid"), img.naturalWidth || 1920, img.naturalHeight || 1080);
        gl.uniform2f(uLoc("uFocus"), focus[0], focus[1]);
        gl.uniform2f(uLoc("uPtr"), (lensX / cw) * 2 - 1, -((lensY / ch) * 2 - 1));
        gl.uniform2f(uLoc("uOff"), off.x, off.y);
        gl.uniform2f(uLoc("uPassD"), passDelta.x, passDelta.y);
        gl.uniform2f(uLoc("uPaperA"), paperA.x, -paperA.y);
        gl.uniform2f(uLoc("uPaperB"), paperB.x, -paperB.y);
        gl.uniform1f(uLoc("uZoom"), zoom);
        gl.uniform1f(uLoc("uTime"), reducedMotion ? 0 : elapsed);
        gl.uniform1f(uLoc("uDpr"), dpr);
        gl.uniform1f(uLoc("uLensR"), lensR);
        gl.uniform1f(uLoc("uLens"), 1);
        gl.uniform1f(uLoc("uOFill"), HERO_MEDIA.orangeFill);
        gl.uniform1f(uLoc("uMode"), modeVal);
        gl.uniform1f(uLoc("uRough"), rough);
        gl.uniform1f(uLoc("uScroll"), reducedMotion ? scrollRef.current * 0.4 : scrollRef.current);
        gl.uniform1f(uLoc("uPassX"), passX);
        gl.uniform1f(uLoc("uBurst"), burst);
        gl.uniform1f(uLoc("uSeed"), seed);
        gl.uniform1f(uLoc("uInkK"), inkK);
        gl.uniform3fv(uLoc("uPaper"), colorsRef.current.paper);
        gl.uniform3fv(uLoc("uInkA"), colorsRef.current.inkA);
        gl.uniform3fv(uLoc("uInkB"), colorsRef.current.inkB);

        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (!readySent) {
          readySent = true;
          canvas.dataset.ready = "1";
          callbacksRef.current.onReady?.();
        }
      }

      callbacksRef.current.onFrame?.({
        offX: off.x,
        offY: off.y,
        lensX,
        lensY,
        lensR: lensR * Math.min(geom?.w || 1, geom?.h || 1),
        mode: modeVal,
        rough,
      });

      if (dt > 0.034) slowFrames++;
      else slowFrames = Math.max(0, slowFrames - 2);
      if (slowFrames > 50 && maxDpr > 1) {
        maxDpr = Math.max(1, maxDpr - 0.5);
        slowFrames = 0;
        updateSize();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="stage" aria-hidden="true" />;
});
