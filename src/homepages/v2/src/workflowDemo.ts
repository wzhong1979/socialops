import {
  LIFECYCLE_STAGES,
  STAGE_STEPS,
  TOKENS,
  TRACKS,
  tBi,
  type Lang,
} from "./data";
import type { AppContext } from "./homeView";
import { esc, motionScheduler, svgBitmapText } from "./pixelEngine";

interface BenchmarkScenario {
  id: string;
  label: { zh: string; en: string };
  client: { zh: string; en: string };
  scale: { zh: string; en: string };
  metric: { zh: string; en: string };
  bars: number[];
  accent: string;
}

const BENCHMARK_SCENARIOS: BenchmarkScenario[] = [
  {
    id: "crossborder",
    label: { zh: "跨境品类矩阵引流", en: "Cross-Border Traffic" },
    client: { zh: "阿里国际站 TikTok 矩阵", en: "Alibaba.com TikTok Matrix" },
    scale: { zh: "23 个账号（16 个达标号）", en: "23 Accounts (16 Qualified)" },
    metric: { zh: "1,625万+ 播放 · 78,281 粉", en: "16.25M+ Views · 78,281 Followers" },
    bars: [22, 38, 54, 71, 86, 100],
    accent: TOKENS.blue,
  },
  {
    id: "saas-app",
    label: { zh: "App 与 AI 工具全域推广", en: "App & AI Distribution" },
    client: { zh: "DecorLife & PixVerse 矩阵", en: "DecorLife & PixVerse Matrix" },
    scale: { zh: "7–99 个跨平台账号协同", en: "7–99 Cross-Platform Accounts" },
    metric: { zh: "288 发布零串号 · 130 行动/周", en: "288 Posts · 130 Actions/Wk" },
    bars: [30, 44, 58, 76, 88, 96],
    accent: TOKENS.pink,
  },
  {
    id: "health-ip",
    label: { zh: "大健康 / 消费品人设 IP", en: "Health & Consumer IP" },
    client: { zh: "LIFEFRIEND 保健品矩阵", en: "LIFEFRIEND US Health Matrix" },
    scale: { zh: "4 组美区专家/主妇人设号", en: "4 US Doctor & Mom Avatars" },
    metric: { zh: "零实拍累计 263 条科普", en: "263 AI Avatar Videos (Zero Shoot)" },
    bars: [18, 35, 52, 68, 82, 92],
    accent: TOKENS.mint,
  },
  {
    id: "device-isolation",
    label: { zh: "实体 iPhone 隔离运营", en: "iPhone Isolation" },
    client: { zh: "谷音 33 台设备矩阵", en: "Guyin 33-iPhone Cluster" },
    scale: { zh: "33 台在线 iPhone（TK+IG+YT）", en: "33 Live iPhones (TK+IG+YT)" },
    metric: { zh: "556 条作品 · 6,050 点赞", en: "556 Videos · 6,050 Likes" },
    bars: [64, 70, 78, 84, 91, 98],
    accent: TOKENS.lavender,
  },
];

const STAGE_ACCENTS = [TOKENS.blue, TOKENS.pink, TOKENS.mint] as const;

const STAGE_SUMMARIES = [
  {
    badge: { zh: "01 定方向与配账号", en: "01 Strategy & Accounts" },
    caption: {
      zh: "品牌 brief 自动拆解 3 组垂直人设 → 写入 7 大平台台账并分配 33 台一机一号实体 iPhone 隔离槽位",
      en: "Brand brief splits into 3 vertical personas → populates 7-platform ledger & locks 33 1-to-1 physical iPhone slots",
    },
    telemetry: [
      { k: { zh: "当前链路", en: "PIPELINE" }, v: "BRIEF → 7 NETS → 33 IPHONES" },
      { k: { zh: "隔离状态", en: "ISOLATION" }, v: "100% PRIVATE CREDENTIALS" },
    ],
  },
  {
    badge: { zh: "02 创作与排期发布", en: "02 Creation & Calendar" },
    caption: {
      zh: "AI 自动跳过真人日记贴 → 拆解爆款钩子生成全新画面/数字人口播 → 按项目-账号-日期隔离入库并直发日历",
      en: "AI auto-skips personal vlogs → synthesizes fresh cuts & AI hosts → locks per Project-Account-Date into calendar queue",
    },
    telemetry: [
      { k: { zh: "筛选规则", en: "AI FILTER" }, v: "SKIP VLOGS · KEEP HOOKS" },
      { k: { zh: "素材防串号", en: "VAULT LOCK" }, v: "PROJ-ACCT-DATE · 0 DUPES" },
    ],
  },
  {
    badge: { zh: "03 日常暖号与放量", en: "03 Warmup & Scale" },
    caption: {
      zh: "自然语言指令驱动浏览/搜索/关注暖号，遇平台风控即刻自动暂停 → 对比分账号数据将跑通模型复制至 99+ 集群",
      en: "Natural-language browsing & warmup with instant anomaly auto-pause → replicate winning accounts smoothly to 99+ clusters",
    },
    telemetry: [
      { k: { zh: "风控守护", en: "RISK GUARD" }, v: "AUTO-PAUSE ARMED · 0 BANS" },
      { k: { zh: "扩容弹性", en: "SCALE PATH" }, v: "5 PILOT → 99+ CLUSTER" },
    ],
  },
];

