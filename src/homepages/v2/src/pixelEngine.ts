import {
  GLYPHS,
  GLYPHS_BOLD,
  TOKENS,
  TRACK_COLORS,
  TRAIL_COLORS,
  type ClientCase,
} from "./data";

export function esc(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeRng(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cubicBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  return function (t: number) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let u = t;
    for (let i = 0; i < 12; i++) {
      u = (lo + hi) * 0.5;
      const mu = 1 - u;
      const x = 3 * mu * mu * u * x1 + 3 * mu * u * u * x2 + u * u * u;
      if (x < t) lo = u;
      else hi = u;
    }
    const mu = 1 - u;
    return 3 * mu * mu * u * y1 + 3 * mu * u * u * y2 + u * u * u;
  };
}

export const easeMorph = cubicBezier(0.7, 0, 0.3, 1);
export const easeAssemble = cubicBezier(0.2, 0, 0, 1);

// Shared rAF scheduler
type FrameCallback = (now: number) => void;

export const motionScheduler = (() => {
  const subs = new Set<FrameCallback>();
  let rafId = 0;

  function tick(now: number) {
    rafId = 0;
    if (document.visibilityState === "hidden" || subs.size === 0) return;
    for (const fn of Array.from(subs)) {
      try {
        fn(now);
      } catch {
        subs.delete(fn);
      }
    }
    if (subs.size > 0 && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function ensure() {
    if (!rafId && subs.size > 0 && document.visibilityState !== "hidden") {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      ensure();
    }
  });

  return {
    add(fn: FrameCallback) {
      subs.add(fn);
      ensure();
    },
    remove(fn: FrameCallback) {
      subs.delete(fn);
      if (subs.size === 0 && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
  };
})();

export function layoutGlyphLines(lines: string[], gapRows = 2, useBold = false) {
  const set = useBold ? GLYPHS_BOLD : GLYPHS;
  let maxCols = 0;
  const cells: { x: number; y: number }[] = [];
  let rowOffset = 0;
  for (let l = 0; l < lines.length; l++) {
    const str = lines[l].toUpperCase();
    let colOffset = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      const g = set[ch] || set[" "];
      const w = g[0].length;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < w; c++) {
          if (g[r][c] === "#") {
            cells.push({ x: colOffset + c, y: rowOffset + r });
          }
        }
      }
      colOffset += w + (i < str.length - 1 ? 1 : 0);
    }
    if (colOffset > maxCols) maxCols = colOffset;
    rowOffset += 9 + (l < lines.length - 1 ? gapRows : 0);
  }
  return { cols: maxCols, rows: rowOffset, cells };
}

export function svgBitmapText(
  str: string | string[],
  cellH: number,
  fill: string,
  opts?: {
    perCell?: boolean;
    fluid?: boolean;
    className?: string;
    ariaHidden?: boolean;
    bold?: boolean;
  }
): string {
  const o = opts || {};
  const layout = layoutGlyphLines(Array.isArray(str) ? str : [str], 2, Boolean(o.bold));
  const vbW = layout.cols * 5;
  const vbH = layout.rows * 4;
  const color = fill || "currentColor";
  let rects = "";
  if (o.perCell) {
    for (let i = 0; i < layout.cells.length; i++) {
      const cell = layout.cells[i];
      rects += `<rect x="${cell.x * 5}" y="${cell.y * 4}" width="5" height="4" data-gx="${cell.x}" data-gy="${cell.y}"/>`;
    }
  } else {
    const rowMap = new Map<number, number[]>();
    for (let i = 0; i < layout.cells.length; i++) {
      const cell = layout.cells[i];
      if (!rowMap.has(cell.y)) rowMap.set(cell.y, []);
      rowMap.get(cell.y)!.push(cell.x);
    }
    rowMap.forEach((xs, y) => {
      xs.sort((a, b) => a - b);
      let start = xs[0];
      let prev = xs[0];
      for (let k = 1; k <= xs.length; k++) {
        if (k < xs.length && xs[k] === prev + 1) {
          prev = xs[k];
        } else {
          const span = prev - start + 1;
          rects += `<rect x="${start * 5}" y="${y * 4}" width="${span * 5}" height="4.04"/>`;
          if (k < xs.length) {
            start = xs[k];
            prev = xs[k];
          }
        }
      }
    });
  }
  const wAttr = o.fluid
    ? `width="100%"`
    : `width="${layout.cols * cellH * 1.25}" height="${layout.rows * cellH}"`;
  const cls = o.className ? ` class="${esc(o.className)}"` : "";
  const aria = o.ariaHidden ? ` aria-hidden="true"` : "";
  return `<svg${cls} viewBox="0 0 ${vbW} ${vbH}" ${wAttr} shape-rendering="crispEdges" fill="${color}"${aria}>${rects}</svg>`;
}

