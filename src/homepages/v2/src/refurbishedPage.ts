import type { AppContext } from "./homeView";
import { esc, svgPixelIcon } from "./pixelEngine";
import {
  initRefurbishedDashboard,
  initRefurbishedMotionDiagram,
  type RefDashboardController,
} from "./refurbishedDashboard";
import {
  CASE_MEDIA_MAP,
  CASE_SHOWCASE_IDS,
  FEATURED_CASES,
  LIFECYCLE_STAGES,
  PLATFORM_CARDS,
  PLATFORM_DETAILS,
  PRICING_PLANS,
  REF_CNY_PER_USD,
  REF_COMPARISON_PRODUCTS,
  REF_COMPARISON_ROWS,
  REF_CONTACT_URL,
  REF_FAQ_ITEMS,
  REF_HERO_LOGOS,
  REF_MCP_SNIPPET,
  REF_WORKFLOW_CLIPS,
  REF_WORKFLOW_FILTERS,
  REF_WORKFLOW_STEPS,
  formatCaseValue,
  refFormatUsd,
  refToUsdCents,
  type FeaturedCaseStudy,
  type RefCellValue,
  type RefDashboardTabId,
} from "./refurbishedData";

const VIDEO_PACK_MINUTES = 10;
const VIDEO_PACK_CENTS = refToUsdCents(40);
const NODE_ANCHORS_X = [100, 300, 500, 700, 900, 1100];

function pixelStageGlyph(key: string): string {
  const map: Record<string, string[]> = {
    Compass: ["..#..", ".#.#.", "#.#.#", ".#.#.", "..#.."],
    HeartHandshake: [".#.#.", "#####", "#####", ".###.", "..#.."],
    Flame: ["..#..", ".###.", "#####", "#####", ".###."],
    BarChart3: ["....#", "..#.#", "..#.#", "#.#.#", "#####"],
    Video: ["#####", "#...#", "#.#.#", "#...#", "#####"],
    Camera: [".###.", "#####", "#.#.#", "#####", "....."],
    MessageSquare: ["#####", "#...#", "#####", ".#...", "#...."],
    Film: ["#####", "#.#.#", "#####", "#.#.#", "#####"],
    Share2: ["...##", ".#...", "##...", ".#...", "...##"],
    Bot: [".###.", "#####", "#.#.#", "#####", ".#.#."],
  };
  const g = map[key] || map.Compass;
  let rects = "";
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      if (g[y][x] === "#") rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  }
  return `<svg width="16" height="16" viewBox="0 0 5 5" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${rects}</svg>`;
}

