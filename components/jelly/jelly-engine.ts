/* ============================================================================
   jelly-engine.ts — "wiggly jelly" full-screen strip transition engine
   ----------------------------------------------------------------------------
   WHAT IT DOES
   A stack of diagonal gel bands sweeps across the screen and covers it:
   half of the bands slide in from the left edge, the other half from the
   right edge. Once the screen is fully covered your `onCovered` callback
   fires (swap pages / themes here — nobody can see it). After a short
   dwell every band KEEPS ITS MOMENTUM and flies out in the SAME direction
   it came from, at the SAME velocity — the left half exits right, the
   right half exits left, like a jelly train that never stops.

   HOW IT WORKS
   - Pure Canvas 2D — no WebGL, no dependencies, 60 fps with 12-16 bands.
   - The context is rotated by `angle`, so bands are long diagonal strips
     sliding along their own axis; each band is longer than the screen, so
     its wavy leading edge sweeps across like a travelling front.
   - Every boundary between two bands is ONE shared wavy curve (sum of
     three drifting sine waves). Adjacent bands reuse the same curve, so
     they jiggle independently yet can never open a gap between them.
   - Jiggle energy is physical: each band tracks its own velocity and
     landing time. Fast motion and the landing impact pump extra amplitude
     into the shared boundaries, which decays exponentially — that is the
     jelly wobble you see after a strip slams into place.
   - Gel look: per-band vertical gradient (light top -> saturated core ->
     deep bottom), a glass-edge highlight on the top boundary, an inner
     shade near the bottom boundary, and bubbles drifting inside each band
     (clipped to the band, so they never spill).
   - Timing: entry uses a "glide" ease (soft launch -> cruise -> soft
     landing, velocity ~0 when it docks); exit uses u^1.75 — the band
     accelerates and leaves the screen at full speed, never slowing down.
     `exitSpeed` scales that leaving velocity against the entry cruise.

   Framework-agnostic: this file touches the DOM only through ONE <canvas>
   it creates on <body>. The React layer lives in JellyTransition.tsx.
   ========================================================================== */

/* ---------------------------------- types --------------------------------- */

export interface JellyOptions {
  /** number of gel bands stacked across the screen (default 13) */
  strips: number;
  /** tilt of the bands in degrees: 0 = horizontal bands, 28 = classic diagonal */
  angle: number;
  /** time for the slowest band to slide in and dock (ms) */
  enterMs: number;
  /** dwell time with the screen fully covered — your swap window (ms) */
  holdMs: number;
  /** leaving-velocity multiplier (1 = leaves as fast as it cruised in) */
  exitSpeed: number;
  /** delay between successive band launches inside one direction group (ms) */
  stagger: number;
  /** wobble amplitude multiplier (1 = default jelly) */
  wobble: number;
  /** drifting bubbles inside the gel */
  bubbles: boolean;
  /** band colors, cycled across the stack */
  palette: string[];
  /** z-index of the overlay canvas */
  zIndex: number;
  /** swallow pointer events while the jelly covers the screen */
  blockPointer: boolean;
}

export interface JellyPlayOptions {
  /** fired exactly once, while the jelly fully covers the screen */
  onCovered?: () => void;
  /** fired when the screen is fully revealed again */
  onDone?: () => void;
  /** optional promise to await while fully covered before firing onCovered and exiting */
  waitFor?: Promise<unknown>;
}

export const JELLY_PALETTES: Record<string, string[]> = {
  /* the reference artwork: red -> pink -> orange -> yellow -> green -> cyan -> blue -> violet -> magenta */
  rainbow: [
    "#ff4d5e", "#ff7a8a", "#ff9f43", "#ffd23f", "#69db7c",
    "#38d9a9", "#4dabf7", "#748ffc", "#b197fc", "#f783ac",
  ],
  candy: [
    "#ff8fab", "#ffb3c6", "#ffc8dd", "#bde0fe", "#a2d2ff",
    "#caffbf", "#fdffb6", "#ffd6ff", "#cdb4db", "#ffafcc",
  ],
  sunset: [
    "#9d4edd", "#e5383b", "#f3722c", "#f8961e", "#ffb703",
    "#ffd60a", "#ff5d8f", "#ef476f", "#ff7b54", "#ffc971",
  ],
  ocean: [
    "#90e0ef", "#0077b6", "#ade8f4", "#023e8a", "#48cae4",
    "#00b4d8", "#caf0f8", "#0096c7", "#61a5fa", "#89c2d9",
  ],
  neon: [
    "#ff006e", "#ffbe0b", "#3bf4a0", "#00e5ff", "#b5179e",
    "#fb5607", "#f9f871", "#4cc9f0", "#8aff80", "#f72585",
  ],
  mono: [
    "#f8f9fa", "#e9ecef", "#dee2e6", "#ced4da", "#adb5bd",
    "#6c757d", "#495057", "#343a40", "#212529", "#868e96",
  ],
};