export function svgPixelIcon(
  name: "plus" | "minus" | "check" | "arrow-right" | "tri-up" | "tri-down",
  size = 15
): string {
  const grids: Record<string, string[]> = {
    plus: ["..#..", "..#..", "#####", "..#..", "..#.."],
    minus: [".....", ".....", "#####", ".....", "....."],
    check: ["....#", "...#.", "#.#..", ".#...", "....."],
    "arrow-right": ["..#..", "...#.", "#####", "...#.", "..#.."],
    "tri-up": ["..#..", ".###.", "#####", ".....", "....."],
    "tri-down": [".....", ".....", "#####", ".###.", "..#.."],
  };
  const g = grids[name] || grids.plus;
  let rects = "";
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if (g[y][x] === "#") {
        rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
      }
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 5 5" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${rects}</svg>`;
}

// Orthogonal pixel weave algorithms (RASTER/27 Ref B & C)
export type WeaveFn = (x: number, y: number, phase: number) => number;

export const WEAVES: Record<"plus" | "cross" | "basket" | "tartan", WeaveFn> = {
  plus: (x, y, phase) => {
    const px = (x + phase) % 6;
    const py = (y + phase) % 6;
    const inA = (px === 1 && py <= 2) || (py === 1 && px <= 2);
    const inB = (px === 4 && py >= 3) || (py === 4 && px >= 3);
    return inA || inB ? 1 : 0;
  },
  cross: (x, y, phase) => {
    const px = (x + phase) % 4;
    const py = (y + phase) % 4;
    return px === 1 || py === 1 ? 1 : 0;
  },
  tartan: (x, y, phase) => {
    const px = (x + phase) % 4;
    const py = (y + phase) % 4;
    return (px < 2) !== (py < 2) || (px === 1 && py === 1) ? 1 : 0;
  },
  basket: (x, y, phase) => {
    const px = (x + phase) % 4;
    const py = (y + phase) % 4;
    const block = ((Math.floor((x + phase) / 4) + Math.floor((y + phase) / 4)) % 2) === 0;
    return block ? (py % 2 === 0 ? 1 : 0) : px % 2 === 0 ? 1 : 0;
  },
};

