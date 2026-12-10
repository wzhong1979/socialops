import { TOKENS, type Lang } from "./data";
import type { AppContext } from "./homeView";
import { esc } from "./pixelEngine";

function renderPixelGridIcon(
  grid: string[],
  colorMap: Record<string, string>,
  size = 20,
  bg?: string
): string {
  const h = grid.length;
  const w = grid[0].length;
  const rects: string[] = [];
  if (bg) {
    rects.push(`<rect x="0" y="0" width="${w}" height="${h}" fill="${bg}"/>`);
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ch = grid[y][x];
      const fill = colorMap[ch];
      if (fill) {
        rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`);
      }
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true" class="pproof-px-svg">${rects.join("")}</svg>`;
}

// 10x10 Pixel Header Icons (Eye, Users, Trend, Globe)
const ICON_EYE = [
  "..........",
  "...####...",
  ".##....##.",
  "#..####..#",
  "#.#.##.#.#",
  "#..####..#",
  ".##....##.",
  "...####...",
  "..........",
  "..........",
];

const ICON_USERS = [
  "..##..##..",
  "..##..##..",
  "..........",
  ".####.###.",
  "#....#...#",
  "#....#...#",
  "..........",
  "..........",
  "..........",
  "..........",
];

const ICON_TREND = [
  "......####",
  "........##",
  ".......#.#",
  "......#..#",
  "....##....",
  "..##......",
  ".#........",
  "#.........",
  "..........",
  "..........",
];

const ICON_GLOBE = [
  "..######..",
  ".#..##..#.",
  "#.#.##.#.#",
  "##########",
  "#.#.##.#.#",
  "##########",
  ".#..##..#.",
  "..######..",
  "..........",
  "..........",
];

// 12x12 Bespoke Pixel Brand Marks matching Image 1
const BRAND_ALIBABA = [
  "OOOOOOOOOOOO",
  "OOOOOOOOOOOO",
  "OOOWWWWWOOOO",
  "OOWOOOOOWOOO",
  "OOOOOWWWWOOO",
  "OOWWWOOOWOOO",
  "OOWOOWOOWWOO",
  "OOWWWOWOWWOO",
  "OOWOOOOOWOOO",
  "OOOWWWWWOOOO",
  "OOOOOOOOOOOO",
  "OOOOOOOOOOOO",
];

const BRAND_PIXVERSE = [
  "DDDDDDDDDDDD",
  "DDDBBDDDDDDD",
  "DDDBBPPDDDDD",
  "DDDBBPPPPDDD",
  "DDDBBPPPCCDD",
  "DDDBBPPCCCDD",
  "DDDBBPPCCDDD",
  "DDDBBPPPDDDD",
  "DDDBBPPDDDDD",
  "DDDBBDDDDDDD",
  "DDDDDDDDDDDD",
  "DDDDDDDDDDDD",
];

const BRAND_DECORLIFE = [
  "BBBBBBBBBBBB",
  "BBBBWWWWBBBB",
  "BBBWWBBWWBBB",
  "BBWWBBBBWWBB",
  "BWWBBBBBBWWB",
  "BWWWWWWWWWWB",
  "BBWBBBBBBWBB",
  "BBWBBWWBBWBB",
  "BBWBBWWBBWBB",
  "BBWWWWWWWWBB",
  "BBBBBBBBBBBB",
  "BBBBBBBBBBBB",
];

const BRAND_LIFEFRIEND = [
  "GGGGGGGGGGGG",
  "GGGWWWWWWGGG",
  "GGWWGGGGWWGG",
  "GWWGGWWGGWWG",
  "GWWGGWWGGWWG",
  "GWWWWWWWWWWG",
  "GWWGGWWGGWWG",
  "GWWGGWWGGWWG",
  "GGWWGGGGWWGG",
  "GGGWWWWWWGGG",
  "GGGGGGGGGGGG",
  "GGGGGGGGGGGG",
];

const BRAND_GUYIN = [
  "DDDDDDDDDDDD",
  "DDDDDTTDDDDD",
  "DDDDDTTDDDDD",
  "DDTTDTTDDDDD",
  "DDTTDTTDTTDD",
  "DDTTDTTDTTDD",
  "DDTTDTTDTTDD",
  "DDTTDTTDTTDD",
  "DDDDDTTDTTDD",
  "DDDDDTTDDDDD",
  "DDDDDDDDDDDD",
  "DDDDDDDDDDDD",
];

interface ProofClientCard {
  caseId: string;
  name: string;
  logoSvg: string;
  stat: { zh: string; en: string };
  statSub: { zh: string; en: string };
  footerLeft: { zh: string; en: string };
  footerRight: { zh: string; en: string };
  bars: number; // 1..8 pixel progress meter
  accent: string;
}

const PROOF_CLIENTS: ProofClientCard[] = [
  {
    caseId: "alibaba-icbu",
    name: "Alibaba.com",
    logoSvg: renderPixelGridIcon(
      BRAND_ALIBABA,
      { O: "#FF6A00", W: "#FFFFFF" },
      34
    ),
    stat: { zh: "1,625万+", en: "16.25M+" },
    statSub: { zh: "60天自然播放量", en: "60-day organic views" },
    footerLeft: { zh: "TikTok 矩阵", en: "TikTok Matrix" },
    footerRight: { zh: "23个号", en: "23 Accts" },
    bars: 8,
    accent: "#22C98A",
  },
  {
    caseId: "pixverse-coldstart",
    name: "PixVerse",
    logoSvg: renderPixelGridIcon(
      BRAND_PIXVERSE,
      { D: "#1A1429", B: "#8B5CF6", P: "#D873B3", C: "#FF7B54" },
      34
    ),
    stat: { zh: "1.5万+", en: "15K+" },
    statSub: { zh: "冷启测试播放量", en: "Cold-start test views" },
    footerLeft: { zh: "TikTok 矩阵", en: "TikTok Matrix" },
    footerRight: { zh: "27个号", en: "27 Accts" },
    bars: 6,
    accent: "#22C98A",
  },
  {
    caseId: "decorlife-app",
    name: "DecorLife",
    logoSvg: renderPixelGridIcon(
      BRAND_DECORLIFE,
      { B: "#2370E8", W: "#FFFFFF" },
      34
    ),
    stat: { zh: "5.3%", en: "5.3%" },
    statSub: { zh: "平均互动率 · 288条", en: "Avg engagement · 288 posts" },
    footerLeft: { zh: "TikTok 矩阵", en: "TikTok Matrix" },
    footerRight: { zh: "7个号", en: "7 Accts" },
    bars: 7,
    accent: "#22C98A",
  },
  {
    caseId: "lifefriend-health",
    name: "LIFEFRIEND",
    logoSvg: renderPixelGridIcon(
      BRAND_LIFEFRIEND,
      { G: "#16A36E", W: "#FFFFFF" },
      34
    ),
    stat: { zh: "263条", en: "263 Videos" },
    statSub: { zh: "AI数字人成片", en: "AI avatar cuts (0 shoots)" },
    footerLeft: { zh: "人设账号", en: "Persona Accts" },
    footerRight: { zh: "4个号", en: "4 Accts" },
    bars: 7,
    accent: "#22C98A",
  },
  {
    caseId: "guyin-matrix",
    name: "谷音 Guyin",
    logoSvg: renderPixelGridIcon(
      BRAND_GUYIN,
      { D: "#0D2436", T: "#38BDF8" },
      34
    ),
    stat: { zh: "556条", en: "556 Posts" },
    statSub: { zh: "跨平台分发作品", en: "Cross-platform uploads" },
    footerLeft: { zh: "实机矩阵", en: "iPhone Fleet" },
    footerRight: { zh: "33台真机", en: "33 iPhones" },
    bars: 8,
    accent: "#22C98A",
  },
];

export function initPixelProofMetrics(container: HTMLElement, ctx: AppContext) {
  const lang: Lang = ctx.getLang();

  const eyeSvg = renderPixelGridIcon(ICON_EYE, { "#": "#22C98A" }, 16);
  const usersSvg = renderPixelGridIcon(ICON_USERS, { "#": "#60A5FA" }, 16);
  const trendSvg = renderPixelGridIcon(ICON_TREND, { "#": "#A98BF7" }, 16);
  const globeSvg = renderPixelGridIcon(ICON_GLOBE, { "#": "#38BDF8" }, 16);

  container.innerHTML = `
    <div class="pproof-shell">
      <div class="pproof-top-grid">
        <div class="pproof-metric-cell pproof-metric-featured">
          <div class="pproof-dither-bg" aria-hidden="true"></div>
          <div class="pproof-metric-head t-micro">
            ${eyeSvg}
            <span>${esc(
              lang === "zh" ? "全平台用户总播放" : "Total Platform Views"
            )}</span>
          </div>
          <div class="pproof-big-views t-mono tnum" id="pproof-live-views">15,028,530,742+</div>
          <p class="pproof-metric-sub t-micro">${esc(
            lang === "zh"
              ? "累计约 150 亿+ 自然观看与分发曝光"
              : "~15B+ organic views & matrix impressions"
          )}</p>
        </div>

        <div class="pproof-metric-cell">
          <div class="pproof-metric-head t-micro">
            ${usersSvg}
            <span>${esc(lang === "zh" ? "矩阵规模" : "Matrix Scale")}</span>
          </div>
          <div class="pproof-metric-val t-mono tnum">5,000+</div>
          <p class="pproof-metric-sub t-micro">${esc(
            lang === "zh" ? "活跃营销矩阵账号" : "Active managed accounts"
          )}</p>
        </div>

        <div class="pproof-metric-cell">
          <div class="pproof-metric-head t-micro">
            ${trendSvg}
            <span>${esc(lang === "zh" ? "受众沉淀" : "Audience Reach")}</span>
          </div>
          <div class="pproof-metric-val t-mono tnum">100M+</div>
          <p class="pproof-metric-sub t-micro">${esc(
            lang === "zh" ? "累计产生用户关注" : "Cumulative followers gained"
          )}</p>
        </div>

        <div class="pproof-metric-cell">
          <div class="pproof-metric-head t-micro">
            ${globeSvg}
            <span>${esc(lang === "zh" ? "全域渠道" : "Global Channels")}</span>
          </div>
          <div class="pproof-metric-val">${esc(
            lang === "zh" ? "7大平台" : "7 Platforms"
          )}</div>
          <p class="pproof-metric-sub t-micro t-mono">TK · IG · X · YT · FB · Reddit · Threads</p>
        </div>
      </div>

      <div class="pproof-clients-panel">
        <div class="pproof-clients-bar">
          <div class="pproof-clients-title t-small">
            <span class="pproof-px-dot" aria-hidden="true"></span>
            <span>${esc(
              lang === "zh"
                ? "头部出海与 AI 客户矩阵实证"
                : "Verified Global DTC & AI Client Deployments"
            )}</span>
          </div>
          <a class="btn-text u-anim t-micro pproof-all-link" href="#/cases">${esc(
            lang === "zh"
              ? "查看全部 10 组实测案例 ↗"
              : "View All 10 Verified Cases ↗"
          )}</a>
        </div>

        <div class="pproof-clients-grid">
          ${PROOF_CLIENTS.map((c) => {
            const meter = Array.from({ length: 8 }, (_, idx) => {
              const lit = idx < c.bars;
              return `<span class="pproof-meter-px" style="background:${
                lit ? (idx >= 6 ? TOKENS.sodium : c.accent) : "#222222"
              }"></span>`;
            }).join("");
            return `
            <a class="pproof-client-card" href="#/cases/${esc(c.caseId)}">
              <div class="pproof-brand-row">
                <span class="pproof-brand-icon">${c.logoSvg}</span>
                <span class="pproof-brand-name">${esc(c.name)}</span>
              </div>
              <div class="pproof-client-stat t-mono tnum">${esc(c.stat[lang])}</div>
              <p class="pproof-client-sub t-micro">${esc(c.statSub[lang])}</p>
              <div class="pproof-meter-row" aria-hidden="true">${meter}</div>
              <div class="pproof-client-foot t-micro">
                <span class="pproof-foot-left">${esc(c.footerLeft[lang])}</span>
                <span class="pproof-foot-right t-mono">${esc(c.footerRight[lang])}</span>
              </div>
            </a>
          `;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  // Live stepped pixel ticking counter starting at 15,028,530,742+
  const viewsEl = container.querySelector<HTMLElement>("#pproof-live-views");
  let count = 15_028_530_742;
  let timer = 0;

  const formatViews = (n: number) => `${n.toLocaleString("en-US")}+`;

  const startTick = () => {
    window.clearInterval(timer);
    if (!ctx.isMotionOn() || !viewsEl) return;
    timer = window.setInterval(() => {
      if (document.hidden) return;
      count += 19 + Math.floor(Math.random() * 29);
      viewsEl.textContent = formatViews(count);
    }, 420);
  };

  startTick();
  const onMotion = () => startTick();
  window.addEventListener("matrix:motionchange", onMotion);

  ctx.addCleanup(() => {
    window.clearInterval(timer);
    window.removeEventListener("matrix:motionchange", onMotion);
  });
}
