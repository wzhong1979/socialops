import { TOKENS } from "./data";
import type { AppContext } from "./homeView";
import { esc, motionScheduler, svgPixelIcon } from "./pixelEngine";
import {
  REF_ACCOUNT_ANALYTICS_ROWS,
  REF_AGENT_PRESET_PROMPTS,
  REF_AGENT_TASK_CARDS,
  REF_ANALYTICS_7D_BARS,
  REF_CALENDAR_SCHEDULES,
  REF_CONTENT_TASKS,
  REF_DIAGNOSTIC_DEVICES,
  REF_MEDIA_ASSETS,
  REF_MEDIA_INFLUENCE_SPARKS,
  REF_MOTION_HUBS,
  REF_OVERVIEW_30D_SERIES,
  REF_OVERVIEW_7D_SERIES,
  REF_SCREENING_LOG_ENTRIES,
  REF_VIDEO_TEMPLATES,
  type RefDashboardTabId,
} from "./refurbishedData";

type ClusterId = "all" | "video" | "social" | "community";

interface LeafNode {
  id: string;
  x: number;
  y: number;
  r: number;
  cluster: "video" | "social" | "community";
  color: string;
  stroke: string;
}

interface TopologyEdge {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  fromId: string;
  toId: string;
  curve: number;
  kind: "intra" | "bridge";
  color: string;
  animated: boolean;
  dur: number;
  phase: number;
  cluster: "video" | "social" | "community" | "bridge";
}

function seeded(n: number): number {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
}

