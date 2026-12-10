import { TOKENS, type Lang } from "./data";
import { esc, makeRng, motionScheduler, tooltip } from "./pixelEngine";
import type { AppContext } from "./homeView";

export type NetworkCategory = "all" | "video" | "visual" | "community";
export type NetworkMode = "cluster" | "flow" | "surge";

interface HubDef {
  id: string;
  name: string;
  category: Exclude<NetworkCategory, "all">;
  nx: number; // normalized 0..1 x
  ny: number; // normalized 0..1 y
  radius: number; // base visual radius in CSS px (snapped to pixel grid)
  color: string;
  coreColor: string;
  labelPos: "top" | "bottom";
  metric: { zh: string; en: string };
  detail: { zh: string; en: string };
}

interface SatelliteNode {
  id: number;
  hubIdx: number;
  category: Exclude<NetworkCategory, "all">;
  baseAngle: number;
  baseDist: number; // normalized fraction of canvas min-dim
  orbitSpeed: number;
  orbitAmp: number;
  phase: number;
  sizeCells: number; // 1..3 pixel cells
  color: string;
  x: number;
  y: number;
  rx: number; // repulsion offset
  ry: number;
}

interface EdgeLink {
  type: "sat-hub" | "sat-sat" | "hub-core" | "bridge";
  category: Exclude<NetworkCategory, "all"> | "bridge";
  fromHubIdx: number;
  toHubIdx: number; // -1 means center core
  satIdxA?: number;
  satIdxB?: number;
  bend: number;
  color: string;
}

interface DataPacket {
  edgeIdx: number;
  t: number;
  speed: number;
  dir: 1 | -1;
  color: string;
  size: number;
}