export function renderRefurbishedPage(main: HTMLElement, ctx: AppContext) {
  const lang = ctx.getLang();
  const locale: 0 | 1 = lang === "zh" ? 0 : 1;
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);

  document.title =
    lang === "zh"
      ? "Matrix 社媒矩阵运营平台 — 首页二"
      : "Matrix Social Matrix OS — Refurbished Edition";

  main.innerHTML = `
    <!-- 1. HERO SECTION (Sodium Surface) -->
    <section class="sec v2-hero-sec" id="v2-top" data-surface="sodium">
      <div class="grid">
        <div class="col-full v2-hero-header">
          <p class="v2-hero-kicker t-micro">
            <span>${esc(t("极小团队驾驭庞大社媒基建", "Lean Team · Massive Social Infrastructure"))}</span>
            <span class="v2-sep" aria-hidden="true">·</span>
            <span>${esc(t("7 大平台协同分发", "7 Global Platforms"))}</span>
            <span class="v2-sep" aria-hidden="true">·</span>
            <span>${esc(t("引爆真实口碑增长", "Explosive Organic Growth"))}</span>
          </p>

          <h1 class="v2-hero-title reveal-text" tabindex="-1">
            ${
              lang === "zh"
                ? `<span class="v2-hero-line">一人驾驭<mark class="v2-hl v2-hl-ink">庞大社媒基建</mark></span>
                   <span class="v2-hero-line">引爆<mark class="v2-hl v2-hl-paper">爆发级口碑影响力</mark></span>`
                : `<span class="v2-hero-line">Lean Team. <mark class="v2-hl v2-hl-ink">Massive Infrastructure.</mark></span>
                   <span class="v2-hero-line">Ignite <mark class="v2-hl v2-hl-paper">Explosive Word-of-Mouth.</mark></span>`
            }
          </h1>

          <p class="v2-hero-sub t-lead reveal-text">
            ${
              lang === "zh"
                ? `集 <strong>快速内容生成</strong>、<strong>高频爆款测试</strong> 与 <strong>全网有机口碑传播</strong> 于一体——让极小团队也能持续打造优质内容，并以口口相传的方式沉淀 <strong>真实业务增长</strong>。`
                : `Unite <strong>rapid content creation</strong>, <strong>viral hook testing</strong>, and <strong>organic word-of-mouth</strong>—giving lean teams full command over enterprise-scale social gravity and <strong>compounding revenue growth</strong>.`
            }
          </p>

          <div class="v2-hero-ctas">
            <a class="btn-primary t-small" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">
              <span>${esc(t("预约演示与试运行", "Book Live Demo"))}</span>
              ${svgPixelIcon("arrow-right", 14)}
            </a>
            <button type="button" class="v2-btn-secondary t-small" id="v2-scroll-dashboard">
              <span>${esc(t("体验系统后台", "Explore Console"))}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="grid v2-hero-stage-grid">
        <div class="col-full">
          <div id="v2-pixel-network-wrap"></div>
        </div>
      </div>

      <div class="grid v2-hero-proof-grid">
        <div class="col-full">
          <div class="v2-metrics-strip">
            <div class="v2-metric-card v2-metric-primary">
              <div class="v2-metric-kicker t-mono t-micro">${esc(t("全平台用户总播放", "Total Platform Views"))}</div>
              <div class="v2-metric-val-lg t-mono tnum" id="v2-live-views">15,028,416,320+</div>
              <div class="v2-metric-sub t-micro">${esc(t("累计约 150 亿+ 自然观看与分发曝光", "~15B+ organic views & rising in real time"))}</div>
            </div>
            <div class="v2-metric-card">
              <div class="v2-metric-kicker t-mono t-micro">${esc(t("矩阵规模", "Matrix Scale"))}</div>
              <div class="v2-metric-val t-mono tnum">5,000+</div>
              <div class="v2-metric-sub t-micro">${esc(t("活跃营销矩阵账号", "Active Matrix Accounts"))}</div>
            </div>
            <div class="v2-metric-card">
              <div class="v2-metric-kicker t-mono t-micro">${esc(t("受众沉淀", "Audience Growth"))}</div>
              <div class="v2-metric-val t-mono tnum">100M+</div>
              <div class="v2-metric-sub t-micro">${esc(t("累计产生用户关注", "Followers Generated"))}</div>
            </div>
            <div class="v2-metric-card">
              <div class="v2-metric-kicker t-mono t-micro">${esc(t("全域渠道", "Global Channels"))}</div>
              <div class="v2-metric-val t-mono tnum">${esc(t("7大平台", "7 Platforms"))}</div>
              <div class="v2-metric-sub t-micro">TK · IG · X · YT · FB · Reddit · Threads</div>
            </div>
          </div>

          <div class="v2-client-strip">
            <div class="v2-client-strip-head">
              <span class="t-micro t-mono">${esc(t("头部出海与 AI 客户矩阵实证", "Verified Global Client Deployments"))}</span>
              <button type="button" class="v2-inline-link t-micro u-anim" id="v2-jump-cases">
                ${esc(t("查看全部 10 组实测案例", "Explore all 10 client cases"))} ↗
              </button>
            </div>
            <div class="v2-client-grid">
              ${REF_HERO_LOGOS.map((item) => {
                const brandLabel =
                  "brandZh" in item ? t(item.brandZh, item.brandEn) : item.brand;
                return `
                  <button type="button" class="v2-client-card" data-v2-goto-case="${esc(item.id)}">
                    <div class="v2-client-top">
                      <span class="v2-client-badge t-mono" style="background:${item.accent}">${esc(item.badge)}</span>
                      <span class="v2-client-name">${esc(brandLabel)}</span>
                    </div>
                    <div class="v2-client-metric t-mono tnum">${esc(t(item.metricValueZh, item.metricValueEn))}</div>
                    <div class="v2-client-metric-label t-micro">${esc(t(item.metricLabelZh, item.metricLabelEn))}</div>
                    <div class="v2-client-foot t-micro">
                      <span>${esc(t(item.accountsLabelZh, item.accountsLabelEn))}</span>
                      <strong class="t-mono tnum">${esc(t(item.accountsValueZh, item.accountsValueEn))}</strong>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. PLATFORM CARDS SECTION (Ink Surface) -->
    <section class="sec v2-platforms-sec" id="v2-platforms" data-surface="ink">
      <div class="grid">
        <div class="col-full v2-sec-head-split">
          <div>
            <p class="t-micro t-mono v2-eyebrow-sodium">${esc(t("全生命周期矩阵运营 · 中心调度连线", "Full-Lifecycle Matrix · Central Command Routing"))}</p>
            <h2 class="t-h2 t-paper v2-sec-title">${esc(
              t(
                "中心阶段驱动决策，任务顺着连线精准直达各平台账号",
                "One Central Stage Drives Connected Tasks Across All Platform Nodes"
              )
            )}</h2>
          </div>
          <button type="button" class="v2-auto-btn t-micro t-mono" id="v2-plat-auto-btn"></button>
        </div>
        <div class="col-full" id="v2-platforms-root"></div>
      </div>
    </section>

    <!-- 3. CONTENT WORKFLOW SECTION (Paper Surface) -->
    <section class="sec v2-workflow-sec" id="v2-workflow" data-surface="paper">
      <div class="grid">
        <div class="col-full v2-sec-head-center">
          <p class="t-micro t-mono v2-eyebrow-ink">${esc(t("内容工作流", "CONTENT WORKFLOW"))}</p>
          <h2 class="t-h2 v2-sec-title">${esc(
            t("从选模板、做视频，到发布和复盘", "From the first template to the next video brief")
          )}</h2>
        </div>
        <div class="col-full" id="v2-workflow-root"></div>
      </div>
    </section>

    <!-- 4. LIVE DASHBOARD SECTION (Ink Surface) -->
    <section class="sec v2-dash-sec" id="v2-dashboard" data-surface="ink">
      <div class="grid">
        <div class="col-full v2-sec-head-center">
          <p class="t-micro t-mono v2-eyebrow-sodium">${esc(t("Matrix SaaS 工作台真实界面", "Matrix SaaS Workspace Preview"))}</p>
          <h2 class="t-h2 t-paper v2-sec-title">${esc(
            t(
              "从运营总览、项目会话到数据分析 · 全链路一屏掌控",
              "Control Room, Campaigns Agent & Analytics in One Workspace"
            )
          )}</h2>
        </div>
        <div class="col-full" id="v2-workspace-wrap"></div>
      </div>
    </section>

    <!-- 5. MCP INTEGRATION SECTION (Sodium Surface) -->
    <section class="sec v2-mcp-sec" id="v2-mcp" data-surface="sodium">
      <div class="grid v2-mcp-grid">
        <div class="v2-mcp-left">
          <h2 class="v2-mcp-title">
            ${
              lang === "zh"
                ? `<span class="v2-block">通过 MCP</span><span class="v2-block">接入你的 Agent。</span>`
                : `<span class="v2-block">Connect</span><span class="v2-block">your agent</span><span class="v2-block">through MCP.</span>`
            }
          </h2>
          <p class="v2-mcp-desc t-lead">
            ${esc(
              t(
                "发现用于账号、人设、素材与任务的 Matrix 工具。通过 HTTPS 与 Bearer 令牌安全连接。",
                "Discover Matrix tools for accounts, personas, assets and tasks. Connect with HTTPS and Bearer authentication."
              )
            )}
          </p>
          <ul class="v2-mcp-list">
            ${[
              t("发现团队可用的全部 Matrix 工具", "Discover tools available to your team"),
              t("执行受控操作前支持人工审核确认", "Review controlled actions before execution"),
              t("查询任务执行状态与可用结果回执", "Query task status and available receipts"),
            ]
              .map(
                (b) => `
              <li class="v2-mcp-item">
                <span class="v2-mcp-check">${svgPixelIcon("check", 12)}</span>
                <span>${esc(b)}</span>
              </li>
            `
              )
              .join("")}
          </ul>
          <button type="button" class="btn-primary t-small v2-mcp-link" id="v2-mcp-open-saas">
            <span>${esc(t("打开 Matrix SaaS", "Open Matrix SaaS"))}</span>
            ${svgPixelIcon("arrow-right", 14)}
          </button>
        </div>

        <div class="v2-mcp-right">
          <figure class="v2-mcp-card">
            <figcaption class="v2-mcp-card-bar" id="v2-mcp-caption">
              <span class="t-mono t-micro">${esc(t("示例工具调用序列", "Example tool sequence"))}</span>
              <button type="button" class="v2-copy-btn t-mono t-micro" id="v2-mcp-copy-btn">
                ${esc(t("复制", "Copy"))}
              </button>
            </figcaption>
            <pre class="v2-mcp-pre t-mono" role="region" aria-labelledby="v2-mcp-caption" tabindex="0"><code><span class="v2-tok-kw">POST</span> <span class="v2-tok-path">/mcp</span>