// Generate bespoke 32x32 4-color pixel art emblem for each of the 10 verified clients
export function generateClientEmblemRows(c: ClientCase): string[] {
  const rows: string[] = [];
  for (let y = 0; y < 32; y++) {
    let row = "";
    for (let x = 0; x < 32; x++) {
      let idx = 0; // 0 = bg, 1 = secondary, 2 = ink, 3 = white accent
      const border = x <= 1 || x >= 30 || y <= 1 || y >= 30;
      if (border) {
        row += "0";
        continue;
      }

      switch (c.emblemType) {
        case "grid-bars": {
          // 16-category rising bar chart + container blocks (Alibaba.com)
          const colIdx = Math.floor((x - 4) / 4);
          const inBar = x >= 4 && x < 28 && (x - 4) % 4 < 3;
          const heights = [10, 14, 18, 22, 16, 25];
          if (inBar && colIdx >= 0 && colIdx < 6) {
            const topY = 28 - heights[colIdx];
            if (y >= topY && y <= 27) {
              idx = y <= topY + 2 ? 3 : colIdx % 2 === 0 ? 2 : 1;
            }
          }
          if (y === 28 && x >= 3 && x <= 28) idx = 2;
          break;
        }
        case "phone-rack": {
          // 3x3 iPhone diagnostic rack (Guyin 33 iPhones)
          const rx = (x - 4) % 8;
          const ry = (y - 4) % 8;
          if (x >= 4 && x < 28 && y >= 4 && y < 28) {
            if (rx < 6 && ry < 7) {
              if (rx === 0 || rx === 5 || ry === 0 || ry === 6) idx = 2;
              else if (ry === 1 && rx >= 2 && rx <= 3) idx = 3;
              else idx = (Math.floor((x - 4) / 8) + Math.floor((y - 4) / 8)) % 2 === 0 ? 1 : 3;
            }
          }
          break;
        }
        case "villa-arch": {
          // Architectural quiet-luxury arch & window grid (DecorLife)
          const dx = x - 15.5;
          const dy = y - 14;
          const inArch =
            (y >= 14 && y <= 27 && x >= 7 && x <= 24) ||
            (y < 14 && dx * dx + dy * dy <= 76);
          if (inArch) {
            idx = 2;
            const innerArch =
              (y >= 15 && y <= 25 && x >= 10 && x <= 21) ||
              (y < 15 && dx * dx + (y - 15) * (y - 15) <= 32);
            if (innerArch) {
              idx = (x === 15 || x === 16 || y === 19) ? 2 : 1;
              if (y >= 10 && y <= 14 && x >= 12 && x <= 19) idx = 3;
            }
          }
          if (y === 27 && x >= 4 && x <= 27) idx = 2;
          break;
        }
        case "swarm-99": {
          // Dense 10x10 matrix cluster (99 X accounts)
          if (x >= 4 && x < 28 && y >= 4 && y < 28) {
            const gx = (x - 4) % 3;
            const gy = (y - 4) % 3;
            const cx = Math.floor((x - 4) / 3);
            const cy = Math.floor((y - 4) / 3);
            if (gx < 2 && gy < 2) {
              if ((cx === 3 || cx === 4) && (cy === 3 || cy === 4)) idx = 3;
              else if ((cx + cy) % 3 === 0) idx = 2;
              else idx = 1;
            }
          }
          break;
        }
        case "health-cross": {
          // Medical / Wellness cross + 4 avatar corner dots (LIFEFRIEND)
          const inV = x >= 12 && x <= 19 && y >= 5 && y <= 26;
          const inH = y >= 12 && y <= 19 && x >= 5 && x <= 26;
          if (inV || inH) {
            idx = 2;
            if ((x >= 14 && x <= 17 && y >= 7 && y <= 24) || (y >= 14 && y <= 17 && x >= 7 && x <= 24)) {
              idx = 1;
            }
            if (x >= 15 && x <= 16 && y >= 15 && y <= 16) idx = 3;
          }
          const corner =
            (x >= 5 && x <= 8 && y >= 5 && y <= 8) ||
            (x >= 23 && x <= 26 && y >= 5 && y <= 8) ||
            (x >= 5 && x <= 8 && y >= 23 && y <= 26) ||
            (x >= 23 && x <= 26 && y >= 23 && y <= 26);
          if (corner) idx = 3;
          break;
        }
        case "orbit-spark": {
          // Progressive 4-stage spiral / star burst (Pixverse cold-start)
          const dx = Math.abs(x - 15.5);
          const dy = Math.abs(y - 15.5);
          const dist = Math.hypot(dx, dy);
          if (dx + dy <= 9) {
            idx = dx + dy <= 4 ? 3 : 2;
          } else if (Math.abs(dist - 11.5) <= 1.4) {
            idx = (x + y) % 2 === 0 ? 1 : 2;
          } else if (dx <= 1.5 || dy <= 1.5) {
            if (dist <= 13) idx = 1;
          }
          break;
        }
        case "film-frame": {
          // Filmstrip with 3 approved frames & sprockets (AI Video Contest)
          if (x >= 5 && x <= 26 && y >= 5 && y <= 26) {
            if (x <= 7 || x >= 24) {
              idx = y % 4 < 2 ? 2 : 3;
            } else if (y === 5 || y === 12 || y === 19 || y === 26) {
              idx = 2;
            } else if (y > 5 && y < 12) {
              idx = 1;
            } else if (y > 12 && y < 19) {
              idx = x >= 13 && x <= 18 ? 3 : 2;
            } else {
              idx = 1;
            }
          }
          break;
        }
        case "wheel-gear": {
          // Off-road precision gear wheel (AutoParts 36-account matrix)
          const dx = x - 15.5;
          const dy = y - 15.5;
          const dist = Math.hypot(dx, dy);
          const angle = Math.atan2(dy, dx);
          const tooth = Math.cos(angle * 8) > 0.2;
          if (dist <= 12.5 && (dist <= 10.2 || tooth)) {
            idx = 2;
            if (dist <= 7.5 && dist >= 4.2) idx = 1;
            if (dist < 3.2) idx = 3;
          }
          break;
        }
        case "hub-six": {
          // 6-platform connected hub network (45 accounts)
          const nodes = [
            [15.5, 6],
            [24, 11],
            [24, 21],
            [15.5, 26],
            [7, 21],
            [7, 11],
          ];
          const centerDist = Math.hypot(x - 15.5, y - 15.5);
          if (centerDist <= 4.2) {
            idx = centerDist <= 2 ? 3 : 2;
          } else {
            for (const [nx, ny] of nodes) {
              const nd = Math.hypot(x - nx, y - ny);
              if (nd <= 3.1) {
                idx = nd <= 1.4 ? 3 : 1;
                break;
              }
            }
            if (idx === 0 && Math.abs(centerDist - 9.5) < 1.1) idx = 2;
          }
          break;
        }
        case "chat-wave": {
          // Natural-language wave bars & speech frame (Facebook NL Matrix)
          if (x >= 5 && x <= 26 && y >= 6 && y <= 22) {
            if (x === 5 || x === 26 || y === 6 || y === 22) idx = 2;
            else if (y === 10 && x >= 9 && x <= 22) idx = 2;
            else if (y === 14 && x >= 9 && x <= 19) idx = 1;
            else if (y === 18 && x >= 9 && x <= 23) idx = 3;
            else idx = 1;
          }
          if (y > 22 && y <= 27 && x >= 8 && x <= 14 - (y - 22)) {
            idx = 2;
          }
          break;
        }
      }
      row += String(idx);
    }
    rows.push(row);
  }
  return rows;
}

