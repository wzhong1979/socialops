import {
  AUTOMATION_LOGS,
  CALENDAR_ITEMS,
  DIAGNOSTIC_DEVICES,
  MEDIA_ASSETS,
  SCREENING_LOGS,
  TOKENS,
  tBi,
  type Lang,
} from "./data";
import type { AppContext } from "./homeView";
import { esc } from "./pixelEngine";

type WsTab =
  | "overview"
  | "agent"
  | "accounts"
  | "templates"
  | "calendar"
  | "vault"
  | "analytics";

function pxIcon(grid: string[], color = "currentColor", size = 14): string {
  const h = grid.length;
  const w = grid[0].length;
  let rects = "";
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (grid[y][x] === "#") {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`;
      }
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true" style="display:block;flex-shrink:0;">${rects}</svg>`;
}

const ICONS = {
  overview: [
    "###..###",
    "#.#..#.#",
    "###..###",
    "........",
    "###..###",
    "#.#..#.#",
    "###..###",
    "........",
  ],
  agent: [
    "...##...",
    ".######.",
    "#.#..#.#",
    "########",
    "#......#",
    ".######.",
    "..#..#..",
    "........",
  ],
  accounts: [
    ".##..##.",
    ".##..##.",
    "........",
    "####.###",
    "#..#.#.#",
    "#..#.#.#",
    "........",
    "........",
  ],
  templates: [
    "########",
    "#..##..#",
    "########",
    "#..##..#",
    "#..##..#",
    "########",
    "........",
    "........",
  ],
  calendar: [
    ".#....#.",
    "########",
    "#......#",
    "########",
    "#.#..#.#",
    "#......#",
    "########",
    "........",
  ],
  vault: [
    "####....",
    "########",
    "#......#",
    "#..##..#",
    "#......#",
    "########",
    "........",
    "........",
  ],
  analytics: [
    "......##",
    "......##",
    "...##.##",
    "...##.##",
    "##.##.##",
    "##.##.##",
    "########",
    "........",
  ],
  settings: [
    "..####..",
    ".#.##.#.",
    "##....##",
    "##....##",
    ".#.##.#.",
    "..####..",
    "........",
    "........",
  ],
  help: [
    "..####..",
    ".#....#.",
    ".....#..",
    "...##...",
    "...#....",
    "........",
    "...#....",
    "........",
  ],
};

const BRAND_M_LOGO = [
  "TTTTTTTTTT",
  "TTTTTTTTTT",
  "TTDDTTDDTT",
  "TTDDD.DDTT",
  "TTDD.DDDTT",
  "TTDDTTDDTT",
  "TTDDTTDDTT",
  "TTDDTTDDTT",
  "TTTTTTTTTT",
  "TTTTTTTTTT",
];

function buildBrandMSvg(): string {
  let rects = "";
  for (let y = 0; y < BRAND_M_LOGO.length; y++) {
    for (let x = 0; x < BRAND_M_LOGO[y].length; x++) {
      const ch = BRAND_M_LOGO[y][x];
      const fill = ch === "T" ? "#34E0A1" : "#071E1B";
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`;
    }
  }
  return `<svg width="26" height="26" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true" style="display:block;flex-shrink:0;">${rects}</svg>`;
}

const DAILY_SERIES = {
  "7d": {
    kpis: { content: "35", accounts: "9/9", actions: "107", influence: "1.62M" },
    bars: [
      { label: "12/01", primary: 56, secondary: 16 },
      { label: "12/02", primary: 72, secondary: 32 },
      { label: "12/03", primary: 52, secondary: 14 },
      { label: "12/04", primary: 92, secondary: 28 },
      { label: "12/05", primary: 74, secondary: 24 },
      { label: "12/06", primary: 80, secondary: 28 },
      { label: "12/07", primary: 88, secondary: 28 },
    ],
  },
  "30d": {
    kpis: { content: "148", accounts: "9/9", actions: "462", influence: "6.84M" },
    bars: [
      { label: "11/10", primary: 42, secondary: 18 },
      { label: "11/15", primary: 58, secondary: 24 },
      { label: "11/20", primary: 66, secondary: 28 },
      { label: "11/25", primary: 78, secondary: 36 },
      { label: "11/30", primary: 85, secondary: 40 },
      { label: "12/04", primary: 94, secondary: 46 },
      { label: "12/07", primary: 100, secondary: 52 },
    ],
  },
};

const UP_NEXT_ITEMS = [
  {
    title: {
      zh: "AI 悬崖民宿日落改造前后对比",
      en: "AI Cliff Villa Sunset Before/After",
    },
    platform: "TikTok",
    handle: "@staysomewherebeautiful",
    date: "12/07",
  },
  {
    title: {
      zh: "静奢极简客厅 3 套材质方案",
      en: "Quiet-Luxury Living Room · 3 Material Sets",
    },
    platform: "Instagram",
    handle: "@thequietaddress",
    date: "12/08",
  },
  {
    title: {
      zh: "数字人科普：PCOS 作息与饮食误区",
      en: "AI Avatar Short: PCOS Sleep & Diet Myths",
    },
    platform: "TikTok",
    handle: "@dr.ethanpcoshormonehelp",
    date: "12/09",
  },
];

const TEMPLATE_PACKS = [
  { name: { zh: "前 3 秒爆款开箱对比", en: "3s Viral Unboxing Split" }, cat: "TikTok / Reels", uses: "1,420" },
  { name: { zh: "AI 数字人专家口播", en: "AI Expert Digital Human" }, cat: "Health / DTC", uses: "986" },
  { name: { zh: "腕表与3C微距拆解", en: "Watch & Gadget Macro Cut" }, cat: "Hardware", uses: "742" },
  { name: { zh: "静奢家居空间改造", en: "Interior Before / After" }, cat: "Home / Decor", uses: "1,180" },
  { name: { zh: "美妆质地与上脸实测", en: "Beauty Texture & Try-On" }, cat: "Beauty", uses: "890" },
  { name: { zh: "SaaS 痛点录屏演示", en: "SaaS Screen Hook Demo" }, cat: "AI / App", uses: "1,050" },
];

export function initWorkspaceShowcase(container: HTMLElement, ctx: AppContext) {
  const lang: Lang = ctx.getLang();

  let activeTab: WsTab = "overview";
  let range: "7d" | "30d" = "7d";
  let searchQuery = "";

  const NAV_LIST: {
    id: WsTab;
    label: { zh: string; en: string };
    icon: string;
    badge?: string;
  }[] = [
    { id: "overview", label: { zh: "运营总览", en: "Overview" }, icon: pxIcon(ICONS.overview) },
    { id: "agent", label: { zh: "营销助手", en: "Marketing Agent" }, icon: pxIcon(ICONS.agent) },
    { id: "accounts", label: { zh: "矩阵账号", en: "Accounts" }, icon: pxIcon(ICONS.accounts), badge: "9" },
    { id: "templates", label: { zh: "视频模板", en: "Templates" }, icon: pxIcon(ICONS.templates) },
    { id: "calendar", label: { zh: "发布日历", en: "Calendar" }, icon: pxIcon(ICONS.calendar), badge: "3" },
    { id: "vault", label: { zh: "素材库", en: "Media Vault" }, icon: pxIcon(ICONS.vault) },
    { id: "analytics", label: { zh: "数据分析", en: "Analytics" }, icon: pxIcon(ICONS.analytics) },
  ];

  container.innerHTML = `
    <div class="wss-window" id="wss-window">
      <aside class="wss-sidebar">
        <div class="wss-sidebar-top">
          <div class="wss-brand-row">
            <div class="wss-brand-left">
              ${buildBrandMSvg()}
              <span class="wss-brand-word">matrix.</span>
            </div>
            <span class="t-mono wss-collapse-glyph" aria-hidden="true">&lt;</span>
          </div>

          <div class="wss-ws-picker">
            <div class="wss-ws-kicker t-mono">CURRENT WORKSPACE</div>
            <div class="wss-ws-name">
              <span>Matrix team 1</span>
              <span aria-hidden="true">&gt;</span>
            </div>
          </div>

          <div class="wss-nav-group-label t-mono">WORKSPACE</div>
          <nav class="wss-nav" id="wss-nav" aria-label="${esc(
            lang === "zh" ? "工作台导航" : "Workspace navigation"
          )}">
            ${NAV_LIST.map(
              (item) => `
              <button
                type="button"
                class="wss-nav-item"
                data-ws-tab="${item.id}"
                aria-current="${item.id === activeTab ? "page" : "false"}"
              >
                <span class="wss-nav-left">
                  ${item.icon}
                  <span>${esc(item.label[lang])}</span>
                </span>
                ${
                  item.badge
                    ? `<span class="wss-nav-badge t-mono">${esc(item.badge)}</span>`
                    : ""
                }
              </button>
            `
            ).join("")}
          </nav>
        </div>

        <div class="wss-sidebar-bottom">
          <button type="button" class="wss-foot-link" data-ws-console="devices">
            ${pxIcon(ICONS.settings)}
            <span>${esc(lang === "zh" ? "工作区设置" : "Settings")}</span>
          </button>
          <button type="button" class="wss-foot-link" data-ws-console="agent">
            ${pxIcon(ICONS.help)}
            <span>${esc(lang === "zh" ? "新手帮助" : "Help & Guide")}</span>
          </button>

          <div class="wss-user-card">
            <span class="wss-avatar t-mono">AM</span>
            <div class="wss-user-meta">
              <div class="wss-user-name">Alex Morgan</div>
              <div class="wss-user-role t-mono">Account operator</div>
            </div>
          </div>
        </div>
      </aside>

      <div class="wss-main">
        <div class="wss-topbar">
          <div class="wss-breadcrumb t-micro">
            <span class="wss-bc-muted">Workspace</span>
            <span class="wss-bc-sep">&gt;</span>
            <strong id="wss-bc-current">${esc(
              lang === "zh" ? "运营总览" : "Overview"
            )}</strong>
          </div>

          <div class="wss-topbar-right">
            <label class="wss-search-box">
              <span class="visually-hidden">${esc(
                lang === "zh" ? "搜索账号" : "Search accounts"
              )}</span>
              <input
                type="search"
                class="wss-search-input t-micro"
                id="wss-search-input"
                placeholder="${esc(
                  lang === "zh" ? "搜索账号..." : "Search handles..."
                )}"
              />
              <span class="wss-kbd t-mono">⌘K</span>
            </label>
            <span class="wss-team-chip t-micro">Matrix team 1</span>
            <span class="wss-top-avatar t-mono">AM</span>
            <button type="button" class="wss-exit-btn t-micro" id="wss-open-full-console">${esc(
              lang === "zh" ? "全屏控制台" : "Full Console"
            )}</button>
          </div>
        </div>

        <div class="wss-content" id="wss-content"></div>
      </div>
    </div>
  `;

  const navBtns = Array.from(
    container.querySelectorAll<HTMLButtonElement>("[data-ws-tab]")
  );
  const bcCurrent = container.querySelector<HTMLElement>("#wss-bc-current")!;
  const contentEl = container.querySelector<HTMLElement>("#wss-content")!;
  const searchInput = container.querySelector<HTMLInputElement>("#wss-search-input")!;
  const fullConsoleBtn = container.querySelector<HTMLButtonElement>(
    "#wss-open-full-console"
  )!;

  function renderOverview(): string {
    const series = DAILY_SERIES[range];
    const filteredQueue = UP_NEXT_ITEMS.filter(
      (q) =>
        !searchQuery ||
        q.handle.toLowerCase().includes(searchQuery) ||
        q.title[lang].toLowerCase().includes(searchQuery) ||
        q.platform.toLowerCase().includes(searchQuery)
    );

    const barsHtml = series.bars
      .map((b) => {
        const pH = Math.max(18, Math.round(b.primary * 0.96));
        const sH = Math.max(10, Math.round(b.secondary * 0.96));
        return `
          <div class="wss-bar-col">
            <div class="wss-bar-pair">
              <span class="wss-bar-primary" style="height:${pH}px" title="${b.label} · ${b.primary}"></span>
              <span class="wss-bar-secondary" style="height:${sH}px" title="${b.label} · ${b.secondary}"></span>
            </div>
            <span class="wss-bar-label t-mono">${esc(b.label)}</span>
          </div>
        `;
      })
      .join("");

    return `
      <div class="wss-hero-banner">
        <div class="wss-banner-top">
          <div>
            <div class="wss-banner-kicker t-mono">OPERATIONS DASHBOARD</div>
            <h3 class="wss-banner-title">${esc(
              lang === "zh" ? "欢迎回来，Alex Morgan" : "Welcome back, Alex Morgan"
            )}</h3>
          </div>
          <button type="button" class="wss-banner-btn t-micro" data-jump-tab="analytics">${esc(
            lang === "zh" ? "查看数据分析 ↗" : "View Analytics ↗"
          )}</button>
        </div>

        <div class="wss-bento-grid">
          <div class="wss-bento-left">
            <div class="wss-stat-tile">
              <div class="wss-tile-label t-micro">${esc(
                lang === "zh" ? "活跃矩阵账号" : "Active Matrix Accounts"
              )}</div>
              <div class="wss-tile-val t-mono tnum">9/9</div>
              <div class="wss-tile-sub t-micro">${esc(
                lang === "zh" ? "独立身份与真机状态正常" : "Isolated IDs & live iPhones healthy"
              )}</div>
            </div>

            <div class="wss-stat-tile">
              <div class="wss-tile-label t-micro">${esc(
                lang === "zh" ? "运行中营销计划" : "Running Campaigns"
              )}</div>
              <div class="wss-tile-val t-mono tnum">4</div>
              <div class="wss-tile-sub t-micro">${esc(
                lang === "zh" ? "当前并发执行主题矩阵" : "Active themed matrix pipelines"
              )}</div>
            </div>

            <div class="wss-stat-tile">
              <div class="wss-tile-label t-micro">${esc(
                lang === "zh" ? "已审核待用成片" : "Approved Ready Cuts"
              )}</div>
              <div class="wss-tile-val t-mono tnum">24</div>
              <div class="wss-tile-sub t-micro">${esc(
                lang === "zh" ? "已完成 AI 质检入库" : "AI QA verified in locked vault"
              )}</div>
            </div>

            <div class="wss-stat-tile">
              <div class="wss-tile-label t-micro">${esc(
                lang === "zh" ? "已排期发布队列" : "Scheduled Queue"
              )}</div>
              <div class="wss-tile-val t-mono tnum">3</div>
              <div class="wss-tile-sub t-micro">${esc(
                lang === "zh" ? "当前团队原片日历队列" : "Original cuts queued on calendar"
              )}</div>
            </div>
          </div>

          <div class="wss-queue-tile">
            <div>
              <div class="wss-tile-kicker t-mono">PUBLISHING QUEUE</div>
              <div class="wss-queue-plat t-micro">Instagram</div>
              <div class="wss-queue-title">Studio journal · winter edition</div>
              <div class="wss-queue-meta t-mono">@studio · Dec 8, 9:00 AM</div>
            </div>
            <button type="button" class="wss-mint-cta t-micro" data-jump-tab="calendar">${esc(
              lang === "zh" ? "打开发布日历 ↗" : "Open Calendar ↗"
            )}</button>
          </div>
        </div>
      </div>

      <div class="wss-quick-strip">
        <button type="button" class="wss-quick-card" data-jump-tab="vault">
          <div class="wss-quick-title">${esc(
            lang === "zh" ? "3 条待人工审核" : "3 Cuts Awaiting Review"
          )}</div>
          <div class="wss-quick-sub t-micro">${esc(
            lang === "zh" ? "查看待发版本与配文 →" : "Inspect drafts & captions →"
          )}</div>
        </button>

        <button type="button" class="wss-quick-card" data-jump-tab="accounts">
          <div class="wss-quick-title">${esc(
            lang === "zh" ? "0 个账号异常处理" : "0 Account Anomalies"
          )}</div>
          <div class="wss-quick-sub t-micro">${esc(
            lang === "zh" ? "核查历史风控与在线状态 →" : "Audit risk guard & live status →"
          )}</div>
        </button>

        <button type="button" class="wss-quick-card" data-jump-tab="calendar">
          <div class="wss-quick-title">${esc(
            lang === "zh" ? "检查下一条发布队列" : "Inspect Next Publish Queue"
          )}</div>
          <div class="wss-quick-sub t-micro">${esc(
            lang === "zh" ? "审批、素材文件与账号校验 →" : "Verify assets & target handles →"
          )}</div>
        </button>
      </div>

      <div class="wss-bottom-split">
        <div class="wss-monitor-card">
          <div class="wss-monitor-head">
            <div>
              <div class="wss-card-title">Daily activity monitor</div>
              <div class="wss-card-sub t-micro">${esc(
                lang === "zh"
                  ? "内容创作、在线账号、关键行动与影响力走势"
                  : "Content creation, live accounts, key actions & reach trend"
              )}</div>
            </div>
            <div class="wss-range-toggle">
              <button type="button" class="wss-range-btn t-micro" data-range="7d" aria-pressed="${
                range === "7d" ? "true" : "false"
              }">Last 7 days</button>
              <button type="button" class="wss-range-btn t-micro" data-range="30d" aria-pressed="${
                range === "30d" ? "true" : "false"
              }">Last 30 days</button>
            </div>
          </div>

          <div class="wss-kpi-row">
            <div>
              <div class="wss-kpi-k t-micro">Content</div>
              <div class="wss-kpi-v t-mono tnum">${esc(series.kpis.content)}</div>
            </div>
            <div>
              <div class="wss-kpi-k t-micro">Accounts</div>
              <div class="wss-kpi-v t-mono tnum">${esc(series.kpis.accounts)}</div>
            </div>
            <div>
              <div class="wss-kpi-k t-micro">Key actions</div>
              <div class="wss-kpi-v t-mono tnum">${esc(series.kpis.actions)}</div>
            </div>
            <div>
              <div class="wss-kpi-k t-micro">Influence</div>
              <div class="wss-kpi-v t-mono tnum">${esc(series.kpis.influence)}</div>
            </div>
          </div>

          <div class="wss-bars-wrap">${barsHtml}</div>
        </div>

        <div class="wss-upnext-card">
          <div class="wss-upnext-head">
            <div>
              <div class="wss-card-title">Up next</div>
              <div class="wss-card-sub t-micro">Original Matrix planned publications</div>
            </div>
            <span class="wss-upnext-count t-micro t-mono">${esc(
              lang === "zh"
                ? `${filteredQueue.length} 条排期`
                : `${filteredQueue.length} queued`
            )}</span>
          </div>

          <div class="wss-upnext-list">
            ${
              filteredQueue.length > 0
                ? filteredQueue
                    .map(
                      (q) => `
                  <button type="button" class="wss-upnext-item" data-jump-tab="calendar">
                    <div class="wss-upnext-title">${esc(q.title[lang])}</div>
                    <div class="wss-upnext-meta t-micro t-mono">
                      <span>${esc(q.platform)} · ${esc(q.handle)}</span>
                      <span>${esc(q.date)}</span>
                    </div>
                  </button>
                `
                    )
                    .join("")
                : `<div class="wss-empty t-micro">${esc(
                    lang === "zh" ? "未找到匹配的排期账号" : "No matching queued handle"
                  )}</div>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderSubPanel(tab: Exclude<WsTab, "overview">): string {
    if (tab === "agent") {
      return `
        <div class="wss-sub-card">
          <div class="wss-sub-head">
            <div>
              <div class="wss-card-title">${esc(
                lang === "zh" ? "AI 营销助手 · 对标结构筛选日志" : "Marketing Agent · Hook Screening Log"
              )}</div>
              <div class="wss-card-sub t-micro">${esc(
                lang === "zh"
                  ? "自动过滤纯真人日记贴，提取爆款钩子生成原创成片"
                  : "Skips personal vlogs automatically and extracts winning viral hooks"
              )}</div>
            </div>
            <button type="button" class="wss-mint-cta t-micro" data-ws-console="agent">${esc(
              lang === "zh" ? "打开完整助手 ↗" : "Open Full Agent ↗"
            )}</button>
          </div>
          <div class="wss-sub-list">
            ${SCREENING_LOGS.map(
              (s) => `
              <div class="wss-sub-row">
                <div>
                  <div class="wss-upnext-title t-mono">${esc(s.date)} · ${esc(s.title)}</div>
                  <div class="wss-card-sub t-micro">${esc(tBi(s.reason, lang))}</div>
                </div>
                <span class="wss-pill-sq ${
                  s.verdict === "pass" ? "is-pass" : "is-skip"
                } t-mono t-micro">${esc(s.verdict.toUpperCase())}</span>
              </div>
            `
            ).join("")}
          </div>
        </div>
      `;
    }

    if (tab === "accounts") {
      const list = DIAGNOSTIC_DEVICES.filter(
        (d) =>
          !searchQuery ||
          d.handle.toLowerCase().includes(searchQuery) ||
          d.platform.toLowerCase().includes(searchQuery)
      );
      return `
        <div class="wss-sub-card">
          <div class="wss-sub-head">
            <div>
              <div class="wss-card-title">${esc(
                lang === "zh" ? "矩阵账号与一机一号状态台账 (9/9 在线)" : "Matrix Account & Hardware Ledger (9/9 Live)"
              )}</div>
              <div class="wss-card-sub t-micro">${esc(
                lang === "zh" ? "凭据仅本工作区可见 · 异常自动暂停已启用" : "Workspace-private credentials · Anomaly auto-pause armed"
              )}</div>
            </div>
            <button type="button" class="wss-mint-cta t-micro" data-ws-console="devices">${esc(
              lang === "zh" ? "查看实时屏幕 ↗" : "Live Screen Grid ↗"
            )}</button>
          </div>
          <div class="wss-sub-list">
            ${list
              .map(
                (d) => `
              <div class="wss-sub-row">
                <div>
                  <div class="wss-upnext-title t-mono">${esc(d.handle)} <span style="color:#0D6E5B;">[${esc(d.platform)}]</span></div>
                  <div class="wss-card-sub t-micro t-mono">${esc(d.slot)} · ${esc(tBi(d.niche, lang))} · ${esc(d.views)}</div>
                </div>
                <span class="wss-pill-sq is-pass t-mono t-micro">${esc(tBi(d.status, lang))}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (tab === "templates") {
      return `
        <div class="wss-sub-card">
          <div class="wss-sub-head">
            <div>
              <div class="wss-card-title">${esc(
                lang === "zh" ? "12 类商品短视频模板中心" : "12 Built-In Product Video Templates"
              )}</div>
              <div class="wss-card-sub t-micro">${esc(
                lang === "zh" ? "替换产品素材与英文卖点即可一键批量渲染原创成片" : "Drop product assets & angles to batch-render original cuts"
              )}</div>
            </div>
          </div>
          <div class="wss-tpl-grid">
            ${TEMPLATE_PACKS.map(
              (tp, idx) => `
              <div class="wss-tpl-item">
                <div class="t-mono t-micro" style="color:#0D6E5B;font-weight:700;">TPL-0${idx + 1} · ${esc(tp.cat)}</div>
                <div class="wss-upnext-title" style="margin-top:6px;">${esc(tp.name[lang])}</div>
                <div class="wss-card-sub t-micro t-mono" style="margin-top:8px;">${esc(
                  lang === "zh" ? `已生成 ${tp.uses} 条成片` : `${tp.uses} cuts rendered`
                )}</div>
              </div>
            `
            ).join("")}
          </div>
        </div>
      `;
    }

    if (tab === "calendar") {
      return `
        <div class="wss-sub-card">
          <div class="wss-sub-head">
            <div>
              <div class="wss-card-title">${esc(
                lang === "zh" ? "跨平台发布日历队列" : "Cross-Platform Publishing Calendar"
              )}</div>
              <div class="wss-card-sub t-micro">${esc(
                lang === "zh" ? "严格按项目-账号-日期映射素材，自动发后查链" : "Locked per Project-Account-Date with post-live verification"
              )}</div>
            </div>
            <button type="button" class="wss-mint-cta t-micro" data-ws-console="calendar">${esc(
              lang === "zh" ? "进入排期台 ↗" : "Full Calendar ↗"
            )}</button>
          </div>
          <div class="wss-sub-list">
            ${CALENDAR_ITEMS.map(
              (c) => `
              <div class="wss-sub-row">
                <div>
                  <div class="wss-upnext-title">${esc(tBi(c.title, lang))}</div>
                  <div class="wss-card-sub t-micro t-mono">${esc(tBi(c.day, lang))} ${esc(c.time)} · ${esc(c.platform)} · ${esc(c.account)}</div>
                </div>
                <span class="wss-pill-sq is-pass t-mono t-micro">${esc(tBi(c.stateLabel, lang))}</span>
              </div>
            `
            ).join("")}
          </div>
        </div>
      `;
    }

    if (tab === "vault") {
      return `
        <div class="wss-sub-card">
          <div class="wss-sub-head">
            <div>
              <div class="wss-card-title">${esc(
                lang === "zh" ? "隔离素材库 (项目 - 账号 - 日期)" : "Isolated Media Vault (Project-Account-Date)"
              )}</div>
              <div class="wss-card-sub t-micro">${esc(
                lang === "zh" ? "24 条已完成 AI 质检入库，彻底杜绝多号混发同片" : "24 QA-verified originals locked against cross-account duplication"
              )}</div>
            </div>
          </div>
          <div class="wss-sub-list">
            ${MEDIA_ASSETS.map(
              (m) => `
              <div class="wss-sub-row">
                <div>
                  <div class="wss-upnext-title t-mono">${esc(m.file)}</div>
                  <div class="wss-card-sub t-micro">${esc(m.account)} · ${esc(m.date)} · ${esc(tBi(m.tag, lang))}</div>
                </div>
                <span class="wss-pill-sq is-pass t-mono t-micro">${esc(tBi(m.status, lang))}</span>
              </div>
            `
            ).join("")}
          </div>
        </div>
      `;
    }

    // analytics
    return `
      <div class="wss-sub-card">
        <div class="wss-sub-head">
          <div>
            <div class="wss-card-title">${esc(
              lang === "zh" ? "自然语言暖号与增长复盘" : "Warmup Audit & Growth Analytics"
            )}</div>
            <div class="wss-card-sub t-micro">${esc(
              lang === "zh" ? "近 7 天累计 1.62M 曝光 · 107 次自动化关键动作零封号" : "1.62M 7-day reach · 107 automated actions with 0 bans"
            )}</div>
          </div>
          <button type="button" class="wss-mint-cta t-micro" data-ws-console="automation">${esc(
            lang === "zh" ? "查看执行日志 ↗" : "Full Audit Logs ↗"
          )}</button>
        </div>
        <div class="wss-sub-list">
          ${AUTOMATION_LOGS.map(
            (a) => `
            <div class="wss-sub-row">
              <div>
                <div class="wss-upnext-title t-mono">${esc(a.time)} · ${esc(a.account)} (${esc(a.duration)})</div>
                <div class="wss-card-sub t-micro">${esc(tBi(a.task, lang))}</div>
              </div>
              <span class="wss-pill-sq is-pass t-mono t-micro">${esc(tBi(a.status, lang))}</span>
            </div>
          `
          ).join("")}
        </div>
      </div>
    `;
  }

  function renderActiveView() {
    const currentNav = NAV_LIST.find((n) => n.id === activeTab)!;
    bcCurrent.textContent = currentNav.label[lang];

    navBtns.forEach((b) => {
      b.setAttribute("aria-current", b.dataset.wsTab === activeTab ? "page" : "false");
    });

    contentEl.innerHTML =
      activeTab === "overview" ? renderOverview() : renderSubPanel(activeTab);

    // Wire in-content buttons
    contentEl
      .querySelectorAll<HTMLButtonElement>("[data-jump-tab]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.jumpTab as WsTab | undefined;
          if (target) {
            activeTab = target;
            renderActiveView();
          }
        });
      });

    contentEl
      .querySelectorAll<HTMLButtonElement>("[data-range]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const r = btn.dataset.range as "7d" | "30d" | undefined;
          if (r && r !== range) {
            range = r;
            renderActiveView();
          }
        });
      });

    contentEl
      .querySelectorAll<HTMLButtonElement>("[data-ws-console]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const tab = btn.dataset.wsConsole as
            | "agent"
            | "calendar"
            | "automation"
            | "devices";
          ctx.setConsoleTab(tab);
          ctx.navigate("#/console");
        });
      });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.wsTab as WsTab | undefined;
      if (target) {
        activeTab = target;
        renderActiveView();
      }
    });
  });

  container
    .querySelectorAll<HTMLButtonElement>(".wss-foot-link[data-ws-console]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.wsConsole as
          | "agent"
          | "calendar"
          | "automation"
          | "devices";
        ctx.setConsoleTab(tab);
        ctx.navigate("#/console");
      });
    });

  fullConsoleBtn.addEventListener("click", () => {
    ctx.setConsoleTab("agent");
    ctx.navigate("#/console");
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderActiveView();
  });

  renderActiveView();

  // Keep subtle tokens reference clean
  void TOKENS;
}
