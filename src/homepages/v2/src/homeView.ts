import {
  CAPACITY_SEGMENTS,
  CLIENT_CASES,
  HERO_CYCLES,
  TOKENS,
  TOTAL_CAPACITY_NODES,
  TRACKS,
  TRACK_COLORS,
  tBi,
  type Lang,
} from "./data";
import {
  easeAssemble,
  easeMorph,
  esc,
  hashStr,
  initEmblemCanvas,
  layoutGlyphLines,
  makeRng,
  motionScheduler,
  svgBitmapText,
  tooltip,
} from "./pixelEngine";
import { initPixelNetworkDemo } from "./pixelNetworkDemo";
import { initPixelProofMetrics } from "./pixelProofMetrics";
import { initWorkflowDemo } from "./workflowDemo";
import { initWorkspaceShowcase } from "./workspaceShowcase";

export interface AppContext {
  getLang: () => Lang;
  isMotionOn: () => boolean;
  addCleanup: (fn: () => void) => void;
  navigate: (hash: string) => void;
  setConsoleTab: (tab: "agent" | "calendar" | "automation" | "devices") => void;
  setPreselectedPlan: (planId: string) => void;
  setPreselectedPlatform: (platformName: string) => void;
  setScrollAfterRoute: (id: string | null) => void;
}

// Reusable 200-Node Cluster Capacity SVG Grid (L8 & Pricing)
export function buildCapacityGrid(
  container: HTMLElement,
  ctx: AppContext,
  opts?: { withSelection?: boolean; instant?: boolean }
) {
  const o = opts || {};
  const lang = ctx.getLang();
  const total = TOTAL_CAPACITY_NODES;
  const isMobile = window.innerWidth < 768;
  const cols = isMobile ? 20 : 40;
  const rows = Math.ceil(total / cols);
  const gap = window.innerWidth >= 1024 ? 2 : 1;
  const cell = 10;
  const step = cell + gap;
  const vbW = cols * step - gap;
  const vbH = rows * step - gap;

  const cellsMeta: { idx: number; tier: string; color: string; label: string }[] = [];
  let cursor = 0;
  for (const seg of CAPACITY_SEGMENTS) {
    for (let k = 0; k < seg.count; k++) {
      const i = cursor++;
      const handle = `${seg.samplePrefix}${String(k + 1).padStart(2, "0")}`;
      cellsMeta.push({
        idx: i,
        tier: seg.id,
        color: seg.color,
        label:
          lang === "zh"
            ? `节点 #${String(i + 1).padStart(3, "0")} / ${total} · ${seg.label.zh} · ${handle}`
            : `Node #${String(i + 1).padStart(3, "0")} / ${total} · ${seg.label.en} · ${handle}`,
      });
    }
  }
  const activeTotal = cursor;
  const openTotal = total - activeTotal;
  for (let i = activeTotal; i < total; i++) {
    cellsMeta.push({
      idx: i,
      tier: "open",
      color: TOKENS.sodium,
      label:
        lang === "zh"
          ? `节点 #${String(i + 1).padStart(3, "0")} / ${total} · 待扩容空槽位`
          : `Node #${String(i + 1).padStart(3, "0")} / ${total} · Available expansion slot`,
    });
  }

  let rects = "";
  for (let i = 0; i < total; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = c * step;
    const y = r * step;
    const m = cellsMeta[i];
    if (m.tier === "open") {
      rects += `<rect data-ci="${i}" x="${x + 0.5}" y="${y + 0.5}" width="${cell - 1}" height="${cell - 1}" fill="${TOKENS.sodium}" stroke="${TOKENS.ink}" stroke-width="1"/>`;
    } else {
      rects += `<rect data-ci="${i}" x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${TOKENS.sodium}" stroke="${TOKENS.ink}" stroke-width="1"/>`;
    }
  }

  container.innerHTML = `
    <figure class="capacity-fig">
      <div class="capacity-svg-wrap" tabindex="0" role="img" aria-label="${esc(
        lang === "zh"
          ? `矩阵容量网格：${activeTotal}/${total} 托管节点运行中，${openTotal} 槽位待扩容。使用方向键查看单个节点。`
          : `Matrix capacity grid: ${activeTotal}/${total} active nodes, ${openTotal} open slots. Use arrow keys to inspect.`
      )}">
        <svg class="capacity-svg" viewBox="0 0 ${vbW} ${vbH}" shape-rendering="crispEdges" aria-hidden="true">${rects}<rect id="cap-focus-ring" x="0" y="0" width="${cell}" height="${cell}" fill="none" stroke="${TOKENS.ink}" stroke-width="2" visibility="hidden"/></svg>
      </div>
      <figcaption class="t-micro" style="margin-top:8px;">${esc(
        lang === "zh"
          ? `(图 1 — 单集群 200 槽位拓扑：每格代表 1 个独立隔离社媒节点，悬停或方向键巡检。)`
          : `(Fig. 1 — 200-node cluster topology: one square per isolated social account. Hover or use arrow keys.)`
      )}</figcaption>
      <ul class="capacity-legend t-micro">
        ${CAPACITY_SEGMENTS.map(
          (seg) =>
            `<li class="legend-item"><span class="legend-swatch" style="background:${seg.color}"></span>${esc(tBi(seg.label, lang))} · ${seg.count}</li>`
        ).join("")}
        <li class="legend-item"><span class="legend-swatch" style="background:${TOKENS.sodium}"></span>${esc(lang === "zh" ? `待扩容空槽位 · ${openTotal}` : `Open slots · ${openTotal}`)}</li>
        ${
          o.withSelection
            ? `<li class="legend-item"><span class="legend-swatch" style="background:${TOKENS.ink}"></span>${esc(lang === "zh" ? "当前方案配额预览" : "Selected plan allocation")}</li>`
            : ""
        }
      </ul>
    </figure>
  `;

  const svg = container.querySelector(".capacity-svg") as SVGSVGElement;
  const wrap = container.querySelector(".capacity-svg-wrap") as HTMLDivElement;
  const focusRing = svg.querySelector("#cap-focus-ring") as SVGRectElement;
  const rectEls = Array.from(svg.querySelectorAll("rect[data-ci]")) as SVGRectElement[];
  let filledCount = 0;
  let selectedOverlay = 0;

  function paintCell(i: number, isSelected: boolean) {
    const m = cellsMeta[i];
    const el = rectEls[i];
    if (!el) return;
    if (isSelected) {
      el.setAttribute("fill", TOKENS.ink);
      el.removeAttribute("stroke");
    } else if (m.tier === "open" || i >= filledCount) {
      el.setAttribute("fill", TOKENS.sodium);
      el.setAttribute("stroke", TOKENS.ink);
      el.setAttribute("stroke-width", "1");
    } else {
      el.setAttribute("fill", m.color);
      el.removeAttribute("stroke");
    }
  }

  function fillImmediate() {
    filledCount = activeTotal;
    for (let i = 0; i < total; i++) {
      paintCell(i, i < selectedOverlay);
    }
  }

  let fillAnimRunning = false;
  function tickFill() {
    const nextEnd = Math.min(activeTotal, filledCount + 5);
    for (let i = filledCount; i < nextEnd; i++) {
      filledCount = i + 1;
      paintCell(i, i < selectedOverlay);
    }
    if (filledCount >= activeTotal) {
      fillAnimRunning = false;
      motionScheduler.remove(tickFill);
    }
  }

  if (!ctx.isMotionOn() || o.instant) {
    fillImmediate();
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            if (!ctx.isMotionOn()) {
              fillImmediate();
            } else if (!fillAnimRunning) {
              fillAnimRunning = true;
              motionScheduler.add(tickFill);
            }
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(svg);
    ctx.addCleanup(() => {
      io.disconnect();
      motionScheduler.remove(tickFill);
    });
  }

  svg.addEventListener("pointermove", (e) => {
    const target = e.target as Element | null;
    const rectEl = target?.closest("rect[data-ci]") as SVGRectElement | null;
    if (!rectEl) {
      tooltip.hide();
      return;
    }
    const idx = Number(rectEl.dataset.ci);
    const isSel = selectedOverlay > 0 && idx < selectedOverlay;
    const msg = isSel
      ? lang === "zh"
        ? `节点 #${String(idx + 1).padStart(3, "0")} · 已纳入当前选定方案配额`
        : `Node #${String(idx + 1).padStart(3, "0")} · Included in selected tier`
      : cellsMeta[idx].label;
    tooltip.show(rectEl.getBoundingClientRect(), msg, false);
  });
  svg.addEventListener("pointerleave", () => tooltip.hide());

  let keyIdx = 0;
  const showKeyCell = () => {
    const c = keyIdx % cols;
    const r = Math.floor(keyIdx / cols);
    focusRing.setAttribute("x", String(c * step - 1));
    focusRing.setAttribute("y", String(r * step - 1));
    focusRing.setAttribute("width", String(cell + 2));
    focusRing.setAttribute("height", String(cell + 2));
    focusRing.setAttribute("visibility", "visible");
    const isSel = selectedOverlay > 0 && keyIdx < selectedOverlay;
    const msg = isSel
      ? lang === "zh"
        ? `节点 #${String(keyIdx + 1).padStart(3, "0")} · 当前选定方案配额`
        : `Node #${String(keyIdx + 1).padStart(3, "0")} · Selected tier allocation`
      : cellsMeta[keyIdx].label;
    tooltip.show(rectEls[keyIdx].getBoundingClientRect(), msg, true);
  };

  wrap.addEventListener("focus", showKeyCell);
  wrap.addEventListener("blur", () => {
    focusRing.setAttribute("visibility", "hidden");
    tooltip.hide();
  });
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") keyIdx = Math.min(total - 1, keyIdx + 1);
    else if (e.key === "ArrowLeft") keyIdx = Math.max(0, keyIdx - 1);
    else if (e.key === "ArrowDown") keyIdx = Math.min(total - 1, keyIdx + cols);
    else if (e.key === "ArrowUp") keyIdx = Math.max(0, keyIdx - cols);
    else return;
    e.preventDefault();
    showKeyCell();
  });

  let selTimer = 0;
  ctx.addCleanup(() => window.clearInterval(selTimer));

  return {
    setSelected(count: number) {
      const clamped = Math.min(total, Math.max(0, count));
      window.clearInterval(selTimer);
      if (!ctx.isMotionOn()) {
        selectedOverlay = clamped;
        for (let i = 0; i < total; i++) paintCell(i, i < selectedOverlay);
        return;
      }
      if (clamped === selectedOverlay) return;
      selTimer = window.setInterval(() => {
        if (selectedOverlay < clamped) {
          const next = Math.min(clamped, selectedOverlay + 4);
          for (let i = selectedOverlay; i < next; i++) paintCell(i, true);
          selectedOverlay = next;
        } else {
          const next = Math.max(clamped, selectedOverlay - 4);
          for (let i = next; i < selectedOverlay; i++) paintCell(i, false);
          selectedOverlay = next;
        }
        if (selectedOverlay === clamped) window.clearInterval(selTimer);
      }, 24);
    },
  };
}