// Diagonal Pixel Wipe Overlay
let wipeActive = false;
export function playPixelWipe(motionOn: boolean, onFull?: () => void) {
  const wipeCanvas = document.getElementById("wipe-canvas") as HTMLCanvasElement | null;
  if (!motionOn || wipeActive || !wipeCanvas) {
    if (onFull) onFull();
    return;
  }
  const ctx = wipeCanvas.getContext("2d");
  if (!ctx) {
    if (onFull) onFull();
    return;
  }
  wipeActive = true;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  wipeCanvas.width = Math.round(w * dpr);
  wipeCanvas.height = Math.round(h * dpr);
  wipeCanvas.classList.add("is-active");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cell = w >= 768 ? 48 : 32;
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const maxDiag = cols + rows - 2 || 1;
  const start = performance.now();
  let swapped = false;

  function step(now: number) {
    if (!ctx || !wipeCanvas) return;
    const elapsed = now - start;
    ctx.clearRect(0, 0, w, h);
    if (elapsed < 240) {
      const prog = elapsed / 240;
      const limit = prog * (maxDiag + 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c + r <= limit) {
            ctx.fillStyle = TRACK_COLORS[(c + r) % 4];
            ctx.fillRect(c * cell, r * cell, cell, cell);
          }
        }
      }
    } else {
      if (!swapped) {
        swapped = true;
        if (onFull) onFull();
      }
      const prog = Math.min(1, (elapsed - 240) / 240);
      const limit = prog * (maxDiag + 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c + r > limit) {
            ctx.fillStyle = TRACK_COLORS[(c + r) % 4];
            ctx.fillRect(c * cell, r * cell, cell, cell);
          }
        }
      }
      if (prog >= 1) {
        wipeCanvas.classList.remove("is-active");
        wipeActive = false;
        motionScheduler.remove(step);
      }
    }
  }
  motionScheduler.add(step);
}