export function initWorkflowDemo(ctx: AppContext) {
  const wrap = document.getElementById("days-cols");
  const demoWrap = document.getElementById("workflow-demo-wrap");
  if (!wrap || !demoWrap) return;
  const lang: Lang = ctx.getLang();

  let activeStage = 0; // 0 -> 1 -> 2
  let activeScenarioIdx = 0;
  let autoPlay = ctx.isMotionOn();
  let stageElapsed = 0;
  const STAGE_DURATION = 4.2; // seconds per 1-2-3 cycle

  // Render interactive 01 / 02 / 03 columns (preserving iconic giant bitmap numerals)
  wrap.innerHTML = LIFECYCLE_STAGES.map((stage, idx) => {
    const steps = STAGE_STEPS.filter((s) => s.stageId === stage.id);
    const accent = STAGE_ACCENTS[idx];
    return `
      <div
        class="day-col wf-stage-col${idx === 0 ? " is-active" : ""}"
        data-stage-idx="${idx}"
        style="--stage-accent:${accent}"
        role="button"
        tabindex="0"
        aria-pressed="${idx === 0 ? "true" : "false"}"
      >
        <div class="wf-col-progress-track" aria-hidden="true">
          <div class="wf-col-progress-fill" data-stage-prog="${idx}"></div>
        </div>
        <div class="wf-col-head-row">
          ${svgBitmapText(stage.num, 8, TOKENS.ink, {
            className: "day-num-svg",
            ariaHidden: true,
            bold: true,
          })}
          <span class="wf-live-tag t-micro t-mono" data-stage-tag="${idx}">${esc(
            lang === "zh" ? "演示中" : "ACTIVE"
          )}</span>
        </div>
        <h3 class="t-lead">${esc(tBi(stage.title, lang))}</h3>
        <p class="t-micro day-doors">${esc(tBi(stage.sub, lang))}</p>
        <div class="day-session-list">
          ${steps
            .map((s) => {
              const tr = TRACKS.find((item) => item.id === s.track)!;
              return `
              <a class="day-session-row" href="#/console" data-track="${esc(
                s.track
              )}" data-ctab="${esc(s.consoleTab)}">
                <div class="t-micro tnum">${esc(s.code)}</div>
                <div class="t-small day-session-title">${esc(tBi(s.title, lang))}</div>
                <p class="t-micro" style="margin-top:4px;opacity:0.86;">${esc(
                  tBi(s.subtitle, lang)
                )}</p>
                <div class="t-micro day-session-meta">
                  <span>${esc(tBi(s.moduleTag, lang))}</span>
                  <span class="track-mark track-mark-${esc(s.track)}">${esc(
                tBi(tr.label, lang)
              )}</span>
                </div>
              </a>
            `;
            })
            .join("")}
        </div>
        <div class="day-col-footer">
          <a class="btn-text t-micro u-anim" href="${esc(stage.ctaHref)}">${esc(
      tBi(stage.ctaLabel, lang)
    )}</a>
        </div>
      </div>
    `;
  }).join("");

  // Render Live 1-2-3 Switching Pixelated Stage & Benchmark Scenarios
  demoWrap.innerHTML = `
    <div class="wf-demo-box">
      <div class="wf-demo-bar">
        <div class="wf-step-tabs" role="tablist" aria-label="${esc(
          lang === "zh" ? "1-2-3 阶段切换演示" : "1-2-3 Stage Demo Switcher"
        )}">
          ${STAGE_SUMMARIES.map(
            (st, idx) => `
            <button
              type="button"
              role="tab"
              class="wf-tab-btn t-micro"
              data-wf-tab="${idx}"
              aria-selected="${idx === 0 ? "true" : "false"}"
              style="--tab-accent:${STAGE_ACCENTS[idx]}"
            >
              <span class="wf-tab-sq" style="background:${STAGE_ACCENTS[idx]}"></span>
              <span>${esc(st.badge[lang])}</span>
            </button>
          `
          ).join("")}
          <button
            type="button"
            class="wf-tab-btn wf-auto-btn t-micro t-mono"
            id="wf-auto-toggle"
            aria-pressed="${autoPlay ? "true" : "false"}"
          >${
            autoPlay
              ? esc(lang === "zh" ? "❚❚ 1→2→3 自动" : "❚❚ 1→2→3 AUTO")
              : esc(lang === "zh" ? "▶ 播放 1→2→3" : "▶ PLAY 1→2→3")
          }</button>
        </div>

        <div class="wf-scenario-tabs" role="group" aria-label="${esc(
          lang === "zh" ? "切换实测业务场景" : "Switch benchmark scenario"
        )}">
          ${BENCHMARK_SCENARIOS.map(
            (sc, idx) => `
            <button
              type="button"
              class="wf-sc-btn t-micro"
              data-wf-sc="${idx}"
              aria-pressed="${idx === 0 ? "true" : "false"}"
            >${esc(sc.label[lang])}</button>
          `
          ).join("")}
        </div>
      </div>

      <div class="wf-demo-body">
        <div class="wf-canvas-col">
          <canvas class="wf-canvas" id="wf-canvas" aria-hidden="true"></canvas>
          <div class="wf-canvas-caption t-micro" id="wf-caption"></div>
        </div>

        <div class="wf-info-col">
          <div class="wf-info-block">
            <p class="t-micro t-sodium" id="wf-stage-kicker"></p>
            <h3 class="t-lead t-paper" id="wf-sc-client" style="margin-top:6px;"></h3>
            <p class="t-small" id="wf-sc-scale" style="margin-top:4px;color:rgba(255,255,255,0.78);"></p>
            <div class="wf-sc-metric t-mono" id="wf-sc-metric"></div>
          </div>

          <div class="wf-telemetry-grid" id="wf-telemetry"></div>

          <div class="wf-spark-wrap">
            <div class="t-micro t-mono" style="color:rgba(255,255,255,0.68);margin-bottom:8px;">${esc(
              lang === "zh"
                ? "M1–M6 矩阵增长势能（实测趋势）"
                : "M1–M6 MATRIX MOMENTUM (VERIFIED)"
            )}</div>
            <div class="wf-spark-bars" id="wf-spark-bars"></div>
          </div>

          <div class="wf-info-actions">
            <button type="button" class="btn-primary btn-sm t-small" id="wf-use-blueprint">
              <span>${esc(
                lang === "zh" ? "按此场景配置矩阵 →" : "Use This Blueprint →"
              )}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const colEls = Array.from(wrap.querySelectorAll<HTMLElement>(".wf-stage-col"));
  const progEls = Array.from(
    wrap.querySelectorAll<HTMLElement>("[data-stage-prog]")
  );
  const tabBtns = Array.from(
    demoWrap.querySelectorAll<HTMLButtonElement>("[data-wf-tab]")
  );
  const scBtns = Array.from(
    demoWrap.querySelectorAll<HTMLButtonElement>("[data-wf-sc]")
  );
  const autoBtn = demoWrap.querySelector<HTMLButtonElement>("#wf-auto-toggle")!;
  const canvas = demoWrap.querySelector<HTMLCanvasElement>("#wf-canvas")!;
  const captionEl = demoWrap.querySelector<HTMLElement>("#wf-caption")!;
  const kickerEl = demoWrap.querySelector<HTMLElement>("#wf-stage-kicker")!;
  const scClientEl = demoWrap.querySelector<HTMLElement>("#wf-sc-client")!;
  const scScaleEl = demoWrap.querySelector<HTMLElement>("#wf-sc-scale")!;
  const scMetricEl = demoWrap.querySelector<HTMLElement>("#wf-sc-metric")!;
  const telemetryEl = demoWrap.querySelector<HTMLElement>("#wf-telemetry")!;
  const sparkWrap = demoWrap.querySelector<HTMLElement>("#wf-spark-bars")!;
  const blueprintBtn =
    demoWrap.querySelector<HTMLButtonElement>("#wf-use-blueprint")!;

  const maybeCtx = canvas.getContext("2d");
  if (!maybeCtx) return;
  const c2d: CanvasRenderingContext2D = maybeCtx;

  let cssW = 640;
  let cssH = 260;
  let dpr = 1;
  let inView = false;
  let simTime = 0;
  let lastNow = 0;
  let wipeTimer = 0;
  const U = 4; // strict 4px pixel grid

  function syncUI() {
    colEls.forEach((col, i) => {
      const isAct = i === activeStage;
      col.classList.toggle("is-active", isAct);
      col.setAttribute("aria-pressed", String(isAct));
      if (!isAct) {
        progEls[i].style.transform = "scaleX(0)";
      }
    });
    tabBtns.forEach((btn, i) => {
      btn.setAttribute("aria-selected", String(i === activeStage));
    });
    scBtns.forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === activeScenarioIdx));
    });

    const st = STAGE_SUMMARIES[activeStage];
    const sc = BENCHMARK_SCENARIOS[activeScenarioIdx];
    captionEl.textContent = st.caption[lang];
    kickerEl.textContent =
      lang === "zh"
        ? `(标杆实测 · ${st.badge.zh})`
        : `(BENCHMARK · ${st.badge.en})`;
    scClientEl.textContent = sc.client[lang];
    scScaleEl.textContent = sc.scale[lang];
    scMetricEl.textContent = sc.metric[lang];
    scMetricEl.style.color = sc.accent;

    telemetryEl.innerHTML = st.telemetry
      .map(
        (item) => `
      <div class="wf-tele-cell">
        <div class="t-micro" style="color:rgba(255,255,255,0.58);">${esc(
          item.k[lang]
        )}</div>
        <div class="t-micro t-mono t-paper" style="margin-top:3px;font-weight:600;">${esc(
          item.v
        )}</div>
      </div>
    `
      )
      .join("");

    // Pixelated M1-M6 bar chart
    sparkWrap.innerHTML = sc.bars
      .map((val, idx) => {
        const blocks = Math.max(2, Math.round((val / 100) * 10));
        const activeBoost = activeStage === 2 ? 1 : 0;
        const cells = Array.from({ length: 10 }, (_, rowIdx) => {
          const fromBottom = 10 - rowIdx;
          const lit = fromBottom <= blocks;
          const color = !lit
            ? "#1A1A1A"
            : fromBottom >= 8
            ? TOKENS.sodium
            : fromBottom >= 5
            ? sc.accent
            : TOKENS.mint;
          return `<span class="wf-spark-px" style="background:${color};opacity:${
            lit ? (activeBoost ? "1" : "0.9") : "0.45"
          }"></span>`;
        }).join("");
        return `
          <div class="wf-spark-col">
            <div class="wf-spark-stack">${cells}</div>
            <span class="t-micro t-mono" style="color:rgba(255,255,255,0.62);font-size:0.65rem;">M${
              idx + 1
            }</span>
          </div>
        `;
      })
      .join("");
  }

  function setStage(idx: number, withWipe = true) {
    activeStage = ((idx % 3) + 3) % 3;
    stageElapsed = 0;
    if (withWipe && ctx.isMotionOn()) {
      wipeTimer = 0.28;
    }
    syncUI();
    drawFrame(performance.now());
  }

  // Pixel helpers
  function pxRect(
    gx: number,
    gy: number,
    gw: number,
    gh: number,
    color: string,
    alpha = 1
  ) {
    c2d.globalAlpha = alpha;
    c2d.fillStyle = color;
    c2d.fillRect(
      Math.round(gx) * U,
      Math.round(gy) * U,
      Math.round(gw) * U,
      Math.round(gh) * U
    );
  }

  function pxText(text: string, x: number, y: number, color: string, size = 10) {
    c2d.globalAlpha = 1;
    c2d.fillStyle = color;
    c2d.font = `600 ${size}px "JetBrains Mono", monospace`;
    c2d.fillText(text, Math.round(x / U) * U, Math.round(y / U) * U);
  }

  function drawSteppedLine(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    color: string,
    alpha = 1
  ) {
    const gx0 = Math.round(x0 / U);
    const gy0 = Math.round(y0 / U);
    const gx1 = Math.round(x1 / U);
    const gy1 = Math.round(y1 / U);
    const mx = Math.round((gx0 + gx1) * 0.5);
    c2d.globalAlpha = alpha;
    c2d.fillStyle = color;
    // Orthogonal Swiss-circuit path: horizontal -> vertical -> horizontal
    const minX1 = Math.min(gx0, mx);
    c2d.fillRect(minX1 * U, gy0 * U, (Math.abs(mx - gx0) + 1) * U, U);
    const minY = Math.min(gy0, gy1);
    c2d.fillRect(mx * U, minY * U, U, (Math.abs(gy1 - gy0) + 1) * U);
    const minX2 = Math.min(mx, gx1);
    c2d.fillRect(minX2 * U, gy1 * U, (Math.abs(gx1 - mx) + 1) * U, U);
  }

  function evalOrthogonal(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    t: number
  ): { gx: number; gy: number } {
    const gx0 = Math.round(x0 / U);
    const gy0 = Math.round(y0 / U);
    const gx1 = Math.round(x1 / U);
    const gy1 = Math.round(y1 / U);
    const mx = Math.round((gx0 + gx1) * 0.5);
    const s1 = Math.abs(mx - gx0);
    const s2 = Math.abs(gy1 - gy0);
    const s3 = Math.abs(gx1 - mx);
    const tot = Math.max(1, s1 + s2 + s3);
    const d = t * tot;
    if (d <= s1) {
      const f = s1 === 0 ? 0 : d / s1;
      return { gx: Math.round(gx0 + (mx - gx0) * f), gy: gy0 };
    }
    if (d <= s1 + s2) {
      const f = s2 === 0 ? 0 : (d - s1) / s2;
      return { gx: mx, gy: Math.round(gy0 + (gy1 - gy0) * f) };
    }
    const f = s3 === 0 ? 0 : (d - s1 - s2) / s3;
    return { gx: Math.round(mx + (gx1 - mx) * f), gy: gy1 };
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    cssW = Math.max(280, Math.round(rect.width));
    cssH = Math.max(220, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    c2d.imageSmoothingEnabled = false;
  }

  function drawStage01(t: number) {
    const gw = Math.floor(cssW / U);
    const gh = Math.floor(cssH / U);
    const briefX = Math.round(gw * 0.06);
    const briefY = Math.round(gh * 0.34);
    const briefW = Math.max(18, Math.round(gw * 0.19));
    const briefH = Math.max(16, Math.round(gh * 0.32));

    // Left: Brand Brief Pixel Module
    pxRect(briefX, briefY, briefW, briefH, TOKENS.blue, 0.22);
    pxRect(briefX, briefY, briefW, 1, TOKENS.blue);
    pxRect(briefX, briefY + briefH - 1, briefW, 1, TOKENS.blue);
    pxRect(briefX, briefY, 1, briefH, TOKENS.blue);
    pxRect(briefX + briefW - 1, briefY, 1, briefH, TOKENS.blue);
    // Animated prompt lines inside brief box
    const linePhase = Math.floor(t * 4) % 4;
    for (let ln = 0; ln < 4; ln++) {
      const lw = Math.max(4, briefW - 6 - ((ln * 3 + linePhase) % 5));
      pxRect(
        briefX + 3,
        briefY + 4 + ln * 3,
        lw,
        1,
        ln === linePhase ? TOKENS.sodium : TOKENS.paper,
        ln === linePhase ? 1 : 0.72
      );
    }
    pxText("01 BRIEF", briefX * U, (briefY - 2) * U, TOKENS.sodium, 10);

    // Middle: 7 Platform Ledger Nodes
    const plats = [
      { code: "TK", col: TOKENS.mint },
      { code: "IG", col: "#FF761E" },
      { code: "X ", col: TOKENS.lavender },
      { code: "YT", col: "#1CD6A4" },
      { code: "FB", col: TOKENS.blue },
      { code: "RD", col: "#7C83FF" },
      { code: "TH", col: TOKENS.pink },
    ];
    const midX = Math.round(gw * 0.44);
    const rightX = Math.round(gw * 0.73);
    const startY = Math.round(gh * 0.14);
    const stepY = Math.max(6, Math.floor((gh * 0.74) / 7));

    pxText("7-PLATFORM LEDGER", (midX - 6) * U, (startY - 3) * U, TOKENS.paper, 10);
    pxText("33 IPHONE RACK", rightX * U, (startY - 3) * U, TOKENS.mint, 10);

    plats.forEach((p, i) => {
      const py = startY + i * stepY;
      // Conduit Brief -> Platform
      drawSteppedLine(
        (briefX + briefW) * U,
        (briefY + Math.floor(briefH / 2)) * U,
        (midX - 2) * U,
        (py + 2) * U,
        p.col,
        0.35
      );
      // Streaming pixel packet Brief -> Platform
      const pt = (t * 0.65 + i * 0.14) % 1;
      const pos = evalOrthogonal(
        (briefX + briefW) * U,
        (briefY + Math.floor(briefH / 2)) * U,
        (midX - 2) * U,
        (py + 2) * U,
        pt
      );
      pxRect(pos.gx, pos.gy, 2, 2, TOKENS.paper);

      // Platform pixel chip
      pxRect(midX - 1, py, 14, 4, "#151515");
      pxRect(midX - 1, py, 3, 4, p.col);
      const barFill = 3 + ((Math.floor(t * 3 + i) % 7));
      pxRect(midX + 3, py + 1, barFill, 2, p.col, 0.85);
      pxText(p.code, (midX - 7) * U, (py + 3) * U, p.col, 9);

      // Conduit Platform -> Phone Rack
      drawSteppedLine(
        (midX + 13) * U,
        (py + 2) * U,
        (rightX - 1) * U,
        (startY + (i % 4) * Math.floor(stepY * 1.6) + 3) * U,
        p.col,
        0.28
      );
    });

    // Right: Pixelated Physical iPhone Isolation Rack (4x4 live units)
    const cols = 4;
    const rows = 4;
    const phoneW = Math.max(4, Math.floor((gw * 0.22) / cols) - 2);
    const phoneH = Math.max(6, Math.floor((gh * 0.68) / rows) - 2);
    const scanIdx = Math.floor(t * 6) % (cols * rows);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const px = rightX + c * (phoneW + 2);
        const py = startY + r * (phoneH + 2);
        const lit = idx === scanIdx;
        pxRect(px, py, phoneW, phoneH, lit ? TOKENS.sodium : "#1B1B1B");
        pxRect(
          px + 1,
          py + 1,
          Math.max(2, phoneW - 2),
          Math.max(3, phoneH - 2),
          lit ? TOKENS.blue : "#0E1F1A"
        );
        // Active green status pixel at top of each phone
        pxRect(px + 1, py + 1, 1, 1, lit ? TOKENS.paper : TOKENS.mint);
      }
    }
  }

  function drawStage02(t: number) {
    const gw = Math.floor(cssW / U);
    const gh = Math.floor(cssH / U);
    const filterX = Math.round(gw * 0.3);
    const vaultX = Math.round(gw * 0.56);
    const calX = Math.round(gw * 0.74);

    pxText("AI HOOK FILTER", (filterX - 4) * U, 18, TOKENS.pink, 10);
    pxText("LOCKED VAULT", (vaultX - 2) * U, 18, TOKENS.sodium, 10);
    pxText("7-DAY CALENDAR", calX * U, 18, TOKENS.mint, 10);

    // Incoming clips stream (mix of VLOG -> rejected coral & HOOK -> accepted pink)
    const midY = Math.round(gh * 0.48);
    // Filter funnel frame
    pxRect(filterX, Math.round(gh * 0.24), 12, Math.round(gh * 0.48), "#18101A");
    pxRect(filterX, Math.round(gh * 0.24), 12, 1, TOKENS.pink);
    pxRect(filterX, Math.round(gh * 0.72), 12, 1, TOKENS.pink);
    pxRect(filterX, Math.round(gh * 0.24), 1, Math.round(gh * 0.48), TOKENS.pink);
    pxRect(filterX + 11, Math.round(gh * 0.24), 1, Math.round(gh * 0.48), TOKENS.pink);

    // Animated incoming cards
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.55 + i / 6) % 1;
      const isVlog = i % 3 === 1;
      if (p < 0.48) {
        const prog = p / 0.48;
        const gx = Math.round(4 + prog * (filterX - 7));
        const gy = midY + ((i % 3) - 1) * 7;
        pxRect(gx, gy, 5, 4, isVlog ? TOKENS.coral : TOKENS.paper, 0.9);
      } else if (isVlog) {
        // Bounced downward as SKIP
        const prog = (p - 0.48) / 0.52;
        const gx = Math.round(filterX + 3 - prog * 4);
        const gy = Math.round(midY + 6 + prog * (gh * 0.34));
        pxRect(gx, gy, 4, 3, TOKENS.coral, 1 - prog * 0.7);
      } else {
        // Synthesized original cut -> Vault -> Calendar
        const prog = (p - 0.48) / 0.52;
        const gx = Math.round(filterX + 12 + prog * (calX - filterX - 14));
        const gy = midY + ((i % 2) === 0 ? -5 : 5);
        pxRect(gx, gy, 5, 4, TOKENS.sodium);
        pxRect(gx + 1, gy + 1, 3, 2, TOKENS.pink);
      }
    }
    pxText("SKIP VLOG", (filterX - 4) * U, (gh - 5) * U, TOKENS.coral, 9);

    // Vault locked slots (PROJ-ACCT-DATE)
    for (let r = 0; r < 4; r++) {
      const vy = Math.round(gh * 0.26) + r * 9;
      pxRect(vaultX, vy, 12, 6, "#161616");
      pxRect(vaultX, vy, 2, 6, TOKENS.sodium);
      pxRect(vaultX + 3, vy + 2, 7, 2, r === Math.floor(t * 2.5) % 4 ? TOKENS.pink : TOKENS.blue);
    }

    // 7x4 Publishing Calendar Pixel Grid
    const calTop = Math.round(gh * 0.24);
    const cellW = Math.max(3, Math.floor((gw * 0.22) / 7));
    const cellH = Math.max(4, Math.floor((gh * 0.56) / 4));
    const activeDay = Math.floor(t * 5) % 28;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        const idx = r * 7 + c;
        const cx = calX + c * (cellW + 1);
        const cy = calTop + r * (cellH + 1);
        const published = idx <= activeDay;
        const isNow = idx === activeDay;
        const col = isNow
          ? TOKENS.paper
          : published
          ? idx % 3 === 0
            ? TOKENS.blue
            : TOKENS.mint
          : "#1B1B1B";
        pxRect(cx, cy, cellW, cellH, col, published ? 0.95 : 0.7);
      }
    }
  }

  function drawStage03(t: number) {
    const gw = Math.floor(cssW / U);
    const gh = Math.floor(cssH / U);
    const sc = BENCHMARK_SCENARIOS[activeScenarioIdx];

    // Left: Warmup Pulse Ring & Risk Guard Shield
    const cx = Math.round(gw * 0.26);
    const cy = Math.round(gh * 0.52);
    const maxR = Math.min(Math.round(gw * 0.2), Math.round(gh * 0.36));

    pxText("WARMUP + RISK GUARD", Math.round(gw * 0.08) * U, 18, TOKENS.mint, 10);
    pxText("SCALE SURGE (M1-M6)", Math.round(gw * 0.56) * U, 18, TOKENS.sodium, 10);

    // Expanding pixel radar ring
    const pulseR = Math.max(4, Math.round(((t * 0.7) % 1) * maxR));
    for (let a = 0; a < 36; a++) {
      const ang = (a / 36) * Math.PI * 2;
      const rx = cx + Math.round(Math.cos(ang) * pulseR);
      const ry = cy + Math.round(Math.sin(ang) * pulseR);
      pxRect(rx, ry, 1, 1, TOKENS.mint, 1 - pulseR / (maxR + 1));
    }

    // Orbiting warmup accounts
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + t * 0.55;
      const ox = cx + Math.round(Math.cos(ang) * (maxR - 3));
      const oy = cy + Math.round(Math.sin(ang) * (maxR - 3));
      drawSteppedLine(cx * U, cy * U, ox * U, oy * U, TOKENS.mint, 0.25);
      pxRect(ox - 1, oy - 1, 3, 3, i % 2 === 0 ? TOKENS.mint : TOKENS.sodium);
    }

    // Center shield icon (pixelated diamond/box)
    pxRect(cx - 4, cy - 4, 9, 9, TOKENS.mint, 0.28);
    pxRect(cx - 3, cy - 3, 7, 7, TOKENS.mint);
    pxRect(cx - 1, cy - 1, 3, 3, TOKENS.ink);
    pxRect(cx, cy, 1, 1, TOKENS.paper);

    // Right: Animated Stepped Pixel Growth Staircase (M1..M6)
    const chartLeft = Math.round(gw * 0.54);
    const chartBottom = Math.round(gh * 0.84);
    const chartH = Math.round(gh * 0.58);
    const barGap = 2;
    const barW = Math.max(4, Math.floor((gw * 0.4) / 6) - barGap);

    // Baseline
    pxRect(chartLeft - 2, chartBottom + 1, Math.round(gw * 0.42), 1, TOKENS.sodium, 0.6);

    const climb = Math.min(1, stageElapsed / 1.15);
    sc.bars.forEach((val, idx) => {
      const bx = chartLeft + idx * (barW + barGap);
      const targetH = Math.max(3, Math.round((val / 100) * chartH * climb));
      const waveBoost = Math.round(Math.sin(t * 4 - idx * 0.8) * 1.2);
      const bh = Math.max(3, targetH + (ctx.isMotionOn() ? waveBoost : 0));

      for (let row = 0; row < bh; row += 2) {
        const frac = row / Math.max(1, chartH);
        const col =
          frac > 0.72
            ? TOKENS.sodium
            : frac > 0.4
            ? sc.accent
            : TOKENS.mint;
        pxRect(bx, chartBottom - row, barW, 1, col);
      }

      // Upward spark chevron above top bar
      if (idx >= 3 && Math.floor(t * 4 + idx) % 2 === 0) {
        const sy = chartBottom - bh - 4;
        pxRect(bx + Math.floor(barW / 2), sy, 1, 1, TOKENS.paper);
        pxRect(bx + Math.floor(barW / 2) - 1, sy + 1, 1, 1, TOKENS.sodium);
        pxRect(bx + Math.floor(barW / 2) + 1, sy + 1, 1, 1, TOKENS.sodium);
      }
      pxText(`M${idx + 1}`, bx * U, (chartBottom + 4) * U, "rgba(255,255,255,0.7)", 9);
    });
  }

  function drawFrame(now: number) {
    if (!inView && lastNow > 0) return;
    const dt = lastNow === 0 ? 0.016 : Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;

    if (ctx.isMotionOn()) {
      simTime += dt;
      if (autoPlay) {
        stageElapsed += dt;
        const frac = Math.min(1, stageElapsed / STAGE_DURATION);
        // Quantized 16-step pixel progress fill
        const qFrac = Math.round(frac * 16) / 16;
        if (progEls[activeStage]) {
          progEls[activeStage].style.transform = `scaleX(${qFrac})`;
        }
        if (stageElapsed >= STAGE_DURATION) {
          setStage((activeStage + 1) % 3, true);
          return;
        }
      } else if (progEls[activeStage]) {
        progEls[activeStage].style.transform = "scaleX(1)";
      }
    } else if (progEls[activeStage]) {
      progEls[activeStage].style.transform = "scaleX(1)";
    }

    // Clear ink canvas + subtle pixel grid
    c2d.globalAlpha = 1;
    c2d.fillStyle = TOKENS.ink;
    c2d.fillRect(0, 0, cssW, cssH);

    c2d.fillStyle = "#141414";
    for (let x = 0; x < cssW; x += U * 8) {
      c2d.fillRect(x, 0, 1, cssH);
    }
    for (let y = 0; y < cssH; y += U * 8) {
      c2d.fillRect(0, y, cssW, 1);
    }

    if (activeStage === 0) drawStage01(simTime);
    else if (activeStage === 1) drawStage02(simTime);
    else drawStage03(simTime);

    // Crisp stepped pixel-wipe transition when switching 1 -> 2 -> 3
    if (wipeTimer > 0) {
      wipeTimer = Math.max(0, wipeTimer - dt);
      const p = wipeTimer / 0.28;
      const gw = Math.ceil(cssW / U);
      const gh = Math.ceil(cssH / U);
      c2d.fillStyle = STAGE_ACCENTS[activeStage];
      c2d.globalAlpha = 0.85;
      for (let gy = 0; gy < gh; gy += 2) {
        const sweepCols = Math.round(gw * p);
        const offset = (gy % 4 === 0 ? 0 : 2);
        c2d.fillRect(offset * U, gy * U, sweepCols * U, U * 2);
      }
      c2d.globalAlpha = 1;
    }
  }

  // Click / keyboard handlers for 01 / 02 / 03 columns
  colEls.forEach((col, idx) => {
    col.addEventListener("click", (e) => {
      const target = e.target as HTMLElement | null;
      // Let inner console/subpage anchor links navigate naturally
      if (target?.closest("a")) return;
      setStage(idx, true);
    });
    col.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const target = e.target as HTMLElement | null;
        if (target?.closest("a")) return;
        e.preventDefault();
        setStage(idx, true);
      }
    });
  });

  // Inner session links still preselect console tabs
  wrap.querySelectorAll<HTMLAnchorElement>("[data-ctab]").forEach((link) => {
    link.addEventListener("click", () => {
      const tab = link.dataset.ctab as
        | "agent"
        | "calendar"
        | "automation"
        | "devices"
        | undefined;
      if (tab) ctx.setConsoleTab(tab);
    });
  });

  // Top 1-2-3 stage tabs
  tabBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      setStage(idx, true);
    });
  });

  // Scenario benchmark tabs
  scBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activeScenarioIdx = idx;
      syncUI();
      drawFrame(performance.now());
    });
  });

  // Auto-play toggle
  autoBtn.addEventListener("click", () => {
    autoPlay = !autoPlay;
    autoBtn.setAttribute("aria-pressed", String(autoPlay));
    autoBtn.textContent = autoPlay
      ? lang === "zh"
        ? "❚❚ 1→2→3 自动"
        : "❚❚ 1→2→3 AUTO"
      : lang === "zh"
      ? "▶ 播放 1→2→3"
      : "▶ PLAY 1→2→3";
    if (autoPlay) lastNow = performance.now();
  });

  // Use This Blueprint -> Pricing
  blueprintBtn.addEventListener("click", () => {
    const planMap = ["growth-matrix", "growth-matrix", "starter-pilot", "enterprise-cluster"];
    ctx.setPreselectedPlan(planMap[activeScenarioIdx] || "growth-matrix");
    ctx.navigate("#/pricing");
  });

  resizeCanvas();
  syncUI();
  drawFrame(performance.now());

  const ro = new ResizeObserver(() => {
    resizeCanvas();
    drawFrame(performance.now());
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(
    (entries) => {
      inView = entries[0]?.isIntersecting ?? false;
      if (inView) lastNow = performance.now();
    },
    { threshold: 0.08 }
  );
  io.observe(demoWrap);

  const onMotion = () => {
    autoPlay = ctx.isMotionOn();
    autoBtn.setAttribute("aria-pressed", String(autoPlay));
    autoBtn.textContent = autoPlay
      ? lang === "zh"
        ? "❚❚ 1→2→3 自动"
        : "❚❚ 1→2→3 AUTO"
      : lang === "zh"
      ? "▶ 播放 1→2→3"
      : "▶ PLAY 1→2→3";
    drawFrame(performance.now());
  };
  window.addEventListener("matrix:motionchange", onMotion);

  motionScheduler.add(drawFrame);

  ctx.addCleanup(() => {
    motionScheduler.remove(drawFrame);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("matrix:motionchange", onMotion);
  });
}