interface SurgeSpark {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

const HUBS: HubDef[] = [
  {
    id: "reddit",
    name: "Reddit",
    category: "community",
    nx: 0.19,
    ny: 0.35,
    radius: 26,
    color: "#7C83FF",
    coreColor: "#A6ACFF",
    labelPos: "top",
    metric: { zh: "210+ 垂类 · ↑29%", en: "210+ Subs · ↑29%" },
    detail: {
      zh: "细分社区精准种草与高意向搜索流量承接",
      en: "Niche subreddit seeding & high-intent organic threads",
    },
  },
  {
    id: "x",
    name: "X (Twitter)",
    category: "community",
    nx: 0.25,
    ny: 0.62,
    radius: 32,
    color: "#8D9BFF",
    coreColor: "#B7C0FF",
    labelPos: "top",
    metric: { zh: "1,100+ 账号 · ↑38%", en: "1,100+ Accts · ↑38%" },
    detail: {
      zh: "百号并发声量集群，自然语言任务驱动回复与发帖",
      en: "100+ concurrent voice cluster with natural-language warmup",
    },
  },
  {
    id: "facebook",
    name: "Facebook",
    category: "community",
    nx: 0.32,
    ny: 0.84,
    radius: 24,
    color: "#5D9CFF",
    coreColor: "#93BFFF",
    labelPos: "bottom",
    metric: { zh: "320+ 群组 · ↑31%", en: "320+ Groups · ↑31%" },
    detail: {
      zh: "公共主页与私域群组协同分发，承接复购与询盘",
      en: "Pages & group syndication driving repeat B2B/DTC inquiries",
    },
  },
  {
    id: "threads",
    name: "Threads",
    category: "visual",
    nx: 0.56,
    ny: 0.29,
    radius: 24,
    color: "#FF6B84",
    coreColor: "#FF9EB0",
    labelPos: "top",
    metric: { zh: "260+ 节点 · ↑41%", en: "260+ Nodes · ↑41%" },
    detail: {
      zh: "高频图文短评与话题讨论，低门槛承接品牌热议",
      en: "High-frequency visual micro-posts capturing fast topic velocity",
    },
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "visual",
    nx: 0.73,
    ny: 0.36,
    radius: 32,
    color: "#FF761E",
    coreColor: "#FFA05C",
    labelPos: "top",
    metric: { zh: "680+ Reels · ↑44%", en: "680+ Reels · ↑44%" },
    detail: {
      zh: "Reels 与视觉卡片矩阵，按账号严格隔离成片素材库",
      en: "Reels & visual lookbook fleets with strict per-account media vaults",
    },
  },
  {
    id: "tiktok",
    name: "TikTok",
    category: "video",
    nx: 0.74,
    ny: 0.77,
    radius: 31,
    color: "#1AC788",
    coreColor: "#57E6B0",
    labelPos: "bottom",
    metric: { zh: "2,100+ 爆款 · ↑62%", en: "2,100+ Hits · ↑62%" },
    detail: {
      zh: "AI 拆解爆款题材生成全新短视频，主攻爆发式自然流量",
      en: "AI viral-hook synthesis driving explosive short-video discovery",
    },
  },
  {
    id: "youtube",
    name: "YouTube Shorts",
    category: "video",
    nx: 0.58,
    ny: 0.86,
    radius: 24,
    color: "#1CD6A4",
    coreColor: "#63F0CA",
    labelPos: "bottom",
    metric: { zh: "420+ 搜索 · ↑36%", en: "420+ Search · ↑36%" },
    detail: {
      zh: "长尾搜索复利与跨端 Shorts 同步放量",
      en: "Evergreen search compounding via cross-platform Shorts sync",
    },
  },
];

const CORE_POS = { nx: 0.48, ny: 0.56 };

const CATEGORY_COLORS: Record<Exclude<NetworkCategory, "all">, string> = {
  video: "#22C98A",
  visual: "#FF761E",
  community: "#8D9BFF",
};

const CLUSTER_TERRITORIES: {
  category: Exclude<NetworkCategory, "all">;
  nx: number;
  ny: number;
  nr: number;
  color: string;
}[] = [
  { category: "community", nx: 0.24, ny: 0.58, nr: 0.25, color: "#4D56B8" },
  { category: "visual", nx: 0.67, ny: 0.34, nr: 0.22, color: "#A84A20" },
  { category: "video", nx: 0.68, ny: 0.8, nr: 0.22, color: "#147A58" },
];

const CROSS_BRIDGES: [number, number, number][] = [
  [0, 3, -0.12], // Reddit -> Threads
  [0, 4, -0.06], // Reddit -> Instagram
  [1, 3, -0.09], // X -> Threads
  [1, 4, 0.05], // X -> Instagram
  [1, 5, 0.14], // X -> TikTok
  [2, 6, 0.1], // Facebook -> YouTube Shorts
  [3, 5, 0.11], // Threads -> TikTok
  [4, 5, 0.09], // Instagram -> TikTok
  [4, 6, -0.08], // Instagram -> YouTube Shorts
  [0, 1, -0.05], // Reddit -> X
  [1, 2, -0.06], // X -> Facebook
  [3, 4, -0.05], // Threads -> Instagram
  [5, 6, 0.06], // TikTok -> YouTube Shorts
];

export function initPixelNetworkDemo(container: HTMLElement, ctx: AppContext) {
  const lang: Lang = ctx.getLang();

  let activeCategory: NetworkCategory = "all";
  let activeMode: NetworkMode = "cluster";
  const MODES: NetworkMode[] = ["cluster", "flow", "surge"];
  let modeElapsed = 0;
  const MODE_CYCLE_SEC = 3.4;
  let isPlaying = ctx.isMotionOn();
  let pixelSize = 4; // 4px crisp pixel grid, toggleable 4 / 6 / 8
  let hoveredHubIdx = -1;
  let lockedHubIdx = -1;

  container.innerHTML = `
    <div class="pnet-shell" id="pnet-shell">
      <div class="pnet-toolbar">
        <div class="pnet-filter-group" role="group" aria-label="${esc(
          lang === "zh" ? "筛选平台生态" : "Filter ecosystem"
        )}">
          <button type="button" class="pnet-btn t-micro" data-cat="all" aria-pressed="true">
            <span class="pnet-sq" style="background:#22C98A"></span>
            <span>${esc(lang === "zh" ? "全部" : "All")}</span>
          </button>
          <button type="button" class="pnet-btn t-micro" data-cat="video" aria-pressed="false">
            <span class="pnet-sq" style="background:#1AC788"></span>
            <span>${esc(lang === "zh" ? "短视频" : "Short Video")}</span>
          </button>
          <button type="button" class="pnet-btn t-micro" data-cat="visual" aria-pressed="false">
            <span class="pnet-sq" style="background:#FF761E"></span>
            <span>${esc(lang === "zh" ? "视觉" : "Visual")}</span>
          </button>
          <button type="button" class="pnet-btn t-micro" data-cat="community" aria-pressed="false">
            <span class="pnet-sq" style="background:#8D9BFF"></span>
            <span>${esc(lang === "zh" ? "社区" : "Community")}</span>
          </button>
        </div>

        <div class="pnet-mode-group" role="group" aria-label="${esc(
          lang === "zh" ? "切换演示模式" : "Animation mode"
        )}">
          <button type="button" class="pnet-btn pnet-mode-btn t-micro" data-mode="cluster" aria-pressed="true">
            <span class="pnet-mode-glyph" aria-hidden="true">⊞</span>
            <span>${esc(lang === "zh" ? "01 全网集群" : "01 Global Cluster")}</span>
          </button>
          <button type="button" class="pnet-btn pnet-mode-btn t-micro" data-mode="flow" aria-pressed="false">
            <span class="pnet-mode-glyph" aria-hidden="true">⇄</span>
            <span>${esc(lang === "zh" ? "02 高速流转" : "02 High-Speed Flow")}</span>
          </button>
          <button type="button" class="pnet-btn pnet-mode-btn t-micro" data-mode="surge" aria-pressed="false">
            <span class="pnet-mode-glyph" aria-hidden="true">▲</span>
            <span>${esc(lang === "zh" ? "03 势能跃升" : "03 Momentum Surge")}</span>
          </button>
          <button type="button" class="pnet-btn pnet-px-btn t-micro t-mono" id="pnet-px-btn" title="${esc(
            lang === "zh" ? "切换像素颗粒度" : "Toggle pixel block size"
          )}">PX:4</button>
          <button type="button" class="pnet-btn pnet-play-btn t-micro" id="pnet-play-btn" aria-pressed="${
            isPlaying ? "true" : "false"
          }" aria-label="${esc(
            lang === "zh" ? "暂停或播放动画" : "Pause or play animation"
          )}">${isPlaying ? "❚❚" : "▶"}</button>
        </div>
      </div>

      <div class="pnet-stage" id="pnet-stage">
        <canvas class="pnet-canvas" id="pnet-canvas" aria-hidden="true"></canvas>
        <div class="pnet-labels" id="pnet-labels"></div>
        <div class="pnet-core-badge" id="pnet-core-badge" aria-live="off">
          <div class="pnet-core-num t-mono" id="pnet-core-num">15.27B+</div>
          <div class="pnet-core-sub t-micro">${esc(
            lang === "zh" ? "全网影响力" : "GLOBAL REACH"
          )}</div>
        </div>
      </div>

      <div class="pnet-statusbar">
        <div class="pnet-status-left t-micro t-mono" id="pnet-status-text"></div>
        <div class="pnet-status-right">
          <button type="button" class="btn-text u-anim t-micro" id="pnet-open-platforms">${esc(
            lang === "zh" ? "(查看 7 大平台明细 →)" : "(Inspect 7 Platforms →)"
          )}</button>
        </div>
      </div>
    </div>
  `;

  const stage = container.querySelector<HTMLElement>("#pnet-stage")!;
  const canvas = container.querySelector<HTMLCanvasElement>("#pnet-canvas")!;
  const labelsWrap = container.querySelector<HTMLElement>("#pnet-labels")!;
  const coreBadge = container.querySelector<HTMLElement>("#pnet-core-badge")!;
  const coreNumEl = container.querySelector<HTMLElement>("#pnet-core-num")!;
  const statusText = container.querySelector<HTMLElement>("#pnet-status-text")!;
  const pxBtn = container.querySelector<HTMLButtonElement>("#pnet-px-btn")!;
  const playBtn = container.querySelector<HTMLButtonElement>("#pnet-play-btn")!;
  const openPlatBtn = container.querySelector<HTMLButtonElement>("#pnet-open-platforms")!;

  const maybeCtx = canvas.getContext("2d");
  if (!maybeCtx) return;
  const c2d: CanvasRenderingContext2D = maybeCtx;

  // Deterministic satellites & edges
  const rng = makeRng(20270915);
  const satellites: SatelliteNode[] = [];
  const edges: EdgeLink[] = [];

  const satColorsByCat: Record<Exclude<NetworkCategory, "all">, string[]> = {
    community: ["#7C83FF", "#9A6BFF", "#5D9CFF", "#A98BF7", "#67B5FF"],
    visual: ["#FF761E", "#FF5A5A", "#FF6B84", "#F5B700", "#D873B3"],
    video: ["#1AC788", "#22C98A", "#2BA676", "#39E3B5", "#149E72"],
  };

  HUBS.forEach((hub, hIdx) => {
    const count = hub.id === "tiktok" || hub.id === "x" || hub.id === "instagram" ? 28 : 20;
    const palette = satColorsByCat[hub.category];
    const startSatIdx = satellites.length;

    for (let i = 0; i < count; i++) {
      const ring = i < count * 0.45 ? 0 : 1;
      const baseAngle = (i / count) * Math.PI * 2 + (rng() - 0.5) * 0.48;
      const baseDist =
        ring === 0 ? 0.085 + rng() * 0.075 : 0.14 + rng() * 0.105;
      satellites.push({
        id: satellites.length,
        hubIdx: hIdx,
        category: hub.category,
        baseAngle,
        baseDist,
        orbitSpeed: (rng() > 0.5 ? 1 : -1) * (0.12 + rng() * 0.24),
        orbitAmp: 0.008 + rng() * 0.012,
        phase: rng() * Math.PI * 2,
        sizeCells: rng() > 0.72 ? 3 : rng() > 0.35 ? 2 : 1,
        color: palette[Math.floor(rng() * palette.length)],
        x: 0,
        y: 0,
        rx: 0,
        ry: 0,
      });

      // Satellite -> Hub link
      edges.push({
        type: "sat-hub",
        category: hub.category,
        fromHubIdx: hIdx,
        toHubIdx: hIdx,
        satIdxA: satellites.length - 1,
        bend: (rng() - 0.5) * 0.16,
        color: hub.color,
      });
    }

    // Sparse satellite-to-satellite local web
    for (let i = 0; i < count; i++) {
      const a = startSatIdx + i;
      const b = startSatIdx + ((i + 1 + Math.floor(rng() * 3)) % count);
      if (rng() > 0.38) {
        edges.push({
          type: "sat-sat",
          category: hub.category,
          fromHubIdx: hIdx,
          toHubIdx: hIdx,
          satIdxA: a,
          satIdxB: b,
          bend: (rng() - 0.5) * 0.12,
          color: hub.color,
        });
      }
    }

    // Hub -> Central Core link
    edges.push({
      type: "hub-core",
      category: hub.category,
      fromHubIdx: hIdx,
      toHubIdx: -1,
      bend: (rng() - 0.5) * 0.14,
      color: hub.color,
    });
  });

  // Cross-platform bridge edges
  CROSS_BRIDGES.forEach(([fromIdx, toIdx, bend]) => {
    edges.push({
      type: "bridge",
      category: "bridge",
      fromHubIdx: fromIdx,
      toHubIdx: toIdx,
      bend,
      color: HUBS[fromIdx].color,
    });
  });

  // Streaming pixelated packets
  const packets: DataPacket[] = [];
  const packetCount = 68;
  for (let i = 0; i < packetCount; i++) {
    const preferMajor = i < 34;
    const majorEdges = edges
      .map((e, idx) => ({ e, idx }))
      .filter((x) => x.e.type === "hub-core" || x.e.type === "bridge");
    const chosen = preferMajor
      ? majorEdges[Math.floor(rng() * majorEdges.length)].idx
      : Math.floor(rng() * edges.length);
    packets.push({
      edgeIdx: chosen,
      t: rng(),
      speed: 0.16 + rng() * 0.32,
      dir: rng() > 0.5 ? 1 : -1,
      color:
        i % 5 === 0
          ? TOKENS.paper
          : i % 4 === 0
          ? TOKENS.sodium
          : edges[chosen].color,
      size: preferMajor ? 2 : 1,
    });
  }

  const sparks: SurgeSpark[] = [];

  // Render sharp pixelated hub labels
  labelsWrap.innerHTML = HUBS.map(
    (hub, idx) => `
    <button
      type="button"
      class="pnet-hub-label pnet-hub-label-${hub.labelPos}"
      data-hub="${idx}"
      data-cat="${hub.category}"
      style="--hub-col:${hub.color}"
    >
      <span class="pnet-hub-metric t-mono">${esc(hub.metric[lang])}</span>
      <span class="pnet-hub-name">${esc(hub.name)}</span>
    </button>
  `
  ).join("");

  const labelEls = Array.from(
    labelsWrap.querySelectorAll<HTMLButtonElement>(".pnet-hub-label")
  );

  function updateStatusBar() {
    const focusIdx = lockedHubIdx >= 0 ? lockedHubIdx : hoveredHubIdx;
    if (focusIdx >= 0) {
      const h = HUBS[focusIdx];
      statusText.textContent =
        lang === "zh"
          ? `[节点聚焦] ${h.name} · ${h.metric.zh} — ${h.detail.zh}`
          : `[NODE FOCUS] ${h.name} · ${h.metric.en} — ${h.detail.en}`;
      return;
    }

    const modeDesc =
      activeMode === "cluster"
        ? lang === "zh"
          ? "01 全网集群 · 7 大平台 168 节点实时拓扑"
          : "01 GLOBAL CLUSTER · 7 hubs & 168 active nodes"
        : activeMode === "flow"
        ? lang === "zh"
          ? "02 高速流转 · 跨平台内容与线索脉冲加速 2.4×"
          : "02 HIGH-SPEED FLOW · 2.4x cross-platform syndication"
        : lang === "zh"
        ? "03 势能跃升 · 爆款扩散波与核心播放势能飙升"
        : "03 MOMENTUM SURGE · Viral shockwaves & surge ignition";

    statusText.textContent =
      lang === "zh"
        ? `[像素栅格 ${pixelSize}PX] ${modeDesc} · 点击任意平台节点发射脉冲`
        : `[RASTER ${pixelSize}PX] ${modeDesc} · Click any platform hub to fire burst`;
  }

  // Geometry state
  let cssW = 960;
  let cssH = 560;
  let dpr = 1;
  let hubCoords: { x: number; y: number; r: number }[] = [];
  let coreCoord = { x: 460, y: 310, r: 36 };
  let pointerX = -9999;
  let pointerY = -9999;
  let inView = true;
  let simTime = 0;
  let lastFrameNow = 0;
  let reachValue = 15.27;
  let burstPulseTime = -10;

  function computeLayout() {
    const rect = stage.getBoundingClientRect();
    cssW = Math.max(300, Math.round(rect.width));
    cssH = Math.max(360, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2d.imageSmoothingEnabled = false;

    const scale = Math.min(cssW / 960, cssH / 540);
    const rFactor = Math.max(0.58, Math.min(1.12, scale));

    coreCoord = {
      x: Math.round(CORE_POS.nx * cssW),
      y: Math.round(CORE_POS.ny * cssH),
      r: Math.max(24, Math.round(38 * rFactor)),
    };

    hubCoords = HUBS.map((h) => ({
      x: Math.round(h.nx * cssW),
      y: Math.round(h.ny * cssH),
      r: Math.max(16, Math.round(h.radius * rFactor)),
    }));

    // Position HTML crisp labels cleanly over/under hubs
    coreBadge.style.left = `${coreCoord.x}px`;
    coreBadge.style.top = `${coreCoord.y}px`;

    labelEls.forEach((el, idx) => {
      const hc = hubCoords[idx];
      const hub = HUBS[idx];
      const offsetY = hub.labelPos === "top" ? -(hc.r + 14) : hc.r + 14;
      const clampedX = Math.max(66, Math.min(cssW - 66, hc.x));
      const clampedY = Math.max(34, Math.min(cssH - 34, hc.y + offsetY));
      el.style.left = `${clampedX}px`;
      el.style.top = `${clampedY}px`;
    });
  }

  // Pixel drawing primitives (strict integer pixel-grid snapping)
  function snap(v: number): number {
    return Math.floor(v / pixelSize);
  }

  function plotCell(gx: number, gy: number, color: string, alpha = 1) {
    if (alpha <= 0.02) return;
    c2d.globalAlpha = alpha;
    c2d.fillStyle = color;
    c2d.fillRect(gx * pixelSize, gy * pixelSize, pixelSize, pixelSize);
  }

  function drawPixelDisc(
    cx: number,
    cy: number,
    radiusPx: number,
    fillColor: string,
    borderColor: string | null,
    alpha = 1,
    innerHighlight?: string
  ) {
    const gcx = snap(cx);
    const gcy = snap(cy);
    const gr = Math.max(1, Math.round(radiusPx / pixelSize));
    const r2 = gr * gr + gr * 0.45;
    const innerR2 = Math.max(0, (gr - 1.15) * (gr - 1.15));
    const hiR2 = Math.max(0, (gr - 2.3) * (gr - 2.3));

    for (let dy = -gr; dy <= gr; dy++) {
      for (let dx = -gr; dx <= gr; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          if (borderColor && d2 >= innerR2) {
            plotCell(gcx + dx, gcy + dy, borderColor, alpha);
          } else if (
            innerHighlight &&
            d2 <= hiR2 &&
            dx + dy < -gr * 0.25 &&
            (dx + dy) % 2 === 0
          ) {
            plotCell(gcx + dx, gcy + dy, innerHighlight, alpha);
          } else {
            plotCell(gcx + dx, gcy + dy, fillColor, alpha);
          }
        }
      }
    }
  }

  function drawPixelRing(
    cx: number,
    cy: number,
    radiusPx: number,
    color: string,
    alpha = 1,
    dashed = false,
    dashPhase = 0
  ) {
    const gcx = snap(cx);
    const gcy = snap(cy);
    const gr = Math.max(2, Math.round(radiusPx / pixelSize));
    const steps = Math.max(24, Math.round(gr * 6.5));
    let lastKey = "";

    c2d.globalAlpha = alpha;
    c2d.fillStyle = color;

    for (let i = 0; i < steps; i++) {
      if (dashed && Math.floor((i + dashPhase) / 2) % 2 === 0) continue;
      const a = (i / steps) * Math.PI * 2;
      const gx = gcx + Math.round(Math.cos(a) * gr);
      const gy = gcy + Math.round(Math.sin(a) * gr);
      const key = `${gx},${gy}`;
      if (key === lastKey) continue;
      lastKey = key;
      c2d.fillRect(gx * pixelSize, gy * pixelSize, pixelSize, pixelSize);
    }
  }

  function drawDitherAura(
    cx: number,
    cy: number,
    radiusPx: number,
    color: string,
    alpha: number
  ) {
    const gcx = snap(cx);
    const gcy = snap(cy);
    const gr = Math.max(3, Math.round(radiusPx / pixelSize));
    const r2 = gr * gr;
    const step = pixelSize <= 4 ? 2 : 1;

    c2d.fillStyle = color;
    for (let dy = -gr; dy <= gr; dy += step) {
      for (let dx = -gr; dx <= gr; dx += step) {
        const d2 = dx * dx + dy * dy;
        if (d2 > r2) continue;
        const distNorm = Math.sqrt(d2) / gr;
        // Ordered pixel dither threshold
        const gx = gcx + dx;
        const gy = gcy + dy;
        const bayer = ((gx & 1) * 2 + (gy & 1)) / 4;
        if (distNorm < 0.85 - bayer * 0.42) {
          c2d.globalAlpha = alpha * (1 - distNorm * 0.72);
          c2d.fillRect(gx * pixelSize, gy * pixelSize, pixelSize, pixelSize);
        }
      }
    }
  }

  function evalCurvePoint(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    bend: number,
    t: number
  ): { x: number; y: number } {
    const mx = (x0 + x1) * 0.5;
    const my = (y0 + y1) * 0.5;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const cx = mx - dy * bend;
    const cy = my + dx * bend;
    const mt = 1 - t;
    return {
      x: mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
      y: mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
    };
  }

  function drawPixelCurve(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    bend: number,
    color: string,
    alpha: number,
    dotted = false
  ) {
    if (alpha <= 0.02) return;
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(10, Math.ceil(dist / (pixelSize * 1.15)));
    c2d.globalAlpha = alpha;
    c2d.fillStyle = color;
    let prevGx = -99999;
    let prevGy = -99999;

    for (let i = 0; i <= steps; i++) {
      if (dotted && i % 2 === 1) continue;
      const pt = evalCurvePoint(x0, y0, x1, y1, bend, i / steps);
      const gx = snap(pt.x);
      const gy = snap(pt.y);
      if (gx === prevGx && gy === prevGy) continue;
      prevGx = gx;
      prevGy = gy;
      c2d.fillRect(gx * pixelSize, gy * pixelSize, pixelSize, pixelSize);
    }
  }

  function getEdgeEndpoints(edge: EdgeLink): {
    x0: number;
    y0: number;
    x1: number;
    y1: number;
  } {
    if (edge.type === "sat-hub" && edge.satIdxA !== undefined) {
      const s = satellites[edge.satIdxA];
      const h = hubCoords[edge.fromHubIdx];
      return { x0: s.x, y0: s.y, x1: h.x, y1: h.y };
    }
    if (
      edge.type === "sat-sat" &&
      edge.satIdxA !== undefined &&
      edge.satIdxB !== undefined
    ) {
      const sa = satellites[edge.satIdxA];
      const sb = satellites[edge.satIdxB];
      return { x0: sa.x, y0: sa.y, x1: sb.x, y1: sb.y };
    }
    if (edge.type === "hub-core") {
      const h = hubCoords[edge.fromHubIdx];
      return { x0: h.x, y0: h.y, x1: coreCoord.x, y1: coreCoord.y };
    }
    const ha = hubCoords[edge.fromHubIdx];
    const hb = hubCoords[edge.toHubIdx];
    return { x0: ha.x, y0: ha.y, x1: hb.x, y1: hb.y };
  }

  function isHubActive(idx: number): boolean {
    if (lockedHubIdx >= 0) return idx === lockedHubIdx;
    if (activeCategory === "all") return true;
    return HUBS[idx].category === activeCategory;
  }

  function syncLabelVisuals() {
    labelEls.forEach((el, idx) => {
      const active = isHubActive(idx);
      const focused = idx === hoveredHubIdx || idx === lockedHubIdx;
      el.classList.toggle("is-dimmed", !active);
      el.classList.toggle("is-focused", focused);
      el.setAttribute("aria-pressed", String(idx === lockedHubIdx));
    });
  }

  function fireHubBurst(hubIdx: number) {
    burstPulseTime = simTime;
    const h = hubCoords[hubIdx];
    if (!h) return;
    // Redirect several packets onto hub->core & bridges connected to this hub
    let redirected = 0;
    for (let i = 0; i < packets.length && redirected < 12; i++) {
      const p = packets[i];
      const e = edges[p.edgeIdx];
      if (e.fromHubIdx === hubIdx || e.toHubIdx === hubIdx) {
        p.t = e.fromHubIdx === hubIdx ? 0.05 : 0.95;
        p.dir = e.fromHubIdx === hubIdx ? 1 : -1;
        p.color = TOKENS.paper;
        redirected++;
      }
    }
    // Emit celebratory pixel sparks
    for (let k = 0; k < 14; k++) {
      sparks.push({
        x: h.x + (Math.random() - 0.5) * h.r * 1.8,
        y: h.y + (Math.random() - 0.5) * h.r * 1.2,
        vy: -(24 + Math.random() * 38),
        life: 0,
        maxLife: 0.75 + Math.random() * 0.55,
        color: k % 2 === 0 ? TOKENS.sodium : HUBS[hubIdx].coreColor,
      });
    }
  }

  function drawFrame(now: number) {
    if (!inView && lastFrameNow > 0) return;

    const dt =
      lastFrameNow === 0 ? 0.016 : Math.min(0.05, (now - lastFrameNow) / 1000);
    lastFrameNow = now;

    if (isPlaying && ctx.isMotionOn()) {
      const modeMult =
        activeMode === "flow" ? 1.85 : activeMode === "surge" ? 1.35 : 1.0;
      simTime += dt * modeMult;
      modeElapsed += dt;
      if (modeElapsed >= MODE_CYCLE_SEC) {
        modeElapsed = 0;
        const nextIdx = (MODES.indexOf(activeMode) + 1) % MODES.length;
        activeMode = MODES[nextIdx];
        container
          .querySelectorAll<HTMLButtonElement>("[data-mode]")
          .forEach((b) =>
            b.setAttribute("aria-pressed", String(b.dataset.mode === activeMode))
          );
        if (activeMode === "surge") burstPulseTime = simTime;
        updateStatusBar();
      }
      reachValue += dt * (activeMode === "surge" ? 0.0028 : activeMode === "flow" ? 0.0014 : 0.0005);
      if (reachValue > 15.99) reachValue = 15.27;
      coreNumEl.textContent = `${reachValue.toFixed(2)}B+`;
    }

    const minDim = Math.min(cssW, cssH);
    const focusIdx = lockedHubIdx >= 0 ? lockedHubIdx : hoveredHubIdx;

    // Update satellite positions with stepped orbital breathing + pointer repulsion
    for (let i = 0; i < satellites.length; i++) {
      const s = satellites[i];
      const hc = hubCoords[s.hubIdx];
      const speedMul = activeMode === "flow" ? 1.45 : activeMode === "surge" ? 1.2 : 0.75;
      const angle = s.baseAngle + simTime * s.orbitSpeed * speedMul;
      const dist =
        (s.baseDist + Math.sin(simTime * 1.4 + s.phase) * s.orbitAmp) * minDim;
      let tx = hc.x + Math.cos(angle) * dist * 1.28;
      let ty = hc.y + Math.sin(angle) * dist * 0.96;

      // Keep inside viewport bounds neatly
      tx = Math.max(16, Math.min(cssW - 16, tx));
      ty = Math.max(16, Math.min(cssH - 16, ty));

      const pdx = tx - pointerX;
      const pdy = ty - pointerY;
      const pdist = Math.hypot(pdx, pdy);
      if (pdist < 76 && pdist > 1) {
        const push = ((76 - pdist) / 76) * 20;
        s.rx += ((pdx / pdist) * push - s.rx) * 0.22;
        s.ry += ((pdy / pdist) * push - s.ry) * 0.22;
      } else {
        s.rx *= 0.86;
        s.ry *= 0.86;
      }

      s.x = tx + s.rx;
      s.y = ty + s.ry;
    }

    // 1. Ink Background + Subtle Pixel Architectural Grid
    c2d.globalAlpha = 1;
    c2d.fillStyle = TOKENS.ink;
    c2d.fillRect(0, 0, cssW, cssH);

    const gridStepPx = Math.max(32, pixelSize * 12);
    c2d.fillStyle = "#161616";
    for (let x = 0; x < cssW; x += gridStepPx) {
      c2d.fillRect(Math.floor(x / pixelSize) * pixelSize, 0, pixelSize <= 4 ? 1 : 2, cssH);
    }
    for (let y = 0; y < cssH; y += gridStepPx) {
      c2d.fillRect(0, Math.floor(y / pixelSize) * pixelSize, cssW, pixelSize <= 4 ? 1 : 2);
    }

    // 2. Ordered-Dither Pixelated Ecosystem Auras (Zero soft blur!)
    for (const terr of CLUSTER_TERRITORIES) {
      const active =
        activeCategory === "all" || activeCategory === terr.category;
      const a = active ? 0.22 : 0.05;
      drawDitherAura(
        terr.nx * cssW,
        terr.ny * cssH,
        terr.nr * minDim * 1.28,
        terr.color,
        a
      );
    }

    // 3. Concentric Pixel Radar Rings around Core + Surge Shockwaves
    const baseRings = [coreCoord.r + 16, coreCoord.r + 48, coreCoord.r + 98, coreCoord.r + 165];
    baseRings.forEach((rad, i) => {
      drawPixelRing(
        coreCoord.x,
        coreCoord.y,
        rad,
        i === 0 ? "#22C98A" : "#263B3A",
        i === 0 ? 0.62 : 0.36,
        i % 2 === 0,
        Math.floor(simTime * 5)
      );
    });

    // Surge expanding pixel shockwaves (Mode 03 or click burst)
    let shockRadius = -1;
    if (activeMode === "surge") {
      for (let w = 0; w < 2; w++) {
        const waveProgress = ((simTime * 0.52 + w * 0.5) % 1);
        const wr = coreCoord.r + waveProgress * Math.max(cssW, cssH) * 0.56;
        if (w === 0) shockRadius = wr;
        drawPixelRing(
          coreCoord.x,
          coreCoord.y,
          wr,
          w === 0 ? TOKENS.mint : TOKENS.sodium,
          (1 - waveProgress) * 0.72,
          true,
          Math.floor(simTime * 12)
        );
      }
    } else if (simTime - burstPulseTime < 1.2) {
      const bp = (simTime - burstPulseTime) / 1.2;
      const wr = coreCoord.r + bp * minDim * 0.65;
      shockRadius = wr;
      drawPixelRing(
        coreCoord.x,
        coreCoord.y,
        wr,
        TOKENS.sodium,
        (1 - bp) * 0.85,
        false
      );
    }

    // 4. Stepped Pixelated Edges
    for (let i = 0; i < edges.length; i++) {
      const e = edges[i];
      const { x0, y0, x1, y1 } = getEdgeEndpoints(e);

      let edgeActive = true;
      if (focusIdx >= 0) {
        edgeActive = e.fromHubIdx === focusIdx || e.toHubIdx === focusIdx;
      } else if (activeCategory !== "all") {
        if (e.type === "bridge") {
          edgeActive =
            HUBS[e.fromHubIdx].category === activeCategory ||
            HUBS[e.toHubIdx].category === activeCategory;
        } else {
          edgeActive = e.category === activeCategory;
        }
      }

      let alpha = 0.24;
      let col = e.color;
      let dotted = false;

      if (e.type === "sat-sat") {
        alpha = edgeActive ? 0.16 : 0.04;
        dotted = true;
      } else if (e.type === "sat-hub") {
        alpha = edgeActive ? 0.26 : 0.05;
      } else if (e.type === "hub-core") {
        alpha = edgeActive ? (activeMode === "flow" ? 0.62 : 0.42) : 0.09;
      } else if (e.type === "bridge") {
        alpha = edgeActive
          ? activeMode === "flow"
            ? 0.56
            : activeMode === "surge"
            ? 0.36
            : 0.25
          : 0.05;
        if (activeMode === "flow" && edgeActive) {
          col = i % 2 === 0 ? TOKENS.sodium : e.color;
        }
      }

      if (focusIdx >= 0 && edgeActive && (e.type === "hub-core" || e.type === "bridge")) {
        alpha = 0.72;
        col = TOKENS.paper;
      }

      drawPixelCurve(x0, y0, x1, y1, e.bend, col, alpha, dotted);
    }

    // 5. Pixelated Satellite Nodes
    for (let i = 0; i < satellites.length; i++) {
      const s = satellites[i];
      const active = isHubActive(s.hubIdx);
      const distFromCore = Math.hypot(s.x - coreCoord.x, s.y - coreCoord.y);
      const hitByWave =
        shockRadius > 0 && Math.abs(distFromCore - shockRadius) < 28;

      const gx = snap(s.x);
      const gy = snap(s.y);
      const sz = s.sizeCells;
      const fill = hitByWave ? TOKENS.paper : s.color;
      const alpha = active ? (hitByWave ? 1 : 0.88) : 0.16;

      c2d.globalAlpha = alpha;
      c2d.fillStyle = fill;

      if (sz === 1) {
        c2d.fillRect(gx * pixelSize, gy * pixelSize, pixelSize, pixelSize);
      } else if (sz === 2) {
        // Crisp 2x2 pixel block with 1px inner highlight
        c2d.fillRect((gx - 1) * pixelSize, (gy - 1) * pixelSize, pixelSize * 2, pixelSize * 2);
        if (active) {
          c2d.fillStyle = TOKENS.paper;
          c2d.globalAlpha = 0.45;
          c2d.fillRect((gx - 1) * pixelSize, (gy - 1) * pixelSize, pixelSize, pixelSize);
        }
      } else {
        // Pixelated plus/octagon 3x3 block
        c2d.fillRect((gx - 1) * pixelSize, gy * pixelSize, pixelSize * 3, pixelSize);
        c2d.fillRect(gx * pixelSize, (gy - 1) * pixelSize, pixelSize, pixelSize * 3);
        if (active) {
          c2d.fillStyle = hitByWave ? TOKENS.sodium : TOKENS.paper;
          c2d.globalAlpha = 0.65;
          c2d.fillRect(gx * pixelSize, gy * pixelSize, pixelSize, pixelSize);
        }
      }

      // In Surge mode, occasionally spawn rising pixel chevrons/sparks
      if (
        isPlaying &&
        ctx.isMotionOn() &&
        activeMode === "surge" &&
        active &&
        hitByWave &&
        sparks.length < 48 &&
        Math.random() < 0.08
      ) {
        sparks.push({
          x: s.x,
          y: s.y,
          vy: -(22 + Math.random() * 28),
          life: 0,
          maxLife: 0.7 + Math.random() * 0.4,
          color: Math.random() > 0.5 ? TOKENS.sodium : TOKENS.mint,
        });
      }
    }

    // 6. Streaming Pixel Packets with Stepped Tails
    const speedFactor =
      activeMode === "flow" ? 2.4 : activeMode === "surge" ? 1.65 : 1.0;
    const tailLen = activeMode === "flow" ? 4 : 2;

    for (let i = 0; i < packets.length; i++) {
      const p = packets[i];
      const e = edges[p.edgeIdx];
      const edgeActive =
        focusIdx >= 0
          ? e.fromHubIdx === focusIdx || e.toHubIdx === focusIdx
          : activeCategory === "all" ||
            e.category === activeCategory ||
            (e.type === "bridge" &&
              (HUBS[e.fromHubIdx].category === activeCategory ||
                HUBS[e.toHubIdx].category === activeCategory));

      if (isPlaying && ctx.isMotionOn()) {
        p.t += p.dir * p.speed * speedFactor * dt;
        if (p.t > 1) {
          p.t = 0;
          if (e.type === "hub-core") reachValue += 0.0002;
        } else if (p.t < 0) {
          p.t = 1;
        }
      }

      if (!edgeActive) continue;

      const { x0, y0, x1, y1 } = getEdgeEndpoints(e);
      for (let k = tailLen; k >= 0; k--) {
        const tt = Math.max(0, Math.min(1, p.t - p.dir * k * 0.028));
        const pt = evalCurvePoint(x0, y0, x1, y1, e.bend, tt);
        const gx = snap(pt.x);
        const gy = snap(pt.y);
        const a = k === 0 ? 1 : (1 - k / (tailLen + 1)) * 0.65;
        const col = k === 0 ? TOKENS.paper : p.color;
        c2d.globalAlpha = a;
        c2d.fillStyle = col;
        const block = k === 0 && p.size === 2 ? pixelSize * 2 : pixelSize;
        c2d.fillRect(gx * pixelSize, gy * pixelSize, block, block);
      }
    }

    // 7. Seven Pixelated Platform Hub Nodes
    for (let i = 0; i < HUBS.length; i++) {
      const hub = HUBS[i];
      const hc = hubCoords[i];
      const active = isHubActive(i);
      const focused = i === hoveredHubIdx || i === lockedHubIdx;
      const pulseR =
        activeMode === "surge" && active
          ? Math.round(Math.sin(simTime * 4 + i) * 3)
          : 0;

      // Outer stepped pixel halo ring
      if (active) {
        drawPixelRing(
          hc.x,
          hc.y,
          hc.r + 7 + pulseR,
          focused ? TOKENS.sodium : hub.color,
          focused ? 0.95 : 0.55,
          !focused,
          Math.floor(simTime * 4) + i
        );
      }

      // Main pixelated disc
      drawPixelDisc(
        hc.x,
        hc.y,
        hc.r + (focused ? 2 : 0),
        hub.color,
        focused ? TOKENS.sodium : TOKENS.paper,
        active ? 1 : 0.22,
        hub.coreColor
      );
    }

    // 8. Central Pixelated 15.27B+ Core Hub
    const corePulse =
      activeMode === "surge" ? Math.round(Math.sin(simTime * 5) * 3) : 0;
    drawPixelRing(
      coreCoord.x,
      coreCoord.y,
      coreCoord.r + 7 + corePulse,
      TOKENS.mint,
      0.85,
      true,
      Math.floor(simTime * 6)
    );
    drawPixelDisc(
      coreCoord.x,
      coreCoord.y,
      coreCoord.r,
      "#139E78",
      TOKENS.mint,
      1,
      "#4AF0BE"
    );

    // 9. Rising Pixel Sparks (Surge / Click Burst)
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      if (isPlaying && ctx.isMotionOn()) {
        sp.life += dt;
        sp.y += sp.vy * dt;
      }
      if (sp.life >= sp.maxLife) {
        sparks.splice(i, 1);
        continue;
      }
      const alpha = 1 - sp.life / sp.maxLife;
      const gx = snap(sp.x);
      const gy = snap(sp.y);
      // Draw tiny 3-pixel upward chevron `^`
      plotCell(gx, gy, sp.color, alpha);
      plotCell(gx - 1, gy + 1, sp.color, alpha * 0.8);
      plotCell(gx + 1, gy + 1, sp.color, alpha * 0.8);
    }

    c2d.globalAlpha = 1;
  }