export function renderHome(main: HTMLElement, ctx: AppContext) {
  const lang = ctx.getLang();
  document.title =
    lang === "zh"
      ? "Matrix Social Studio — 多平台社媒矩阵运营平台"
      : "Matrix Social Studio — Multi-Platform Social Matrix OS";

  const heroPillars =
    lang === "zh"
      ? [
          {
            num: "01",
            title: "AI 拆解爆款原创成片",
            desc: "提取对标账号钩子与叙事结构，生成全新画面与数字人口播，绝非搬运或二次剪辑。",
          },
          {
            num: "02",
            title: "按账号隔离排期与暖号",
            desc: "素材按「项目 - 账号 - 日期」锁定防串号，月/周日历自动直发，自然语言驱动日常暖号。",
          },
          {
            num: "03",
            title: "极小团队掌控百号集群",
            desc: "从 5 个验证号跑通闭环，平滑复制至 99+ 跨平台矩阵，打开总览复盘分账号真实增长。",
          },
        ]
      : [
          {
            num: "01",
            title: "Original AI Hook Synthesis",
            desc: "Distills viral hooks and pacing into fresh visuals and AI avatar shorts—never reposted or re-edited clips.",
          },
          {
            num: "02",
            title: "Isolated Vault & Cadence",
            desc: "Assets locked per project-account-date, auto-scheduled across 7 networks, and warmed via natural-language tasks.",
          },
          {
            num: "03",
            title: "Lean 100-Account Scale",
            desc: "Start with a 5-account pilot, replicate proven winners cleanly to 99+, and track per-account growth in one view.",
          },
        ];

  main.innerHTML = `
    <section class="hero-sec" id="hero" data-surface="sodium">
      <h1 class="visually-hidden">${esc(
        lang === "zh"
          ? "Matrix Social Studio — 极小团队掌控庞大社媒基建，引爆爆发级口碑影响力"
          : "Matrix Social Studio — Lean Team. Massive Infrastructure. Ignite Explosive Word-of-Mouth."
      )}</h1>
      <div class="grid" style="padding-inline:0;">
        <div class="hero-top-address t-lead reveal-text">
          <div>${esc(lang === "zh" ? "极小团队 · 庞大社媒基建" : "Lean Team · Massive Infrastructure")}</div>
          <div>${esc(lang === "zh" ? "7 大海外平台统一矩阵后台" : "7 Global Platforms · One Command OS")}</div>
          <div>${esc(lang === "zh" ? "AI 原创创作 · 日历直发 · 实体托管" : "AI Structure · Calendar Sync · iPhone Grid")}</div>
        </div>
        <div class="hero-top-date t-micro tnum">
          <div>${esc(lang === "zh" ? "5,000+ 托管账号" : "5,000+ MANAGED ACCTS")}</div>
          <div>${esc(lang === "zh" ? "150亿+ 自然播放 · 10 组实证" : "15B+ ORGANIC VIEWS · 10 CASES")}</div>
        </div>
      </div>

      <figure class="hero-display-wrap">
        <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
        <div class="grid hero-sub-row" style="padding-inline:0;">
          <figcaption class="hero-caption t-micro" id="hero-cycle-caption">${esc(tBi(HERO_CYCLES[0].caption, lang))}</figcaption>
          <div class="hero-cta-inline">
            <a class="btn-primary t-small" href="#/pricing" id="hero-book-btn"><span>${esc(lang === "zh" ? "预约演示与试运行" : "Book Live Demo")}</span></a>
            <a class="btn-text t-small u-anim" href="#/console">${esc(lang === "zh" ? "(体验交互系统后台)" : "(Explore Live Console)")}</a>
          </div>
        </div>
      </figure>

      <div class="hero-editorial-band reveal-text">
        <div class="hero-editorial-lead">
          <div class="hero-editorial-kicker t-mono t-micro">MATRIX/OS // 07 GLOBAL NETWORKS</div>
          <p class="hero-editorial-headline">${esc(
            lang === "zh"
              ? "把 TikTok、IG、X、YouTube、FB、Reddit 与 Threads 放进同一个矩阵指挥台。"
              : "Unite TikTok, IG, X, YouTube, FB, Reddit & Threads in one command center."
          )}</p>
        </div>
        <div class="hero-pillars-grid">
          ${heroPillars
            .map(
              (p) => `
            <div class="hero-pillar-cell">
              <div class="hero-pillar-head">
                <span class="hero-pillar-num t-mono">${esc(p.num)}</span>
                <h2 class="hero-pillar-title">${esc(p.title)}</h2>
              </div>
              <p class="hero-pillar-desc t-small">${esc(p.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="sec pnet-sec" id="matrix-demo" data-surface="ink">
      <div class="grid pnet-header-row">
        <p class="col-1-3 t-micro">${esc(
          lang === "zh" ? "(实时像素拓扑演示)" : "(Live Pixel Matrix)"
        )}</p>
        <div class="col-5-12">
          <h2 class="t-h2 t-paper reveal-text">${esc(
            lang === "zh"
              ? "全网 7 大社媒集群，以像素栅格实时演示流量流转与势能跃升。"
              : "Seven global social clusters—rendered on a crisp pixel raster in real time."
          )}</h2>
        </div>
      </div>
      <div class="grid">
        <div class="col-full" id="pixel-network-demo-wrap"></div>
      </div>
    </section>

    <section class="sec" id="numbers" data-surface="ink">
      <h2 class="visually-hidden">${esc(lang === "zh" ? "核心实测数据与实时总播放" : "Verified metrics and live views")}</h2>
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(核心实测数据)" : "(Verified scale)")}</p>
      </div>
      <div class="grid stats-grid-row">
        <div class="stats-items" id="stats-items"></div>
      </div>
      <div class="grid countdown-block">
        <div class="col-full">
          <p class="t-micro">${esc(
            lang === "zh" ? "(全平台用户累计自然播放 · 实时递增)" : "(Total platform organic views · live counter)"
          )}</p>
          <div id="live-views-wrap"></div>
        </div>
      </div>
    </section>

    <section class="sec pproof-sec" id="proof-metrics" data-surface="sodium">
      <div class="grid">
        <div class="col-full" id="pixel-proof-metrics-wrap"></div>
      </div>
    </section>

    <section class="sec" id="tracks" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(四大核心引擎)" : "(Four core engines)")}</p>
        <h2 class="col-5-12 t-h2 t-paper reveal-text">${esc(
          lang === "zh"
            ? "从爆款结构生成到实体手机实时巡检，四个模块闭环驱动社媒矩阵。"
            : "From viral structure synthesis to live iPhone diagnostics—four engines powering your matrix."
        )}</h2>
      </div>
      <div class="grid tracks-grid" id="tracks-grid"></div>
    </section>

    <section class="sec" id="workflow" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(六步运转链路)" : "(6-step workflow)")}</p>
        <h2 class="col-5-12 t-h2 reveal-text">${esc(
          lang === "zh"
            ? "从定方向配账号，到做内容排日历，再到日常暖号与分账号复盘。"
            : "From brief and account isolation to original cuts, calendar queues, warmup, and per-account analytics."
        )}</h2>
      </div>
      <div class="grid days-cols" id="days-cols"></div>
      <div class="grid" style="margin-top:32px;">
        <div class="col-full" id="workflow-demo-wrap"></div>
      </div>
    </section>

    <section class="sec" id="cases-preview" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(客户矩阵实证)" : "(Verified deployments)")}</p>
        <h2 class="col-5-12 t-h2 reveal-text">${esc(
          lang === "zh"
            ? "10 组真实出海与 AI 客户矩阵。悬停图标反转色波，点击查看完整执行链路。"
            : "Ten verified global client deployments. Hover any emblem to sweep its palette, click to inspect full logs."
        )}</h2>
        <div class="col-full speakers-preview-grid" id="cases-preview-grid"></div>
        <div class="col-full speakers-footer-link">
          <a class="btn-text t-micro u-anim" href="#/cases">${esc(
            lang === "zh" ? "(查看全部 10 组实测案例与行业筛选台账 →)" : "(Browse all 10 verified cases & ledger →)"
          )}</a>
        </div>
      </div>
    </section>

    <section class="sec wss-sec" id="workspace-showcase" data-surface="ink">
      <div class="grid wss-sec-head">
        <div class="col-full wss-head-center">
          <p class="t-micro t-mono wss-eyebrow">${esc(
            lang === "zh"
              ? "MATRIX SAAS 工作台真实界面"
              : "MATRIX SAAS LIVE WORKSPACE"
          )}</p>
          <h2 class="t-h2 t-paper reveal-text" style="margin-top:10px;">${esc(
            lang === "zh"
              ? "从运营总览、项目会话到数据分析 · 全链路一屏掌控"
              : "From Operations Overview to AI Agent & Analytics · All in One Screen"
          )}</h2>
        </div>
      </div>
      <div class="grid">
        <div class="col-full" id="workspace-showcase-wrap"></div>
      </div>
    </section>

    <section class="sec" id="capacity" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(集群容量与方案)" : "(Cluster capacity & plans)")}</p>
        <h2 class="col-5-12 t-h2 reveal-text">${esc(
          lang === "zh"
            ? "单工作区 176/200 节点并发运行，随时按需扩容至百号集群。"
            : "176 of 200 cluster nodes active in one workspace—scale smoothly as winners emerge."
        )}</h2>
        <div class="col-full" id="home-capacity-wrap"></div>
        <div class="col-full passes-cta-row">
          <a class="btn-primary t-small" href="#/pricing"><span>${esc(
            lang === "zh" ? "选择套餐并预约演示" : "View Plans & Book Demo"
          )}</span></a>
          <button type="button" class="btn-text t-small u-anim" id="home-read-faq">${esc(
            lang === "zh" ? "(阅读常见问题 FAQ)" : "(Read the FAQ)"
          )}</button>
        </div>
      </div>
    </section>
  `;

  document.getElementById("home-read-faq")?.addEventListener("click", () => {
    ctx.setScrollAfterRoute("faq");
    ctx.navigate("#/pricing");
  });

  initHeroCanvas(ctx);
  const pnetWrap = document.getElementById("pixel-network-demo-wrap");
  if (pnetWrap) initPixelNetworkDemo(pnetWrap, ctx);
  const pproofWrap = document.getElementById("pixel-proof-metrics-wrap");
  if (pproofWrap) initPixelProofMetrics(pproofWrap, ctx);
  initStatsAndLiveViews(ctx);
  initTrackPanels(ctx);
  initWorkflowDemo(ctx);
  initCasesPreview(ctx);
  const wssWrap = document.getElementById("workspace-showcase-wrap");
  if (wssWrap) initWorkspaceShowcase(wssWrap, ctx);
  const capWrap = document.getElementById("home-capacity-wrap");
  if (capWrap) buildCapacityGrid(capWrap, ctx, {});
}

// L1 Hero Interactive Spring-Physics Particle Canvas
function initHeroCanvas(ctx: AppContext) {
  const canvas = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  const captionEl = document.getElementById("hero-cycle-caption");
  if (!canvas || !captionEl) return;
  const c2d = canvas.getContext("2d");
  if (!c2d) return;

  const lang = ctx.getLang();
  let cssW = 0;
  let cssH = 0;
  let dpr = 1;
  let isMobile = window.innerWidth < 768;
  let cycleIdx = 0;
  let particles: {
    sx: number;
    sy: number;
    tx: number;
    ty: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    delay: number;
    color: string;
    sparkle: boolean;
  }[] = [];
  let morphStart = 0;
  let morphDuration = 1200;
  let isAssembling = true;
  let holdTimer = 0;
  let inView = true;
  let running = false;
  let pointerX = -9999;
  let pointerY = -9999;

  type HeroTargetLayout = {
    totalCols: number;
    totalRows: number;
    condensed: boolean;
    cells: { x: number; y: number }[];
  };

  let activeLayout: HeroTargetLayout | null = null;

  function getTargetLayout(idx: number): HeroTargetLayout {
    const item = HERO_CYCLES[idx];
    const lines = isMobile ? item.mobile : [item.desktop];
    const layout = layoutGlyphLines(lines, 2, true);
    const totalCols = Math.max(isMobile ? 25 : 44, layout.cols);
    const totalRows = Math.max(isMobile ? 20 : 9, layout.rows);
    const padX = Math.floor((totalCols - layout.cols) / 2);
    const padY = Math.floor((totalRows - layout.rows) / 2);
    return {
      totalCols,
      totalRows,
      condensed: !isMobile && totalCols > 60,
      cells: layout.cells.map((c) => ({ x: c.x + padX, y: c.y + padY })),
    };
  }

  function getGridMetrics(t: HeroTargetLayout) {
    const cellW = cssW / t.totalCols;
    const maxCellH = t.condensed ? cellW * 1.45 : isMobile && t.totalCols > 36 ? cellW * 1.08 : cellW / 1.15;
    const cellH = Math.min(maxCellH, cssH / t.totalRows);
    const oy = Math.max(0, (cssH - t.totalRows * cellH) / 2);
    return { cellW, cellH, ox: 0, oy };
  }

  function sizeCanvas() {
    if (!canvas || !c2d) return;
    const rect = canvas.getBoundingClientRect();
    isMobile = window.innerWidth < 768;
    cssW = rect.width;
    cssH = rect.height;
    if (cssW <= 0 || cssH <= 0) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildParticlesForTarget(idx: number, assembleFromRandom: boolean) {
    const prevLayout = activeLayout;
    const t = getTargetLayout(idx);
    activeLayout = t;
    const rng = makeRng(hashStr("hero-" + idx + "-" + Date.now()));
    const newParticles: typeof particles = [];
    const targetCells = t.cells;
    const oldParticles = particles;

    if (assembleFromRandom || oldParticles.length === 0) {
      for (let i = 0; i < targetCells.length; i++) {
        const tc = targetCells[i];
        newParticles.push({
          sx: assembleFromRandom ? rng() * t.totalCols : tc.x,
          sy: assembleFromRandom ? rng() * t.totalRows : tc.y,
          tx: tc.x,
          ty: tc.y,
          x: tc.x,
          y: tc.y,
          vx: 0,
          vy: 0,
          delay: assembleFromRandom ? rng() * 400 : 0,
          color: TOKENS.ink,
          sparkle: false,
        });
      }
      isAssembling = assembleFromRandom;
      morphDuration = 1150;
    } else {
      const prevM = prevLayout && cssW > 0 && cssH > 0 ? getGridMetrics(prevLayout) : null;
      const nextM = cssW > 0 && cssH > 0 ? getGridMetrics(t) : null;
      const count = Math.max(oldParticles.length, targetCells.length);
      for (let i = 0; i < count; i++) {
        const src = oldParticles[i % oldParticles.length];
        const dst = targetCells[i % targetCells.length];
        const isSparkle = rng() < 0.14;
        let sx = src.x;
        let sy = src.y;
        if (prevM && nextM) {
          const screenX = prevM.ox + src.x * prevM.cellW;
          const screenY = prevM.oy + src.y * prevM.cellH;
          sx = (screenX - nextM.ox) / nextM.cellW;
          sy = (screenY - nextM.oy) / nextM.cellH;
        }
        newParticles.push({
          sx,
          sy,
          tx: dst.x,
          ty: dst.y,
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          delay: (dst.x / t.totalCols) * 300,
          color: isSparkle ? TRACK_COLORS[Math.floor(rng() * 4)] : TOKENS.ink,
          sparkle: isSparkle,
        });
      }
      isAssembling = false;
      morphDuration = 880;
    }
    particles = newParticles;
    morphStart = performance.now();
    if (captionEl) captionEl.textContent = tBi(HERO_CYCLES[idx].caption, lang);
  }

  function drawStatic() {
    if (!c2d) return;
    sizeCanvas();
    if (cssW <= 0) return;
    const t = getTargetLayout(0);
    activeLayout = t;
    const m = getGridMetrics(t);
    c2d.fillStyle = TOKENS.sodium;
    c2d.fillRect(0, 0, cssW, cssH);
    c2d.fillStyle = TOKENS.ink;
    for (let i = 0; i < t.cells.length; i++) {
      const c = t.cells[i];
      const x0 = Math.round((m.ox + c.x * m.cellW) * dpr) / dpr;
      const y0 = Math.round((m.oy + c.y * m.cellH) * dpr) / dpr;
      const x1 = Math.round((m.ox + (c.x + 1) * m.cellW) * dpr) / dpr;
      const y1 = Math.round((m.oy + (c.y + 1) * m.cellH) * dpr) / dpr;
      c2d.fillRect(x0, y0, x1 - x0, y1 - y0);
    }
    if (captionEl) captionEl.textContent = tBi(HERO_CYCLES[0].caption, lang);
  }

  function step(now: number) {
    if (!c2d) return;
    if (!ctx.isMotionOn()) {
      running = false;
      motionScheduler.remove(step);
      drawStatic();
      return;
    }
    if (cssW <= 0) sizeCanvas();
    if (cssW <= 0) return;

    const t = activeLayout || getTargetLayout(cycleIdx);
    const m = getGridMetrics(t);
    const elapsed = now - morphStart;
    const easeFn = isAssembling ? easeAssemble : easeMorph;
    const repelRadius = Math.max(m.cellW * 3.4, cssW * 0.085);
    const maxDisp = t.condensed ? 2.6 : 1.7;

    c2d.fillStyle = TOKENS.sodium;
    c2d.fillRect(0, 0, cssW, cssH);

    const buckets = new Map<string, typeof particles>();
    buckets.set(TOKENS.ink, []);
    let allSettled = pointerX < -5000;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const localT = Math.min(1, Math.max(0, (elapsed - p.delay) / morphDuration));
      const e = easeFn(localT);
      const baseX = p.sx + (p.tx - p.sx) * e;
      const baseY = p.sy + (p.ty - p.sy) * e;

      let targetDx = 0;
      let targetDy = 0;
      if (pointerX > -5000) {
        const px = m.ox + (baseX + 0.5) * m.cellW;
        const py = m.oy + (baseY + 0.5) * m.cellH;
        const dx = px - pointerX;
        const dy = py - pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < repelRadius) {
          const push = (1 - dist / repelRadius) * maxDisp;
          targetDx = (dx / dist) * push;
          targetDy = (dy / dist) * push;
        }
      }
      if (localT >= 1 && pointerX < -5000) {
        p.vx = 0;
        p.vy = 0;
        p.x = p.tx;
        p.y = p.ty;
      } else {
        allSettled = false;
        p.vx = (p.vx + (targetDx - (p.x - baseX)) * 0.12) * 0.8;
        p.vy = (p.vy + (targetDy - (p.y - baseY)) * 0.12) * 0.8;
        p.x = baseX + (p.x - baseX) + p.vx;
        p.y = baseY + (p.y - baseY) + p.vy;
      }

      const col = p.sparkle && elapsed < 420 ? p.color : TOKENS.ink;
      if (!buckets.has(col)) buckets.set(col, []);
      buckets.get(col)!.push(p);
    }

    if (allSettled && elapsed >= 420) {
      c2d.fillStyle = TOKENS.ink;
      const rowMap = new Map<number, number[]>();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!rowMap.has(p.ty)) rowMap.set(p.ty, []);
        rowMap.get(p.ty)!.push(p.tx);
      }
      rowMap.forEach((xs, y) => {
        xs.sort((a, b) => a - b);
        let start = xs[0];
        let prev = xs[0];
        const y0 = Math.round((m.oy + y * m.cellH) * dpr) / dpr;
        const y1 = Math.round((m.oy + (y + 1) * m.cellH) * dpr) / dpr;
        for (let k = 1; k <= xs.length; k++) {
          if (k < xs.length && (xs[k] === prev + 1 || xs[k] === prev)) {
            prev = xs[k];
          } else {
            const x0 = Math.round((m.ox + start * m.cellW) * dpr) / dpr;
            const x1 = Math.round((m.ox + (prev + 1) * m.cellW) * dpr) / dpr;
            c2d.fillRect(x0, y0, x1 - x0, y1 - y0);
            if (k < xs.length) {
              start = xs[k];
              prev = xs[k];
            }
          }
        }
      });
    } else {
      buckets.forEach((list, col) => {
        c2d.fillStyle = col;
        for (let i = 0; i < list.length; i++) {
          const p = list[i];
          const x0 = Math.round((m.ox + p.x * m.cellW) * dpr) / dpr;
          const y0 = Math.round((m.oy + p.y * m.cellH) * dpr) / dpr;
          const x1 = Math.round((m.ox + (p.x + 1) * m.cellW) * dpr) / dpr;
          const y1 = Math.round((m.oy + (p.y + 1) * m.cellH) * dpr) / dpr;
          c2d.fillRect(x0, y0, x1 - x0, y1 - y0);
        }
      });
    }
  }

  function scheduleNext() {
    window.clearTimeout(holdTimer);
    if (!ctx.isMotionOn() || !inView) return;
    holdTimer = window.setTimeout(() => {
      if (!ctx.isMotionOn() || !inView || document.hidden) return;
      cycleIdx = (cycleIdx + 1) % HERO_CYCLES.length;
      buildParticlesForTarget(cycleIdx, false);
      scheduleNext();
    }, 3400 + morphDuration);
  }

  function startLoop() {
    if (!ctx.isMotionOn()) {
      drawStatic();
      return;
    }
    if (!running) {
      running = true;
      motionScheduler.add(step);
    }
    scheduleNext();
  }

  function stopLoop() {
    window.clearTimeout(holdTimer);
    if (running) {
      running = false;
      motionScheduler.remove(step);
    }
  }

  sizeCanvas();
  if (ctx.isMotionOn()) {
    buildParticlesForTarget(0, true);
    startLoop();
  } else {
    drawStatic();
  }

  canvas.addEventListener("click", () => {
    if (!ctx.isMotionOn()) return;
    cycleIdx = (cycleIdx + 1) % HERO_CYCLES.length;
    buildParticlesForTarget(cycleIdx, false);
    scheduleNext();
  });

  if (window.matchMedia && window.matchMedia("(pointer: fine)").matches) {
    canvas.addEventListener(
      "pointermove",
      (e) => {
        const r = canvas.getBoundingClientRect();
        pointerX = e.clientX - r.left;
        pointerY = e.clientY - r.top;
      },
      { passive: true }
    );
    canvas.addEventListener("pointerleave", () => {
      pointerX = -9999;
      pointerY = -9999;
    });
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        inView = entry.intersectionRatio >= 0.1;
        if (inView && ctx.isMotionOn()) startLoop();
        else stopLoop();
      }
    },
    { threshold: [0, 0.1] }
  );
  io.observe(canvas);

  let rTimer = 0;
  const ro = new ResizeObserver(() => {
    window.clearTimeout(rTimer);
    rTimer = window.setTimeout(() => {
      const wasMob = isMobile;
      sizeCanvas();
      if (!ctx.isMotionOn()) drawStatic();
      else if (wasMob !== isMobile) buildParticlesForTarget(cycleIdx, false);
    }, 150);
  });
  ro.observe(canvas);

  const onMotionChange = () => {
    if (ctx.isMotionOn()) {
      cycleIdx = 0;
      buildParticlesForTarget(0, true);
      startLoop();
    } else {
      stopLoop();
      drawStatic();
    }
  };
  window.addEventListener("matrix:motionchange", onMotionChange);

  ctx.addCleanup(() => {
    stopLoop();
    io.disconnect();
    ro.disconnect();
    window.clearTimeout(rTimer);
    window.removeEventListener("matrix:motionchange", onMotionChange);
  });
}

// L3 Stats + Live Ticking Global Views Bitmap Counter
function initStatsAndLiveViews(ctx: AppContext) {
  const statsWrap = document.getElementById("stats-items");
  const viewsWrap = document.getElementById("live-views-wrap");
  if (!statsWrap || !viewsWrap) return;

  const lang = ctx.getLang();
  const statsData = [
    { val: 7, label: lang === "zh" ? "大海外主流平台" : "global platforms" },
    { val: 12, label: lang === "zh" ? "类内置视频模板" : "video templates" },
    { val: 33, label: lang === "zh" ? "台实测托管 iPhone" : "live iPhones" },
    { val: 99, label: lang === "zh" ? "单工作区并发账号" : "accounts / cluster" },
    { val: 10, label: lang === "zh" ? "组公开客户矩阵实证" : "verified client cases" },
  ];

  statsWrap.innerHTML = statsData
    .map(
      (s, idx) => `
      <div class="stat-item" data-sidx="${idx}">
        <div class="stat-glyph">${svgBitmapText(String(s.val).padStart(2, "0"), 10, TOKENS.sodium, { className: "stat-svg", ariaHidden: true, bold: true })}</div>
        <p class="t-small t-sodium stat-label">${esc(s.label)}</p>
      </div>
    `
    )
    .join("");

  if (ctx.isMotionOn()) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            statsData.forEach((s, idx) => {
              const box = statsWrap.querySelector(`[data-sidx="${idx}"] .stat-glyph`);
              if (!box) return;
              window.setTimeout(() => {
                let step = 0;
                const timer = window.setInterval(() => {
                  step++;
                  const cur = step >= 12 ? s.val : Math.round((s.val * step) / 12);
                  box.innerHTML = svgBitmapText(String(cur).padStart(2, "0"), 10, TOKENS.sodium, {
                    className: "stat-svg",
                    ariaHidden: true,
                    bold: true,
                  });
                  if (step >= 12) window.clearInterval(timer);
                }, 90);
              }, idx * 80);
            });
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(statsWrap);
    ctx.addCleanup(() => io.disconnect());
  }

  // Live ~15B+ Views Bitmap Ticker (modeled on RASTER/27 giant countdown clock)
  let liveViews = 15_042_819_620;
  let tickTimer = 0;

  function cellH() {
    const w = window.innerWidth;
    const avail = viewsWrap?.clientWidth || w - 48;
    let target = 5;
    if (w >= 1440) target = 11;
    else if (w >= 1024) target = 9;
    else if (w >= 768) target = 7;
    else if (w >= 390) target = 5.5;
    if (w >= 768) {
      const maxFit = Math.floor((avail / (92 * 1.25)) * 2) / 2;
      return Math.max(4, Math.min(target, maxFit));
    }
    return target;
  }

  function renderTicker() {
    if (!viewsWrap) return;
    const ch = cellH();
    const billions = Math.floor(liveViews / 1_000_000_000);
    const millions = Math.floor((liveViews % 1_000_000_000) / 1_000_000);
    const thousands = Math.floor((liveViews % 1_000_000) / 1_000);
    const ones = liveViews % 1_000;

    const parts = [
      { val: String(billions).padStart(2, "0"), label: lang === "zh" ? "十亿 (B)" : "billions" },
      { val: String(millions).padStart(3, "0"), label: lang === "zh" ? "百万 (M)" : "millions" },
      { val: String(thousands).padStart(3, "0"), label: lang === "zh" ? "千 (K)" : "thousands" },
      { val: String(ones).padStart(3, "0"), label: lang === "zh" ? "实时曝光" : "live views" },
    ];

    if (window.innerWidth < 768) {
      viewsWrap.innerHTML = `
        <div class="countdown-row">
          <div class="cd-pair">
            <div class="cd-group">${svgBitmapText(parts[0].val, ch, TOKENS.sodium, { ariaHidden: true, bold: true })}<span class="t-micro cd-group-label">${parts[0].label}</span></div>
            <div style="margin:0 4px;">${svgBitmapText(":", ch, TOKENS.sodium, { ariaHidden: true, bold: true })}</div>
            <div class="cd-group">${svgBitmapText(parts[1].val, ch, TOKENS.sodium, { ariaHidden: true, bold: true })}<span class="t-micro cd-group-label">${parts[1].label}</span></div>
          </div>
          <div class="cd-pair" style="width:100%;">
            <div class="cd-group">${svgBitmapText(parts[2].val, ch, TOKENS.sodium, { ariaHidden: true, bold: true })}<span class="t-micro cd-group-label">${parts[2].label}</span></div>
            <div style="margin:0 4px;">${svgBitmapText(":", ch, TOKENS.sodium, { ariaHidden: true, bold: true })}</div>
            <div class="cd-group">${svgBitmapText(parts[3].val, ch, TOKENS.sodium, { ariaHidden: true, bold: true })}<span class="t-micro cd-group-label">${parts[3].label}</span></div>
          </div>
        </div>
      `;
    } else {
      viewsWrap.innerHTML = `
        <div class="countdown-row">
          ${parts
            .map(
              (pt, i) => `
            <div class="cd-pair">
              <div class="cd-group">
                ${svgBitmapText(pt.val, ch, TOKENS.sodium, { ariaHidden: true, bold: true })}
                <span class="t-micro cd-group-label">${pt.label}</span>
              </div>
              ${i < 3 ? `<div style="margin:0 ${Math.floor(ch * 0.7)}px;">${svgBitmapText(":", ch, TOKENS.sodium, { ariaHidden: true, bold: true })}</div>` : ""}
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  renderTicker();
  tickTimer = window.setInterval(() => {
    if (!ctx.isMotionOn() || document.hidden) return;
    liveViews += Math.floor(137 + Math.random() * 290);
    renderTicker();
  }, 1100);

  const onResize = () => renderTicker();
  window.addEventListener("resize", onResize, { passive: true });
  ctx.addCleanup(() => {
    window.clearInterval(tickTimer);
    window.removeEventListener("resize", onResize);
  });
}

// L4 4 Core Engines — Direct Pixelated Charts + Key Content
function initTrackPanels(ctx: AppContext) {
  const grid = document.getElementById("tracks-grid");
  if (!grid) return;
  const lang = ctx.getLang();

  interface EngineCardSpec {
    code: string;
    kpi: { zh: string; en: string };
    chartFoot: { zh: string; en: string };
    bullets: { zh: string; en: string }[];
  }

  const ENGINE_SPECS: Record<string, EngineCardSpec> = {
    ai: {
      code: "01 // AI SCREEN",
      kpi: { zh: "84% 通过 · 16% 跳过", en: "84% PASS · 16% SKIP" },
      chartFoot: {
        zh: "跳过真人日记贴 · 仅提取爆款钩子",
        en: "Skips personal vlogs · Keeps viral hooks",
      },
      bullets: [
        { zh: "对标拆解：提取前 3 秒钩子与叙事节奏", en: "Extracts 3s viral hooks & pacing" },
        { zh: "原创成片：12 类商品模板 + AI 数字人口播", en: "12 templates + AI digital human hosts" },
        { zh: "零二次剪辑：全新画面、英文字幕与标签", en: "Fresh visuals, captions & tags—0 reposts" },
      ],
    },
    calendar: {
      code: "02 // CAL MATRIX",
      kpi: { zh: "288 排期 · 0 串号", en: "288 QUEUED · 0 DUPES" },
      chartFoot: {
        zh: "按「项目-账号-日期」锁定防混发",
        en: "Locked by Project-Account-Date vault",
      },
      bullets: [
        { zh: "素材隔离：每个账号独立归档绝不重片", en: "Strict per-account media isolation" },
        { zh: "7 端日历：月/周视图一键定时跨平台发布", en: "7-platform monthly & weekly auto-queue" },
        { zh: "发后核验：自动回检挂链、首评与状态", en: "Post-live link, bio & comment checks" },
      ],
    },
    warmup: {
      code: "03 // CADENCE",
      kpi: { zh: "302+ 周任务 · 风控守护", en: "302+/WK · AUTO-GUARD" },
      chartFoot: {
        zh: "浏览 42% · 搜索 26% · 互动 32%",
        en: "Browse 42% · Search 26% · Engage 32%",
      },
      bullets: [
        { zh: "自然语言指令：一句话排布暖号节奏", en: "Natural-language browse & follow tasks" },
        { zh: "秒级执行日志：每条互动全链路留痕", en: "Second-level audit log for every action" },
        { zh: "异常自动暂停：遇平台提示即刻停机告警", en: "Instant auto-pause on platform warnings" },
      ],
    },
    devices: {
      code: "04 // 33 IPHONES",
      kpi: { zh: "33 台在线 · +62% 播放", en: "33 LIVE · +62% VIEWS" },
      chartFoot: {
        zh: "一机一号物理环境 · 后台实时看屏",
        en: "1-to-1 physical iPhone · Live screen feed",
      },
      bullets: [
        { zh: "实体机托管：一机一号原生海外物理环境", en: "1-to-1 physical iPhone hardware isolation" },
        { zh: "实时屏幕诊断：后台直看每台设备运行屏", en: "Live screen diagnostics inside console" },
        { zh: "分账号复盘：播放、互动与涨粉一屏对比", en: "Per-account views & engagement analytics" },
      ],
    },
  };

  function buildChartSvg(trackId: string, phase: number): string {
    // 160x104 crisp integer pixel coordinate space
    if (trackId === "ai") {
      // Horizontal Pixelated Screening Funnel Bars + 12 Template Pack Grid
      const rows = [
        { label: "HOOK PASS", pct: 84, col: TOKENS.mint, tag: "84%" },
        { label: "VLOG SKIP", pct: 16, col: TOKENS.coral, tag: "16%" },
        { label: "AI AVATAR", pct: 68, col: TOKENS.sodium, tag: "263" },
      ];
      let out = `<rect x="0" y="0" width="160" height="104" fill="#0A0A0A"/>`;
      // Subtle pixel grid
      for (let x = 8; x < 160; x += 16) {
        out += `<rect x="${x}" y="0" width="1" height="104" fill="#171717"/>`;
      }
      rows.forEach((r, idx) => {
        const y = 10 + idx * 22;
        out += `<text x="6" y="${y + 6}" fill="#D4D4D4" font-size="6.5" font-family="JetBrains Mono, monospace" font-weight="600">${r.label}</text>`;
        out += `<text x="154" y="${y + 6}" text-anchor="end" fill="${r.col}" font-size="7" font-family="JetBrains Mono, monospace" font-weight="700">${r.tag}</text>`;
        // 22 segmented pixel bar cells
        const totalSegs = 22;
        const litSegs = Math.max(2, Math.round((r.pct / 100) * totalSegs));
        for (let s = 0; s < totalSegs; s++) {
          const sx = 6 + s * 6.7;
          const isScan = (s + phase * 3 + idx * 2) % totalSegs === 0 && s < litSegs;
          const fill = s < litSegs ? (isScan ? TOKENS.paper : r.col) : "#1D1D1D";
          out += `<rect x="${Math.round(sx)}" y="${y + 9}" width="5" height="6" fill="${fill}"/>`;
        }
      });
      // Bottom 12-Template Pixel Matrix Row
      out += `<text x="6" y="83" fill="#9A9A9A" font-size="6" font-family="JetBrains Mono, monospace">12 TEMPLATES</text>`;
      for (let k = 0; k < 12; k++) {
        const kx = 6 + k * 12.4;
        const lit = k === phase % 12 || k === (phase + 5) % 12;
        const fill = lit ? TOKENS.paper : k % 2 === 0 ? TOKENS.pink : TOKENS.blue;
        out += `<rect x="${Math.round(kx)}" y="88" width="9" height="9" fill="${fill}" opacity="${lit ? "1" : "0.82"}"/>`;
      }
      return out;
    }

    if (trackId === "calendar") {
      // 7-Day x 4-Platform Pixel Publishing Heatmap
      const days = ["M", "T", "W", "T", "F", "S", "S"];
      const plats = ["TK", "IG", "YT", "X"];
      const matrix = [
        [2, 1, 2, 2, 1, 2, 2],
        [1, 2, 1, 2, 2, 1, 2],
        [0, 1, 2, 1, 1, 2, 1],
        [2, 2, 1, 2, 2, 1, 2],
      ];
      const scanDay = phase % 7;
      let out = `<rect x="0" y="0" width="160" height="104" fill="#0A0A0A"/>`;
      days.forEach((d, c) => {
        const x = 24 + c * 19;
        const isScan = c === scanDay;
        out += `<text x="${x + 6}" y="12" text-anchor="middle" fill="${isScan ? TOKENS.sodium : "#9A9A9A"}" font-size="7" font-family="JetBrains Mono, monospace" font-weight="700">${d}</text>`;
      });
      plats.forEach((p, r) => {
        const y = 18 + r * 18;
        out += `<text x="6" y="${y + 10}" fill="#D4D4D4" font-size="6.5" font-family="JetBrains Mono, monospace" font-weight="600">${p}</text>`;
        for (let c = 0; c < 7; c++) {
          const x = 24 + c * 19;
          const v = matrix[r][c];
          const isScan = c === scanDay;
          const col =
            v === 0
              ? "#1A1A1A"
              : isScan
              ? TOKENS.paper
              : v === 2
              ? TOKENS.mint
              : TOKENS.blue;
          out += `<rect x="${x}" y="${y}" width="14" height="13" fill="${col}" opacity="${v === 0 ? "0.7" : "0.95"}"/>`;
          if (v === 2 && !isScan) {
            out += `<rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#0A0A0A"/>`;
          }
        }
      });
      // Bottom Isolation Lock Strip
      out += `<rect x="6" y="91" width="148" height="8" fill="#142B22"/>`;
      out += `<rect x="6" y="91" width="${24 + ((phase * 18) % 124)}" height="8" fill="${TOKENS.mint}" opacity="0.35"/>`;
      out += `<text x="10" y="97.5" fill="${TOKENS.mint}" font-size="6" font-family="JetBrains Mono, monospace" font-weight="700">VAULT: PROJ-ACCT-DATE [LOCKED]</text>`;
      return out;
    }

    if (trackId === "warmup") {
      // 12-Bar 24H Natural-Language Cadence Histogram + Risk Auto-Pause Line
      const heights = [4, 6, 8, 11, 9, 13, 10, 14, 7, 12, 9, 6];
      const riskBarIdx = 7;
      let out = `<rect x="0" y="0" width="160" height="104" fill="#0A0A0A"/>`;
      // Horizontal risk threshold dashed pixel line
      for (let x = 6; x < 154; x += 6) {
        out += `<rect x="${x}" y="22" width="3" height="1" fill="${TOKENS.coral}" opacity="0.8"/>`;
      }
      out += `<text x="154" y="17" text-anchor="end" fill="${TOKENS.coral}" font-size="6" font-family="JetBrains Mono, monospace" font-weight="700">AUTO-PAUSE THRESHOLD</text>`;

      heights.forEach((h, i) => {
        const bx = 8 + i * 12.2;
        const boost = i === (phase * 2) % 12 ? 1 : 0;
        const stacks = Math.min(14, h + boost);
        for (let s = 0; s < stacks; s++) {
          const sy = 84 - s * 4.5;
          const isRisk = i === riskBarIdx && s >= 11;
          const col = isRisk
            ? TOKENS.coral
            : s >= 9
            ? TOKENS.sodium
            : s >= 5
            ? TOKENS.amber
            : TOKENS.mint;
          out += `<rect x="${Math.round(bx)}" y="${Math.round(sy)}" width="9" height="3" fill="${col}"/>`;
        }
      });
      // X-axis baseline + labels
      out += `<rect x="6" y="89" width="148" height="1" fill="#444444"/>`;
      out += `<text x="6" y="98" fill="#B5B5B5" font-size="6" font-family="JetBrains Mono, monospace">00H</text>`;
      out += `<text x="72" y="98" fill="${TOKENS.amber}" font-size="6" font-family="JetBrains Mono, monospace" font-weight="700">12H PEAK</text>`;
      out += `<text x="154" y="98" text-anchor="end" fill="#B5B5B5" font-size="6" font-family="JetBrains Mono, monospace">24H</text>`;
      return out;
    }

    // devices: 33 Live Physical iPhones (11x3 rack) + Pixel Sparkline (+62%)
    let out = `<rect x="0" y="0" width="160" height="104" fill="#0A0A0A"/>`;
    out += `<text x="6" y="11" fill="${TOKENS.lavender}" font-size="6.5" font-family="JetBrains Mono, monospace" font-weight="700">33 PHYSICAL IPHONES · 1:1</text>`;
    const scanIdx = (phase * 5) % 33;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 11; c++) {
        const idx = r * 11 + c;
        const px = 6 + c * 13.8;
        const py = 16 + r * 18;
        const isScan = idx === scanIdx || idx === (scanIdx + 1) % 33;
        const frameCol = isScan ? TOKENS.sodium : "#3A3A48";
        const screenCol = isScan
          ? TOKENS.paper
          : idx % 5 === 0
          ? TOKENS.blue
          : "#133029";
        out += `<rect x="${Math.round(px)}" y="${py}" width="10" height="14" fill="${frameCol}"/>`;
        out += `<rect x="${Math.round(px) + 1}" y="${py + 2}" width="8" height="10" fill="${screenCol}"/>`;
        out += `<rect x="${Math.round(px) + 2}" y="${py + 3}" width="2" height="2" fill="${isScan ? TOKENS.ink : TOKENS.mint}"/>`;
      }
    }
    // Bottom Pixelated Views Uplift Sparkline
    const pts = [18, 26, 32, 41, 52, 64, 78, 94];
    out += `<rect x="6" y="72" width="148" height="26" fill="#111118"/>`;
    out += `<text x="10" y="81" fill="#A0A0B0" font-size="6" font-family="JetBrains Mono, monospace">PER-ACCOUNT VIEWS</text>`;
    out += `<text x="150" y="81" text-anchor="end" fill="${TOKENS.mint}" font-size="7" font-family="JetBrains Mono, monospace" font-weight="700">+62%</text>`;
    pts.forEach((v, i) => {
      const sx = 10 + i * 17.8;
      const sh = Math.max(3, Math.round((v / 100) * 12));
      const lit = i === (phase % pts.length);
      out += `<rect x="${Math.round(sx)}" y="${95 - sh}" width="12" height="${sh}" fill="${lit ? TOKENS.sodium : i >= 5 ? TOKENS.mint : TOKENS.lavender}"/>`;
    });
    return out;
  }

  grid.innerHTML = TRACKS.map((t) => {
    const spec = ENGINE_SPECS[t.id];
    return `
      <div class="track-fig">
        <button type="button" class="track-panel-btn" data-track="${esc(t.id)}" style="--track-band:${t.band}" aria-label="${esc(tBi(t.label, lang))}">
          <div class="track-chart-stage">
            <div class="track-chart-top t-mono">
              <span>${esc(spec.code)}</span>
              <span class="track-chart-kpi">${esc(spec.kpi[lang])}</span>
            </div>
            <svg class="track-chart-svg" viewBox="0 0 160 104" shape-rendering="crispEdges" aria-hidden="true"></svg>
            <div class="track-chart-foot t-micro">${esc(spec.chartFoot[lang])}</div>
          </div>

          <div class="track-card-body">
            <div>
              <p class="track-card-title">${esc(tBi(t.label, lang))}</p>
              <ul class="track-key-list">
                ${spec.bullets
                  .map(
                    (b) =>
                      `<li class="track-key-item t-micro"><span class="track-key-sq" aria-hidden="true"></span><span>${esc(b[lang])}</span></li>`
                  )
                  .join("")}
              </ul>
            </div>
            <div class="track-card-foot">
              <span class="t-micro fw-600">${esc(tBi(t.stat, lang))}</span>
              <svg class="track-card-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/>
              </svg>
            </div>
          </div>
        </button>
      </div>
    `;
  }).join("");

  const controllers: (() => void)[] = [];
  TRACKS.forEach((t) => {
    const btn = grid.querySelector(`.track-panel-btn[data-track="${t.id}"]`) as HTMLButtonElement | null;
    if (!btn) return;
    const svg = btn.querySelector(".track-chart-svg") as SVGSVGElement;
    let phase = 0;
    let busy = false;
    let animTimer = 0;

    function draw(p: number) {
      svg.innerHTML = buildChartSvg(t.id, p);
    }

    draw(0);

    function play() {
      if (!ctx.isMotionOn() || busy) return;
      busy = true;
      let steps = 0;
      animTimer = window.setInterval(() => {
        phase = (phase + 1) % 12;
        steps++;
        draw(phase);
        if (steps >= 7) {
          window.clearInterval(animTimer);
          busy = false;
        }
      }, 110);
    }

    btn.addEventListener("mouseenter", play);
    btn.addEventListener("focus", play);
    btn.addEventListener("click", () => {
      ctx.setConsoleTab(t.consoleTab);
      ctx.navigate("#/console");
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.disconnect();
            play();
          }
        }
      },
      { threshold: 0.3 }
    );
    io.observe(btn);

    ctx.addCleanup(() => {
      io.disconnect();
      window.clearInterval(animTimer);
    });
    controllers.push(play);
  });

  const idleTimer = window.setInterval(() => {
    if (!ctx.isMotionOn() || document.hidden) return;
    const fn = controllers[Math.floor(Math.random() * controllers.length)];
    if (fn) fn();
  }, 4200);
  ctx.addCleanup(() => window.clearInterval(idleTimer));
}