<span class="v2-tok-hdr">Authorization: Bearer &lt;token&gt;</span></code><span class="v2-mcp-hr" aria-hidden="true"></span><code>  <span class="v2-tok-dim">initialize</span>
  <span class="v2-tok-dim">tools/list</span>
  <span class="v2-tok-kw">tools/call</span> <span class="v2-tok-fn">matrix_list_accounts</span>
  <span class="v2-tok-kw">tools/call</span> <span class="v2-tok-fn">matrix_get_task</span></code></pre>
          </figure>
        </div>
      </div>
    </section>

    <!-- 6. CASE STUDIES SECTION (Ink Surface) -->
    <section class="sec v2-cases-sec" id="v2-cases" data-surface="ink">
      <div class="grid">
        <div class="col-full v2-sec-head-center">
          <p class="t-micro t-mono v2-eyebrow-sodium">${esc(t("全 10 组客户实测矩阵案例集", "All 10 Verified Client Matrix Showcases"))}</p>
          <h2 class="t-h2 t-paper v2-sec-title">${esc(
            t(
              "按客户纵向切换，查看各账号与系统后台实拍截图",
              "Select Any Client & Inspect Account and Console Captures"
            )
          )}</h2>
          <p class="v2-cases-sub t-micro">${esc(
            t(
              "10 组客户案例完整收录 · 左侧切换客户，右侧核对真机与后台原图",
              "All 10 PDF client cohorts included · Pick client left, inspect captures right"
            )
          )}</p>
        </div>
        <div class="col-full" id="v2-cases-root"></div>
      </div>
    </section>

    <!-- 7. GROWTH COMPARISON MATRIX (Paper Surface) -->
    <section class="sec v2-comp-sec" id="v2-comparison" data-surface="paper">
      <div class="grid">
        <div class="col-full v2-sec-head-center">
          <p class="t-micro t-mono v2-eyebrow-ink">${esc(t("能力矩阵对比", "Capability Matrix"))}</p>
          <h2 class="t-h2 v2-sec-title" id="v2-comparison-title">${esc(t("社媒运营工具对比", "Social media tools compared"))}</h2>
          <p class="v2-comp-sub t-small">${esc(
            t(
              "一眼看清 Matrix 与传统排期工具在内容生成、真机执行、养号与 Agent 接入上的差异。",
              "See how Matrix compares against traditional schedulers across creation, device execution, warm-up, and MCP."
            )
          )}</p>
        </div>
        <div class="col-full" id="v2-comparison-root"></div>
      </div>
    </section>

    <!-- 8. PRICING USD CALCULATOR (Sodium Surface) -->
    <section class="sec v2-pricing-sec" id="v2-pricing" data-surface="sodium">
      <div class="grid">
        <div class="col-full v2-sec-head-center">
          <h2 class="t-h2 v2-sec-title">${esc(t("套餐与价格", "Plans and pricing"))}</h2>
          <p class="v2-pricing-sub t-lead">${esc(
            t(
              "按账号规模选择平台套餐，按所需分钟数加购视频合成时长。",
              "Choose a platform plan by account capacity and add video synthesis minutes as needed."
            )
          )}</p>
          <p class="v2-pricing-fx t-micro t-mono">
            ${esc(t("价格以美元显示，按", "Prices in USD, converted at the "))}
            <a class="u-anim" href="https://fred.stlouisfed.org/series/EXCHUS" target="_blank" rel="noopener noreferrer">${esc(
              t("美联储 2026 年 11 月平均汇率", "November 2026 Federal Reserve average")
            )}</a>
            ${esc(t("折算。", ". "))}1 USD = ${REF_CNY_PER_USD} CNY
          </p>
        </div>
        <div class="col-full" id="v2-pricing-root"></div>
      </div>
    </section>

    <!-- 9. FAQ SECTION (Ink Surface) -->
    <section class="sec v2-faq-sec" id="v2-faq" data-surface="ink">
      <div class="grid">
        <div class="col-full v2-sec-head-center">
          <p class="t-micro t-mono v2-eyebrow-sodium">${esc(t("常见问题", "FAQ"))}</p>
          <h2 class="t-h2 t-paper v2-sec-title">${esc(
            t("原创度 · 安全隔离 · 起步节奏", "Originality · Isolation · Rollout")
          )}</h2>
        </div>
        <div class="col-full">
          <div class="v2-faq-list" id="v2-faq-root"></div>
        </div>
      </div>
    </section>

    <!-- Shared Pixel Modal / Lightbox -->
    <div class="v2-modal" id="v2-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="v2-modal-title">
      <div class="v2-modal-panel">
        <div class="v2-modal-bar">
          <h3 class="t-small t-mono" id="v2-modal-title"></h3>
          <button type="button" class="v2-modal-close t-mono t-micro" id="v2-modal-close">${esc(t("(关闭)", "(Close)"))}</button>
        </div>
        <div class="v2-modal-body" id="v2-modal-body"></div>
      </div>
    </div>
  `;

  // --- Modal controller ---
  const modalEl = document.getElementById("v2-modal") as HTMLElement;
  const modalTitleEl = document.getElementById("v2-modal-title") as HTMLElement;
  const modalBodyEl = document.getElementById("v2-modal-body") as HTMLElement;
  const modalCloseBtn = document.getElementById("v2-modal-close") as HTMLButtonElement;

  function openModal(title: string, bodyHtml: string) {
    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = bodyHtml;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    modalCloseBtn.focus();
  }

  function closeModal() {
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    modalBodyEl.innerHTML = "";
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });
  const onModalEsc = (e: KeyboardEvent) => {
    if (e.key === "Escape" && modalEl.classList.contains("is-open")) {
      closeModal();
    }
  };
  document.addEventListener("keydown", onModalEsc);
  ctx.addCleanup(() => document.removeEventListener("keydown", onModalEsc));

  // --- 1. Hero interactive modules ---
  const pnetWrap = document.getElementById("v2-pixel-network-wrap");
  if (pnetWrap) initRefurbishedMotionDiagram(pnetWrap, ctx);

  let liveViews = 15028416320;
  const liveViewsEl = document.getElementById("v2-live-views");
  const viewsTimer = window.setInterval(() => {
    if (document.hidden || !ctx.isMotionOn()) return;
    liveViews += Math.floor(180 + Math.random() * 240);
    if (liveViewsEl) liveViewsEl.textContent = `${liveViews.toLocaleString("en-US")}+`;
  }, 850);
  ctx.addCleanup(() => window.clearInterval(viewsTimer));

  document.getElementById("v2-scroll-dashboard")?.addEventListener("click", () => {
    document.getElementById("v2-dashboard")?.scrollIntoView({ behavior: ctx.isMotionOn() ? "smooth" : "auto" });
  });
  document.getElementById("v2-jump-cases")?.addEventListener("click", () => {
    document.getElementById("v2-cases")?.scrollIntoView({ behavior: ctx.isMotionOn() ? "smooth" : "auto" });
  });

  // --- 4. Live SaaS Dashboard (initialized early so workflow/MCP/navbar can target tabs) ---
  const wssWrap = document.getElementById("v2-workspace-wrap");
  let dashCtrl: RefDashboardController | null = null;
  if (wssWrap) dashCtrl = initRefurbishedDashboard(wssWrap, ctx);

  const openDashboardTab = (tab: RefDashboardTabId) => {
    dashCtrl?.setTab(tab);
    document.getElementById("v2-dashboard")?.scrollIntoView({ behavior: ctx.isMotionOn() ? "smooth" : "auto" });
  };

  const onOpenLogin = () => {
    dashCtrl?.openLogin();
    document.getElementById("v2-dashboard")?.scrollIntoView({ behavior: ctx.isMotionOn() ? "smooth" : "auto" });
  };
  window.addEventListener("matrix:v2-open-login", onOpenLogin);
  ctx.addCleanup(() => window.removeEventListener("matrix:v2-open-login", onOpenLogin));

  document.getElementById("v2-mcp-open-saas")?.addEventListener("click", () => {
    openDashboardTab("overview");
  });

  // --- 2. Platforms lifecycle command routing ---
  initPlatformsSection(ctx, lang, t);

  // --- 3. Content workflow section ---
  initContentWorkflowSection(lang, locale, t, openModal, openDashboardTab);

  // --- 5. MCP Copy button ---
  const copyBtn = document.getElementById("v2-mcp-copy-btn");
  let copyTimer = 0;
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(REF_MCP_SNIPPET);
      copyBtn.textContent = t("已复制", "Copied");
      copyBtn.classList.add("is-copied");
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyBtn.textContent = t("复制", "Copy");
        copyBtn.classList.remove("is-copied");
      }, 1800);
    } catch {
      copyBtn.textContent = t("复制", "Copy");
    }
  });
  ctx.addCleanup(() => window.clearTimeout(copyTimer));

  // --- 6. All 10 verified client cases ---
  const selectCaseFn = initCasesSection(lang, t, openModal);
  const logoToCaseId: Record<string, string> = {
    alibaba: "alibaba-intl",
    pixverse: "pixverse-warmup",
    decorlife: "decorlife-app",
    lifefriend: "lifefriend-health",
    guyin: "guyin-devices",
  };
  main.querySelectorAll<HTMLButtonElement>("[data-v2-goto-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.v2GotoCase || "";
      if (logoToCaseId[k]) selectCaseFn(logoToCaseId[k]);
      document.getElementById("v2-cases")?.scrollIntoView({ behavior: ctx.isMotionOn() ? "smooth" : "auto" });
    });
  });

  // --- 7. Comparison Matrix ---
  initComparisonSection(ctx, lang, locale, t);

  // --- 8. USD Pricing Calculator ---
  initPricingSection(lang, t);

  // --- 9. FAQ Accordion ---
  initFaqSection(locale);
}

function initPlatformsSection(
  ctx: AppContext,
  lang: "zh" | "en",
  t: (zh: string, en: string) => string
) {
  const root = document.getElementById("v2-platforms-root");
  const autoBtn = document.getElementById("v2-plat-auto-btn");
  if (!root || !autoBtn) return;

  let activeStageIdx = 0;
  let focusedPlatformIdx = 0;
  let autoAdvance = ctx.isMotionOn();

  function render() {
    if (!root || !autoBtn) return;
    const stage = LIFECYCLE_STAGES[activeStageIdx];
    const focusedCard = PLATFORM_CARDS[focusedPlatformIdx] ?? PLATFORM_CARDS[0];
    const focusedData = PLATFORM_DETAILS[focusedCard.id];
    const focusedAction = focusedData.stages[stage.id];

    autoBtn.textContent = autoAdvance
      ? t("按 01→04 自动推进中", "Auto-Cycling 01 → 04")
      : t("已暂停 · 点击继续", "Paused · Resume");
    autoBtn.setAttribute("aria-pressed", String(autoAdvance));

    root.innerHTML = `
      <div class="v2-stage-stepper" role="tablist" aria-label="${esc(t("矩阵运营阶段", "Lifecycle stages"))}">
        ${LIFECYCLE_STAGES.map((st, idx) => {
          const isAct = idx === activeStageIdx;
          return `
            <button type="button" role="tab" aria-selected="${isAct}" data-stage-idx="${idx}" class="v2-stage-btn ${isAct ? "is-active" : ""}" style="--st-accent:${st.accent}">
              <span class="v2-stage-ico">${pixelStageGlyph(st.iconKey)}</span>
              <span class="v2-stage-meta">
                <span class="v2-stage-num t-mono">${esc(t(`阶段 ${st.step}`, `Stage ${st.step}`))}</span>
                <span class="v2-stage-name">${esc(t(st.titleZh, st.titleEn))}</span>
              </span>
            </button>
          `;
        }).join("")}
      </div>

      <div class="v2-hub-card" style="--st-accent:${stage.accent}">
        <div class="v2-hub-left">
          <div class="v2-hub-top">
            <div class="v2-hub-title-grp">
              <span class="v2-hub-ico">${pixelStageGlyph(stage.iconKey)}</span>
              <div>
                <div class="v2-hub-step t-mono">${esc(t(`中心阶段 ${stage.step}`, `Central Stage ${stage.step}`))}</div>
                <h3 class="v2-hub-title">${esc(t(stage.titleZh, stage.titleEn))}</h3>
              </div>
            </div>
            <span class="v2-hub-kpi t-mono tnum">${esc(t(stage.kpiZh, stage.kpiEn))}</span>
          </div>
          <p class="v2-hub-detail t-small">${esc(t(stage.detailZh, stage.detailEn))}</p>
          <div class="v2-hub-split">
            <div class="v2-hub-split-cell">
              <strong class="t-mono v2-hub-tag-auto">${esc(t("机器", "Auto"))}</strong>
              <span>${esc(t(stage.autoFullZh, stage.autoFullEn))}</span>
            </div>
            <div class="v2-hub-split-cell">
              <strong class="t-mono v2-hub-tag-tune">${esc(t("人工", "Tune"))}</strong>
              <span>${esc(t(stage.humanFullZh, stage.humanFullEn))}</span>
            </div>
          </div>
        </div>

        <div class="v2-hub-right">
          <div class="v2-hub-flow-head t-mono t-micro">
            <span>${esc(t("当前中心指令流向", "Active Dispatch Flow"))}</span>
            <span style="color:${stage.accent}">${esc(t("6 组节点 · 7 大平台", "6 Nodes · 7 Platforms"))}</span>
          </div>
          <ul class="v2-hub-flow-list t-micro">
            <li class="is-done">${svgPixelIcon("arrow-right", 10)} <span>${esc(t("1. 中心阶段设定目标", "1. Central stage goal set"))}</span></li>
            <li class="is-done">${svgPixelIcon("arrow-right", 10)} <span>${esc(t("2. 拆解至 6 组节点（7 大平台）", "2. Dispatched to 6 nodes (7 apps)"))}</span></li>
            <li class="${activeStageIdx >= 1 ? "is-done" : ""}">${svgPixelIcon("arrow-right", 10)} <span>${esc(t("3. 各账号按人设并发执行", "3. Isolated execution live"))}</span></li>
          </ul>
        </div>
      </div>

      <div class="v2-dispatch-banner t-mono t-micro" style="--st-accent:${stage.accent}">
        <span>${esc(t(stage.dispatchZh, stage.dispatchEn))}</span>
      </div>

      <div class="v2-pixel-bus-wrap" aria-hidden="true">
        <svg viewBox="0 0 1200 72" preserveAspectRatio="none" shape-rendering="crispEdges" class="v2-pixel-bus-svg">
          <rect x="598" y="0" width="4" height="32" fill="${stage.accent}"/>
          <rect x="100" y="30" width="1000" height="4" fill="${stage.accent}" fill-opacity="0.35"/>
          <rect x="${Math.min(600, NODE_ANCHORS_X[focusedPlatformIdx])}" y="30" width="${Math.abs(600 - NODE_ANCHORS_X[focusedPlatformIdx]) + 4}" height="4" fill="${stage.accent}"/>
          ${NODE_ANCHORS_X.map((tx, idx) => {
            const isFoc = idx === focusedPlatformIdx;
            return `
              <rect x="${tx - 2}" y="30" width="4" height="42" fill="${stage.accent}" fill-opacity="${isFoc ? 1 : 0.35}"/>
              <rect x="${tx - 5}" y="62" width="10" height="10" fill="#0A0A0A" stroke="${stage.accent}" stroke-width="2" stroke-opacity="${isFoc ? 1 : 0.55}"/>
              ${
                ctx.isMotionOn()
                  ? `<rect x="${tx - 3}" y="34" width="6" height="6" fill="${stage.accent}" opacity="${isFoc ? 1 : 0.7}">
                      <animate attributeName="y" from="32" to="62" dur="${1.1 + (idx % 3) * 0.25}s" repeatCount="indefinite"/>
                    </rect>`
                  : ""
              }
            `;
          }).join("")}
          <rect x="594" y="26" width="12" height="12" fill="${stage.accent}"/>
        </svg>
      </div>

      <div class="v2-nodes-grid">
        ${PLATFORM_CARDS.map((card, idx) => {
          const p = PLATFORM_DETAILS[card.id];
          const act = p.stages[stage.id];
          const isFoc = idx === focusedPlatformIdx;
          return `
            <div class="v2-node-card ${isFoc ? "is-focused" : ""}" data-node-idx="${idx}" tabindex="0" role="button" style="--st-accent:${stage.accent}">
              <div class="v2-node-head">
                <span class="v2-node-ico">${pixelStageGlyph(p.iconKey)}</span>
                <h3 class="v2-node-name">${esc(p.shortName)}</h3>
                <div class="v2-node-count t-mono tnum">${esc(t(p.accountsZh, p.accountsEn))}</div>
              </div>
              <div class="v2-node-actions">
                <div class="v2-node-line">
                  <span class="v2-node-k t-mono">${esc(t("自动", "Auto"))}</span>
                  <span class="v2-node-v">${esc(t(act.shortAutoZh, act.shortAutoEn))}</span>
                </div>
                <div class="v2-node-line">
                  <span class="v2-node-k v2-node-k-tune t-mono">${esc(t("调优", "Tune"))}</span>
                  <span class="v2-node-v">${esc(t(act.shortHumanZh, act.shortHumanEn))}</span>
                </div>
              </div>
              <a class="v2-node-cta t-micro t-mono" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">
                ${esc(t("配置该端", "Configure"))} ↗
              </a>
            </div>
          `;
        }).join("")}
      </div>

      <div class="v2-node-readout" style="--st-accent:${stage.accent}">
        <div class="v2-node-readout-main t-micro">
          <strong class="v2-readout-title">${esc(
            t(
              `当前节点：${focusedCard.name}（${focusedData.resultZh}）`,
              `Selected Node: ${focusedCard.name} (${focusedData.resultEn})`
            )
          )}</strong>
          <span><strong>${esc(t("自动执行:", "Auto:"))}</strong> ${esc(t(focusedAction.autoZh, focusedAction.autoEn))}</span>
          <span class="v2-readout-tune"><strong>${esc(t("人工调优:", "Tune:"))}</strong> ${esc(t(focusedAction.humanZh, focusedAction.humanEn))}</span>
        </div>
        <div class="v2-node-readout-right t-micro t-mono">
          <span class="v2-readout-sample">${esc(focusedCard.realHandleSample)}</span>
          <a class="v2-readout-deploy" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">
            ${esc(t(`部署 ${focusedData.shortName} 节点`, `Deploy ${focusedData.shortName}`))} ↗
          </a>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLButtonElement>("[data-stage-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStageIdx = Number(btn.dataset.stageIdx);
        autoAdvance = false;
        render();
      });
    });

    root.querySelectorAll<HTMLElement>("[data-node-idx]").forEach((el) => {
      const idx = Number(el.dataset.nodeIdx);
      const activate = () => {
        if (focusedPlatformIdx !== idx) {
          focusedPlatformIdx = idx;
          render();
        }
      };
      el.addEventListener("mouseenter", activate);
      el.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        activate();
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  autoBtn.addEventListener("click", () => {
    autoAdvance = !autoAdvance;
    render();
  });

  const stageTimer = window.setInterval(() => {
    if (!autoAdvance || !ctx.isMotionOn() || document.hidden) return;
    activeStageIdx = (activeStageIdx + 1) % LIFECYCLE_STAGES.length;
    render();
  }, 5200);
  ctx.addCleanup(() => window.clearInterval(stageTimer));

  render();
}

function initContentWorkflowSection(
  _lang: "zh" | "en",
  locale: 0 | 1,
  t: (zh: string, en: string) => string,
  openModal: (title: string, bodyHtml: string) => void,
  openDashboardTab: (tab: RefDashboardTabId) => void
) {
  const root = document.getElementById("v2-workflow-root");
  if (!root) return;

  let stage = 0;
  let filter = "all";

  function render() {
    if (!root) return;
    const step = REF_WORKFLOW_STEPS[stage];
    const filteredClips = REF_WORKFLOW_CLIPS.filter(
      (c) => filter === "all" || c.category === filter
    );

    root.innerHTML = `
      <div class="v2-wf-tabs" role="group" aria-label="${esc(t("查看工作环节", "Explore the workflow"))}">
        ${REF_WORKFLOW_STEPS.map(
          (st, idx) => `
          <button type="button" class="v2-wf-tab ${idx === stage ? "is-active" : ""}" aria-pressed="${idx === stage}" data-wf-stage="${idx}">
            <span class="t-mono v2-wf-tab-num">${st.stepNum}</span>
            <span>${esc(st.label[locale])}</span>
          </button>
        `
        ).join("")}
      </div>

      <div class="v2-wf-stage-card">
        <div class="v2-wf-stage-copy">
          <div class="t-mono t-micro v2-wf-stage-kicker">${step.stepNum} · ${esc(step.label[locale])}</div>
          <h3 class="v2-wf-stage-title">${esc(step.title[locale])}</h3>
          <p class="v2-wf-stage-body t-small">${esc(step.body[locale])}</p>
          <button type="button" class="btn-primary t-small v2-wf-action-btn" id="v2-wf-open-console">
            <span>${esc(step.action[locale])}</span>
            ${svgPixelIcon("arrow-right", 14)}
          </button>
        </div>
        <button type="button" class="v2-wf-stage-media" id="v2-wf-zoom-btn" aria-label="${esc(t("放大查看", "Zoom preview"))}">
          <img src="${step.image}" alt="${esc(step.alt[locale])}" loading="lazy" referrerpolicy="no-referrer" class="v2-wf-stage-img ${step.image.includes("publishing-detail") ? "is-zoomed" : ""}" />
          <span class="v2-zoom-tag t-mono t-micro">${esc(t("放大原图", "Zoom"))} ↗</span>
        </button>
      </div>

      <div class="v2-wf-clips-head">
        <h3 class="v2-wf-clips-title">${esc(t("看看这套流程做出的成片", "Watch videos made with this workflow"))}</h3>
        <p class="v2-wf-clips-sub t-small">${esc(
          t(
            "从人物故事到空间漫游，选一条看看模板如何变成具体的镜头。",
            "From character stories to room tours, see how a creative direction translates into shots."
          )
        )}</p>
        <button type="button" class="v2-wf-demo-btn t-small" id="v2-wf-demo-btn">
          <span class="v2-play-sq" aria-hidden="true">▶</span>
          <span>${esc(t("观看制作演示", "Watch the creation demo"))}</span>
        </button>
      </div>

      <div class="v2-wf-filters" role="group" aria-label="${esc(t("作品分类", "Filter examples"))}">
        ${REF_WORKFLOW_FILTERS.map(
          (f) => `
          <button type="button" class="v2-wf-filter-btn t-micro ${f.id === filter ? "is-active" : ""}" aria-pressed="${f.id === filter}" data-wf-filter="${f.id}">
            ${esc(f.label[locale])}
          </button>
        `
        ).join("")}
      </div>

      <div class="v2-wf-clips-grid">
        ${filteredClips
          .map(
            (c) => `
          <button type="button" class="v2-clip-card" data-wf-clip="${c.id}">
            <span class="v2-clip-thumb-wrap">
              <img src="/assets/v2/workflow/${c.id}.jpg" alt="${esc(c.title[locale])}" loading="lazy" referrerpolicy="no-referrer" class="v2-clip-thumb" />
              <span class="v2-clip-play" aria-hidden="true">▶</span>
            </span>
            <span class="v2-clip-body">
              <strong class="v2-clip-title">${esc(c.title[locale])}</strong>
              <span class="v2-clip-detail t-micro">${esc(c.detail[locale])}</span>
            </span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    root.querySelectorAll<HTMLButtonElement>("[data-wf-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stage = Number(btn.dataset.wfStage);
        render();
      });
    });

    root.querySelectorAll<HTMLButtonElement>("[data-wf-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filter = btn.dataset.wfFilter || "all";
        render();
      });
    });

    root.querySelector("#v2-wf-open-console")?.addEventListener("click", () => {
      const tabMap: Record<string, RefDashboardTabId> = {
        automation: "templates",
        agent: "agent",
        calendar: "publishing",
        devices: "overview",
      };
      openDashboardTab(tabMap[step.consoleTab] ?? "overview");
    });

    root.querySelector("#v2-wf-zoom-btn")?.addEventListener("click", () => {
      openModal(
        step.title[locale],
        `<img src="${step.image}" alt="${esc(step.alt[locale])}" class="v2-modal-img" referrerpolicy="no-referrer" />`
      );
    });

    root.querySelector("#v2-wf-demo-btn")?.addEventListener("click", () => {
      openModal(
        t("内容制作演示", "Creation demo"),
        `<video src="/assets/v2/workflow/studio-demo.mp4" controls playsinline autoplay class="v2-modal-video"></video>`
      );
    });

    root.querySelectorAll<HTMLButtonElement>("[data-wf-clip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.wfClip || "fashion";
        const clip = REF_WORKFLOW_CLIPS.find((x) => x.id === cid);
        if (!clip) return;
        openModal(
          clip.title[locale],
          `<video src="/assets/v2/workflow/${clip.id}.mp4" controls playsinline autoplay class="v2-modal-video"></video>`
        );
      });
    });
  }

  render();
}