export const DEFAULT_JELLY_OPTIONS: JellyOptions = {
  strips: 13,
  angle: 28,
  enterMs: 880,
  holdMs: 420,
  exitSpeed: 1.45,
  stagger: 46,
  wobble: 1,
  bubbles: true,
  palette: JELLY_PALETTES.rainbow,
  zIndex: 2147483000,
  blockPointer: true,
};

/* ------------------------------- small utils ------------------------------ */

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** amt > 0 mixes toward white, amt < 0 mixes toward black */
function mix(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex);
  const t = amt > 0 ? 255 : 0;
  const k = Math.abs(amt);
  const f = (c: number) => Math.round(c + (t - c) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

interface BandColors {
  /** very top: bright gel rim */
  rim: string;
  /** upper body */
  up: string;
  /** saturated core */
  core: string;
  /** deep bottom */
  deep: string;
}

const colorCache = new Map<string, BandColors>();
function bandColors(hex: string): BandColors {
  let c = colorCache.get(hex);
  if (!c) {
    c = {
      rim: mix(hex, 0.55),
      up: mix(hex, 0.14),
      core: mix(hex, 0),
      deep: mix(hex, -0.42),
    };
    colorCache.set(hex, c);
  }
  return c;
}

/* easings */
/** soft launch -> cruise -> soft landing (monotonic, slope in [0.18, 1.82]) */
const glideEase = (u: number) => u - 0.13 * Math.sin(Math.PI * 2 * u);
/** accelerates and leaves at full speed — never decelerates */
const launchEase = (u: number) => Math.pow(u, 1.75);

/* ------------------------------ band helpers ------------------------------ */

interface Bubble {
  u: number; // 0..1 along the band
  v: number; // 0..1 across the thickness
  r: number;
  ph: number;
  a: number; // alpha factor
}

interface Band {
  dir: 1 | -1;
  colorIdx: number;
  delayIn: number;
  delayOut: number;
  bubbles: Bubble[];
  x: number; // current leading x0 (local frame)
  v: number; // px per second (signed by motion direction of +x)
  tLand: number; // timestamp when it docked (Infinity until then)
}

/* ================================== engine ================================= */

export class JellyEngine {
  private opts: JellyOptions;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;

  private raf = 0;
  private playing = false;
  private pendingResolve: (() => void) | null = null;
  private playOpts: JellyPlayOptions = {};
  private listeners = new Set<() => void>();

  /* timeline (ms, relative to t0) */
  private t0 = 0;
  private lastNow = 0;
  private coveredAt = 0;
  private holdUntil = 0;
  private endTime = 0;
  private exitMs = 0;
  private maxDelayOut = 0;
  private coveredFired = false;
  private waitDone = true;
  private runId = 0;

  private bands: Band[] = [];
  private amps: number[] = [];

  /* rotated-frame geometry */
  private geo = {
    w: 0, h: 0, dpr: 1,
    angRad: 0,
    sxMin: 0, sxMax: 0,      // true screen extent along band axis
    xMin: 0, xMax: 0,        // with margins
    yMin: 0, yMax: 0,        // perpendicular extent with margins
    homeX: 0,
    L: 0,                    // band length (also entry/exit travel)
    T: 0,                    // band thickness
  };

  private onResize = () => {
    if (!this.canvas) return;
    this.computeGeometry();
    this.resizeCanvas();
  };

  constructor(options?: Partial<JellyOptions>) {
    this.opts = { ...DEFAULT_JELLY_OPTIONS, ...options };
  }

  /* ------------------------------ public API ----------------------------- */

  /** update persistent defaults (per-call options in play() override these) */
  setDefaults(patch: Partial<JellyOptions>) {
    Object.assign(this.opts, patch);
  }

  getOptions(): Readonly<JellyOptions> {
    return this.opts;
  }

  /** subscribe to isPlaying changes; returns unsubscribe */
  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  getIsPlaying(): boolean {
    return this.playing;
  }

  /**
   * Run one full jelly transition.
   * Resolves when the screen is fully revealed again.
   */
  play(opts?: JellyPlayOptions & Partial<JellyOptions>): Promise<void> {
    /* resolve a previous run so nobody awaits forever */
    this.pendingResolve?.();
    this.pendingResolve = null;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;

    if (opts) {
      const { onCovered, onDone, waitFor, ...patch } = opts;
      if (Object.keys(patch).length) Object.assign(this.opts, patch);
      this.playOpts = { onCovered, onDone, waitFor };
    } else {
      this.playOpts = {};
    }

    const runId = ++this.runId;
    if (this.prefersReducedMotion()) return this.playReduced(runId);

    this.ensureCanvas();
    this.computeGeometry();
    this.resizeCanvas();
    this.buildBands();

    const o = this.opts;
    const maxDelayIn = Math.max(...this.bands.map((b) => b.delayIn));
    const maxDelayOut = Math.max(...this.bands.map((b) => b.delayOut));
    this.maxDelayOut = maxDelayOut;
    this.exitMs = Math.round((1.75 * o.enterMs) / clamp(o.exitSpeed, 0.4, 3));
    this.coveredAt = maxDelayIn + o.enterMs;
    this.holdUntil = this.coveredAt + o.holdMs;
    this.endTime = this.holdUntil + maxDelayOut + this.exitMs;
    this.coveredFired = false;
    this.waitDone = !this.playOpts.waitFor;

    if (this.playOpts.waitFor) {
      Promise.resolve(this.playOpts.waitFor)
        .catch(() => {})
        .finally(() => {
          if (this.runId !== runId || !this.playing) return;
          this.waitDone = true;
          const elapsed = performance.now() - this.t0;
          if (elapsed >= this.coveredAt) {
            this.holdUntil = elapsed + Math.min(200, this.opts.holdMs);
            this.endTime = this.holdUntil + this.maxDelayOut + this.exitMs;
          }
        });
    }

    /* position bands at their pre-entry start */
    for (const b of this.bands) {
      b.x = b.dir === 1 ? this.geo.xMin - this.geo.L : this.geo.xMin + this.geo.L;
      b.v = 0;
      b.tLand = Infinity;
    }

    this.canvas!.style.display = "block";
    this.canvas!.style.pointerEvents = o.blockPointer ? "auto" : "none";
    this.canvas!.style.opacity = "1";

    this.t0 = performance.now();
    this.lastNow = this.t0;
    this.playing = true;
    this.emit();

    return new Promise<void>((resolve) => {
      this.pendingResolve = resolve;
      this.raf = requestAnimationFrame(this.frame);
    });
  }

  /** abort instantly and reveal the page */
  cancel() {
    this.runId++;
    this.waitDone = true;
    if (this.canvas) {
      this.canvas.style.display = "none";
      this.canvas.style.pointerEvents = "none";
    }
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.playing = false;
    this.emit();
    this.pendingResolve?.();
    this.pendingResolve = null;
  }

  destroy() {
    this.cancel();
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.onResize);
    }
    if (this.canvas) {
      this.canvas.remove();
      this.canvas = null;
      this.ctx = null;
    }
    this.listeners.clear();
  }

  /* ------------------------------ internals ------------------------------ */

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  private ensureCanvas() {
    if (this.canvas) return;
    const c = document.createElement("canvas");
    c.setAttribute("aria-hidden", "true");
    c.dataset.jellyTransition = "";
    Object.assign(c.style, {
      position: "fixed",
      inset: "0",
      width: "100vw",
      height: "100vh",
      display: "none",
      pointerEvents: "none",
      zIndex: String(this.opts.zIndex),
    } satisfies Partial<CSSStyleDeclaration>);
    document.body.appendChild(c);
    this.canvas = c;
    this.ctx = c.getContext("2d");
    window.addEventListener("resize", this.onResize);
  }

  private computeGeometry() {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const a = (clamp(this.opts.angle, -60, 60) * Math.PI) / 180;
    const sin = Math.sin(a), cos = Math.cos(a);
    const m = 48; // off-screen margin (>= max wobble amplitude)

    /* screen corners in the rotated (band) frame */
    const sxMin = -h * sin;
    const sxMax = w * cos;
    const syMin = 0;
    const syMax = w * sin + h * cos;

    const n = Math.max(4, Math.round(this.opts.strips));
    this.geo.w = w;
    this.geo.h = h;
    this.geo.angRad = a;
    this.geo.sxMin = sxMin;
    this.geo.sxMax = sxMax;
    this.geo.xMin = sxMin - m;
    this.geo.xMax = sxMax + m;
    this.geo.yMin = syMin - m;
    this.geo.yMax = syMax + m;
    this.geo.homeX = this.geo.xMin;
    this.geo.L = this.geo.xMax - this.geo.xMin;
    this.geo.T = (this.geo.yMax - this.geo.yMin) / n;
  }

  private resizeCanvas() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.geo.dpr = dpr;
    this.canvas.width = Math.round(this.geo.w * dpr);
    this.canvas.height = Math.round(this.geo.h * dpr);
  }

  /**
   * Bands stack bottom -> top. Even indices come from the LEFT (they will
   * exit right), odd indices from the RIGHT (they will exit left). Within a
   * group the launches cascade bottom->top for the left group and top->bottom
   * for the right group, so the two fronts sweep toward each other. Exit
   * keeps the same order (first in, first out) — the train never stops.
   */
  private buildBands() {
    const n = Math.max(4, Math.round(this.opts.strips));
    const o = this.opts;
    const bands: Band[] = [];

    for (let i = 0; i < n; i++) {
      const dir: 1 | -1 = i % 2 === 0 ? 1 : -1;
      const g = dir === 1 ? i / 2 : (n - 1 - i) / 2; // position inside group
      const delayIn = g * o.stagger + (dir === -1 ? o.stagger * 0.5 : 0);
      const delayOut = g * o.stagger * 0.7 + (dir === -1 ? o.stagger * 0.35 : 0);

      /* bubbles seeded per band, fixed in band space (they ride along) */
      const bubbles: Bubble[] = [];
      if (o.bubbles) {
        const count = 4 + Math.round(this.geo.T / 26);
        for (let k = 0; k < count; k++) {
          const r01 = Math.random();
          bubbles.push({
            u: 0.02 + Math.random() * 0.96,
            v: 0.15 + Math.random() * 0.7,
            r: 2 + r01 * r01 * 9 + this.geo.T * 0.008,
            ph: Math.random() * Math.PI * 2,
            a: 0.3 + Math.random() * 0.7,
          });
        }
      }

      bands.push({
        dir,
        colorIdx: i,
        delayIn,
        delayOut,
        bubbles,
        x: 0,
        v: 0,
        tLand: Infinity,
      });
    }
    this.bands = bands;
  }

  /** signed progress p: 0 = start side, 1 = docked, 2 = fully exited */
  private progressOf(b: Band, t: number): number {
    const o = this.opts;
    const enterEnd = b.delayIn + o.enterMs;
    const exitStart = this.holdUntil + b.delayOut;
    if (t < b.delayIn) return 0;
    if (t < enterEnd) return glideEase((t - b.delayIn) / o.enterMs);
    if (t < exitStart) return 1;
    if (t < exitStart + this.exitMs) return 1 + launchEase((t - exitStart) / this.exitMs);
    return 2;
  }

  private bandX(b: Band, t: number): number {
    const { homeX, L } = this.geo;
    return homeX + (this.progressOf(b, t) - 1) * b.dir * L;
  }

  /** wobble amplitude for boundary j (shared by bands j-1 and j) */
  private computeAmps(t: number) {
    const o = this.opts;
    const n = this.bands.length;
    const energy: number[] = [];
    for (const b of this.bands) {
      let e = Math.min(16, Math.abs(b.v) * 0.012);
      if (b.tLand !== Infinity) {
        const dt = t - b.tLand;
        if (dt < 650) e += 26 * Math.exp(-dt / 170); // landing jiggle
      }
      energy.push(e);
    }
    this.amps = [];
    for (let j = 0; j <= n; j++) {
      const idle = 4.5 + 1.5 * Math.sin(t * 0.0011 + j * 2.1);
      const e = Math.max(j > 0 ? energy[j - 1] : 0, j < n ? energy[j] : 0);
      this.amps.push(clamp(o.wobble * (idle + e), 0, 30));
    }
  }

  /** the shared wavy boundary curve for boundary j at local-x */
  private boundaryY(j: number, x: number, t: number): number {
    const { yMin, T } = this.geo;
    const amp = this.amps[j] ?? 0;
    return (
      yMin + j * T +
      amp * (0.9 * Math.sin(x * 0.0101 + t * 0.0021 + j * 2.39) +
             0.55 * Math.sin(x * 0.0242 - t * 0.0033 + j * 4.17) +
             0.30 * Math.sin(x * 0.0520 + t * 0.0047 + j * 1.31))
    );
  }

  private frame = (now: number) => {
    if (!this.playing || !this.ctx || !this.canvas) return;
    const t = now - this.t0;
    const ctx = this.ctx;
    const geo = this.geo;
    const o = this.opts;
    const n = this.bands.length;
    const dt = Math.max(1, now - this.lastNow);
    this.lastNow = now;

    /* update band kinematics */
    for (const b of this.bands) {
      const nx = this.bandX(b, t);
      b.v = ((nx - b.x) / dt) * 1000;
      b.x = nx;
      if (b.tLand === Infinity && t >= b.delayIn + o.enterMs) b.tLand = t;
    }
    this.computeAmps(t);

    if (!this.waitDone && t >= this.coveredAt) {
      this.holdUntil = t + 240;
      this.endTime = this.holdUntil + this.maxDelayOut + this.exitMs;
    }

    /* the swap moment — screen is fully covered */
    if (!this.coveredFired && t >= this.coveredAt && this.waitDone) {
      this.coveredFired = true;
      try {
        this.playOpts.onCovered?.();
      } catch (err) {
        console.error("[jelly] onCovered callback failed:", err);
      }
    }

    /* ------------------------------- draw ------------------------------- */
    ctx.setTransform(geo.dpr, 0, 0, geo.dpr, 0, 0);
    ctx.clearRect(0, 0, geo.w, geo.h);
    ctx.save();
    ctx.rotate(-geo.angRad);

    const step = 18;
    const skipLo = geo.sxMin - 40; // band fully left  of screen if x + L < skipLo
    const skipHi = geo.sxMax + 40; // band fully right of screen if x     > skipHi

    for (let i = 0; i < n; i++) {
      const b = this.bands[i];
      if (b.x + geo.L < skipLo || b.x > skipHi) continue;

      const x0 = b.x;
      const count = Math.ceil(geo.L / step) + 1;
      const xs: number[] = new Array(count);
      const top: number[] = new Array(count);
      const bot: number[] = new Array(count);
      for (let k = 0; k < count; k++) {
        const x = k === count - 1 ? x0 + geo.L : x0 + k * step;
        xs[k] = x;
        top[k] = this.boundaryY(i, x, t);
        bot[k] = this.boundaryY(i + 1, x, t);
      }

      /* band body — top edge down to bottom edge (tiny overlap hides AA seams) */
      ctx.beginPath();
      ctx.moveTo(xs[0], top[0]);
      for (let k = 1; k < count; k++) ctx.lineTo(xs[k], top[k]);
      for (let k = count - 1; k >= 0; k--) ctx.lineTo(xs[k], bot[k] + 1.6);
      ctx.closePath();

      const cols = bandColors(o.palette[b.colorIdx % o.palette.length]);
      const g = ctx.createLinearGradient(0, geo.yMin + i * geo.T, 0, geo.yMin + (i + 1) * geo.T);
      g.addColorStop(0, cols.rim);
      g.addColorStop(0.16, cols.up);
      g.addColorStop(0.55, cols.core);
      g.addColorStop(1, cols.deep);
      ctx.fillStyle = g;
      ctx.fill();

      /* inner details, clipped to the band */
      ctx.save();
      ctx.clip();

      /* glass ribbon under the top edge */
      ctx.beginPath();
      ctx.moveTo(xs[0], top[0]);
      for (let k = 1; k < count; k++) ctx.lineTo(xs[k], top[k]);
      for (let k = count - 1; k >= 0; k--) ctx.lineTo(xs[k], top[k] + geo.T * 0.14);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.20)";
      ctx.fill();

      /* soft shade above the bottom edge */
      ctx.beginPath();
      ctx.moveTo(xs[0], bot[0] - geo.T * 0.12);
      for (let k = 1; k < count; k++) ctx.lineTo(xs[k], bot[k] - geo.T * 0.12);
      for (let k = count - 1; k >= 0; k--) ctx.lineTo(xs[k], bot[k]);
      ctx.closePath();
      ctx.fillStyle = "rgba(18,6,30,0.10)";
      ctx.fill();

      /* bubbles drifting in band space */
      for (const bb of b.bubbles) {
        const bx = x0 + bb.u * geo.L;
        if (bx < geo.sxMin - 20 || bx > geo.sxMax + 20) continue;
        const yTop = this.boundaryY(i, bx, t);
        const yBot = this.boundaryY(i + 1, bx, t);
        const by = yTop + (yBot - yTop) * bb.v + Math.sin(t * 0.0016 + bb.ph) * geo.T * 0.02;
        ctx.beginPath();
        ctx.arc(bx, by, bb.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${(0.10 * bb.a).toFixed(3)})`;
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = `rgba(255,255,255,${(0.3 + 0.25 * bb.a).toFixed(3)})`;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bx - bb.r * 0.38, by - bb.r * 0.38, Math.max(0.8, bb.r * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        ctx.fill();
      }

      ctx.restore();

      /* glass edge highlight along the top boundary */
      ctx.beginPath();
      ctx.moveTo(xs[0], top[0]);
      for (let k = 1; k < count; k++) ctx.lineTo(xs[k], top[k]);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.stroke();
    }

    ctx.restore();

    if (t >= this.endTime) {
      this.finish();
    } else {
      this.raf = requestAnimationFrame(this.frame);
    }
  };

  /* -------- reduced-motion fallback: quiet fade cover, no sliding -------- */
  private playReduced(runId: number): Promise<void> {
    this.ensureCanvas();
    this.computeGeometry();
    this.resizeCanvas();
    this.buildBands();
    const ctx = this.ctx!;
    const geo = this.geo;
    const c = this.canvas!;
    c.style.display = "block";
    c.style.pointerEvents = this.opts.blockPointer ? "auto" : "none";
    this.playing = true;
    this.emit();

    /* draw the fully-covered frame, no wobble */
    this.amps = this.bands.map((_, j) => (j % 2 ? 3 : 0)).concat(0);
    ctx.setTransform(geo.dpr, 0, 0, geo.dpr, 0, 0);
    ctx.clearRect(0, 0, geo.w, geo.h);
    ctx.save();
    ctx.rotate(-geo.angRad);
    for (let i = 0; i < this.bands.length; i++) {
      const cols = bandColors(this.opts.palette[i % this.opts.palette.length]);
      const g = ctx.createLinearGradient(0, geo.yMin + i * geo.T, 0, geo.yMin + (i + 1) * geo.T);
      g.addColorStop(0, cols.rim);
      g.addColorStop(0.5, cols.core);
      g.addColorStop(1, cols.deep);
      ctx.fillStyle = g;
      ctx.fillRect(geo.xMin, geo.yMin + i * geo.T - 1, geo.L + 2, geo.T + 2);
    }
    ctx.restore();

    return new Promise<void>((resolve) => {
      c.style.transition = "opacity 180ms ease";
      c.style.opacity = "0";
      requestAnimationFrame(() => {
        c.style.opacity = "1";
        window.setTimeout(() => {
          Promise.resolve(this.playOpts.waitFor)
            .catch(() => {})
            .finally(() => {
              if (this.runId !== runId || !this.playing) return;
              try {
                this.playOpts.onCovered?.();
              } catch (err) {
                console.error("[jelly] onCovered callback failed:", err);
              }
              window.setTimeout(() => {
                if (this.runId !== runId || !this.playing) return;
                c.style.opacity = "0";
                window.setTimeout(() => {
                  if (this.runId !== runId || !this.playing) return;
                  c.style.transition = "";
                  this.cancel();
                  this.playOpts.onDone?.();
                  resolve();
                }, 220);
              }, Math.max(0, this.opts.holdMs - 220));
            });
        }, 200);
      });
    });
  }

  private finish() {
    if (this.ctx && this.canvas) {
      const ctx = this.ctx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    if (this.canvas) {
      this.canvas.style.display = "none";
      this.canvas.style.pointerEvents = "none";
    }
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.playing = false;
    this.emit();
    const resolve = this.pendingResolve;
    this.pendingResolve = null;
    resolve?.();
    try {
      this.playOpts.onDone?.();
    } catch (err) {
      console.error("[jelly] onDone callback failed:", err);
    }
  }

  private emit() {
    for (const fn of this.listeners) fn();
  }
}