function pixelDashGlyph(key: string): string {
  const map: Record<string, string[]> = {
    overview: ["##.##", "##.##", ".....", "##.##", "##.##"],
    agent: [".###.", "#####", "#.#.#", "#####", ".#.#."],
    accounts: [".##..", "####.", ".....", ".###.", "#####"],
    templates: ["#####", "#.#.#", "#####", "#.#.#", "#####"],
    publishing: [".#.#.", "#####", "#...#", "#.#.#", "#####"],
    library: ["###..", "#####", "#...#", "#...#", "#####"],
    analytics: ["....#", "..#.#", "..#.#", "#.#.#", "#####"],
    Play: ["#....", "###..", "#####", "###..", "#...."],
    BarChart3: ["....#", "..#.#", "..#.#", "#.#.#", "#####"],
    Calendar: [".#.#.", "#####", "#...#", "#.#.#", "#####"],
    RefreshCw: [".###.", "#...#", "#....", "#...#", ".###."],
    Users: [".##..", "####.", ".....", ".###.", "#####"],
    Search: [".###.", "#...#", ".###.", "...#.", "....#"],
    Edit3: ["...##", "..##.", ".##..", "##...", "#####"],
    Eye: [".###.", "#...#", "#.#.#", "#...#", ".###."],
    Compass: ["..#..", ".#.#.", "#.#.#", ".#.#.", "..#.."],
    Settings: [".#.#.", "#####", "#.#.#", "#####", ".#.#."],
    HelpCircle: [".###.", "#...#", "..##.", ".....", "..#.."],
    ShieldCheck: ["#####", "#...#", "#.#.#", ".#.#.", "..#.."],
    Send: ["....#", "..###", "#####", "..###", "....#"],
  };
  const g = map[key] || map.overview;
  let rects = "";
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if (g[y][x] === "#") rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg width="14" height="14" viewBox="0 0 5 5" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${rects}</svg>`;
}

/**
 * Verbatim MatrixMotionDiagram from http://127.0.0.1:4174,
 * strictly rendered in the Swiss pixel aesthetic (4px stepped raster grid, 0px radius, 2px borders).
 */
export function initRefurbishedMotionDiagram(container: HTMLElement, ctx: AppContext) {
  const lang = ctx.getLang();
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);

  let stage = 1;
  let clusterFocus: ClusterId = "all";
  let hoveredNodeId: string | null = null;
  let isPlaying = ctx.isMotionOn();
  let tick = 0;
  let simTime = 0;
  let lastNow = 0;
  let inView = true;

  const stages = [
    {
      id: 0,
      label: t("01 全网集群", "01 Mesh"),
      caption: t(
        "280+ 活跃账号节点构成 7 大海外平台高密协同网络",
        "288 interconnected nodes across 7 major global media ecosystems"
      ),
    },
    {
      id: 1,
      label: t("02 高速流转", "02 Fast Relay"),
      caption: t(
        "热点脚本与爆款信号在节点间高频实时交换，双向加速破圈",
        "Winning creative & engagement signals cascade rapidly across clusters"
      ),
    },
    {
      id: 2,
      label: t("03 势能跃升", "03 Impact Surge"),
      caption: t(
        "各主流媒体品牌声量与认知占比同步持续攀升，形成指数影响力",
        "Share of voice & media influence visibly surge across global channels"
      ),
    },
  ];

  // Build deterministic 280+ node dense topology matching 127.0.0.1:4174 coordinates (680x440)
  const clusterSpecs = [
    {
      cluster: "community" as const,
      cx: 152,
      cy: 232,
      rx: 126,
      ry: 146,
      count: 96,
      hubs: ["x-hub", "reddit-hub", "fb-hub"],
      colors: ["#818CF8", "#6366F1", "#60A5FA", "#A78BFA"],
      strokes: ["#C7D2FE", "#A5B4FC", "#BFDBFE", "#DDD6FE"],
      seedOffset: 100,
    },
    {
      cluster: "social" as const,
      cx: 486,
      cy: 136,
      rx: 124,
      ry: 84,
      count: 88,
      hubs: ["ig-hub", "threads-hub"],
      colors: ["#F97316", "#FB7185", "#F59E0B", "#FB923C"],
      strokes: ["#FED7AA", "#FECDD3", "#FDE68A", "#FFEDD5"],
      seedOffset: 450,
    },
    {
      cluster: "video" as const,
      cx: 494,
      cy: 308,
      rx: 130,
      ry: 88,
      count: 96,
      hubs: ["tt-hub", "yt-hub"],
      colors: ["#10B981", "#14B8A6", "#34D399", "#2DD4BF"],
      strokes: ["#A7F3D0", "#99F6E4", "#D1FAE5", "#CCFBF1"],
      seedOffset: 800,
    },
  ];

  const leafNodes: LeafNode[] = [];
  const edges: TopologyEdge[] = [];
  const hubMap = Object.fromEntries(REF_MOTION_HUBS.map((h) => [h.id, h]));

  clusterSpecs.forEach((spec) => {
    const cLeaves: LeafNode[] = [];
    for (let i = 0; i < spec.count; i++) {
      const idx = spec.seedOffset + i;
      const angle = i * 2.39996 + seeded(idx) * 0.62;
      const radial = 0.18 + 0.82 * Math.pow((i + 0.5) / spec.count, 0.58);
      const rawX = spec.cx + Math.cos(angle) * spec.rx * radial + (seeded(idx + 3) - 0.5) * 22;
      const rawY = spec.cy + Math.sin(angle) * spec.ry * radial + (seeded(idx + 7) - 0.5) * 18;
      const x = Math.max(20, Math.min(660, Math.round(rawX * 10) / 10));
      const y = Math.max(52, Math.min(388, Math.round(rawY * 10) / 10));
      const r = Number((2.2 + seeded(idx + 11) * 4.0).toFixed(1));
      const ci = i % spec.colors.length;
      const leaf: LeafNode = {
        id: `${spec.cluster}-n${i}`,
        x,
        y,
        r,
        cluster: spec.cluster,
        color: spec.colors[ci],
        stroke: spec.strokes[ci],
      };
      cLeaves.push(leaf);
      leafNodes.push(leaf);

      // Connect leaf to closest hub
      let bestHub = hubMap[spec.hubs[0]];
      let bestDist = Infinity;
      spec.hubs.forEach((hid) => {
        const cand = hubMap[hid];
        const d = Math.hypot(cand.x - x, cand.y - y);
        if (d < bestDist) {
          bestDist = d;
          bestHub = cand;
        }
      });
      edges.push({
        fromX: bestHub.x,
        fromY: bestHub.y,
        toX: x,
        toY: y,
        fromId: bestHub.id,
        toId: leaf.id,
        curve: (seeded(idx + 19) - 0.5) * 26,
        kind: "intra",
        color: leaf.color,
        animated: i % 4 === 0,
        dur: 0.9 + seeded(idx + 23) * 0.6,
        phase: seeded(idx + 37),
        cluster: spec.cluster,
      });
    }

    // Sparse local mesh edges between nearby leaves
    for (let i = 0; i < cLeaves.length; i += 2) {
      const a = cLeaves[i];
      const b = cLeaves[(i + 3) % cLeaves.length];
      if (Math.hypot(a.x - b.x, a.y - b.y) < 110) {
        edges.push({
          fromX: a.x,
          fromY: a.y,
          toX: b.x,
          toY: b.y,
          fromId: a.id,
          toId: b.id,
          curve: ((i % 2 === 0 ? 1 : -1) * 10),
          kind: "intra",
          color: a.color,
          animated: false,
          dur: 1.2,
          phase: seeded(i),
          cluster: spec.cluster,
        });
      }
    }
  });

  // Hub-to-hub and hub-to-core bridges
  const bridgeDefs: [string, string, number, string][] = [
    ["x-hub", "reddit-hub", -22, "#818CF8"],
    ["x-hub", "fb-hub", 24, "#818CF8"],
    ["ig-hub", "threads-hub", -20, "#F97316"],
    ["tt-hub", "yt-hub", 22, "#10B981"],
    ["tt-hub", "ig-hub", 46, "#F59E0B"],
    ["tt-hub", "x-hub", 54, "#34D399"],
    ["ig-hub", "x-hub", -48, "#FB7185"],
    ["threads-hub", "reddit-hub", -36, "#A78BFA"],
    ["yt-hub", "fb-hub", 26, "#38BDF8"],
    ["tt-hub", "reddit-hub", -58, "#2DD4BF"],
    ["ig-hub", "fb-hub", 44, "#FB923C"],
    ["threads-hub", "tt-hub", -28, "#F43F5E"],
    ["yt-hub", "ig-hub", 32, "#14B8A6"],
    ["x-hub", "matrix-core", -16, "#818CF8"],
    ["fb-hub", "matrix-core", 18, "#60A5FA"],
    ["reddit-hub", "matrix-core", -24, "#6366F1"],
    ["ig-hub", "matrix-core", -20, "#F97316"],
    ["threads-hub", "matrix-core", 15, "#FB7185"],
    ["tt-hub", "matrix-core", 18, "#10B981"],
    ["yt-hub", "matrix-core", -14, "#2DD4BF"],
  ];

  bridgeDefs.forEach(([fromId, toId, curve, color], i) => {
    const a = hubMap[fromId];
    const b = hubMap[toId];
    if (!a || !b) return;
    edges.push({
      fromX: a.x,
      fromY: a.y,
      toX: b.x,
      toY: b.y,
      fromId,
      toId,
      curve,
      kind: "bridge",
      color,
      animated: true,
      dur: 0.78 + (i % 5) * 0.12,
      phase: (i * 0.17) % 1,
      cluster: "bridge",
    });
  });

  container.innerHTML = `
    <div class="v2-motion-shell">
      <div class="v2-motion-top">
        <div class="v2-motion-group" role="group" aria-label="${esc(t("平台生态筛选", "Cluster filter"))}">
          ${[
            { id: "all", label: t("全部", "All"), dot: "#5EEAD4" },
            { id: "video", label: t("短视频", "Video"), dot: "#10B981" },
            { id: "social", label: t("视觉", "Visual"), dot: "#F97316" },
            { id: "community", label: t("社区", "Community"), dot: "#818CF8" },
          ]
            .map(
              (c) => `
            <button type="button" class="v2-m-btn t-micro ${c.id === "all" ? "is-active" : ""}" data-v2-cluster="${c.id}">
              <span class="v2-m-dot" style="background:${c.dot}"></span>
              <span>${esc(c.label)}</span>
            </button>
          `
            )
            .join("")}
        </div>
        <div class="v2-motion-group" role="group" aria-label="${esc(t("切换演示阶段", "Stage controls"))}">
          ${stages
            .map(
              (s) => `
            <button type="button" class="v2-m-btn v2-m-stage-btn t-micro ${s.id === stage ? "is-active" : ""}" data-v2-stage="${s.id}">
              <span>${esc(s.label)}</span>
            </button>
          `
            )
            .join("")}
          <button type="button" class="v2-m-btn v2-m-play-btn t-micro" id="v2-m-play" aria-label="${esc(
            isPlaying ? t("暂停动图", "Pause animation") : t("播放动图", "Play animation")
          )}">${isPlaying ? "❚❚" : "▶"}</button>
        </div>
      </div>

      <div class="v2-motion-stage" id="v2-m-stage">
        <canvas class="v2-motion-canvas" id="v2-m-canvas" aria-label="${esc(
          t(
            "近 300 个社媒账号节点高速交换信息并持续放大各大海外平台品牌影响力的动态网络图",
            "Dense 288-node cross-platform network visualizing rapid signal exchange and rising media influence"
          )
        )}"></canvas>
        <div class="v2-motion-labels" id="v2-m-labels">
          ${REF_MOTION_HUBS.filter((h) => h.id !== "matrix-core")
            .map(
              (h) => `
            <button type="button" class="v2-m-hub-tag v2-m-pos-${h.labelPos}" data-v2-hub="${h.id}" style="left:${(h.x / 680) * 100}%;top:${(h.y / 440) * 100}%;--hub-c:${h.color};--hub-s:${h.stroke}">
              <span class="v2-m-hub-name">${esc(h.label)}</span>
              <span class="v2-m-hub-met t-mono">${esc(lang === "zh" ? h.metricZh : h.metricEn)}</span>
            </button>
          `
            )
            .join("")}
          <div class="v2-m-core-tag" style="left:${(344 / 680) * 100}%;top:${(222 / 440) * 100}%">
            <span class="v2-m-core-val t-mono" id="v2-m-core-val">15.11B+</span>
            <span class="v2-m-core-lbl">${esc(t("全网影响力", "IMPACT"))}</span>
          </div>
        </div>
      </div>

      <div class="v2-motion-bottom">
        <div class="v2-m-caption t-micro">
          <span class="v2-m-dot" id="v2-m-cap-dot" style="background:#5EEAD4"></span>
          <span id="v2-m-cap-text">${esc(stages[stage].caption)}</span>
        </div>
        <div class="v2-m-meter t-micro">
          <span class="v2-m-lift t-mono tnum" id="v2-m-lift">+40.7%</span>
          <span class="v2-m-lift-lbl">${esc(t("各大媒体影响力增速", "Media Lift"))}</span>
          <span class="v2-m-sparks" id="v2-m-sparks">
            ${REF_MEDIA_INFLUENCE_SPARKS.map(
              (b) => `<span class="v2-m-spark" title="${b.id}" style="height:${b.base}%;background:${b.color}"></span>`
            ).join("")}
          </span>
        </div>
      </div>
    </div>
  `;

  const stageEl = container.querySelector<HTMLElement>("#v2-m-stage")!;
  const canvas = container.querySelector<HTMLCanvasElement>("#v2-m-canvas")!;
  const c2d = canvas.getContext("2d");
  if (!c2d) return;

  const coreValEl = container.querySelector<HTMLElement>("#v2-m-core-val")!;
  const capDotEl = container.querySelector<HTMLElement>("#v2-m-cap-dot")!;
  const capTextEl = container.querySelector<HTMLElement>("#v2-m-cap-text")!;
  const liftEl = container.querySelector<HTMLElement>("#v2-m-lift")!;
  const sparkEls = Array.from(container.querySelectorAll<HTMLElement>(".v2-m-spark"));
  const playBtn = container.querySelector<HTMLButtonElement>("#v2-m-play")!;
  const hubTags = Array.from(container.querySelectorAll<HTMLButtonElement>("[data-v2-hub]"));

  function updateHud() {
    const influenceIndex = (15.02 + tick * 0.014 + stage * 0.09).toFixed(2);
    const liftPct = (34.2 + tick * 0.4 + stage * 6.5).toFixed(1);
    coreValEl.textContent = `${influenceIndex}B+`;
    liftEl.textContent = `+${liftPct}%`;

    const hovered = hoveredNodeId ? hubMap[hoveredNodeId] : null;
    if (hovered) {
      capDotEl.style.background = hovered.color;
      capTextEl.textContent = `${hovered.label}: ${lang === "zh" ? hovered.synergyZh : hovered.synergyEn}`;
    } else {
      capDotEl.style.background = "#5EEAD4";
      capTextEl.textContent = stages[stage].caption;
    }

    sparkEls.forEach((el, i) => {
      const bar = REF_MEDIA_INFLUENCE_SPARKS[i];
      const wave = Math.sin((tick + i * 3) * 0.45) * 14 + stage * 8;
      const h = Math.min(100, Math.max(24, bar.base + wave));
      el.style.height = `${h}%`;
    });

    container.querySelectorAll<HTMLButtonElement>("[data-v2-stage]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.v2Stage) === stage);
    });
    container.querySelectorAll<HTMLButtonElement>("[data-v2-cluster]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.v2Cluster === clusterFocus);
    });
    hubTags.forEach((btn) => {
      const hid = btn.dataset.v2Hub || "";
      const h = hubMap[hid];
      const lit =
        hoveredNodeId
          ? hid === hoveredNodeId ||
            edges.some((e) => (e.fromId === hoveredNodeId && e.toId === hid) || (e.toId === hoveredNodeId && e.fromId === hid))
          : clusterFocus === "all" || h?.cluster === clusterFocus;
      btn.classList.toggle("is-dimmed", !lit);
      btn.classList.toggle("is-hovered", hid === hoveredNodeId);
    });
  }

  let cssW = 960;
  let cssH = 540;
  const px = 4;

  function resize() {
    const r = stageEl.getBoundingClientRect();
    cssW = Math.max(320, Math.round(r.width));
    cssH = Math.max(340, Math.round(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c2d!.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2d!.imageSmoothingEnabled = false;
  }

  function sx(x: number) {
    return (x / 680) * cssW;
  }
  function sy(y: number) {
    return (y / 440) * cssH;
  }
  function snap(v: number) {
    return Math.floor(v / px) * px;
  }

  function drawPixelDisc(cx: number, cy: number, rad: number, fill: string, stroke: string, alpha: number) {
    const gcx = Math.floor(cx / px);
    const gcy = Math.floor(cy / px);
    const gr = Math.max(1, Math.round(rad / px));
    const r2 = gr * gr + gr * 0.4;
    const innerR2 = Math.max(0, (gr - 1.1) * (gr - 1.1));
    c2d!.globalAlpha = alpha;
    for (let dy = -gr; dy <= gr; dy++) {
      for (let dx = -gr; dx <= gr; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          c2d!.fillStyle = d2 >= innerR2 ? stroke : fill;
          c2d!.fillRect((gcx + dx) * px, (gcy + dy) * px, px, px);
        }
      }
    }
  }

  function drawPixelRing(cx: number, cy: number, rad: number, color: string, alpha: number, dashed = false) {
    const gcx = Math.floor(cx / px);
    const gcy = Math.floor(cy / px);
    const gr = Math.max(2, Math.round(rad / px));
    const steps = Math.max(24, gr * 6);
    c2d!.globalAlpha = alpha;
    c2d!.fillStyle = color;
    for (let i = 0; i < steps; i++) {
      if (dashed && Math.floor(i / 2) % 2 === 0) continue;
      const a = (i / steps) * Math.PI * 2;
      const gx = gcx + Math.round(Math.cos(a) * gr);
      const gy = gcy + Math.round(Math.sin(a) * gr);
      c2d!.fillRect(gx * px, gy * px, px, px);
    }
  }

  function evalQ(x0: number, y0: number, x1: number, y1: number, curve: number, tVal: number) {
    const mx = (x0 + x1) * 0.5;
    const my = (y0 + y1) * 0.5;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const cx = mx + (-dy / len) * curve;
    const cy = my + (dx / len) * curve;
    const mt = 1 - tVal;
    return {
      x: mt * mt * x0 + 2 * mt * tVal * cx + tVal * tVal * x1,
      y: mt * mt * y0 + 2 * mt * tVal * cy + tVal * tVal * y1,
    };
  }

  function drawFrame(now: number) {
    if (!inView && lastNow > 0) return;
    const dt = lastNow === 0 ? 0.016 : Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    if (isPlaying && ctx.isMotionOn()) {
      simTime += dt * (stage === 1 ? 1.55 : stage === 2 ? 1.25 : 0.9);
    }

    c2d!.globalAlpha = 1;
    c2d!.fillStyle = TOKENS.ink;
    c2d!.fillRect(0, 0, cssW, cssH);

    // Subtle crisp pixel grid
    c2d!.fillStyle = "#161616";
    for (let x = 0; x < cssW; x += 48) c2d!.fillRect(x, 0, 1, cssH);
    for (let y = 0; y < cssH; y += 48) c2d!.fillRect(0, y, cssW, 1);

    // Expanding stepped pixel waves from matrix-core
    const coreX = sx(344);
    const coreY = sy(222);
    if (isPlaying && ctx.isMotionOn()) {
      for (let w = 0; w < 3; w++) {
        const prog = (simTime * 0.38 + w / 3) % 1;
        const rad = 28 + prog * Math.min(cssW, cssH) * 0.44;
        drawPixelRing(coreX, coreY, rad, "#5EEAD4", (1 - prog) * 0.48, w % 2 === 1);
      }
    }

    // Stepped edges & packets
    for (let i = 0; i < edges.length; i++) {
      const e = edges[i];
      const lit = hoveredNodeId
        ? e.fromId === hoveredNodeId || e.toId === hoveredNodeId
        : clusterFocus === "all" || e.cluster === clusterFocus || e.cluster === "bridge";
      const x0 = sx(e.fromX);
      const y0 = sy(e.fromY);
      const x1 = sx(e.toX);
      const y1 = sy(e.toY);
      const steps = e.kind === "bridge" ? 28 : 14;
      c2d!.fillStyle = e.color;
      c2d!.globalAlpha = lit ? (e.kind === "bridge" ? 0.42 : 0.2) : 0.05;
      for (let s = 0; s <= steps; s++) {
        const pt = evalQ(x0, y0, x1, y1, e.curve * (cssW / 680), s / steps);
        c2d!.fillRect(snap(pt.x), snap(pt.y), px, px);
      }

      if (e.animated && lit && isPlaying && ctx.isMotionOn()) {
        const speed = stage === 1 ? 1.45 : stage === 2 ? 1.2 : 0.85;
        const rawT = (simTime * (speed / e.dur) + e.phase) % 1;
        const tVal = stage === 0 && e.toId === "matrix-core" ? 1 - rawT : rawT;
        const pt = evalQ(x0, y0, x1, y1, e.curve * (cssW / 680), tVal);
        c2d!.globalAlpha = 1;
        c2d!.fillStyle = e.kind === "bridge" ? TOKENS.sodium : TOKENS.paper;
        const sz = e.kind === "bridge" ? px * 2 : px;
        c2d!.fillRect(snap(pt.x), snap(pt.y), sz, sz);
      }
    }

    // 280 Leaf nodes
    for (let i = 0; i < leafNodes.length; i++) {
      const n = leafNodes[i];
      const lit = hoveredNodeId
        ? edges.some((e) => (e.fromId === hoveredNodeId && e.toId === n.id) || (e.toId === hoveredNodeId && e.fromId === n.id))
        : clusterFocus === "all" || n.cluster === clusterFocus;
      c2d!.globalAlpha = lit ? 0.86 : 0.14;
      c2d!.fillStyle = n.color;
      const sz = n.r > 4.4 ? px * 2 : px;
      c2d!.fillRect(snap(sx(n.x)), snap(sy(n.y)), sz, sz);
    }

    // 8 Major Platform Hubs + Matrix Core
    const scaleR = Math.min(cssW / 680, cssH / 440);
    REF_MOTION_HUBS.forEach((h) => {
      const lit = hoveredNodeId
        ? h.id === hoveredNodeId ||
          edges.some((e) => (e.fromId === hoveredNodeId && e.toId === h.id) || (e.toId === hoveredNodeId && e.fromId === h.id))
        : clusterFocus === "all" || h.cluster === clusterFocus || h.cluster === "core";
      const rad = (h.r + (stage === 2 ? 2 : 0) + (hoveredNodeId === h.id ? 2 : 0)) * scaleR;
      const hx = sx(h.x);
      const hy = sy(h.y);
      if (h.id === "matrix-core") {
        drawPixelRing(hx, hy, rad + 8, "#5EEAD4", 0.65, true);
      }
      drawPixelDisc(hx, hy, rad, h.color, hoveredNodeId === h.id ? TOKENS.sodium : h.stroke, lit ? 1 : 0.25);
    });

    c2d!.globalAlpha = 1;
  }

  container.querySelectorAll<HTMLButtonElement>("[data-v2-cluster]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clusterFocus = (btn.dataset.v2Cluster as ClusterId) || "all";
      updateHud();
      drawFrame(performance.now());
    });
  });

  container.querySelectorAll<HTMLButtonElement>("[data-v2-stage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stage = Number(btn.dataset.v2Stage);
      isPlaying = false;
      playBtn.textContent = "▶";
      updateHud();
      drawFrame(performance.now());
    });
  });

  playBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    playBtn.textContent = isPlaying ? "❚❚" : "▶";
    playBtn.setAttribute("aria-label", isPlaying ? t("暂停动图", "Pause animation") : t("播放动图", "Play animation"));
    if (isPlaying) lastNow = performance.now();
  });

  hubTags.forEach((btn) => {
    const hid = btn.dataset.v2Hub || "";
    btn.addEventListener("mouseenter", () => {
      hoveredNodeId = hid;
      updateHud();
      drawFrame(performance.now());
    });
    btn.addEventListener("mouseleave", () => {
      if (hoveredNodeId === hid) hoveredNodeId = null;
      updateHud();
      drawFrame(performance.now());
    });
    btn.addEventListener("click", () => {
      hoveredNodeId = hoveredNodeId === hid ? null : hid;
      updateHud();
      drawFrame(performance.now());
    });
  });

  const stageTimer = window.setInterval(() => {
    if (!isPlaying || !ctx.isMotionOn() || document.hidden) return;
    stage = (stage + 1) % 3;
    updateHud();
  }, 3400);

  const pulseTimer = window.setInterval(() => {
    if (!isPlaying || !ctx.isMotionOn() || document.hidden) return;
    tick = (tick + 1) % 40;
    updateHud();
  }, 650);

  resize();
  updateHud();
  drawFrame(performance.now());

  const ro = new ResizeObserver(() => {
    resize();
    drawFrame(performance.now());
  });
  ro.observe(stageEl);

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView) lastNow = performance.now();
    },
    { threshold: 0.05 }
  );
  io.observe(stageEl);

  motionScheduler.add(drawFrame);

  ctx.addCleanup(() => {
    motionScheduler.remove(drawFrame);
    window.clearInterval(stageTimer);
    window.clearInterval(pulseTimer);
    ro.disconnect();
    io.disconnect();
  });
}

export interface RefDashboardController {
  setTab: (tab: RefDashboardTabId) => void;
  openLogin: () => void;
}

/**
 * Verbatim 7-tab + Split Sign-in LiveDashboardSection from http://127.0.0.1:4174,
 * strictly themed in the Swiss pixel aesthetic.
 */
export function initRefurbishedDashboard(
  container: HTMLElement,
  ctx: AppContext
): RefDashboardController {
  const lang = ctx.getLang();
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);

  let activeTab: RefDashboardTabId = "overview";
  let workspaceMode: "team1" | "cluster99" = "team1";
  let showLoginView = false;
  let searchQuery = "";
  let overviewWindow: "7d" | "30d" = "7d";
  let agentSubMode: "common" | "project" = "project";
  let selectedTaskId = "benchmark-account";
  let agentPrompt = REF_AGENT_PRESET_PROMPTS[0].prompt;
  let screeningFilter: "全部" | "通过" | "跳过" = "全部";
  let accountsSubView: "devices" | "list" = "devices";
  let autoPauseEnabled = true;
  let templateCategory = "全部";
  let analyticsRange: "7d" | "lifetime" | "empty" = "7d";
  let exportedNote = false;
  let exportTimer = 0;

  ctx.addCleanup(() => window.clearTimeout(exportTimer));

  function render() {
    const activeAccountsValue = workspaceMode === "team1" ? "9/9" : "99/99";
    const workspaceLabel = workspaceMode === "team1" ? "Matrix team 1" : "X Buzz Cluster (99)";

    const navItems: { id: RefDashboardTabId; label: string; badge?: string; isAgent?: boolean }[] = [
      { id: "overview", label: t("运营总览", "Overview") },
      { id: "agent", label: t("营销助手", "Campaigns agent"), isAgent: true },
      { id: "accounts", label: t("矩阵账号", "Accounts"), badge: workspaceMode === "team1" ? "9" : "99" },
      { id: "templates", label: t("视频模板", "Video templates") },
      { id: "publishing", label: t("发布日历", "Publishing"), badge: "3" },
      { id: "library", label: t("素材库", "Media library") },
      { id: "analytics", label: t("数据分析", "Analytics") },
    ];
    const currentNavLabel = navItems.find((i) => i.id === activeTab)?.label ?? "Overview";

    const q = searchQuery.trim().toLowerCase();
    const filteredAccounts = REF_ACCOUNT_ANALYTICS_ROWS.filter(
      (r) =>
        !q ||
        r.account.toLowerCase().includes(q) ||
        r.platform.toLowerCase().includes(q) ||
        r.nicheNote.toLowerCase().includes(q)
    );
    const filteredDevices = REF_DIAGNOSTIC_DEVICES.filter(
      (d) =>
        !q ||
        d.handle.toLowerCase().includes(q) ||
        d.platform.toLowerCase().includes(q) ||
        d.niche.toLowerCase().includes(q)
    );
    const filteredScreening =
      screeningFilter === "全部"
        ? REF_SCREENING_LOG_ENTRIES
        : REF_SCREENING_LOG_ENTRIES.filter((x) => x.verdict === screeningFilter);
    const filteredTemplates =
      templateCategory === "全部"
        ? REF_VIDEO_TEMPLATES
        : REF_VIDEO_TEMPLATES.filter((x) => x.category === templateCategory);

    const overviewSeries = overviewWindow === "7d" ? REF_OVERVIEW_7D_SERIES : REF_OVERVIEW_30D_SERIES;
    const maxSeriesVal = overviewWindow === "7d" ? 20 : 130;

    const templateCats = [
      { key: "全部", label: t("全部", "All") },
      { key: "广告", label: t("广告", "Ads") },
      { key: "产品开箱", label: t("开箱", "Unboxing") },
      { key: "美妆", label: t("美妆", "Beauty") },
      { key: "UGC", label: "UGC" },
      { key: "黑色星期五", label: t("黑五", "Black Friday") },
      { key: "餐饮", label: t("餐饮", "Food") },
    ];

    if (showLoginView) {
      container.innerHTML = `
        <div class="v2-dash-shell">
          <div class="v2-login-split">
            <div class="v2-login-left">
              <div class="v2-dash-brand">
                <span class="v2-dash-logo-sq t-mono">M</span>
                <strong class="v2-dash-brand-name">matrix.</strong>
              </div>
              <div class="v2-login-hero">
                <div class="t-mono t-micro v2-login-kicker">SOCIAL OPERATIONS</div>
                <h3 class="v2-login-title">Your campaign control room.</h3>
                <p class="v2-login-sub t-small">${esc(
                  t(
                    "一站式规划品牌矩阵简报、AI 结构化生成视频内容并编排 7 大平台自动发布日历。",
                    "Plan campaigns, create content and manage publishing across your social accounts."
                  )
                )}</p>
                <div class="v2-login-pillars">
                  <div class="v2-login-pillar">
                    <span class="v2-pillar-bar" style="background:#5EEAD4"></span>
                    <strong>Plan</strong>
                    <span class="t-micro">${esc(t("Campaign 简报", "Campaign briefs"))}</span>
                  </div>
                  <div class="v2-login-pillar">
                    <span class="v2-pillar-bar" style="background:#F3ACF0"></span>
                    <strong>Create</strong>
                    <span class="t-micro">${esc(t("内容工坊", "Content studio"))}</span>
                  </div>
                  <div class="v2-login-pillar">
                    <span class="v2-pillar-bar" style="background:#A98BF7"></span>
                    <strong>Publish</strong>
                    <span class="t-micro">${esc(t("多平台日历", "Channel calendar"))}</span>
                  </div>
                </div>
              </div>
              <div class="t-micro t-mono v2-login-foot">Matrix SaaS Control Room · Alex Morgan Demo</div>
            </div>

            <div class="v2-login-right">
              <div class="v2-login-card">
                <h4 class="v2-login-card-h">Sign in with Matrix.</h4>
                <p class="t-micro v2-login-card-sub">${esc(
                  t("使用预设团队演示身份一键进入下方 Matrix SaaS 工作台。", "Explore the preview with the sample workspace below.")
                )}</p>
                <div class="v2-login-form">
                  <label class="v2-login-lbl t-micro">Matrix username</label>
                  <input type="text" readonly value="Alex Morgan" class="v2-login-inp t-mono" />
                  <label class="v2-login-lbl t-micro">Password</label>
                  <input type="password" readonly value="••••••••••" class="v2-login-inp t-mono" />
                  <button type="button" class="v2-login-btn t-small" id="v2-enter-demo">Enter demo workspace</button>
                </div>
                <p class="t-micro t-mono v2-login-demo-note">Demo workspace · Sample data</p>
              </div>
            </div>
          </div>
        </div>
      `;
      container.querySelector("#v2-enter-demo")?.addEventListener("click", () => {
        showLoginView = false;
        activeTab = "overview";
        render();
      });
      return;
    }

    let bodyHtml = "";

    if (activeTab === "overview") {
      bodyHtml = `
        <div class="v2-d-banner">
          <div class="v2-d-banner-top">
            <div>
              <div class="t-mono t-micro v2-d-kicker">OPERATIONS DASHBOARD</div>
              <h3 class="v2-d-h3">${esc(t("欢迎回来，Alex Morgan", "Welcome back, Alex Morgan"))}</h3>
            </div>
            <button type="button" class="v2-d-btn-ghost t-micro" data-d-goto="analytics">
              ${esc(t("查看数据分析", "View analytics"))} ↗
            </button>
          </div>
          <div class="v2-d-banner-grid">
            <div class="v2-d-kpis">
              <div class="v2-d-kpi">
                <div class="t-micro v2-d-kpi-l">${esc(t("活跃矩阵账号", "Active accounts"))}</div>
                <div class="v2-d-kpi-v t-mono tnum">${activeAccountsValue}</div>
                <div class="t-micro v2-d-kpi-s">${esc(t("独立身份与真机状态正常", "Identity verified separately"))}</div>
              </div>
              <div class="v2-d-kpi">
                <div class="t-micro v2-d-kpi-l">${esc(t("运行中营销计划", "Active campaigns"))}</div>
                <div class="v2-d-kpi-v t-mono tnum">4</div>
                <div class="t-micro v2-d-kpi-s">${esc(t("当前并发执行主题矩阵", "Plans currently operated"))}</div>
              </div>
              <div class="v2-d-kpi">
                <div class="t-micro v2-d-kpi-l">${esc(t("已审核待用成片", "Approved content"))}</div>
                <div class="v2-d-kpi-v t-mono tnum">${workspaceMode === "team1" ? "24" : "178"}</div>
                <div class="t-micro v2-d-kpi-s">${esc(t("已完成 AI 质检入库", "Studio reviewed outputs"))}</div>
              </div>
              <div class="v2-d-kpi">
                <div class="t-micro v2-d-kpi-l">${esc(t("已排期发布队列", "Scheduled posts"))}</div>
                <div class="v2-d-kpi-v t-mono tnum">${workspaceMode === "team1" ? "3" : "69"}</div>
                <div class="t-micro v2-d-kpi-s">${esc(t("当前团队原片日历队列", "Original Matrix calendar queue"))}</div>
              </div>
            </div>
            <div class="v2-d-queue-card">
              <div>
                <div class="t-mono t-micro v2-d-kicker">PUBLISHING QUEUE</div>
                <div class="t-micro v2-d-q-plat">Instagram</div>
                <div class="v2-d-q-title">Studio journal · winter edition</div>
                <div class="t-mono t-micro v2-d-q-meta">@studio · Dec 8, 9:00 AM</div>
              </div>
              <button type="button" class="v2-d-btn-accent t-micro" data-d-goto="publishing">
                ${esc(t("打开发布日历", "Open calendar"))} ↗
              </button>
            </div>
          </div>
        </div>

        <div class="v2-d-strips">
          <button type="button" class="v2-d-strip" data-d-goto="templates">
            <strong>${esc(t("3 条待人工审核", "3 awaiting review"))}</strong>
            <span class="t-micro">${esc(t("查看待发版本与配文 →", "Review content versions →"))}</span>
          </button>
          <button type="button" class="v2-d-strip is-ok" data-d-goto="accounts">
            <strong>${esc(t("0 个账号异常需处理", "0 accounts need attention"))}</strong>
            <span class="t-micro">${esc(t("核查历史风控与在线状态 →", "Review recorded account status →"))}</span>
          </button>
          <button type="button" class="v2-d-strip" data-d-goto="publishing">
            <strong>${esc(t("检查下一条发布队列", "Check your publishing queue"))}</strong>
            <span class="t-micro">${esc(t("审批、素材文件与账号校验 →", "Approval, file and account checks →"))}</span>
          </button>
        </div>

        <div class="v2-d-bottom-grid">
          <div class="v2-d-card v2-d-monitor">
            <div class="v2-d-card-head">
              <div>
                <strong>Daily activity monitor</strong>
                <div class="t-micro v2-d-muted">${esc(t("内容创作、在线账号、关键行动与影响力走势", "Content, accounts, execution & influence"))}</div>
              </div>
              <div class="v2-d-seg">
                <button type="button" class="v2-d-seg-btn t-micro ${overviewWindow === "7d" ? "is-active" : ""}" data-d-ov="7d">Last 7 days</button>
                <button type="button" class="v2-d-seg-btn t-micro ${overviewWindow === "30d" ? "is-active" : ""}" data-d-ov="30d">Last 30 days</button>
              </div>
            </div>
            <div class="v2-d-mon-stats">
              <div><span class="t-micro v2-d-muted">Content</span><strong class="t-mono tnum">${overviewWindow === "7d" ? "35" : "138"}</strong></div>
              <div><span class="t-micro v2-d-muted">Accounts</span><strong class="t-mono tnum">${activeAccountsValue}</strong></div>
              <div><span class="t-micro v2-d-muted">Key actions</span><strong class="t-mono tnum v2-d-accent-txt">${overviewWindow === "7d" ? "107" : "421"}</strong></div>
              <div><span class="t-micro v2-d-muted">Influence</span><strong class="t-mono tnum">1.62M</strong></div>
            </div>
            <div class="v2-d-bars" style="grid-template-columns:repeat(${overviewSeries.length},1fr)">
              ${overviewSeries
                .map(
                  (pt) => `
                <div class="v2-d-bar-col">
                  <div class="v2-d-bar-well">
                    <span class="v2-d-bar-a" style="height:${Math.round((pt.actions / maxSeriesVal) * 100)}%"></span>
                    <span class="v2-d-bar-b" style="height:${Math.round((pt.content / maxSeriesVal) * 100)}%"></span>
                  </div>
                  <span class="t-mono t-micro v2-d-muted">${pt.label}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="v2-d-card v2-d-upnext">
            <div class="v2-d-card-head">
              <strong>Up next</strong>
              <span class="t-mono t-micro v2-d-accent-txt">3 ${esc(t("条排期", "Queued"))}</span>
            </div>
            <div class="t-micro v2-d-muted">Original Matrix planned publications</div>
            <div class="v2-d-upnext-list">
              ${REF_CALENDAR_SCHEDULES.slice(0, 3)
                .map(
                  (item) => `
                <div class="v2-d-upnext-item">
                  <div class="v2-d-upnext-t">${esc(lang === "zh" ? item.title : item.titleEn ?? item.title)}</div>
                  <div class="t-mono t-micro v2-d-muted v2-d-upnext-m">
                    <span>${esc(item.platform)} · ${esc(item.account)}</span>
                    <span>${esc(item.dateLabel)}</span>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === "agent") {
      const renderTaskGroup = (
        group: "creation" | "weekly" | "daily",
        heading: string,
        tone: string
      ) => {
        const cards = REF_AGENT_TASK_CARDS.filter((c) => c.group === group);
        return `
          <div class="v2-d-task-grp">
            <div class="t-mono t-micro v2-d-grp-head">${esc(heading)}</div>
            <div class="v2-d-task-grid ${group === "daily" ? "is-3col" : "is-2col"}">
              ${cards
                .map((card) => {
                  const sel = selectedTaskId === card.id;
                  return `
                    <button type="button" class="v2-d-task-card v2-tone-${tone} ${sel ? "is-selected" : ""}" data-d-task="${card.id}">
                      <span class="v2-d-task-ico">${pixelDashGlyph(card.iconKey)}</span>
                      <span class="v2-d-task-copy">
                        <strong>${esc(t(card.titleZh, card.titleEn))}</strong>
                        <span class="t-micro">${esc(t(card.descZh, card.descEn))}</span>
                      </span>
                      <span class="v2-d-task-arrow">${sel ? svgPixelIcon("check", 12) : "→"}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      };

      bodyHtml = `
        <div class="v2-d-agent-head">
          <div class="v2-d-agent-hl">
            <h3 class="v2-d-view-h">Campaigns agent</h3>
            <button type="button" class="v2-d-btn-ink t-micro" data-d-submode="project">+ New chat</button>
          </div>
          <div class="v2-d-seg">
            <button type="button" class="v2-d-seg-btn t-micro ${agentSubMode === "common" ? "is-active" : ""}" data-d-submode="common">Common assistant</button>
            <button type="button" class="v2-d-seg-btn t-micro ${agentSubMode === "project" ? "is-active" : ""}" data-d-submode="project">Project chats</button>
          </div>
        </div>

        <div class="v2-d-agent-hero">
          <div class="v2-d-agent-hero-l">
            <div class="t-mono t-micro v2-d-muted">PROJECT CHATS</div>
            <h4 class="v2-d-agent-h4">Campaign workspace</h4>
            <p class="t-micro v2-d-muted">${esc(
              t("从策划简报起手，一键生成跨平台周计划或指定日常账号任务。", "Start with a brief, build a weekly plan, or choose a task for your accounts.")
            )}</p>
            <div class="v2-d-agent-btns">
              <button type="button" class="v2-d-btn-ink t-micro" id="v2-d-focus-prompt">Write a brief ↘</button>
              <button type="button" class="v2-d-btn-paper t-micro" data-d-goto="publishing">View plans ↗</button>
            </div>
          </div>
          <div class="v2-d-agent-hero-r">
            <div class="t-mono t-micro v2-d-muted">WORKSPACE STATUS</div>
            <div class="v2-d-ws-nums">
              <div><strong class="t-mono tnum">${workspaceMode === "team1" ? 9 : 99}</strong> <span class="t-micro v2-d-muted">Team accounts</span></div>
              <div><strong class="t-mono tnum">3</strong> <span class="t-micro v2-d-muted">Channels</span></div>
            </div>
            <div class="t-micro v2-d-muted" style="margin-top:8px;">Share of team accounts</div>
            <div class="v2-d-share-rows">
              ${[
                { name: "TikTok", count: workspaceMode === "team1" ? 4 : 42, pct: 68 },
                { name: "Instagram", count: workspaceMode === "team1" ? 3 : 33, pct: 52 },
                { name: "YouTube", count: workspaceMode === "team1" ? 2 : 24, pct: 36 },
              ]
                .map(
                  (r) => `
                <div class="v2-d-share-row t-micro">
                  <span>${r.name}</span>
                  <span class="v2-d-share-track"><span class="v2-d-share-fill" style="width:${r.pct}%"></span></span>
                  <strong class="t-mono tnum">${r.count}</strong>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>

        ${renderTaskGroup("creation", `CONTENT GENERATION · ${t("内容生成", "2 Tasks")}`, "mint")}
        ${renderTaskGroup("weekly", `WEEKLY OPERATIONS · ${t("每周运营", "2 Tasks")}`, "sodium")}
        ${renderTaskGroup("daily", `DAILY TASKS · ${t("日常任务", "6 Tasks")}`, "sky")}

        <div class="v2-d-card">
          <div class="v2-d-prompt-bar">
            <input id="v2-d-prompt-inp" type="text" class="v2-d-prompt-inp t-micro" value="${esc(agentPrompt)}" />
            <button type="button" class="v2-d-btn-ink t-micro" id="v2-d-run-prompt">
              ${pixelDashGlyph("Send")} <span>${esc(t("执行筛选与生成", "Run Task"))}</span>
            </button>
          </div>
          <div class="v2-d-screen-wrap">
            <div class="v2-d-screen-bar t-micro">
              <strong>${esc(t("AI 对标筛选实录（5 选 3）", "AI Screening Verdict (3 of 5 Selected)"))}</strong>
              <div class="v2-d-seg">
                ${[
                  { key: "全部", label: t("全部", "All") },
                  { key: "通过", label: t("通过", "Pass") },
                  { key: "跳过", label: t("跳过", "Skip") },
                ]
                  .map(
                    (f) =>
                      `<button type="button" class="v2-d-seg-btn t-micro ${screeningFilter === f.key ? "is-active" : ""}" data-d-screen="${f.key}">${esc(f.label)}</button>`
                  )
                  .join("")}
              </div>
            </div>
            <table class="v2-d-table t-micro">
              <tbody>
                ${filteredScreening
                  .map(
                    (row) => `
                  <tr>
                    <td class="t-mono v2-d-muted">${esc(row.id)}</td>
                    <td><strong>${esc(row.title)}</strong></td>
                    <td class="${row.verdict === "通过" ? "v2-d-pass" : "v2-d-muted"}">${esc(row.verdict === "通过" ? t("通过", "Pass") : t("跳过", "Skip"))}</td>
                    <td class="v2-d-muted">${esc(row.reason)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (activeTab === "accounts") {
      bodyHtml = `
        <div class="v2-d-banner v2-d-banner-compact">
          <div>
            <div class="t-mono t-micro v2-d-kicker">DEVICE & ACCOUNT MATRIX</div>
            <h3 class="v2-d-h3">${esc(t("33 台实体 iPhone 实时诊所与账号台账", "33 Live iPhone Screens & Account Ledger"))}</h3>
          </div>
          <div class="v2-d-acct-ctrls">
            <button type="button" class="v2-d-btn-ghost t-micro ${autoPauseEnabled ? "is-on" : ""}" id="v2-d-autopause">
              ${pixelDashGlyph("ShieldCheck")} ${esc(t("异常暂停", "Auto-Pause"))}: ${autoPauseEnabled ? "ON" : "OFF"}
            </button>
            <div class="v2-d-seg v2-d-seg-dark">
              <button type="button" class="v2-d-seg-btn t-micro ${accountsSubView === "devices" ? "is-active" : ""}" data-d-acctview="devices">${esc(t("Live 手机屏", "Live Screens"))}</button>
              <button type="button" class="v2-d-seg-btn t-micro ${accountsSubView === "list" ? "is-active" : ""}" data-d-acctview="list">${esc(t("台账列表", "Ledger"))}</button>
            </div>
          </div>
        </div>
        ${
          accountsSubView === "devices"
            ? `
          <div class="v2-d-devices-grid">
            ${filteredDevices
              .map(
                (dev) => `
              <div class="v2-d-device-card">
                <div class="v2-d-dev-head t-micro">
                  <span class="t-mono">${esc(dev.slot)}</span>
                  <span class="v2-d-dev-st ${dev.status === "在线运行" ? "is-live" : dev.status === "暖号中" ? "is-warm" : "is-wait"}">
                    ${esc(dev.status === "在线运行" ? t("在线", "Online") : dev.status === "暖号中" ? t("暖号", "Warming") : t("待发", "Queued"))}
                  </span>
                </div>
                <div class="v2-d-phone-screen">
                  <div class="v2-d-phone-top t-micro">
                    <span>${esc(dev.platform)}</span>
                    <span class="t-mono v2-d-live-dot">Live</span>
                  </div>
                  <div class="v2-d-phone-mid">
                    <span class="v2-d-phone-play">▶</span>
                    <strong>${esc(dev.niche)}</strong>
                    <span class="t-mono t-micro">${esc(dev.handle)}</span>
                  </div>
                  <div class="v2-d-phone-bot t-mono t-micro">
                    <span>${esc(dev.views)}</span>
                    <span>${esc(dev.likes)}</span>
                  </div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        `
            : `
          <div class="v2-d-card v2-d-table-wrap">
            <table class="v2-d-table t-micro">
              <thead>
                <tr>
                  <th>${esc(t("账号", "Account"))}</th>
                  <th>${esc(t("平台", "Platform"))}</th>
                  <th>${esc(t("对标备注", "Notes"))}</th>
                  <th class="is-r">${esc(t("粉丝", "Followers"))}</th>
                  <th class="is-r">${esc(t("状态", "Status"))}</th>
                </tr>
              </thead>
              <tbody>
                ${filteredAccounts
                  .map(
                    (row) => `
                  <tr>
                    <td class="t-mono"><strong>${esc(row.account)}</strong></td>
                    <td>${esc(row.platform)}</td>
                    <td class="v2-d-muted">${esc(row.nicheNote)}</td>
                    <td class="t-mono tnum is-r"><strong>${esc(row.followers)}</strong></td>
                    <td class="is-r v2-d-pass">${esc(t("正常活跃", "Active"))}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `
        }
      `;
    } else if (activeTab === "templates") {
      bodyHtml = `
        <div class="v2-d-agent-head">
          <div>
            <h3 class="v2-d-view-h">${esc(t("12 类短视频结构模板", "Video Templates Studio"))}</h3>
            <p class="t-micro v2-d-muted">${esc(t("选择行业模板即可为任意账号一键生成全新原创画面", "Generate original video compositions from 12 proven structures"))}</p>
          </div>
          <div class="v2-d-cat-pills">
            ${templateCats
              .map(
                (cat) =>
                  `<button type="button" class="v2-d-seg-btn t-micro ${templateCategory === cat.key ? "is-active" : ""}" data-d-tplcat="${esc(cat.key)}">${esc(cat.label)}</button>`
              )
              .join("")}
          </div>
        </div>
        <div class="v2-d-tpl-grid">
          ${filteredTemplates
            .map(
              (tpl) => `
            <div class="v2-d-tpl-card">
              <div class="v2-d-tpl-top">
                <div class="v2-d-tpl-meta t-micro">
                  <span class="v2-d-kicker">${esc(tpl.category)}</span>
                  <span class="t-mono">${esc(tpl.duration)}</span>
                </div>
                <div class="v2-d-tpl-style t-micro">▶ ${esc(tpl.styleNote)}</div>
              </div>
              <div class="v2-d-tpl-title">${esc(tpl.title)}</div>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="v2-d-card v2-d-table-wrap">
          <table class="v2-d-table t-micro">
            <thead>
              <tr>
                <th>${esc(t("近期成片任务", "Generated Output"))}</th>
                <th>${esc(t("时长", "Dur"))}</th>
                <th class="is-r">${esc(t("状态", "Status"))}</th>
              </tr>
            </thead>
            <tbody>
              ${REF_CONTENT_TASKS.map(
                (task) => `
                <tr>
                  <td><strong>${esc(task.title)}</strong></td>
                  <td class="t-mono v2-d-muted">${esc(task.duration)}</td>
                  <td class="is-r v2-d-pass">${esc(task.status)}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === "publishing") {
      bodyHtml = `
        <div>
          <h3 class="v2-d-view-h">${esc(t("跨平台自动发布日历", "Publishing Calendar"))}</h3>
          <p class="t-micro v2-d-muted">${esc(t("按“项目 - 账号 - 日期”绑定排期，发后自动置顶与核查外链", "Isolated per account with post-publish pinned comment & link checks"))}</p>
        </div>
        <div class="v2-d-pub-kpis">
          <div class="v2-d-card"><span class="t-micro v2-d-muted">${esc(t("待发排期", "Scheduled"))}</span><strong class="t-mono tnum v2-d-warn">3</strong></div>
          <div class="v2-d-card"><span class="t-micro v2-d-muted">${esc(t("已成功发布", "Published"))}</span><strong class="t-mono tnum v2-d-pass">288</strong></div>
          <div class="v2-d-card"><span class="t-micro v2-d-muted">${esc(t("待审核草稿", "Drafts"))}</span><strong class="t-mono tnum">42</strong></div>
          <div class="v2-d-card"><span class="t-micro v2-d-muted">${esc(t("累计任务", "Total"))}</span><strong class="t-mono tnum">333</strong></div>
        </div>
        <div class="v2-d-pub-grid">
          ${REF_CALENDAR_SCHEDULES.map(
            (item) => `
            <div class="v2-d-card v2-d-pub-item">
              <div class="v2-d-pub-head t-micro">
                <strong class="t-mono">${esc(item.day)} ${esc(item.dateLabel)}</strong>
                <span class="${item.state === "成功" ? "v2-d-pass" : "v2-d-warn"}">${esc(item.state === "成功" ? t("已发布", "Published") : t("队列中", "Queued"))}</span>
              </div>
              <div class="v2-d-pub-title">${esc(lang === "zh" ? item.title : item.titleEn ?? item.title)}</div>
              <div class="v2-d-pub-foot t-mono t-micro v2-d-muted">
                <span>${esc(item.platform)} · ${esc(item.account)}</span>
                <span>${esc(item.time)}</span>
              </div>
            </div>
          `
          ).join("")}
        </div>
      `;
    } else if (activeTab === "library") {
      bodyHtml = `
        <div>
          <h3 class="v2-d-view-h">${esc(t("隔离素材媒体库", "Media Library"))}</h3>
          <p class="t-micro v2-d-muted">${esc(t("强制遵循「项目 - 账号 - 日期」命名防串号规范", "Strictly named by Project - Account - Date to eliminate cross-posting collisions"))}</p>
        </div>
        <div class="v2-d-lib-list">
          ${REF_MEDIA_ASSETS.map(
            (asset) => `
            <div class="v2-d-card v2-d-lib-row">
              <div class="v2-d-lib-l">
                <span class="v2-d-lib-ico">${pixelDashGlyph("library")}</span>
                <div>
                  <div class="t-mono v2-d-lib-name">${esc(asset.filename)}</div>
                  <div class="t-micro v2-d-muted">${esc(asset.account)} · ${esc(asset.type)}</div>
                </div>
              </div>
              <span class="t-micro v2-d-pass">${esc(asset.usageStatus)}</span>
            </div>
          `
          ).join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="v2-d-banner v2-d-banner-compact">
          <div>
            <h3 class="v2-d-h3">Performance overview</h3>
            <p class="t-micro v2-d-banner-sub">Understand your audience and the content that connects.</p>
          </div>
          <div class="v2-d-acct-ctrls">
            <div class="v2-d-seg v2-d-seg-dark">
              ${[
                { id: "7d", label: t("近 7 天", "Last 7 days") },
                { id: "lifetime", label: t("累计周期", "Lifetime") },
                { id: "empty", label: t("空窗期演示", "Empty range") },
              ]
                .map(
                  (opt) =>
                    `<button type="button" class="v2-d-seg-btn t-micro ${analyticsRange === opt.id ? "is-active" : ""}" data-d-arange="${opt.id}">${esc(opt.label)}</button>`
                )
                .join("")}
            </div>
            <button type="button" class="v2-d-btn-accent t-micro" id="v2-d-export">
              ${esc(exportedNote ? t("已导出 CSV", "Exported CSV") : "Export report")}
            </button>
          </div>
        </div>

        <div class="v2-d-an-kpis">
          <div class="v2-d-an-kpi v2-an-mint">
            <div class="t-micro v2-d-muted">Total impressions</div>
            <strong class="t-mono tnum">${analyticsRange === "empty" ? "—" : analyticsRange === "7d" ? "856.9K" : "16.25M"}</strong>
            <div class="t-micro v2-d-muted">Views of collected videos published in this period</div>
          </div>
          <div class="v2-d-an-kpi v2-an-paper">
            <div class="t-micro v2-d-muted">Total interactions</div>
            <strong class="t-mono tnum">${analyticsRange === "empty" ? "—" : analyticsRange === "7d" ? "17,000" : "318,400"}</strong>
            <div class="t-micro v2-d-muted">Likes + comments + shares on published works</div>
          </div>
          <div class="v2-d-an-kpi v2-an-sodium">
            <div class="t-micro v2-d-muted">Avg. engagement</div>
            <strong class="t-mono tnum">${analyticsRange === "empty" ? "—" : "5.3%"}</strong>
            <div class="t-micro v2-d-muted">Received interactions ÷ work views</div>
          </div>
          <div class="v2-d-an-kpi v2-an-sky">
            <div class="t-micro v2-d-muted">Top channel</div>
            <strong class="t-mono tnum v2-d-accent-txt">${analyticsRange === "empty" ? "—" : "TikTok"}</strong>
            <div class="t-micro v2-d-muted">By recorded received interactions</div>
          </div>
        </div>

        <div class="v2-d-card">
          <div class="v2-d-card-head">
            <div>
              <strong>Daily received engagement</strong>
              <div class="t-micro v2-d-muted">Collected work snapshots · grouped by publication date</div>
            </div>
            <button type="button" class="v2-d-btn-paper t-micro" data-d-arange="7d">Refresh</button>
          </div>
          ${
            analyticsRange === "empty"
              ? `
            <div class="v2-d-empty">
              <strong>No collected works published in this period.</strong>
              <span class="t-micro v2-d-muted">Choose another date range to inspect the available work snapshots.</span>
            </div>
          `
              : `
            <div class="v2-d-bars v2-d-bars-lg" style="grid-template-columns:repeat(7,1fr)">
              ${REF_ANALYTICS_7D_BARS.map(
                (pt) => `
                <div class="v2-d-bar-col">
                  <div class="v2-d-bar-well">
                    <span class="v2-d-bar-single" style="height:${Math.round((pt.interactions / 3800) * 100)}%"></span>
                  </div>
                  <span class="t-mono t-micro v2-d-muted">${pt.day}</span>
                </div>
              `
              ).join("")}
            </div>
          `
          }
        </div>

        <div class="v2-d-card v2-d-table-wrap">
          <div class="v2-d-table-cap">Performance by account</div>
          <table class="v2-d-table t-micro">
            <thead>
              <tr>
                <th>Account</th>
                <th>Platform</th>
                <th class="is-r">Followers</th>
                <th class="is-r">Interactions</th>
                <th class="is-r">Views</th>
              </tr>
            </thead>
            <tbody>
              ${filteredAccounts
                .map(
                  (row) => `
                <tr>
                  <td class="t-mono"><strong>${esc(row.account)}</strong></td>
                  <td>${esc(row.platform)}</td>
                  <td class="t-mono tnum is-r">${esc(row.followers)}</td>
                  <td class="t-mono tnum is-r v2-d-pass">${esc(row.interactions)}</td>
                  <td class="t-mono tnum is-r v2-d-accent-txt"><strong>${esc(row.views)}</strong></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="v2-dash-shell">
        <div class="v2-dash-frame">
          <aside class="v2-dash-side">
            <div>
              <div class="v2-dash-brand">
                <span class="v2-dash-logo-sq t-mono">M</span>
                <strong class="v2-dash-brand-name">matrix.</strong>
              </div>
              <button type="button" class="v2-dash-ws-btn" id="v2-d-ws-toggle">
                <div>
                  <div class="t-mono v2-dash-ws-lbl">CURRENT WORKSPACE</div>
                  <div class="v2-dash-ws-val">${esc(workspaceLabel)}</div>
                </div>
                <span class="t-mono">›</span>
              </button>
              <div class="t-mono v2-dash-nav-cap">WORKSPACE</div>
              <nav class="v2-dash-nav" aria-label="Matrix SaaS sidebar">
                ${navItems
                  .map(
                    (item) => `
                  <button type="button" class="v2-dash-nav-btn ${activeTab === item.id ? "is-active" : ""} ${item.isAgent ? "is-agent" : ""}" data-d-tab="${item.id}">
                    <span class="v2-dash-nav-l">
                      ${pixelDashGlyph(item.id)}
                      <span>${esc(item.label)}</span>
                    </span>
                    ${item.badge ? `<span class="v2-dash-badge t-mono">${esc(item.badge)}</span>` : ""}
                  </button>
                `
                  )
                  .join("")}
              </nav>
            </div>

            <div class="v2-dash-side-foot">
              <div class="v2-dash-side-links t-micro">
                <span>${pixelDashGlyph("Settings")} ${esc(t("工作区设置", "Settings"))}</span>
                <span>${pixelDashGlyph("HelpCircle")} ${esc(t("新手帮助", "Help & getting started"))}</span>
              </div>
              <div class="v2-dash-user">
                <span class="v2-dash-avatar t-mono">AM</span>
                <div>
                  <div class="v2-dash-uname">Alex Morgan</div>
                  <div class="v2-dash-urole">Account operator</div>
                </div>
              </div>
            </div>
          </aside>

          <div class="v2-dash-main">
            <header class="v2-dash-topbar">
              <div class="v2-dash-crumb t-micro">
                <span class="v2-d-muted">Workspace</span>
                <span class="v2-d-muted">›</span>
                <strong>${esc(currentNavLabel)}</strong>
              </div>
              <div class="v2-dash-top-r">
                <div class="v2-dash-search-wrap">
                  <input type="text" id="v2-d-search" class="v2-dash-search t-micro" placeholder="${esc(t("搜索账号...", "Find an account..."))}" value="${esc(searchQuery)}" />
                  <span class="t-mono v2-dash-kbd">⌘K</span>
                </div>
                <button type="button" class="v2-d-btn-paper t-micro" id="v2-d-ws-toggle-top">${esc(workspaceLabel)}</button>
                <span class="v2-dash-avatar v2-dash-avatar-sm t-mono">AM</span>
                <button type="button" class="v2-d-btn-paper t-micro" id="v2-d-signout">${esc(t("退出", "Sign out"))}</button>
              </div>
            </header>
            <div class="v2-dash-canvas">${bodyHtml}</div>
          </div>
        </div>
      </div>
    `;

    // Bind events
    container.querySelectorAll<HTMLButtonElement>("[data-d-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.dTab as RefDashboardTabId;
        render();
      });
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.dGoto as RefDashboardTabId;
        render();
      });
    });
    const toggleWs = () => {
      workspaceMode = workspaceMode === "team1" ? "cluster99" : "team1";
      render();
    };
    container.querySelector("#v2-d-ws-toggle")?.addEventListener("click", toggleWs);
    container.querySelector("#v2-d-ws-toggle-top")?.addEventListener("click", toggleWs);
    container.querySelector("#v2-d-signout")?.addEventListener("click", () => {
      showLoginView = true;
      render();
    });

    const searchInp = container.querySelector<HTMLInputElement>("#v2-d-search");
    searchInp?.addEventListener("input", () => {
      const pos = searchInp.selectionStart;
      searchQuery = searchInp.value;
      render();
      const next = container.querySelector<HTMLInputElement>("#v2-d-search");
      if (next) {
        next.focus();
        if (pos !== null) next.setSelectionRange(pos, pos);
      }
    });

    container.querySelectorAll<HTMLButtonElement>("[data-d-ov]").forEach((btn) => {
      btn.addEventListener("click", () => {
        overviewWindow = btn.dataset.dOv as "7d" | "30d";
        render();
      });
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-submode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        agentSubMode = btn.dataset.dSubmode as "common" | "project";
        render();
      });
    });
    container.querySelector("#v2-d-focus-prompt")?.addEventListener("click", () => {
      container.querySelector<HTMLInputElement>("#v2-d-prompt-inp")?.focus();
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = REF_AGENT_TASK_CARDS.find((c) => c.id === btn.dataset.dTask);
        if (!card) return;
        selectedTaskId = card.id;
        agentPrompt = lang === "zh" ? card.promptZh : card.promptEn;
        render();
      });
    });
    const promptInp = container.querySelector<HTMLInputElement>("#v2-d-prompt-inp");
    promptInp?.addEventListener("input", () => {
      agentPrompt = promptInp.value;
    });
    container.querySelector("#v2-d-run-prompt")?.addEventListener("click", () => {
      screeningFilter = "全部";
      render();
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-screen]").forEach((btn) => {
      btn.addEventListener("click", () => {
        screeningFilter = btn.dataset.dScreen as "全部" | "通过" | "跳过";
        render();
      });
    });
    container.querySelector("#v2-d-autopause")?.addEventListener("click", () => {
      autoPauseEnabled = !autoPauseEnabled;
      render();
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-acctview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        accountsSubView = btn.dataset.dAcctview as "devices" | "list";
        render();
      });
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-tplcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        templateCategory = btn.dataset.dTplcat || "全部";
        render();
      });
    });
    container.querySelectorAll<HTMLButtonElement>("[data-d-arange]").forEach((btn) => {
      btn.addEventListener("click", () => {
        analyticsRange = btn.dataset.dArange as "7d" | "lifetime" | "empty";
        render();
      });
    });
    container.querySelector("#v2-d-export")?.addEventListener("click", () => {
      exportedNote = true;
      render();
      window.clearTimeout(exportTimer);
      exportTimer = window.setTimeout(() => {
        exportedNote = false;
        render();
      }, 2000);
    });
  }

  render();

  return {
    setTab: (tab: RefDashboardTabId) => {
      showLoginView = false;
      activeTab = tab;
      render();
    },
    openLogin: () => {
      showLoginView = true;
      render();
    },
  };
}