function initCasesSection(
  lang: "zh" | "en",
  t: (zh: string, en: string) => string,
  openModal: (title: string, bodyHtml: string) => void
) {
  const root = document.getElementById("v2-cases-root");
  const showcaseCases = CASE_SHOWCASE_IDS.map((id) =>
    FEATURED_CASES.find((c) => c.id === id)
  ).filter((c): c is FeaturedCaseStudy => Boolean(c));

  let activeId = showcaseCases[0]?.id ?? "alibaba-intl";
  let activeShotId = "overview";

  function render() {
    if (!root) return;
    const activeCase = showcaseCases.find((c) => c.id === activeId) ?? showcaseCases[0];
    const media = CASE_MEDIA_MAP[activeCase.id];
    const activeShot =
      media.screenshots.find((s) => s.id === activeShotId) ?? media.screenshots[0];

    const shotKindLabel =
      activeShot.kind === "workspace"
        ? t("客户专属 Matrix 后台截图", "Client Matrix Console")
        : activeShot.kind === "overview"
        ? t("全部实测账号 / 屏幕总览", "Full Account / Device Overview")
        : t("分组实跑屏幕截图", "Focused Capture View");

    root.innerHTML = `
      <div class="v2-cases-layout">
        <nav class="v2-cases-rail" aria-label="${esc(t("客户案例导航", "Client case navigation"))}">
          ${showcaseCases
            .map((item) => {
              const m = CASE_MEDIA_MAP[item.id];
              const isSel = item.id === activeCase.id;
              return `
                <button type="button" class="v2-case-nav-btn ${isSel ? "is-active" : ""}" data-case-id="${item.id}">
                  <span class="v2-case-nav-title">${esc(lang === "zh" ? m.clientZh : m.clientEn)}</span>
                  <span class="v2-case-nav-metric t-mono tnum">${esc(formatCaseValue(item.primaryMetric, lang))}</span>
                </button>
              `;
            })
            .join("")}
        </nav>

        <div class="v2-case-stage">
          <div class="v2-case-head">
            <div class="v2-case-head-left">
              <div class="v2-case-brand-row">
                <strong class="v2-case-brand">${esc(lang === "zh" ? media.clientZh : media.clientEn)}</strong>
                <span class="v2-case-slash" aria-hidden="true">/</span>
                <span class="t-micro t-mono v2-case-plat">${esc(lang === "zh" ? activeCase.platformSummary : media.platformSummaryEn)}</span>
              </div>
              <p class="v2-case-headline">${esc(lang === "zh" ? activeCase.headline : media.headlineEn)}</p>
            </div>
            <div class="v2-case-head-right">
              <div>
                <div class="v2-case-big-metric t-mono tnum">${esc(formatCaseValue(activeCase.primaryMetric, lang))}</div>
                <div class="t-micro v2-case-metric-lbl">${esc(lang === "zh" ? activeCase.primaryMetricLabel : media.metricLabelEn)}</div>
              </div>
              <a class="v2-case-deploy-btn t-micro t-mono" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">
                ${esc(t("按此方案部署", "Deploy Blueprint"))} →
              </a>
            </div>
          </div>

          <div class="v2-case-shots-bar">
            <div class="v2-case-shots-meta t-micro">
              <span>${esc(t("匹配专有截图（点击单个账号或系统后台即时切换）", "Matched Client Captures (switch individual accounts or Matrix console)"))}</span>
              <span class="t-mono tnum">${media.screenshots.length} ${esc(t("组实测图已关联", "verified captures"))}</span>
            </div>
            <div class="v2-case-shots-tabs">
              ${media.screenshots
                .map(
                  (shot) => `
                <button type="button" class="v2-shot-tab t-micro ${shot.id === activeShot.id ? "is-active" : ""} ${shot.kind === "workspace" ? "is-ws" : ""}" data-shot-id="${shot.id}">
                  ${esc(lang === "zh" ? shot.labelZh : shot.labelEn)}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="v2-case-viewer-grid">
            <button type="button" class="v2-case-img-frame" id="v2-case-zoom" aria-label="${esc(t("点击放大查看实测原图", "Click to zoom verified screenshot"))}">
              <img src="${activeShot.src}" alt="${esc(lang === "zh" ? activeShot.captionZh : activeShot.captionEn)}" loading="lazy" referrerpolicy="no-referrer" class="v2-case-img" />
              <span class="v2-zoom-tag t-mono t-micro">${esc(t("放大原图", "Zoom"))} ↗</span>
            </button>

            <div class="v2-case-readout">
              <div>
                <div class="t-micro t-mono v2-case-kind">${esc(shotKindLabel)}</div>
                <h3 class="v2-case-shot-title">${esc(lang === "zh" ? activeShot.labelZh : activeShot.labelEn)}</h3>
                <p class="t-micro v2-case-shot-role">${esc(lang === "zh" ? activeShot.roleZh : activeShot.roleEn)}</p>
                <div class="v2-case-shot-stat t-mono tnum">${esc(lang === "zh" ? activeShot.statZh : activeShot.statEn)}</div>
              </div>

              <dl class="v2-case-sec-metrics">
                ${activeCase.secondaryMetrics
                  .map(
                    (m, idx) => `
                  <div class="v2-case-sec-row">
                    <dt class="t-micro">${esc(lang === "zh" ? m.label : media.secLabelsEn[idx] ?? m.label)}</dt>
                    <dd class="t-mono tnum">${esc(formatCaseValue(m.value, lang))}</dd>
                  </div>
                `
                  )
                  .join("")}
              </dl>

              <div class="v2-case-readout-foot">
                <button type="button" class="v2-case-breakdown-btn t-micro t-mono" id="v2-case-breakdown">
                  ${esc(t("查看完整案例拆解", "Full Case Breakdown"))} →
                </button>
                <div class="t-micro v2-case-verified-note">${esc(t("汇报材料实测原图 · 非合成示意", "Original Report Captures · Verified"))}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLButtonElement>("[data-case-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeId = btn.dataset.caseId || activeId;
        activeShotId = "overview";
        render();
      });
    });

    root.querySelectorAll<HTMLButtonElement>("[data-shot-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeShotId = btn.dataset.shotId || activeShotId;
        render();
      });
    });

    root.querySelector("#v2-case-zoom")?.addEventListener("click", () => {
      openModal(
        lang === "zh" ? activeShot.captionZh : activeShot.captionEn,
        `<img src="${activeShot.src}" alt="${esc(lang === "zh" ? activeShot.captionZh : activeShot.captionEn)}" class="v2-modal-img" referrerpolicy="no-referrer" />`
      );
    });

    root.querySelector("#v2-case-breakdown")?.addEventListener("click", () => {
      const steps: string[] = activeCase.workflowBreakdown;
      openModal(
        `${lang === "zh" ? media.clientZh : media.clientEn} · ${t("完整案例拆解", "Full Case Breakdown")}`,
        `
          <div class="v2-breakdown-box">
            <p class="t-small" style="margin-bottom:16px;">${esc(lang === "zh" ? activeCase.headline : media.headlineEn)}</p>
            <ol class="v2-breakdown-list">
              ${steps
                .map(
                  (s: string, i: number) => `
                <li>
                  <span class="t-mono v2-breakdown-num">0${i + 1}</span>
                  <span>${esc(s)}</span>
                </li>
              `
                )
                .join("")}
            </ol>
            <div style="margin-top:20px;">
              <a class="btn-primary t-small" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">
                <span>${esc(t("按此方案部署", "Deploy This Blueprint"))}</span>
              </a>
            </div>
          </div>
        `
      );
    });
  }

  render();

  return (id: string) => {
    if (CASE_MEDIA_MAP[id]) {
      activeId = id;
      activeShotId = "overview";
      render();
    }
  };
}