  // Controls wiring
  container
    .querySelectorAll<HTMLButtonElement>("[data-cat]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = (btn.dataset.cat as NetworkCategory) || "all";
        lockedHubIdx = -1;
        container
          .querySelectorAll<HTMLButtonElement>("[data-cat]")
          .forEach((b) =>
            b.setAttribute("aria-pressed", String(b === btn))
          );
        syncLabelVisuals();
        updateStatusBar();
        if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
      });
    });

  container
    .querySelectorAll<HTMLButtonElement>("[data-mode]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMode = (btn.dataset.mode as NetworkMode) || "cluster";
        modeElapsed = 0;
        container
          .querySelectorAll<HTMLButtonElement>("[data-mode]")
          .forEach((b) =>
            b.setAttribute("aria-pressed", String(b === btn))
          );
        if (activeMode === "surge") {
          burstPulseTime = simTime;
        }
        updateStatusBar();
        if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
      });
    });

  pxBtn.addEventListener("click", () => {
    pixelSize = pixelSize === 4 ? 6 : pixelSize === 6 ? 8 : 4;
    pxBtn.textContent = `PX:${pixelSize}`;
    updateStatusBar();
    drawFrame(performance.now());
  });

  playBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    playBtn.setAttribute("aria-pressed", String(isPlaying));
    playBtn.textContent = isPlaying ? "❚❚" : "▶";
    if (isPlaying) {
      lastFrameNow = performance.now();
    }
  });

  openPlatBtn.addEventListener("click", () => {
    ctx.navigate("#/platforms");
  });

  // Hub label & canvas pointer interactions
  labelEls.forEach((el, idx) => {
    el.addEventListener("mouseenter", () => {
      hoveredHubIdx = idx;
      syncLabelVisuals();
      updateStatusBar();
      if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
    });
    el.addEventListener("mouseleave", () => {
      if (hoveredHubIdx === idx) hoveredHubIdx = -1;
      syncLabelVisuals();
      updateStatusBar();
      if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
    });
    el.addEventListener("click", () => {
      lockedHubIdx = lockedHubIdx === idx ? -1 : idx;
      fireHubBurst(idx);
      syncLabelVisuals();
      updateStatusBar();
      if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
    });
  });

  const onPointerMove = (e: PointerEvent) => {
    const rect = stage.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;

    let hit = -1;
    for (let i = 0; i < hubCoords.length; i++) {
      const hc = hubCoords[i];
      if (Math.hypot(pointerX - hc.x, pointerY - hc.y) <= hc.r + 12) {
        hit = i;
        break;
      }
    }

    if (hit !== hoveredHubIdx) {
      hoveredHubIdx = hit;
      syncLabelVisuals();
      updateStatusBar();
      if (hit >= 0) {
        const h = HUBS[hit];
        tooltip.show(
          new DOMRect(e.clientX, e.clientY, 1, 1),
          `${h.name} · ${h.metric[lang]} — ${h.detail[lang]}`,
          true
        );
      } else {
        tooltip.hide();
      }
      if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
    } else if (hit >= 0) {
      const h = HUBS[hit];
      tooltip.show(
        new DOMRect(e.clientX, e.clientY, 1, 1),
        `${h.name} · ${h.metric[lang]} — ${h.detail[lang]}`,
        true
      );
    }
  };

  const onPointerLeave = () => {
    pointerX = -9999;
    pointerY = -9999;
    hoveredHubIdx = -1;
    tooltip.hide();
    syncLabelVisuals();
    updateStatusBar();
  };

  const onStageClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest(".pnet-hub-label")) return;
    const rect = stage.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    for (let i = 0; i < hubCoords.length; i++) {
      const hc = hubCoords[i];
      if (Math.hypot(cx - hc.x, cy - hc.y) <= hc.r + 14) {
        lockedHubIdx = lockedHubIdx === i ? -1 : i;
        fireHubBurst(i);
        syncLabelVisuals();
        updateStatusBar();
        if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
        return;
      }
    }

    // Clicking core triggers global surge pulse
    if (Math.hypot(cx - coreCoord.x, cy - coreCoord.y) <= coreCoord.r + 18) {
      lockedHubIdx = -1;
      burstPulseTime = simTime;
      syncLabelVisuals();
      updateStatusBar();
      if (!isPlaying || !ctx.isMotionOn()) drawFrame(performance.now());
    }
  };

  stage.addEventListener("pointermove", onPointerMove);
  stage.addEventListener("pointerleave", onPointerLeave);
  stage.addEventListener("click", onStageClick);

  // Resize & visibility observers
  computeLayout();
  syncLabelVisuals();
  updateStatusBar();
  drawFrame(performance.now());

  const ro = new ResizeObserver(() => {
    computeLayout();
    drawFrame(performance.now());
  });
  ro.observe(stage);

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView) {
        lastFrameNow = performance.now();
      }
    },
    { threshold: 0.04 }
  );
  io.observe(stage);

  const onGlobalMotion = () => {
    isPlaying = ctx.isMotionOn();
    playBtn.setAttribute("aria-pressed", String(isPlaying));
    playBtn.textContent = isPlaying ? "❚❚" : "▶";
    drawFrame(performance.now());
  };
  window.addEventListener("matrix:motionchange", onGlobalMotion);

  motionScheduler.add(drawFrame);

  ctx.addCleanup(() => {
    motionScheduler.remove(drawFrame);
    ro.disconnect();
    io.disconnect();
    stage.removeEventListener("pointermove", onPointerMove);
    stage.removeEventListener("pointerleave", onPointerLeave);
    stage.removeEventListener("click", onStageClick);
    window.removeEventListener("matrix:motionchange", onGlobalMotion);
    tooltip.hide();
  });
}