// Global Pixel Cursor Trail on sodium & paper surfaces
export function initPixelTrail(isMotionOn: () => boolean) {
  const trailCanvas = document.getElementById("trail-canvas") as HTMLCanvasElement | null;
  if (!trailCanvas || !window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  let trailCells: { gx: number; gy: number; born: number; color: string }[] = [];
  let trailRunning = false;
  let trailColorIdx = 0;
  let lastKey = "";

  function sizeCanvas() {
    if (!trailCanvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    trailCanvas.width = Math.round(w * dpr);
    trailCanvas.height = Math.round(h * dpr);
    const ctx = trailCanvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tick(now: number) {
    if (!trailCanvas) return;
    const ctx = trailCanvas.getContext("2d");
    if (!ctx) {
      trailRunning = false;
      motionScheduler.remove(tick);
      return;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!isMotionOn()) {
      trailCells = [];
      trailRunning = false;
      motionScheduler.remove(tick);
      return;
    }
    const alive: typeof trailCells = [];
    for (let i = 0; i < trailCells.length; i++) {
      const c = trailCells[i];
      const age = now - c.born;
      if (age >= 420) continue;
      alive.push(c);
      ctx.fillStyle = c.color;
      if (age < 140) ctx.fillRect(c.gx * 16, c.gy * 16, 16, 16);
      else if (age < 280) ctx.fillRect(c.gx * 16 + 4, c.gy * 16 + 4, 8, 8);
      else ctx.fillRect(c.gx * 16 + 6, c.gy * 16 + 6, 4, 4);
    }
    trailCells = alive;
    if (trailCells.length === 0) {
      trailRunning = false;
      motionScheduler.remove(tick);
    }
  }

  sizeCanvas();
  window.addEventListener("resize", sizeCanvas, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!isMotionOn() || document.documentElement.classList.contains("menu-open")) return;
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const surfEl = el && el.closest ? el.closest("[data-surface]") : null;
      const surf = surfEl ? surfEl.getAttribute("data-surface") : "sodium";
      if (surf === "ink") return;
      const gx = Math.floor(e.clientX / 16);
      const gy = Math.floor(e.clientY / 16);
      const key = `${gx},${gy}`;
      if (key === lastKey) return;
      lastKey = key;
      const color = TRAIL_COLORS[trailColorIdx % TRAIL_COLORS.length];
      trailColorIdx++;
      trailCells.push({ gx, gy, born: performance.now(), color });
      if (trailCells.length > 14) trailCells.shift();
      if (!trailRunning) {
        trailRunning = true;
        motionScheduler.add(tick);
      }
    },
    { passive: true }
  );
}

// Tooltip controller
export const tooltip = (() => {
  let tipTimer = 0;
  function getEl() {
    return document.getElementById("tip");
  }
  function position(rect: DOMRect) {
    const tipEl = getEl();
    if (!tipEl) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    tipEl.classList.add("is-visible");
    const tw = tipEl.offsetWidth;
    const th = tipEl.offsetHeight;
    let left = rect.right + 8;
    let top = rect.top - th - 8;
    if (left + tw > vw - 8) left = Math.max(8, rect.left - tw - 8);
    if (top < 8) top = Math.min(vh - th - 8, rect.bottom + 8);
    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
  }
  return {
    show(rect: DOMRect, text: string, immediate = false) {
      window.clearTimeout(tipTimer);
      if (!text) return;
      const run = () => {
        const tipEl = getEl();
        if (!tipEl) return;
        tipEl.textContent = text;
        position(rect);
      };
      if (immediate) run();
      else tipTimer = window.setTimeout(run, 100);
    },
    hide() {
      window.clearTimeout(tipTimer);
      const tipEl = getEl();
      if (tipEl) tipEl.classList.remove("is-visible");
    },
  };
})();

// 32x32 Pixel Emblem Canvas Renderer with Assemble, Hover Palette-Swap Wave, and Resolution Scrubber
export function initEmblemCanvas(
  canvas: HTMLCanvasElement,
  clientCase: ClientCase,
  isMotionOn: () => boolean,
  cleanupBucket: ((fn: () => void) => void) | (() => void)[],
  opts?: { skipAssemble?: boolean }
) {
  const o = opts || {};
  const rows = generateClientEmblemRows(clientCase);
  const pal = clientCase.palette;

  let blockSize = 1;
  let currentGrid = rows;
  let prevGrid = rows;
  let assembled = !isMotionOn() || Boolean(o.skipAssemble);
  let assembleStart = 0;
  let waveStart = 0;
  let waveDir = 0;
  let swapped = false;
  let sweepActive = false;
  let sweepStart = 0;
  let animActive = false;
  let lastSize = 0;

  const rng = makeRng(hashStr(clientCase.id));
  const fgIndices: number[] = [];
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      if (rows[y][x] !== "0") fgIndices.push(y * 32 + x);
    }
  }
  for (let i = fgIndices.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = fgIndices[i];
    fgIndices[i] = fgIndices[j];
    fgIndices[j] = tmp;
  }
  const orderRank = new Int16Array(1024).fill(-1);
  fgIndices.forEach((pos, idx) => {
    orderRank[pos] = idx;
  });

  function poolGrid(srcRows: string[], bSize: number): string[] {
    if (bSize <= 1) return srcRows;
    const out: string[] = [];
    for (let y = 0; y < 32; y += bSize) {
      const blockRows: string[] = Array.from({ length: bSize }, () => "");
      for (let x = 0; x < 32; x += bSize) {
        const counts = [0, 0, 0, 0];
        for (let dy = 0; dy < bSize; dy++) {
          const r = srcRows[y + dy];
          for (let dx = 0; dx < bSize; dx++) {
            counts[Number(r[x + dx]) || 0]++;
          }
        }
        let bestIdx = 0;
        let bestCount = -1;
        for (let c = 0; c < 4; c++) {
          if (counts[c] > bestCount) {
            bestCount = counts[c];
            bestIdx = c;
          }
        }
        const ch = String(bestIdx);
        for (let dy = 0; dy < bSize; dy++) blockRows[dy] += ch.repeat(bSize);
      }
      for (let dy = 0; dy < bSize; dy++) out.push(blockRows[dy]);
    }
    return out;
  }

  function sizeCanvas(): boolean {
    const rect = canvas.getBoundingClientRect();
    const cssSize = Math.round(rect.width);
    if (cssSize <= 0 || cssSize === lastSize) return cssSize > 0;
    lastSize = cssSize;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return true;
  }

  function drawFrame(now: number) {
    const ctx = canvas.getContext("2d");
    if (!ctx || lastSize <= 0) return;
    const size = lastSize;
    const cell = Math.floor(size / 32) || 1;
    const gridPx = cell * 32;
    const ox = Math.floor((size - gridPx) / 2);
    const oy = Math.floor((size - gridPx) / 2);

    ctx.fillStyle = pal[0];
    ctx.fillRect(0, 0, size, size);

    let assembleLimit = fgIndices.length;
    if (!assembled) {
      const elapsed = now - assembleStart;
      const p = Math.min(1, Math.max(0, elapsed / 600));
      assembleLimit = Math.floor(p * fgIndices.length);
      if (p >= 1) assembled = true;
    }

    let waveElapsed = -1;
    let waveDone = true;
    if (waveDir !== 0) {
      waveElapsed = now - waveStart;
      if (waveElapsed < 360) waveDone = false;
      else {
        swapped = waveDir === 1;
        waveDir = 0;
      }
    }

    let sweepElapsed = -1;
    let sweepDone = true;
    if (sweepActive) {
      sweepElapsed = now - sweepStart;
      if (sweepElapsed < 200) sweepDone = false;
      else sweepActive = false;
    }

    for (let y = 0; y < 32; y++) {
      let runStart = 0;
      let runIdx = -1;
      for (let x = 0; x <= 32; x++) {
        let idx = 0;
        if (x < 32) {
          const useOld = sweepActive && !sweepDone && ((x + y) / 62) * 200 > sweepElapsed;
          const srcGrid = useOld ? prevGrid : currentGrid;
          const raw = Number(srcGrid[y][x]) || 0;
          if (!assembled && raw !== 0) {
            const rank = orderRank[y * 32 + x];
            idx = rank < assembleLimit ? raw : 0;
          } else {
            idx = raw;
          }
          let isSwapped = swapped;
          if (waveDir !== 0) {
            const threshold = ((x + y) / 62) * 360;
            isSwapped = waveDir === 1 ? waveElapsed >= threshold : waveElapsed < threshold;
          }
          if (isSwapped && (idx === 0 || idx === 1)) {
            idx = idx === 0 ? 1 : 0;
          }
        }
        if (x === 0) {
          runIdx = idx;
          runStart = 0;
        } else if (x === 32 || idx !== runIdx) {
          if (runIdx !== 0 || swapped || waveDir !== 0) {
            ctx.fillStyle = pal[runIdx] || TOKENS.ink;
            ctx.fillRect(ox + runStart * cell, oy + y * cell, (x - runStart) * cell, cell);
          }
          runStart = x;
          runIdx = idx;
        }
      }
    }

    if (assembled && waveDone && sweepDone) {
      animActive = false;
      motionScheduler.remove(drawFrame);
    }
  }

  function startAnim() {
    if (!animActive) {
      animActive = true;
      motionScheduler.add(drawFrame);
    }
  }

  function renderImmediate() {
    if (sizeCanvas()) drawFrame(performance.now());
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          io.disconnect();
          sizeCanvas();
          if (!isMotionOn() || o.skipAssemble) {
            assembled = true;
            drawFrame(performance.now());
          } else {
            assembled = false;
            assembleStart = performance.now();
            startAnim();
          }
        }
      }
    },
    { threshold: 0.25 }
  );
  io.observe(canvas);

  let rTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(rTimer);
    rTimer = window.setTimeout(() => {
      const prev = lastSize;
      sizeCanvas();
      if (lastSize !== prev) drawFrame(performance.now());
    }, 150);
  });
  ro.observe(canvas);

  const hoverTarget = canvas.closest("a") || canvas;
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    const triggerSwap = (toSwapped: boolean) => {
      if (!isMotionOn()) {
        swapped = toSwapped;
        waveDir = 0;
        drawFrame(performance.now());
        return;
      }
      waveDir = toSwapped ? 1 : -1;
      waveStart = performance.now();
      startAnim();
    };
    hoverTarget.addEventListener("mouseenter", () => triggerSwap(true));
    hoverTarget.addEventListener("mouseleave", () => triggerSwap(false));
    hoverTarget.addEventListener("focusin", () => triggerSwap(true));
    hoverTarget.addEventListener("focusout", () => triggerSwap(false));
  }

  const onMotionChange = () => {
    if (!isMotionOn()) {
      assembled = true;
      sweepActive = false;
      waveDir = 0;
      swapped = false;
      renderImmediate();
    }
  };
  window.addEventListener("matrix:motionchange", onMotionChange);

  const registerCleanup = (fn: () => void) => {
    if (typeof cleanupBucket === "function") {
      cleanupBucket(fn);
    } else {
      cleanupBucket.push(fn);
    }
  };

  registerCleanup(() => {
    io.disconnect();
    ro.disconnect();
    window.clearTimeout(rTimer);
    motionScheduler.remove(drawFrame);
    window.removeEventListener("matrix:motionchange", onMotionChange);
  });

  window.requestAnimationFrame(renderImmediate);

  return {
    setBlockSize(newSize: number) {
      if (newSize === blockSize) return;
      prevGrid = currentGrid;
      blockSize = newSize;
      currentGrid = poolGrid(rows, blockSize);
      if (!isMotionOn()) {
        sweepActive = false;
        drawFrame(performance.now());
      } else {
        sweepActive = true;
        sweepStart = performance.now();
        startAnim();
      }
    },
  };
}