function initComparisonSection(
  ctx: AppContext,
  _lang: "zh" | "en",
  locale: 0 | 1,
  t: (zh: string, en: string) => string
) {
  const root = document.getElementById("v2-comparison-root");
  if (!root) return;

  let selectedId = "postplanify";
  const supportedLabel = t("支持", "Supported");
  const unsupportedLabel = t("不支持", "Not supported");

  function renderCell(val: RefCellValue): string {
    if (val === "yes") {
      return `<span class="v2-check-sq" role="img" aria-label="${esc(supportedLabel)}">${svgPixelIcon("check", 12)}</span>`;
    }
    if (val === "no") {
      return `<span class="v2-dash-cell" aria-label="${esc(unsupportedLabel)}">—</span>`;
    }
    return `<span class="v2-partial-cell">${esc(val[locale])}</span>`;
  }

  function render() {
    if (!root) return;
    root.innerHTML = `
      <div class="v2-comp-mobile-ctrl">
        <label for="v2-comp-select" class="t-small">${esc(t("对比产品", "Compare with"))}</label>
        <select id="v2-comp-select" class="v2-comp-select t-small">
          ${REF_COMPARISON_PRODUCTS.slice(1)
            .map(
              (p) =>
                `<option value="${p.id}" ${p.id === selectedId ? "selected" : ""}>${esc(p.name)}</option>`
            )
            .join("")}
        </select>
      </div>

      <div class="v2-comp-table-wrap">
        <table class="v2-comp-table" aria-labelledby="v2-comparison-title">
          <thead>
            <tr>
              <th scope="col" class="v2-comp-th-feat t-mono t-micro">${esc(t("核心能力", "Feature"))}</th>
              ${REF_COMPARISON_PRODUCTS.map((p) => {
                const vis = p.isPrimary
                  ? "is-primary"
                  : p.id === selectedId
                  ? "is-mob-vis"
                  : "is-mob-hide";
                const linkAttrs = p.isPrimary
                  ? `href="#/v2" data-scroll-v2-pricing="1"`
                  : `href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"`;
                return `
                  <th scope="col" class="v2-comp-th ${vis}">
                    <a ${linkAttrs} class="v2-comp-prod-link">
                      <span class="v2-comp-badge t-mono ${p.isPrimary ? "is-primary" : ""}" aria-hidden="true">${esc(p.badge)}</span>
                      <span>${esc(p.name)}</span>
                    </a>
                  </th>
                `;
              }).join("")}
            </tr>
          </thead>
          <tbody>
            ${REF_COMPARISON_ROWS.map(
              (row) => `
              <tr>
                <th scope="row" class="v2-comp-row-head">${esc(row.label[locale])}</th>
                ${REF_COMPARISON_PRODUCTS.map((p) => {
                  const vis = p.isPrimary
                    ? "is-primary"
                    : p.id === selectedId
                    ? "is-mob-vis"
                    : "is-mob-hide";
                  return `<td class="v2-comp-td ${vis}">${renderCell(row.values[p.id])}</td>`;
                }).join("")}
              </tr>
            `
            ).join("")}
            <tr class="v2-comp-price-row">
              <th scope="row" class="v2-comp-row-head">${esc(t("起步费用 · USD", "Starting price · USD"))}</th>
              ${REF_COMPARISON_PRODUCTS.map((p) => {
                const vis = p.isPrimary
                  ? "is-primary"
                  : p.id === selectedId
                  ? "is-mob-vis"
                  : "is-mob-hide";
                return `
                  <td class="v2-comp-td ${vis}">
                    <strong class="v2-comp-price t-mono tnum ${p.isPrimary ? "is-primary" : ""}">${esc(p.price)}</strong>
                    <span class="v2-comp-billing t-micro">${esc(p.billing[locale])}</span>
                  </td>
                `;
              }).join("")}
            </tr>
          </tbody>
        </table>
      </div>

      <p class="v2-comp-footnote t-micro">
        ${esc(t("功能随套餐而异。竞品选自 ", "Features vary by plan. Competitors are the top five in the "))}
        <a class="u-anim" href="https://www.sorank.com/zh/blog-geo-seo/best-social-media-management-tools" target="_blank" rel="noopener noreferrer">${esc(
          t("SoRank 中文榜单前五名", "SoRank Chinese edition")
        )}</a>${esc(t("。", "."))}
      </p>
    `;

    const sel = root.querySelector<HTMLSelectElement>("#v2-comp-select");
    sel?.addEventListener("change", () => {
      selectedId = sel.value;
      render();
    });

    root.querySelector<HTMLAnchorElement>("[data-scroll-v2-pricing]")?.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("v2-pricing")?.scrollIntoView({
        behavior: ctx.isMotionOn() ? "smooth" : "auto",
      });
    });
  }

  render();
}

function initPricingSection(
  lang: "zh" | "en",
  t: (zh: string, en: string) => string
) {
  const root = document.getElementById("v2-pricing-root");
  if (!root) return;

  const quantities: Record<string, string> = { personal: "1", team: "0", enterprise: "0", video: "0" };

  function readQty(input: string, unitCost: number) {
    const count = Number(input);
    const valid = /^\d*$/.test(input) && Number.isSafeInteger(count * unitCost);
    return { input, count, valid };
  }

  function render() {
    if (!root) return;
    const lines = PRICING_PLANS.map((plan) => {
      const monthlyCents = refToUsdCents(plan.monthlyCny);
      const q = readQty(quantities[plan.id] ?? "0", monthlyCents);
      return { ...plan, ...q, monthlyCents, subtotal: q.count * monthlyCents };
    });
    const selected = lines.filter((l) => l.valid && l.count > 0);
    const monthlyTotal = selected.reduce((sum, l) => sum + l.subtotal, 0);
    const video = readQty(quantities.video ?? "0", VIDEO_PACK_CENTS);
    const videoFee = video.count * VIDEO_PACK_CENTS;
    const total = monthlyTotal + videoFee;
    const valid = video.valid && lines.every((l) => l.valid) && Number.isSafeInteger(total);
    const videoLabel = t("视频合成时长包", "Video synthesis pack");

    const qtyWidget = (id: string, label: string, q: ReturnType<typeof readQty>, unitCost: number) => `
      <div class="v2-qty-ctrl">
        <button type="button" class="v2-qty-btn" data-qty-dec="${id}" aria-label="${esc(t("减少", "Decrease") + " " + label)}" ${!q.valid || q.count === 0 ? "disabled" : ""}>${svgPixelIcon("minus", 12)}</button>
        <input id="v2-qty-${id}" type="text" inputmode="numeric" class="v2-qty-input t-mono tnum" data-qty-input="${id}" aria-label="${esc(t("数量", "Quantity") + " · " + label)}" aria-invalid="${!q.valid}" value="${esc(q.input)}" />
        <button type="button" class="v2-qty-btn" data-qty-inc="${id}" aria-label="${esc(t("增加", "Increase") + " " + label)}" ${!q.valid || !Number.isSafeInteger((q.count + 1) * unitCost) ? "disabled" : ""}>${svgPixelIcon("plus", 12)}</button>
      </div>
    `;

    root.innerHTML = `
      <div class="v2-pricing-grid">
        <div class="v2-pricing-left">
          <h3 class="v2-pricing-card-h">${esc(t("Matrix 平台套餐", "Matrix platform plans"))}</h3>
          <p class="v2-pricing-card-p t-small">${esc(
            t("每套包含账号管理、iPhone 任务调度和智能助手。", "Each plan includes account management, iPhone task scheduling and agent access.")
          )}</p>

          <div class="v2-plan-rows">
            ${lines
              .map((line) => {
                const planName = line.name[lang];
                const seats =
                  line.members === null
                    ? t("成员不限", "Unlimited members")
                    : t(`${line.members} 位成员`, `${line.members} ${line.members === 1 ? "member" : "members"}`);
                return `
                  <div class="v2-plan-row">
                    <div>
                      <label for="v2-qty-${line.id}" class="v2-plan-name">${esc(planName)}</label>
                      <p class="v2-plan-meta t-micro">${esc(t(`${line.accounts} 个账号`, `${line.accounts} accounts`))} · ${esc(seats)}</p>
                    </div>
                    <div class="v2-plan-price">
                      <strong class="t-mono tnum">${refFormatUsd(line.monthlyCents)}</strong>
                      <span class="t-micro">${esc(t("/月", "/mo"))}</span>
                    </div>
                    <div class="v2-plan-qty">
                      ${qtyWidget(line.id, planName, line, line.monthlyCents)}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="v2-video-pack-row">
            <div>
              <label for="v2-qty-video" class="v2-plan-name">${esc(videoLabel)}</label>
              <p class="v2-plan-meta t-micro">${esc(
                t(
                  `每份 ${VIDEO_PACK_MINUTES} 分钟，${refFormatUsd(VIDEO_PACK_CENTS)}，一次性加购。`,
                  `Each pack adds ${VIDEO_PACK_MINUTES} minutes for a one-time ${refFormatUsd(VIDEO_PACK_CENTS)}.`
                )
              )}</p>
            </div>
            <div>${qtyWidget("video", videoLabel, video, VIDEO_PACK_CENTS)}</div>
          </div>
        </div>

        <div class="v2-pricing-right">
          <h3 class="v2-pricing-card-h">${esc(t("费用估算", "Estimated total"))}</h3>
          <div aria-live="polite" aria-atomic="true" class="v2-est-body">
            ${
              valid
                ? `
              <p class="v2-est-total t-mono tnum">${refFormatUsd(total)}</p>
              <p class="v2-est-note t-micro">${esc(t("首月合计 · 平台月费与一次性加购", "First month · platform fees and one-time add-ons"))}</p>
              <dl class="v2-est-dl t-small">
                ${selected
                  .map(
                    (line) => `
                  <div class="v2-est-row">
                    <dt>${esc(line.name[lang])} · ${refFormatUsd(line.monthlyCents)} × ${line.count.toLocaleString("en-US")}</dt>
                    <dd class="t-mono tnum">${refFormatUsd(line.subtotal)}${esc(t("/月", "/mo"))}</dd>
                  </div>
                `
                  )
                  .join("")}
                ${
                  selected.length === 0 && video.count === 0
                    ? `<div class="v2-est-row"><dt>${esc(t("选择平台套餐或视频时长包即可查看明细。", "Add a platform plan or video pack to see the breakdown."))}</dt><dd></dd></div>`
                    : ""
                }
                <div class="v2-est-row v2-est-divider">
                  <dt>${esc(t("平台月费小计", "Platform monthly subtotal"))}</dt>
                  <dd class="t-mono tnum">${refFormatUsd(monthlyTotal)}</dd>
                </div>
                <div class="v2-est-row">
                  <dt>${esc(
                    t(
                      `视频合成 · ${video.count} 份（${video.count * VIDEO_PACK_MINUTES} 分钟）`,
                      `Video synthesis · ${video.count} ${video.count === 1 ? "pack" : "packs"} (${video.count * VIDEO_PACK_MINUTES} min)`
                    )
                  )}</dt>
                  <dd class="t-mono tnum">${refFormatUsd(videoFee)}</dd>
                </div>
              </dl>
            `
                : `<p class="v2-est-err t-small">${esc(
                    t("请输入有效的非负整数数量以计算报价。", "Enter a valid whole-number quantity of zero or more to calculate the estimate.")
                  )}</p>`
            }
          </div>
          <a class="v2-est-cta t-small" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">
            <span>${esc(t("按此配置预约开通", "Request This Plan"))}</span>
            ${svgPixelIcon("arrow-right", 14)}
          </a>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLButtonElement>("[data-qty-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.qtyDec!;
        const cur = Number(quantities[id] ?? "0");
        quantities[id] = String(Math.max(0, cur - 1));
        render();
      });
    });
    root.querySelectorAll<HTMLButtonElement>("[data-qty-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.qtyInc!;
        const cur = Number(quantities[id] ?? "0");
        quantities[id] = String(cur + 1);
        render();
      });
    });
    root.querySelectorAll<HTMLInputElement>("[data-qty-input]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.qtyInput!;
        quantities[id] = inp.value;
        const pos = inp.selectionStart;
        render();
        const nextInp = document.getElementById(`v2-qty-${id}`) as HTMLInputElement | null;
        if (nextInp) {
          nextInp.focus();
          if (pos !== null) nextInp.setSelectionRange(pos, pos);
        }
      });
    });
  }

  render();
}

function initFaqSection(locale: 0 | 1) {
  const root = document.getElementById("v2-faq-root");
  if (!root) return;

  let openId = "faq-reedit";

  function render() {
    if (!root) return;
    root.innerHTML = REF_FAQ_ITEMS.map((item, idx) => {
      const isOpen = item.id === openId;
      return `
        <div class="v2-faq-item ${isOpen ? "is-open" : ""}">
          <button type="button" class="v2-faq-q" aria-expanded="${isOpen}" data-faq-id="${item.id}">
            <span class="v2-faq-num t-mono">0${idx + 1}</span>
            <span class="v2-faq-q-text">${esc(item.q[locale])}</span>
            <span class="v2-faq-icon">${svgPixelIcon(isOpen ? "minus" : "plus", 14)}</span>
          </button>
          ${isOpen ? `<div class="v2-faq-a t-small">${esc(item.a[locale])}</div>` : ""}
        </div>
      `;
    }).join("");

    root.querySelectorAll<HTMLButtonElement>("[data-faq-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.faqId!;
        openId = openId === id ? "" : id;
        render();
      });
    });
  }

  render();
}