// L6 10 Verified Client Cases (32x32 Interactive Pixel Emblems)
function initCasesPreview(ctx: AppContext) {
  const grid = document.getElementById("cases-preview-grid");
  if (!grid) return;
  const lang = ctx.getLang();

  grid.innerHTML = CLIENT_CASES.map(
    (c) => `
      <figure class="speaker-card">
        <a class="speaker-card-link" href="#/cases/${esc(c.id)}">
          <canvas class="portrait-canvas" data-cid="${esc(c.id)}" role="img" aria-label="${esc(tBi(c.client, lang))}"></canvas>
          <figcaption class="speaker-card-figcap">
            <h3 class="t-lead speaker-card-name">${esc(tBi(c.client, lang))}</h3>
            <p class="t-micro speaker-card-role">${esc(c.platforms)} · ${esc(tBi(c.accountCountLabel, lang))}</p>
            <p class="t-micro speaker-card-talk fw-600">(${esc(tBi(c.primaryMetric, lang))})</p>
          </figcaption>
        </a>
      </figure>
    `
  ).join("");

  CLIENT_CASES.forEach((c) => {
    const canvas = grid.querySelector(`canvas[data-cid="${c.id}"]`) as HTMLCanvasElement | null;
    if (canvas) initEmblemCanvas(canvas, c, ctx.isMotionOn, ctx.addCleanup);
  });
}
