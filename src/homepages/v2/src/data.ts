export type Lang = "zh" | "en";
export type TrackId = "ai" | "calendar" | "warmup" | "devices";

export interface BiText {
  zh: string;
  en: string;
}

export interface TrackItem {
  id: TrackId;
  label: BiText;
  desc: BiText;
  stat: BiText;
  consoleTab: "agent" | "calendar" | "automation" | "devices";
  colA: string;
  colB: string;
  band: string;
  chipBg: string;
  chipFg: string;
  weaveType: "plus" | "cross" | "basket" | "tartan";
}

export interface StageStep {
  id: string;
  code: string;
  stageId: string;
  track: TrackId;
  title: BiText;
  subtitle: BiText;
  moduleTag: BiText;
  consoleTab: "agent" | "calendar" | "automation" | "devices";
}

export interface LifecycleStage {
  id: string;
  num: string;
  title: BiText;
  sub: BiText;
  ctaLabel: BiText;
  ctaHref: string;
}

export interface PlatformItem {
  id: string;
  name: string;
  shortName: string;
  role: BiText;
  track: TrackId;
  accent: string;
  headlineStat: BiText;
  summary: BiText;
  autoAction: BiText;
  humanAction: BiText;
  realHandle: string;
  capabilities: BiText[];
}

export interface ClientCase {
  id: string;
  client: BiText;
  category: "crossborder" | "ai-app" | "brand" | "multi";
  categoryLabel: BiText;
  platforms: string;
  accountCount: number;
  accountCountLabel: BiText;
  track: TrackId;
  primaryMetric: BiText;
  headline: BiText;
  summary: BiText;
  handles: { handle: string; role: BiText; stat: BiText }[];
  workflow: BiText[];
  diagnosticNote: BiText;
  palette: [string, string, string, string];
  emblemType:
    | "grid-bars"
    | "phone-rack"
    | "villa-arch"
    | "swarm-99"
    | "health-cross"
    | "orbit-spark"
    | "film-frame"
    | "wheel-gear"
    | "hub-six"
    | "chat-wave";
}

export interface PricingTier {
  id: string;
  name: BiText;
  tagline: BiText;
  price: BiText;
  period: BiText;
  limit: BiText;
  nodes: number;
  popular?: boolean;
  color: string;
  features: BiText[];
}

export interface FaqItem {
  id: string;
  q: BiText;
  a: BiText;
}

export const TOKENS = {
  sodium: "#F3ACF0",
  ink: "#0A0A0A",
  paper: "#FFFFFF",
  blue: "#2370E8",
  pink: "#D873B3",
  green: "#2BA676",
  lavender: "#A98BF7",
  coral: "#FF5A5A",
  mint: "#22C98A",
  amber: "#F5B700",
  vermilion: "#FF5A36",
} as const;

export const TRACK_COLORS = [
  TOKENS.blue,
  TOKENS.pink,
  TOKENS.lavender,
  TOKENS.green,
] as const;

export const TRAIL_COLORS = [
  TOKENS.blue,
  TOKENS.pink,
  TOKENS.green,
  TOKENS.lavender,
  TOKENS.coral,
  TOKENS.mint,
] as const;

export const BADGE_PALETTE = [
  { id: "0", name: "Ink", hex: TOKENS.ink },
  { id: "1", name: "Paper", hex: TOKENS.paper },
  { id: "2", name: "Sodium", hex: TOKENS.sodium },
  { id: "3", name: "Blue", hex: TOKENS.blue },
  { id: "4", name: "Pink", hex: TOKENS.pink },
  { id: "5", name: "Green", hex: TOKENS.green },
  { id: "6", name: "Lavender", hex: TOKENS.lavender },
  { id: "7", name: "Coral", hex: TOKENS.coral },
  { id: "8", name: "Mint", hex: TOKENS.mint },
] as const;

// 7x9 Regular Bitmap Font (A-Z, 0-9, punctuation)
export const GLYPHS: Record<string, string[]> = {
  "0": [".#####.", "#.....#", "#....##", "#...#.#", "#..#..#", "#.#...#", "##....#", "#.....#", ".#####."],
  "1": ["...#...", "..##...", ".#.#...", "...#...", "...#...", "...#...", "...#...", "...#...", ".#####."],
  "2": [".#####.", "#.....#", "......#", ".....#.", "...##..", "..#....", ".#.....", "#......", "#######"],
  "3": [".#####.", "#.....#", "......#", "......#", "..####.", "......#", "......#", "#.....#", ".#####."],
  "4": ["....##.", "...#.#.", "..#..#.", ".#...#.", "#....#.", "#######", ".....#.", ".....#.", ".....#."],
  "5": ["#######", "#......", "#......", "######.", "......#", "......#", "......#", "#.....#", ".#####."],
  "6": ["..####.", ".#.....", "#......", "#......", "######.", "#.....#", "#.....#", "#.....#", ".#####."],
  "7": ["#######", "......#", ".....#.", "....#..", "...#...", "...#...", "..#....", "..#....", "..#...."],
  "8": [".#####.", "#.....#", "#.....#", "#.....#", ".#####.", "#.....#", "#.....#", "#.....#", ".#####."],
  "9": [".#####.", "#.....#", "#.....#", "#.....#", ".######", "......#", "......#", ".....#.", ".####.."],
  "/": ["....##", "....#.", "....#.", "...#..", "...#..", "..#...", "..#...", ".#....", "##...."],
  "-": [".....", ".....", ".....", ".....", "#####", ".....", ".....", ".....", "....."],
  "+": [".....", ".....", "..#..", "..#..", "#####", "..#..", "..#..", ".....", "....."],
  ":": [".", ".", "#", ".", ".", ".", "#", ".", "."],
  ".": [".", ".", ".", ".", ".", ".", ".", ".", "#"],
  ",": [".", ".", ".", ".", ".", ".", ".", "#", "#"],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
  A: ["..###..", ".#...#.", "#.....#", "#.....#", "#.....#", "#######", "#.....#", "#.....#", "#.....#"],
  B: ["######.", "#.....#", "#.....#", "#.....#", "######.", "#.....#", "#.....#", "#.....#", "######."],
  C: [".#####.", "#.....#", "#......", "#......", "#......", "#......", "#......", "#.....#", ".#####."],
  D: ["#####..", "#....#.", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#....#.", "#####.."],
  E: ["#######", "#......", "#......", "#......", "######.", "#......", "#......", "#......", "#######"],
  F: ["#######", "#......", "#......", "#......", "######.", "#......", "#......", "#......", "#......"],
  G: [".#####.", "#.....#", "#......", "#......", "#..####", "#.....#", "#.....#", "#.....#", ".#####."],
  H: ["#.....#", "#.....#", "#.....#", "#.....#", "#######", "#.....#", "#.....#", "#.....#", "#.....#"],
  I: [".#####.", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", ".#####."],
  J: ["..#####", ".....#.", ".....#.", ".....#.", ".....#.", ".....#.", "#....#.", "#....#.", ".####.."],
  K: ["#.....#", "#....#.", "#...#..", "#..#...", "###....", "#..#...", "#...#..", "#....#.", "#.....#"],
  L: ["#......", "#......", "#......", "#......", "#......", "#......", "#......", "#......", "#######"],
  M: ["#.....#", "##...##", "#.#.#.#", "#..#..#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#"],
  N: ["#.....#", "##....#", "#.#...#", "#..#..#", "#...#.#", "#....##", "#.....#", "#.....#", "#.....#"],
  O: [".#####.", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#####."],
  P: ["######.", "#.....#", "#.....#", "#.....#", "######.", "#......", "#......", "#......", "#......"],
  Q: [".#####.", "#.....#", "#.....#", "#.....#", "#.....#", "#..#..#", "#...#.#", "#....#.", ".####.#"],
  R: ["######.", "#.....#", "#.....#", "#.....#", "######.", "#...#..", "#....#.", "#.....#", "#.....#"],
  S: [".#####.", "#.....#", "#......", "#......", ".#####.", "......#", "......#", "#.....#", ".#####."],
  T: ["#######", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#..."],
  U: ["#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#####."],
  V: ["#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#...#.", ".#...#.", "..#.#..", "...#..."],
  W: ["#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#..#..#", "#.#.#.#", "##...##", "#.....#"],
  X: ["#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#...", "..#.#..", ".#...#.", "#.....#"],
  Y: ["#.....#", "#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#...", "...#...", "...#..."],
  Z: ["#######", "......#", ".....#.", "....#..", "...#...", "..#....", ".#.....", "#......", "#######"],
};

// 7x9 Bold Bitmap Font for Hero, Stats & Live Views Ticker
export const GLYPHS_BOLD: Record<string, string[]> = {
  "0": [".#####.", "#######", "##...##", "##..###", "##.#.##", "###..##", "##...##", "#######", ".#####."],
  "1": ["...##..", "..###..", ".####..", "...##..", "...##..", "...##..", "...##..", "#######", "#######"],
  "2": [".#####.", "#######", "##...##", "....###", "..####.", ".###...", "##.....", "#######", "#######"],
  "3": [".#####.", "#######", ".....##", "..####.", "..####.", ".....##", "##...##", "#######", ".#####."],
  "4": ["....##.", "...###.", "..####.", ".##.##.", "##..##.", "#######", "#######", "....##.", "....##."],
  "5": ["#######", "#######", "##.....", "######.", "#######", ".....##", "##...##", "#######", ".#####."],
  "6": ["..####.", ".######", "##.....", "######.", "#######", "##...##", "##...##", "#######", ".#####."],
  "7": ["#######", "#######", ".....##", "....##.", "...##..", "..##...", "..##...", "..##...", "..##..."],
  "8": [".#####.", "#######", "##...##", ".#####.", ".#####.", "##...##", "##...##", "#######", ".#####."],
  "9": [".#####.", "#######", "##...##", "##...##", "#######", ".######", ".....##", "######.", ".#####."],
  "/": ["....##", "....##", "...##.", "...##.", "..##..", "..##..", ".##...", "##....", "##...."],
  "-": [".....", ".....", ".....", "#####", "#####", ".....", ".....", ".....", "....."],
  "+": [".....", "..##.", "..##.", "#####", "#####", "..##.", "..##.", ".....", "....."],
  ":": [".", ".", "#", "#", ".", ".", "#", "#", "."],
  ".": [".", ".", ".", ".", ".", ".", ".", "#", "#"],
  ",": [".", ".", ".", ".", ".", ".", "#", "#", "#"],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
  A: ["..###..", ".#####.", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##"],
  B: ["######.", "#######", "##...##", "######.", "######.", "##...##", "##...##", "#######", "######."],
  C: [".#####.", "#######", "##.....", "##.....", "##.....", "##.....", "##.....", "#######", ".#####."],
  D: ["#####..", "######.", "##...##", "##...##", "##...##", "##...##", "##...##", "######.", "#####.."],
  E: ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "#######", "#######"],
  F: ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "##.....", "##....."],
  G: [".#####.", "#######", "##.....", "##.....", "##.####", "##...##", "##...##", "#######", ".#####."],
  H: ["##...##", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##", "##...##"],
  I: [".#####.", ".#####.", "..###..", "..###..", "..###..", "..###..", "..###..", ".#####.", ".#####."],
  K: ["##...##", "##..##.", "##.##..", "####...", "####...", "##.##..", "##..##.", "##...##", "##...##"],
  L: ["##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "#######", "#######"],
  M: ["##...##", "###.###", "#######", "##.#.##", "##...##", "##...##", "##...##", "##...##", "##...##"],
  N: ["##...##", "###..##", "####.##", "##.####", "##..###", "##...##", "##...##", "##...##", "##...##"],
  O: [".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
  P: ["######.", "#######", "##...##", "##...##", "#######", "######.", "##.....", "##.....", "##....."],
  R: ["######.", "#######", "##...##", "##...##", "#######", "##.##..", "##..##.", "##...##", "##...##"],
  S: [".#####.", "#######", "##.....", ".#####.", "..#####", ".....##", "##...##", "#######", ".#####."],
  T: ["#######", "#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
  U: ["##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
  V: ["##...##", "##...##", "##...##", "##...##", "##...##", ".##.##.", ".##.##.", "..###..", "...#..."],
  W: ["##...##", "##...##", "##...##", "##...##", "##.#.##", "#######", "#######", "###.###", "##...##"],
  X: ["##...##", "##...##", ".##.##.", "..###..", "..###..", "..###..", ".##.##.", "##...##", "##...##"],
  Y: ["##...##", "##...##", ".##.##.", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
  Z: ["#######", "#######", "....##.", "...##..", "..##...", ".##....", "##.....", "#######", "#######"],
};

export const NAV_ITEMS = [
  { href: "#/v2", label: { zh: "首页二", en: "Home V2" } },
  { href: "#/platforms", label: { zh: "平台", en: "Platforms" } },
  { href: "#/console", label: { zh: "控制台", en: "Console" } },
  { href: "#/cases", label: { zh: "案例", en: "Cases" } },
  { href: "#/pricing", label: { zh: "方案", en: "Plans" } },
  { href: "#/badge", label: { zh: "徽标", en: "Badge" } },
];

export const HERO_CYCLES = [
  {
    desktop: "GROWTH MATRIX",
    mobile: ["GROWTH", "MATRIX"],
    caption: {
      zh: "(01/03 · GROWTH MATRIX — 多平台社媒增长矩阵操作系统 · 点击或悬停粒子交互)",
      en: "(01/03 · GROWTH MATRIX — Multi-Platform Social Growth Matrix OS · Click or hover)",
    },
  },
  {
    desktop: "15B+",
    mobile: ["15", "B+"],
    caption: {
      zh: "(02/03 · 全平台累计自然播放 150 亿+ 持续攀升 · 点击切换核心指标)",
      en: "(02/03 · ~15B+ Organic Platform Views & Rising · Click to cycle)",
    },
  },
  {
    desktop: "5000+",
    mobile: ["50", "00+"],
    caption: {
      zh: "(03/03 · 7 大海外平台 · 5,000+ 托管矩阵账号协同并发)",
      en: "(03/03 · 7 Global Platforms · 5,000+ Managed Accounts Running in Sync)",
    },
  },
];

export const TRACKS: TrackItem[] = [
  {
    id: "ai",
    label: { zh: "AI 结构创作", en: "AI Structure" },
    desc: {
      zh: "拆解对标爆款题材与钩子结构生成全新视频、英文配文与数字人口播，绝非二次剪辑。",
      en: "Extract viral hooks and pacing from benchmarks to generate fresh videos, captions and AI avatars — never re-edited clips.",
    },
    stat: { zh: "12 类内置模板", en: "12 template packs" },
    consoleTab: "agent",
    colA: "#F3ACF0",
    colB: "#FF5A36",
    band: "#F3ACF0",
    chipBg: "#D873B3",
    chipFg: "#0A0A0A",
    weaveType: "plus",
  },
  {
    id: "calendar",
    label: { zh: "隔离排期发布", en: "Calendar Sync" },
    desc: {
      zh: "素材按「项目 - 账号 - 日期」隔离归档防串号，进月/周日历定时直发并自动维护置顶链接。",
      en: "Assets locked per project-account-date to prevent cross-posting, auto-published on calendar with post-live link checks.",
    },
    stat: { zh: "7 大海外平台", en: "7 global platforms" },
    consoleTab: "calendar",
    colA: "#18B47E",
    colB: "#2370E8",
    band: "#18B47E",
    chipBg: "#2BA676",
    chipFg: "#0A0A0A",
    weaveType: "cross",
  },
  {
    id: "warmup",
    label: { zh: "自然语言暖号", en: "Smart Warmup" },
    desc: {
      zh: "用文字下发浏览、搜索、关注与温和讨论任务，精确留痕秒级耗时，异常风控即时自动暂停。",
      en: "Dispatch browse, search, follow and comment cadences in plain language with second-level logs and instant risk auto-pause.",
    },
    stat: { zh: "302+ 周闭环任务", en: "302+ weekly tasks" },
    consoleTab: "automation",
    colA: "#F5B700",
    colB: "#FF5A36",
    band: "#F5B700",
    chipBg: "#F5B700",
    chipFg: "#0A0A0A",
    weaveType: "basket",
  },
  {
    id: "devices",
    label: { zh: "实体设备诊断", en: "Device Grid" },
    desc: {
      zh: "支持一机一号物理 iPhone 集群托管，后台实时巡检每块手机屏幕并按账号复盘播放与互动率。",
      en: "1-to-1 physical iPhone clusters with live screen diagnostics in the console and per-account views & engagement analytics.",
    },
    stat: { zh: "33 台实测在线", en: "33 live iPhones" },
    consoleTab: "devices",
    colA: "#A98BF7",
    colB: "#2370E8",
    band: "#A98BF7",
    chipBg: "#2370E8",
    chipFg: "#FFFFFF",
    weaveType: "tartan",
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: "phase-1",
    num: "01",
    title: { zh: "规划与配号", en: "Strategy & Accounts" },
    sub: { zh: "阶段一 · 账号矩阵拆解与物理隔离", en: "Stage 01 · Matrix blueprint & isolation" },
    ctaLabel: { zh: "(查看 7 大平台节点)", en: "(Inspect 7 platform nodes)" },
    ctaHref: "#/platforms",
  },
  {
    id: "phase-2",
    num: "02",
    title: { zh: "创作与排期", en: "Creation & Calendar" },
    sub: { zh: "阶段二 · 爆款结构生成与日历直发", en: "Stage 02 · Original structure & publishing" },
    ctaLabel: { zh: "(体验交互控制台)", en: "(Open live console)" },
    ctaHref: "#/console",
  },
  {
    id: "phase-3",
    num: "03",
    title: { zh: "暖号与放量", en: "Warmup & Scale" },
    sub: { zh: "阶段三 · 合规活跃与分账号数据复盘", en: "Stage 03 · Safe warmup & account analytics" },
    ctaLabel: { zh: "(查看 10 组实测案例)", en: "(Explore 10 verified cases)" },
    ctaHref: "#/cases",
  },
];

export const STAGE_STEPS: StageStep[] = [
  {
    id: "st1",
    code: "STEP 01",
    stageId: "phase-1",
    track: "ai",
    title: { zh: "定方向：品牌定位与周计划拆解", en: "Direction: Brief to Weekly Matrix Plan" },
    subtitle: {
      zh: "输入品牌与目标市场，营销助手自动拆解子号定位、对标思路与每周排期。",
      en: "Provide your brand positioning and target market to auto-generate sub-account roles and weekly plans.",
    },
    moduleTag: { zh: "概述 · 营销助手", en: "Brief · Agent" },
    consoleTab: "agent",
  },
  {
    id: "st2",
    code: "STEP 02",
    stageId: "phase-1",
    track: "devices",
    title: { zh: "配账号：7 大平台统一台账与实体绑定", en: "Accounts: 7-Platform Ledger & iPhones" },
    subtitle: {
      zh: "集中管理在线状态、粉丝作品与对标备注，支持一机一号实体 iPhone 屏幕巡检。",
      en: "Track handles, health and benchmark notes in one ledger, backed by 1-to-1 physical iPhone hosting.",
    },
    moduleTag: { zh: "账户 · 高级诊断", en: "Accounts · Diagnostics" },
    consoleTab: "devices",
  },
  {
    id: "st3",
    code: "STEP 03",
    stageId: "phase-2",
    track: "ai",
    title: { zh: "做内容：自动筛选跳过真人，生成全新片", en: "Create: Filter Vlogs, Generate Fresh Cuts" },
    subtitle: {
      zh: "AI 自动跳过纯真人日记，提炼高互动结构产出全新画面、英文标签与数字人口播。",
      en: "Auto-skips personal vlogs, distills viral rhythm into original visuals, captions, or AI digital human hosts.",
    },
    moduleTag: { zh: "营销助手 · 12 类模板", en: "Agent · 12 Templates" },
    consoleTab: "agent",
  },
  {
    id: "st4",
    code: "STEP 04",
    stageId: "phase-2",
    track: "calendar",
    title: { zh: "排期发布：素材按号隔离入库，到点直发", en: "Publish: Locked Library to Calendar Queue" },
    subtitle: {
      zh: "按「项目 - 账号 - 日期」隔离素材杜绝混发，月/周日历定时发布并核查置顶外链。",
      en: "Strict project-account-date archiving feeds monthly/weekly queues plus post-publish comment & bio verification.",
    },
    moduleTag: { zh: "出版日历 · 媒体库", en: "Calendar · Media Vault" },
    consoleTab: "calendar",
  },
  {
    id: "st5",
    code: "STEP 05",
    stageId: "phase-3",
    track: "warmup",
    title: { zh: "日常活跃：自然语言暖号与异常自动暂停", en: "Warmup: Natural-Language Cadence & Guard" },
    subtitle: {
      zh: "按设定节奏执行浏览、搜索、关注与讨论，监测到平台风控征兆立刻停机提醒。",
      en: "Runs scheduled browsing, search, follow and discussion loops; auto-halts immediately on any platform warning.",
    },
    moduleTag: { zh: "自动化 · 执行历史", en: "Automation · Logs" },
    consoleTab: "automation",
  },
  {
    id: "st6",
    code: "STEP 06",
    stageId: "phase-3",
    track: "devices",
    title: { zh: "看结果：总览告警与分账号复盘放量", en: "Analytics: Anomaly Overview & Scale Winners" },
    subtitle: {
      zh: "按账号对比观看次数、点赞与互动率，锁定跑出来的模型后一键复制到 30–99 号。",
      en: "Compare per-account views and engagement side by side; replicate proven hooks across 30–99+ accounts.",
    },
    moduleTag: { zh: "总览 · 数据分析", en: "Overview · Analytics" },
    consoleTab: "devices",
  },
];

export const PLATFORMS: PlatformItem[] = [
  {
    id: "tiktok",
    name: "TikTok",
    shortName: "TK",
    role: { zh: "短视频矩阵引流与数字人口播", en: "Short-video growth & AI avatar hosts" },
    track: "ai",
    accent: "#D873B3",
    headlineStat: { zh: "580 条实测 · 41 条破十万播", en: "580 videos · 41 over 100K views" },
    summary: {
      zh: "适合跨境选品拆箱、水晶手串、穿戴甲、AI 数字人健康科普与 App 场景展示，账号与素材严格隔离。",
      en: "Built for cross-border unboxings, DTC niches, AI avatar health education and App demos with strict asset isolation.",
    },
    autoAction: { zh: "按爆款节奏自动成片、打标签并按日历直发", en: "Generate viral-paced cuts, tags & calendar auto-publish" },
    humanAction: { zh: "审核高优品类钩子并调整人设口播风格", en: "Approve top category hooks & refine avatar tone" },
    realHandle: "@diy.BraceletCrafts · 1.1万粉 / 5.6万赞",
    capabilities: [
      { zh: "按品类/人设拆分子账号与对标博主备注", en: "Split sub-accounts by niche & benchmark creator notes" },
      { zh: "内置 12 类视频模板（开箱、对比、广告、UGC）", en: "12 built-in templates (unboxing, before/after, UGC)" },
      { zh: "支持一机一号实体 iPhone 绑定与屏幕巡检", en: "1-to-1 physical iPhone binding with live screen checks" },
    ],
  },
  {
    id: "instagram",
    name: "Instagram",
    shortName: "IG",
    role: { zh: "Reels 与高质感视觉矩阵分发", en: "Reels & high-taste visual matrix" },
    track: "calendar",
    accent: "#2BA676",
    headlineStat: { zh: "多平台同素材跨号隔离排期", en: "Cross-account isolated Reels calendar" },
    summary: {
      zh: "面向家居设计、美妆香氛、户外与汽配品牌，统一管理 Reels 短片排期与日常点赞互动节奏。",
      en: "For interior design, beauty, outdoor and auto brands managing Reels schedules and daily peer interactions.",
    },
    autoAction: { zh: "按「账号+日期」隔离入库并定时发布 Reels", en: "Archive per account-date and auto-schedule Reels" },
    humanAction: { zh: "锁定静奢/极简视觉调性与置顶转化话术", en: "Curate visual mood templates & pinned conversion copy" },
    realHandle: "@thequietaddress · 静奢建筑设计模板",
    capabilities: [
      { zh: "素材库按「账号+日期」命名防止多号混发", en: "Account+date media naming eliminates duplicate posts" },
      { zh: "支持 360° 产品拆解与静奢建筑风格模板", en: "360° macro product & quiet-luxury architecture packs" },
      { zh: "与 TikTok / YouTube 共用同一套日历队列", en: "Shared publishing calendar across TK & YouTube" },
    ],
  },
  {
    id: "x",
    name: "X (Twitter)",
    shortName: "X",
    role: { zh: "百号级声量矩阵与主题暖号", en: "100-account voice cluster & topic warmup" },
    track: "warmup",
    accent: "#2370E8",
    headlineStat: { zh: "99/99 账号在线 · 7天 178 内容", en: "99/99 online · 178 posts in 7 days" },
    summary: {
      zh: "面向 AI 工具、SaaS 出海与赛事推广，实现百号同屏总览监测、分组主题浏览暖号与高频评测分发。",
      en: "Built for AI tools, SaaS launches and contests — unified 99-account health telemetry and topic-grouped warmup.",
    },
    autoAction: { zh: "99 号分组浏览垂类话题并闭环 1,357 项任务", en: "Group topic browsing across 99 accounts (1,357 tasks)" },
    humanAction: { zh: "设定关键词筛选规则并审定重点评测置顶贴", en: "Define keyword filters & approve flagship review threads" },
    realHandle: "AI 工具矩阵 · 99/99 在线 · 130 关键行动/周",
    capabilities: [
      { zh: "单工作区 99 个账号集中状态巡检与异常暂停", en: "99-account unified workspace monitoring & auto-pause" },
      { zh: "按主题分组执行 10 分钟定时浏览、搜索与互动", en: "10-minute topic-grouped browse, search & reply loops" },
      { zh: "自动识别高互动对标贴并派生多版本新图文", en: "Detect high-engagement benchmarks & spin fresh posts" },
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    shortName: "YT",
    role: { zh: "Shorts 跨端分发与长尾搜索承接", en: "Shorts syndication & evergreen search" },
    track: "calendar",
    accent: "#FF5A5A",
    headlineStat: { zh: "Shorts 与 TK/IG 一键跨端协同", en: "Synced Shorts queue with TK & IG" },
    summary: {
      zh: "同步承接 TikTok / IG 生成的优质竖屏短片，匹配英文 SEO 标题与长尾标签沉淀持续搜索流量。",
      en: "Syndicate winning vertical cuts alongside English SEO titles and long-tail tags for compounding search discovery.",
    },
    autoAction: { zh: "自动同步竖屏成片并生成英文长尾标签排期", en: "Auto-sync vertical cuts with English SEO tags" },
    humanAction: { zh: "复盘完播率并挑选爆款延展专题合集", en: "Review retention curves & expand winning playlists" },
    realHandle: "@space.imagine · AI 特效 Shorts 矩阵",
    capabilities: [
      { zh: "支持与 27 TK + 3 IG 同步实体手机托管", en: "Physical device co-hosting alongside TK & IG" },
      { zh: "自动跳过个人 Vlog，只复用高完播结构", en: "Auto-skip personal vlogs; replicate high-retention arcs" },
      { zh: "分账号追踪播放曲线与自然新增订阅", en: "Per-channel view curves & organic subscriber tracking" },
    ],
  },
  {
    id: "facebook",
    name: "Facebook",
    shortName: "FB",
    role: { zh: "自然语言任务流与公共主页活跃", en: "Plain-text tasks & brand page activity" },
    track: "warmup",
    accent: "#F5B700",
    headlineStat: { zh: "7 天 227 关键行动 · 302 任务闭环", en: "227 key actions / 7d · 302 tasks closed" },
    summary: {
      zh: "无需编写复杂脚本，纯自然语言指令即可驱动多账号浏览、关键词搜索、关注同类与主页合规讨论。",
      en: "Zero brittle scripts — issue plain-language instructions for browsing, keyword discovery, follows and page comments.",
    },
    autoAction: { zh: "自然语言任务自动执行并记录秒级耗时日志", en: "Execute natural-language tasks with second-level logs" },
    humanAction: { zh: "复核异常中断提醒并微调目标群组关键词", en: "Review pause alerts & refine target group keywords" },
    realHandle: "FB 10 号矩阵 · 单任务 623.5 秒留痕",
    capabilities: [
      { zh: "近 7 天稳定完成 302 项自动化互动任务", en: "302 automated engagement tasks closed in 7 days" },
      { zh: "精确记录单次任务耗时（如 623.5 秒）", en: "Exact duration audit trail (e.g. 623.5s per run)" },
      { zh: "监测风控征兆即刻暂停并总览告警", en: "Instant auto-pause and alert on any risk signal" },
    ],
  },
  {
    id: "reddit",
    name: "Reddit",
    shortName: "RD",
    role: { zh: "高信任垂直社区口碑沉淀", en: "High-trust subreddit organic seeding" },
    track: "warmup",
    accent: "#FF5A36",
    headlineStat: { zh: "45 账号跨平台统一台账协同", en: "45-account cross-platform unified ledger" },
    summary: {
      zh: "按行业 Subreddit 话题温和养号，避免机械刷屏，将真实产品口碑自然融入海外高购买意向社区。",
      en: "Gentle subreddit warmup by industry topic without spam — planting authentic product mentions in high-intent threads.",
    },
    autoAction: { zh: "按行业话题温养社区权重与温和互动留痕", en: "Topic-guided karma warmup & safe discussion pacing" },
    humanAction: { zh: "把控专业问答内容深度与品牌露出分寸", en: "Guide technical answer depth & brand subtlety" },
    realHandle: "跨平台 45 号矩阵 · 104 条协同发布",
    capabilities: [
      { zh: "纳入 6 平台集中台账查看在线状态", en: "Unified online health inside the 6-platform ledger" },
      { zh: "温和节奏养号保护社区账号权重", en: "Gentle cadence protects subreddit karma & longevity" },
      { zh: "分账号一键导出互动与曝光复盘报表", en: "Per-account exportable engagement reports" },
    ],
  },
  {
    id: "threads",
    name: "Threads",
    shortName: "TH",
    role: { zh: "轻图文话题联动与 IG 流量承接", en: "Conversational threads & IG synergy" },
    track: "calendar",
    accent: "#A98BF7",
    headlineStat: { zh: "与 IG 矩阵共用日历与素材隔离库", en: "Shared calendar & media vault with IG" },
    summary: {
      zh: "与 Instagram 账号联动排期，将短视频爆款核心观点拆解为高互动轻图文串文，持续放大自然推荐。",
      en: "Paired directly with IG schedules — turn winning short-video hooks into conversational threads for extra reach.",
    },
    autoAction: { zh: "自动提炼视频金句并按日历排期发布串文", en: "Extract video hooks into scheduled thread drafts" },
    humanAction: { zh: "介入高热度评论区推进私域与外链转化", en: "Step into hot replies to drive bio-link conversions" },
    realHandle: "跨平台 45 号矩阵 · IG + Threads 联动",
    capabilities: [
      { zh: "和主流短视频平台共处同一工作区台账", en: "Lives in the same workspace as TikTok, IG & X" },
      { zh: "AI 自动将爆款视频脚本改写为英文串文", en: "Auto-adapts video scripts into English threads" },
      { zh: "支持发后评论区置顶引导与链接检查", en: "Post-publish pinned replies & bio-link checks" },
    ],
  },
];

export const CLIENT_CASES: ClientCase[] = [
  {
    id: "alibaba-icbu",
    client: { zh: "阿里国际站", en: "Alibaba.com" },
    category: "crossborder",
    categoryLabel: { zh: "跨境电商", en: "Cross-border" },
    platforms: "TikTok",
    accountCount: 23,
    accountCountLabel: { zh: "23 个细分号", en: "23 Niche Accts" },
    track: "ai",
    primaryMetric: { zh: "1,625万+ 播放 · 7.8万粉", en: "16.25M+ Views · 78K Fans" },
    headline: {
      zh: "两月发布 580 条，16+ 细分品类号承接全球自然流量",
      en: "580 videos in 2 months across 16+ vertical category accounts",
    },
    summary: {
      zh: "将蜡烛首饰打包、水晶手串、穿戴甲、桌游、露营装备等拆为 23 个独立垂直账号，通过 Matrix 复刻爆款题材结构并按账号隔离素材，实现 167 条破万播放、41 条破十万播放。",
      en: "Split cross-border categories (crystal bracelets, press-on nails, camping gear, board games) into 23 isolated TikTok accounts, achieving 167 videos over 10K views and 41 over 100K.",
    },
    handles: [
      { handle: "@diy.BraceletCrafts", role: { zh: "水晶手串定制", en: "Crystal Bracelets" }, stat: { zh: "1.1万粉 · 5.6万赞 · 148万+播", en: "11K fans · 56K likes" } },
      { handle: "@fun.toys.unbox", role: { zh: "桌游与潮玩开箱", en: "Toys & Unboxing" }, stat: { zh: "单月 42 条 · 19 条破万播", en: "42 posts/mo · 19 over 10K" } },
      { handle: "@outdoor.camp.lab", role: { zh: "露营装备实测", en: "Outdoor Camping" }, stat: { zh: "68 万自然播放 · 稳定询盘", en: "680K organic views" } },
    ],
    workflow: [
      { zh: "将大行业拆解为 16+ 细分垂直号，每个号绑定明确的对标博主清单与商品池", en: "Decomposed broad B2B supply into 16+ vertical sub-accounts with dedicated benchmark lists" },
      { zh: "内置开箱、360°拆解与前后对比模板，2 个月稳定产出 580 条原创英语短视频", en: "Used unboxing and macro templates to ship 580 original English shorts in 60 days" },
      { zh: "按账号维度实时复盘完播与涨粉，跑出来的品类号立刻加量复制", en: "Tracked per-account retention and scaled winning product lines immediately" },
    ],
    diagnosticNote: {
      zh: "16 个核心账号全部达标，累计净增 78,281 粉丝，证明品类矩阵可稳定承接海外自然询盘。",
      en: "16 core accounts hit growth targets with 78,281 net new followers and steady organic inquiries.",
    },
    palette: ["#F3ACF0", "#FF5A36", "#0A0A0A", "#FFFFFF"],
    emblemType: "grid-bars",
  },
  {
    id: "guyin-matrix",
    client: { zh: "谷音", en: "Guyin Audio" },
    category: "ai-app",
    categoryLabel: { zh: "AI / App", en: "AI / App" },
    platforms: "TikTok · IG · YT",
    accountCount: 33,
    accountCountLabel: { zh: "33 台实体机", en: "33 iPhones" },
    track: "devices",
    primaryMetric: { zh: "556 条作品 · 6,050 赞", en: "556 Posts · 6,050 Likes" },
    headline: {
      zh: "33 台独立 iPhone 一机一号托管 + 实时屏幕高级诊断",
      en: "33 dedicated physical iPhones with live screen diagnostics",
    },
    summary: {
      zh: "针对多平台高安全隔离需求，谷音为 27 个 TikTok、3 个 Instagram 与 3 个 YouTube 账号配备 33 台独立实体 iPhone，运营直接在 Matrix 后台实时巡检每块手机屏幕与播放表现。",
      en: "For strict hardware isolation across 27 TikTok, 3 IG and 3 YouTube accounts, Guyin hosts 33 dedicated iPhones monitored via Matrix's real-time screen diagnostic wall.",
    },
    handles: [
      { handle: "@rpfmojrrj9", role: { zh: "iPhone #01 · 好物混剪", en: "iPhone #01 · Curated Mix" }, stat: { zh: "单号最高 5,291 播放 · 367 互动", en: "5,291 views · 367 eng." } },
      { handle: "@pzicgpnha2", role: { zh: "iPhone #02 · 生活创意", en: "iPhone #02 · Lifestyle" }, stat: { zh: "3,885 播放 · 345 互动", en: "3,885 views · 345 eng." } },
      { handle: "@x4hx1dv889", role: { zh: "iPhone #03 · 垂类暖号", en: "iPhone #03 · Warmup" }, stat: { zh: "2,940 播放 · 275 互动", en: "2,940 views · 275 eng." } },
    ],
    workflow: [
      { zh: "33 个账号 100% 物理隔离至 33 台实体 iPhone，登录凭证仅本团队成员可见", en: "100% 1-to-1 physical iPhone isolation with workspace-private credentials" },
      { zh: "后台「高级诊断」一屏预览 33 台设备实时画面，异常弹窗秒级处理", en: "Live Diagnostics previews all 33 device screens simultaneously for instant intervention" },
      { zh: "跨 TikTok / IG / YouTube 统一采集点赞、作品数与分账号曝光曲线", en: "Unified analytics across TikTok, IG and YouTube accounts" },
    ],
    diagnosticNote: {
      zh: "33 台物理机 7×24 稳定在线，彻底解决多账号关联限流焦虑。",
      en: "All 33 physical iPhones maintain 24/7 uptime with zero cross-account linkage flags.",
    },
    palette: ["#2370E8", "#2BA676", "#0A0A0A", "#FFFFFF"],
    emblemType: "phone-rack",
  },
  {
    id: "decorlife-app",
    client: { zh: "DecorLife APP", en: "DecorLife APP" },
    category: "ai-app",
    categoryLabel: { zh: "AI / App", en: "AI / App" },
    platforms: "TikTok · IG",
    accountCount: 7,
    accountCountLabel: { zh: "7 个垂类号", en: "7 Niche Accts" },
    track: "calendar",
    primaryMetric: { zh: "288 条发布 · 5.3% 互动", en: "288 Posts · 5.3% Eng." },
    headline: {
      zh: "素材按「账号+日期」零混号隔离，发后自动置顶查链",
      en: "Zero cross-posting via account+date vault & post-live link checks",
    },
    summary: {
      zh: "面向欧美家居与建筑灵感人群，DecorLife 拆出静奢建筑、庭院花房、梦想民宿等 7 个垂直审美号，累计稳定发布 288 条高完成度短片，发后 30 分钟自动核查主页下载链与置顶引导。",
      en: "Split US/EU home-design audiences into 7 aesthetic accounts (quiet luxury, dream stays, gardens), publishing 288 videos with automated 30-min post-live bio-link verification.",
    },
    handles: [
      { handle: "@staysomewherebeautiful", role: { zh: "AI 梦想民宿改造", en: "AI Dream Stays" }, stat: { zh: "42.6万播 · 5.3% 高互动率", en: "426K views · 5.3% eng." } },
      { handle: "@thequietaddress", role: { zh: "静奢极简建筑模板", en: "Quiet Luxury Arch" }, stat: { zh: "18.2万播 · 9,420 赞", en: "182K views · 9,420 likes" } },
      { handle: "@wheregardensgrow", role: { zh: "庭院玻璃花房光影", en: "Garden Architecture" }, stat: { zh: "日历准点直发零断更", en: "Zero missed calendar slots" } },
    ],
    workflow: [
      { zh: "媒体库强制按「DecorLife - 账号 - 日期」归档，彻底杜绝同一条片误发两号", en: "Enforced Project-Account-Date vault structure prevents duplicate multi-account uploads" },
      { zh: "通过月/周发布日历排满 7 个账号的欧美早晚黄金时段直发队列", en: "Monthly/weekly calendar schedules all 7 accounts across US/EU prime time" },
      { zh: "发后自动化链路：检查视频公开状态、置顶下载引导评论、核对 Bio 外链", en: "Post-publish chain verifies visibility, pins download CTA comment and checks bio link" },
    ],
    diagnosticNote: {
      zh: "288 条发布零混号、零断更，单号互动率达 5.3% 远超行业均值。",
      en: "288 scheduled posts with zero mix-ups and a 5.3% peak account engagement rate.",
    },
    palette: ["#18B47E", "#2370E8", "#0A0A0A", "#FFFFFF"],
    emblemType: "villa-arch",
  },
  {
    id: "ai-tool-99",
    client: { zh: "某 AI 工具百号矩阵", en: "AI Tool 99-Cluster" },
    category: "ai-app",
    categoryLabel: { zh: "AI / App", en: "AI / App" },
    platforms: "X (Twitter)",
    accountCount: 99,
    accountCountLabel: { zh: "99 个 X 账号", en: "99 X Accounts" },
    track: "warmup",
    primaryMetric: { zh: "99/99 在线 · 1,357 任务", en: "99/99 Online · 1,357 Tasks" },
    headline: {
      zh: "百号同工作区并发监测，7 天产出 178 条与千次暖号",
      en: "99 accounts in one workspace: 178 posts & 1,357 tasks closed",
    },
    summary: {
      zh: "单工作区同时承载 99 个 X 垂类评测与场景账号，按「动作喜剧、定格动画、AI 工具测评」分组执行每日 10 分钟主题浏览暖号，7 天累计产出 178 条内容并闭环 1,357 项活跃任务。",
      en: "Operates 99 X accounts from a single dashboard with topic-grouped 10-minute daily warmup loops, delivering 178 pieces of content and 1,357 completed tasks per week.",
    },
    handles: [
      { handle: "X 测评矩阵 #01–#33", role: { zh: "AI 视频与创意评测组", en: "AI Video Reviews" }, stat: { zh: "每日 10 分钟垂类浏览暖号", en: "10m daily niche browse" } },
      { handle: "X 测评矩阵 #34–#66", role: { zh: "效率工具与开发组", en: "Dev & Productivity" }, stat: { zh: "7 天 130 项高权重互动", en: "130 key actions / week" } },
      { handle: "X 测评矩阵 #67–#99", role: { zh: "视觉趋势与动画组", en: "Visual Trends" }, stat: { zh: "99/99 零异常在线运行", en: "99/99 healthy uptime" } },
    ],
    workflow: [
      { zh: "总览实时展示 99/99 账号在线健康度与待审核队列，单人即可掌控百号声量", en: "Single operator oversees 99/99 account uptime and pending approvals in one view" },
      { zh: "按兴趣话题分组下发自然语言暖号任务，模拟真实用户的浏览与随机点赞", en: "Topic-grouped natural-language warmup simulates organic browsing and likes" },
      { zh: "一旦触发平台验证提示立即自动暂停并标红告警，保护主号资产", en: "Instant auto-pause and red alert upon any verification prompt" },
    ],
    diagnosticNote: {
      zh: "99 个账号同工作区 0 串联事故，单周闭环 1,357 项自动化任务。",
      en: "99 concurrent accounts with zero linkage issues and 1,357 tasks closed cleanly.",
    },
    palette: ["#A98BF7", "#2370E8", "#0A0A0A", "#FFFFFF"],
    emblemType: "swarm-99",
  },
  {
    id: "lifefriend-health",
    client: { zh: "LIFEFRIEND 保健品", en: "LIFEFRIEND Wellness" },
    category: "brand",
    categoryLabel: { zh: "品牌出海", en: "Global Brand" },
    platforms: "TikTok",
    accountCount: 4,
    accountCountLabel: { zh: "4 组数字人号", en: "4 AI Avatars" },
    track: "ai",
    primaryMetric: { zh: "263 条零实拍口播", en: "263 Zero-Shoot Videos" },
    headline: {
      zh: "AI 数字人医生与主妇分身，免海外实拍打通美国健康市场",
      en: "AI doctor & lifestyle avatars: 263 US wellness shorts, zero studio shoots",
    },
    summary: {
      zh: "围绕 PCOS 激素调理、备孕、产后与更年期四大需求，在 Matrix 后台搭建 2 位专家医生与 2 位不同年龄段主妇数字人分身，零海外实拍成本累计发出 263 条高垂直英文科普口播。",
      en: "Built 2 AI doctor personas and 2 age-segmented consumer avatars covering PCOS, fertility, postpartum and menopause — shipping 263 localized English videos with zero live shoots.",
    },
    handles: [
      { handle: "@dr.ethanpcoshormonehelp", role: { zh: "数字人专家 · PCOS 科普", en: "AI Doctor · PCOS" }, stat: { zh: "31.4万播 · 1.8万赞", en: "314K views · 18K likes" } },
      { handle: "@emma.wellness.daily", role: { zh: "主妇分身 · 日常养护", en: "Consumer Persona" }, stat: { zh: "零实拍周更 12 条口播", en: "12 avatar shorts / week" } },
      { handle: "@maya.hormone.balance", role: { zh: "产后调理垂直人设", en: "Postpartum Niche" }, stat: { zh: "高意图评论区精准引流", en: "High-intent comment leads" } },
    ],
    workflow: [
      { zh: "基于美国女性健康高频搜索词建立 4 组差异化数字人形象与诊所/居家景别", en: "Created 4 distinct US wellness avatars matched to clinic and home scenes" },
      { zh: "营销助手每日生成美式口语科普脚本并自动合成口播、双语校对字幕", en: "Agent drafts natural American English scripts with auto-synced captions" },
      { zh: "免去海外达人寄样与档期沟通，263 条成片持续验证高转化单品卖点", en: "Eliminated overseas influencer shipping delays across 263 published videos" },
    ],
    diagnosticNote: {
      zh: "无真人实拍团队依然跑通美区大健康垂类日更，内容边际成本下降 85%+。",
      en: "Daily US wellness publishing without an overseas shoot crew, slashing content cost by 85%+.",
    },
    palette: ["#F5B700", "#FF5A36", "#0A0A0A", "#FFFFFF"],
    emblemType: "health-cross",
  },
  {
    id: "pixverse-coldstart",
    client: { zh: "Pixverse", en: "Pixverse" },
    category: "ai-app",
    categoryLabel: { zh: "AI / App", en: "AI / App" },
    platforms: "TikTok",
    accountCount: 27,
    accountCountLabel: { zh: "27 个冷启号", en: "27 New Accts" },
    track: "warmup",
    primaryMetric: { zh: "15,000 冷启自然播", en: "15,000 Cold-Start Views" },
    headline: {
      zh: "27 个新号渐进式预热：浏览 → 搜索 → 关注 → 讨论",
      en: "27 new accounts warmed smoothly: Browse → Search → Follow → Discuss",
    },
    summary: {
      zh: "针对 27 个全新接入的 TikTok 创意特效账号，通过 Matrix 配置第 1 周渐进式预热策略，快速建立账号垂类兴趣标签，冷启动阶段即斩获 15,000 自然观看、562 粉与 276 次真实互动。",
      en: "Configured Week-1 progressive warmup across 27 brand-new AI effects accounts, establishing clean niche interest graphs for 15,000 cold-start organic views and 562 early followers.",
    },
    handles: [
      { handle: "@pixverse.ava", role: { zh: "AI 特效变装组", en: "AI FX Persona" }, stat: { zh: "7 天建立垂类标签零限流", en: "Clean niche graph in 7d" } },
      { handle: "@pixverse.noah", role: { zh: "科幻短片测试组", en: "Sci-Fi Shorts" }, stat: { zh: "首周自然完播率达标", en: "Target retention week 1" } },
      { handle: "@pixverse.sofia", role: { zh: "创意模板展示组", en: "Template Demos" }, stat: { zh: "27 号同步冷启爬坡", en: "27-acct synced ramp-up" } },
    ],
    workflow: [
      { zh: "新号首周严格执行「浏览 10 分钟 → 搜索 2 长尾词 → 关注同类 → 温和讨论」", en: "Strict Week-1 ladder: 10m browse → 2 long-tail searches → peer follow → light comment" },
      { zh: "避免新号上来直接高频硬发导致的 0 播放沙盒问题", en: "Prevents zero-view sandbox penalties caused by aggressive cold publishing" },
      { zh: "进入第 2 周后无缝接入发布日历，平稳过渡到批量测试爆款模板", en: "Transitions smoothly into scheduled template testing in Week 2" },
    ],
    diagnosticNote: {
      zh: "27 个新号全部平稳度过冷启期，无一触发限流或验证封控。",
      en: "All 27 fresh accounts cleared cold-start smoothly with zero shadowbans.",
    },
    palette: ["#22C98A", "#2370E8", "#0A0A0A", "#FFFFFF"],
    emblemType: "orbit-spark",
  },
  {
    id: "ai-contest-promo",
    client: { zh: "AI 视频赛事推广", en: "AI Video Contest" },
    category: "ai-app",
    categoryLabel: { zh: "AI / App", en: "AI / App" },
    platforms: "X · YT · TikTok",
    accountCount: 6,
    accountCountLabel: { zh: "6 个联动号", en: "6 Synced Accts" },
    track: "ai",
    primaryMetric: { zh: "5 选 3 智能筛选出片", en: "5-to-3 Smart Screening" },
    headline: {
      zh: "单条自然语言指令完成对标判定（跳过真人/通过混剪）并出 3 片",
      en: "One prompt screens 5 benchmarks (skipping vlogs) and schedules 3 fresh edits",
    },
    summary: {
      zh: "在赛事推广窗口期，运营向营销助手下达单条指令：自动评估对标号近期 5 条热门帖，智能跳过 2 条纯真人日记，锁定 3 条高视觉节奏结构并一键生成全新 15–45 秒英文成片排入日历。",
      en: "During a contest launch sprint, a single Agent prompt audited 5 recent viral posts, skipped 2 personal vlogs, and auto-generated + scheduled 3 fresh 15–45s English promos.",
    },
    handles: [
      { handle: "@space.imagine", role: { zh: "赛事官方亮点混剪", en: "Official Contest Cut" }, stat: { zh: "Chroma S2 45s 一键成片", en: "45s montage auto-built" } },
      { handle: "@catdance.ai.lab", role: { zh: "魔性循环热点测试", en: "Looping Trend Cut" }, stat: { zh: "15s 强钩子反转发布", en: "15s viral hook shipped" } },
    ],
    workflow: [
      { zh: "系统自动输出带判定理由的筛选日志（#1134 跳过真人 / #1135 通过混剪）", en: "Logs transparent Pass/Skip verdicts with concrete reasons per benchmark post" },
      { zh: "为通过的 3 条爆款结构重新匹配赛事画面、英文配文与精准 Hashtags", en: "Rebuilds approved structures with fresh contest visuals, English copy & hashtags" },
      { zh: "单次指令 10 分钟内完成筛选、生成、入库与跨平台排期闭环", en: "Full screening-to-calendar loop completed inside 10 minutes" },
    ],
    diagnosticNote: {
      zh: "验证了「AI 只学结构不搬原片」的透明审核链路。",
      en: "Proves transparent structure-only learning without ever reposting raw clips.",
    },
    palette: ["#FF5A5A", "#A98BF7", "#0A0A0A", "#FFFFFF"],
    emblemType: "film-frame",
  },
  {
    id: "autoparts-ecommerce",
    client: { zh: "某汽配跨境电商", en: "AutoParts DTC" },
    category: "crossborder",
    categoryLabel: { zh: "跨境电商", en: "Cross-border" },
    platforms: "TK · IG · YT · X",
    accountCount: 36,
    accountCountLabel: { zh: "36 个四端号", en: "36 4-Plat Accts" },
    track: "devices",
    primaryMetric: { zh: "36 号每日 DIY 养号", en: "36 Accts Daily DIY Loop" },
    headline: {
      zh: "14 TK + 9 IG + 8 YT + 5 X 同步越野改装 DIY 话题养号",
      en: "14 TK + 9 IG + 8 YT + 5 X synchronized off-road DIY warmup",
    },
    summary: {
      zh: "汽配出海卖家将 36 个覆盖越野灯具、车顶架、内饰改装的海外账号统一托管至 Matrix，每日自动浏览安装教程与改装测评 20 分钟，精准锚定北美汽车改装受众流量池。",
      en: "Unified 36 automotive aftermarket accounts across 4 platforms running 20-minute daily DIY installation browsing loops to anchor North American off-road audiences.",
    },
    handles: [
      { handle: "14× TikTok 改装号", role: { zh: "安装教程与实测对比", en: "Install & Before/After" }, stat: { zh: "每日 20 分钟 DIY 精准养号", en: "20m daily DIY warmup" } },
      { handle: "9× IG + 8× YT + 5× X", role: { zh: "四端同步声量承接", en: "4-Platform Sync" }, stat: { zh: "实时屏幕巡检零断联", en: "Live screen monitored" } },
    ],
    workflow: [
      { zh: "按车型与改装部位拆解 36 个账号，统一绑定北美垂类安装教程话题库", en: "Mapped 36 accounts by vehicle model and upgrade part to North American DIY topics" },
      { zh: "四平台同后台集中排期，新品发布一次素材切分适配各端尺寸", en: "Single workspace schedules new product drops cleanly across all 4 platforms" },
      { zh: "通过实时诊断视图巡检多端状态，保障旺季大促稳定输出", en: "Diagnostic grid safeguards peak-season promo uptime" },
    ],
    diagnosticNote: {
      zh: "36 个跨平台垂类号实现每日自动精准养号，大幅提升北美自然推荐精准度。",
      en: "36 cross-platform accounts sustain daily niche warmup, sharpening US recommendation accuracy.",
    },
    palette: ["#2370E8", "#F5B700", "#0A0A0A", "#FFFFFF"],
    emblemType: "wheel-gear",
  },
  {
    id: "crossplatform-45",
    client: { zh: "某跨平台运营客户", en: "6-Platform Ops" },
    category: "multi",
    categoryLabel: { zh: "多平台运营", en: "Multi-Platform" },
    platforms: "X·TK·IG·FB·RD·TH",
    accountCount: 45,
    accountCountLabel: { zh: "45 个六端号", en: "45 6-Plat Accts" },
    track: "calendar",
    primaryMetric: { zh: "6 平台 104 条协同发", en: "6 Platforms · 104 Synced" },
    headline: {
      zh: "六大海外社媒统一台账，发布日历与互动汇总一屏掌控",
      en: "Six global social networks in one ledger with unified publishing & analytics",
    },
    summary: {
      zh: "把原本分散在 6 个浏览器、数十张表格中的 45 个 X、TikTok、Instagram、Facebook、Reddit 与 Threads 账号收口进同一个 Matrix 工作区，完成 104 条跨端内容协同发布与统一复盘。",
      en: "Consolidated 45 accounts across X, TikTok, IG, Facebook, Reddit and Threads out of spreadsheets into one Matrix ledger — coordinating 104 cross-platform releases.",
    },
    handles: [
      { handle: "短视频端 (TK / IG)", role: { zh: "视觉主阵地日历分发", en: "Visual Video Core" }, stat: { zh: "与图文端共用素材隔离库", en: "Shared isolated media vault" } },
      { handle: "社区端 (X / FB / RD / TH)", role: { zh: "口碑讨论与外链回流", en: "Community & Links" }, stat: { zh: "45 号健康度统一汇总", en: "45-acct unified health" } },
    ],
    workflow: [
      { zh: "彻底告别多套工具来回切号，6 大平台在线状态与发布进度一屏可见", en: "Eliminated tab-switching chaos with unified 6-platform health and publish tracking" },
      { zh: "统一日历队列编排错峰发布，配合跨端互动汇总对比各渠道 ROI", en: "Staggered cross-channel calendar queues paired with unified ROI comparisons" },
    ],
    diagnosticNote: {
      zh: "45 个跨平台账号管理人力缩减 70%，排期与复盘彻底标准化。",
      en: "Cut 45-account multi-platform coordination overhead by 70%.",
    },
    palette: ["#A98BF7", "#FF5A5A", "#0A0A0A", "#FFFFFF"],
    emblemType: "hub-six",
  },
  {
    id: "facebook-nl-10",
    client: { zh: "某 Facebook 矩阵客户", en: "Facebook NL Matrix" },
    category: "multi",
    categoryLabel: { zh: "多平台运营", en: "Multi-Platform" },
    platforms: "Facebook",
    accountCount: 10,
    accountCountLabel: { zh: "10 个 FB 账号", en: "10 FB Accts" },
    track: "warmup",
    primaryMetric: { zh: "7天 227 行动 · 302 闭环", en: "227 Actions · 302 Closed" },
    headline: {
      zh: "纯自然语言任务流，无需脚本完成 Facebook 合规活跃",
      en: "Zero-script natural-language task engine for compliant Facebook activity",
    },
    summary: {
      zh: "10 个 Facebook 账号全部采用「自然语言任务」模式，运营只需用日常文字写出浏览、搜索、关注与讨论要求，系统 7 天沉淀 227 次关键行动并闭环 302 项调度任务，每条附带精确秒级耗时。",
      en: "10 Facebook accounts powered entirely by natural-language tasks — closing 302 scheduled runs and 227 key brand actions in 7 days with second-level execution logs.",
    },
    handles: [
      { handle: "FB 品牌矩阵 #01–#05", role: { zh: "行业群组关键词发现", en: "Group Discovery" }, stat: { zh: "累计 1,426.7 秒深度留痕", en: "1,426.7s deep browse log" } },
      { handle: "FB 品牌矩阵 #06–#10", role: { zh: "同类关注与主页互动", en: "Peer Engagement" }, stat: { zh: "302/646 调度稳定闭环", en: "302 tasks closed cleanly" } },
    ],
    workflow: [
      { zh: "用自然语言描述每日动作节奏，无需维护易失效的传统自动化脚本", en: "Describe daily cadence in plain text instead of maintaining fragile scripts" },
      { zh: "后台留存完整秒级执行时长日志，任何风控提示即刻中断并通知运营", en: "Full second-level audit logs with automatic halt on any warning" },
    ],
    diagnosticNote: {
      zh: "无需代码基础，运营团队 5 分钟即可配置完毕并持续稳定运转。",
      en: "Configured by non-technical operators in 5 minutes with rock-solid execution.",
    },
    palette: ["#F3ACF0", "#2370E8", "#0A0A0A", "#FFFFFF"],
    emblemType: "chat-wave",
  },
];

export const CONSOLE_PRESET_PROMPTS = [
  {
    id: "benchmark-video",
    label: { zh: "对标结构批量出片", en: "Benchmark Structure → 3 Cuts" },
    prompt: {
      zh: "参考对标账号最近 7 天互动最高的视频，跳过纯真人出镜日常，提炼爆款结构，新生成 3 条 15–45 秒英文版短视频并附带话题标签。",
      en: "Audit top benchmark posts from the last 7 days, skip personal vlogs, extract viral pacing, and generate 3 fresh 15–45s English videos with hashtags.",
    },
  },
  {
    id: "warmup-week",
    label: { zh: "27 号首周冷启预热", en: "27-Account Week-1 Warmup" },
    prompt: {
      zh: "为 27 个新接入的 TikTok 账号配置第 1 周预热策略：每日浏览对应垂类内容 10 分钟、搜索 2 个长尾词、关注 1 位同类创作者并温和互动 1 条。",
      en: "Configure Week-1 warmup for 27 new TikTok accounts: 10m niche browsing, 2 long-tail searches, 1 peer follow, and 1 gentle comment daily.",
    },
  },
  {
    id: "post-publish-clean",
    label: { zh: "发后置顶与外链核查", en: "Post-Live Pin & Link Check" },
    prompt: {
      zh: "针对 DecorLife 今日已发布的 6 条短视频，发布 30 分钟后检查视频是否正常公开可见、置顶引导下载评论并核对主页 Bio 链接状态。",
      en: "30 minutes after DecorLife's 6 daily uploads go live, confirm public visibility, pin download CTA comments, and verify profile bio links.",
    },
  },
];

export const SCREENING_LOGS = [
  { id: "#1134", date: "11-24", title: "Creator Vlog: Morning Studio Coffee & Desk Setup", verdict: "skip" as const, reason: { zh: "真人出镜日常口播占比过高，不适合矩阵复刻", en: "Personal creator vlog — skipped for matrix replication" } },
  { id: "#1135", date: "11-24", title: "Chroma Crystal Awards Season 2 Official Montage", verdict: "pass" as const, reason: { zh: "高视觉冲击剪辑结构，适合重制 45s 赛事亮点混剪", en: "High-impact montage pacing — approved for 45s rebuild" } },
  { id: "#1138", date: "11-23", title: "Personal Diary Reflection in Rainy Tokyo", verdict: "skip" as const, reason: { zh: "强个人叙事难以复用至工具评测类矩阵账号", en: "Personal diary format — skipped automatically" } },
  { id: "#1139", date: "11-23", title: "Nothing Happened Just Dance Cat Looping Trend", verdict: "pass" as const, reason: { zh: "15s 高完播节奏模板，适合替换宠物+产品反转画面", en: "15s looping high-retention arc — approved for fresh visuals" } },
  { id: "#1141", date: "11-22", title: "Black Friday Cat Boxing Face-Off Viral Edit", verdict: "pass" as const, reason: { zh: "强钩子对比节奏，可直接匹配促销卖点生成新片", en: "Strong hook face-off pacing — approved for promo drop" } },
];

export const CALENDAR_ITEMS = [
  { day: { zh: "周一 12/07", en: "Mon 12/07" }, time: "09:30 EST", account: "@staysomewherebeautiful", platform: "TikTok", title: { zh: "AI 悬崖民宿日落改造前后对比", en: "AI Cliffside Villa Sunset Before/After" }, state: "pass" as const, stateLabel: { zh: "已发布", en: "Published" } },
  { day: { zh: "周二 12/08", en: "Tue 12/08" }, time: "11:00 EST", account: "@thequietaddress", platform: "Instagram", title: { zh: "静奢极简客厅 3 套材质方案", en: "Quiet-Luxury Living Room: 3 Material Moods" }, state: "pass" as const, stateLabel: { zh: "已发布", en: "Published" } },
  { day: { zh: "周三 12/09", en: "Wed 12/09" }, time: "13:15 EST", account: "@dr.ethanpcoshormonehelp", platform: "TikTok", title: { zh: "数字人科普：PCOS 作息与饮食误区", en: "AI Doctor: PCOS Sleep & Nutrition Myths" }, state: "pass" as const, stateLabel: { zh: "已发布", en: "Published" } },
  { day: { zh: "周四 12/10", en: "Thu 12/10" }, time: "16:00 EST", account: "@diy.BraceletCrafts", platform: "TikTok", title: { zh: "紫水晶与月光石定制穿线全过程", en: "Amethyst & Moonstone Custom Beading Macro" }, state: "pass" as const, stateLabel: { zh: "已发布", en: "Published" } },
  { day: { zh: "周五 12/11", en: "Fri 12/11" }, time: "10:45 EST", account: "@wheregardensgrow", platform: "TikTok", title: { zh: "庭院玻璃花房四季光影设计", en: "Four-Season Glass Greenhouse Lighting" }, state: "wait" as const, stateLabel: { zh: "已排期", en: "Scheduled" } },
  { day: { zh: "周六 12/12", en: "Sat 12/12" }, time: "18:00 EST", account: "@space.imagine", platform: "X", title: { zh: "Chroma Awards S2 45s 混剪帖", en: "Chroma Awards S2 45s Showcase Thread" }, state: "wait" as const, stateLabel: { zh: "已排期", en: "Scheduled" } },
];

export const MEDIA_ASSETS = [
  { file: "DecorLife CTA - littlesomewhere2 - 20261121.mp4", account: "@littlesomewhere2", date: "2026-11-21", tag: { zh: "静奢建筑", en: "Architecture" }, status: { zh: "已排期", en: "Scheduled" } },
  { file: "Crystal Bracelet Macro - diy.BraceletCrafts - 20261119.mp4", account: "@diy.BraceletCrafts", date: "2026-11-19", tag: { zh: "开箱模板", en: "Unboxing" }, status: { zh: "已绑定", en: "Locked" } },
  { file: "PCOS Hormone Guide - dr.ethan - 20261110.mp4", account: "@dr.ethanpcoshormonehelp", date: "2026-11-10", tag: { zh: "数字人口播", en: "AI Avatar" }, status: { zh: "已排期", en: "Scheduled" } },
  { file: "Chroma S2 Montage 45s - space.imagine - 20261124.mp4", account: "@space.imagine", date: "2026-11-24", tag: { zh: "赛事混剪", en: "Montage" }, status: { zh: "待排期", en: "Ready" } },
];

export const DIAGNOSTIC_DEVICES = [
  { slot: "iPhone #01", handle: "@rpfmojrrj9", platform: "TikTok", niche: { zh: "好物混剪测试", en: "Product Mix" }, status: { zh: "在线运行", en: "Online" }, views: "5,291", likes: "367", color: "#D873B3" },
  { slot: "iPhone #02", handle: "@pzicgpnha2", platform: "TikTok", niche: { zh: "生活创意短片", en: "Lifestyle Cuts" }, status: { zh: "在线运行", en: "Online" }, views: "3,885", likes: "345", color: "#2BA676" },
  { slot: "iPhone #03", handle: "@x4hx1dv889", platform: "TikTok", niche: { zh: "垂类场景暖号", en: "Niche Warmup" }, status: { zh: "暖号中", en: "Warming" }, views: "2,940", likes: "275", color: "#F5B700" },
  { slot: "iPhone #04", handle: "@diy.BraceletCrafts", platform: "TikTok", niche: { zh: "水晶手串定制", en: "Bracelet DTC" }, status: { zh: "在线运行", en: "Online" }, views: "1.48M+", likes: "56.0K", color: "#2370E8" },
  { slot: "iPhone #05", handle: "@staysomewherebeautiful", platform: "TikTok", niche: { zh: "AI 梦想民宿", en: "AI Villas" }, status: { zh: "待发布", en: "Queued" }, views: "426K", likes: "5.3% ER", color: "#A98BF7" },
  { slot: "iPhone #06", handle: "@dr.ethanpcoshormonehelp", platform: "TikTok", niche: { zh: "PCOS 健康科普", en: "PCOS Avatar" }, status: { zh: "在线运行", en: "Online" }, views: "314K", likes: "18.0K", color: "#22C98A" },
  { slot: "iPhone #07", handle: "@thequietaddress", platform: "Instagram", niche: { zh: "静奢建筑灵感", en: "Quiet Luxury" }, status: { zh: "在线运行", en: "Online" }, views: "182K", likes: "9,420", color: "#FF5A36" },
  { slot: "iPhone #08", handle: "@space.imagine", platform: "YouTube", niche: { zh: "AI 特效 Shorts", en: "AI Shorts" }, status: { zh: "暖号中", en: "Warming" }, views: "15,000", likes: "276", color: "#D873B3" },
];

export const AUTOMATION_LOGS = [
  { task: { zh: "动作喜剧类视频浏览 · 10分钟（随机点赞 2 条）", en: "Action-comedy feed browse · 10m (2 organic likes)" }, account: "X 测评矩阵 #14", time: "14:12", duration: "623.5s", status: { zh: "已完成", en: "Done" } },
  { task: { zh: "定格动画与奇幻短片主题搜索 · 10分钟", en: "Stop-motion & fantasy topic search · 10m" }, account: "X 测评矩阵 #27", time: "13:50", duration: "598.2s", status: { zh: "已完成", en: "Done" } },
  { task: { zh: "发布后置顶引导评论并核对主页 Bio 链接", en: "Pin CTA comment & verify profile bio link" }, account: "@staysomewherebeautiful", time: "12:35", duration: "84.1s", status: { zh: "已完成", en: "Done" } },
  { task: { zh: "Facebook 行业群组自然语言浏览与温和讨论", en: "Facebook niche group browse & safe reply" }, account: "FB 品牌矩阵 #04", time: "11:20", duration: "1,426.7s", status: { zh: "已完成", en: "Done" } },
  { task: { zh: "越野改装 DIY 安装教程垂类浏览 · 20分钟", en: "Off-road DIY install tutorial browse · 20m" }, account: "汽配矩阵 #11", time: "10:05", duration: "1,204.0s", status: { zh: "已完成", en: "Done" } },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter-matrix",
    name: { zh: "小规模验证版", en: "Starter Pilot" },
    tagline: { zh: "先用 5–10 个账号跑通发片、日历与选品节奏", en: "Validate winning content structures with 5–10 accounts" },
    price: { zh: "¥2,980", en: "$420" },
    period: { zh: "/ 月", en: "/ mo" },
    limit: { zh: "最多接入 10 个全平台账号", en: "Up to 10 cross-platform accounts" },
    nodes: 10,
    color: TOKENS.green,
    features: [
      { zh: "接入 7 大海外平台任意 10 个账号", en: "Connect any 10 accounts across all 7 platforms" },
      { zh: "营销助手：自动生成周计划与原创脚本", en: "Marketing Agent weekly plans & original scripts" },
      { zh: "12 类视频模板与按账号隔离的团队素材库", en: "12 video templates + isolated media vault" },
      { zh: "月/周发布日历与自动化暖号执行日志", en: "Publishing calendar & warmup audit trail" },
    ],
  },
  {
    id: "growth-matrix",
    name: { zh: "团队矩阵版", en: "Team Matrix" },
    tagline: { zh: "适合跨境品类卖家与出海 App，多组垂直人设并发放量", en: "Built for cross-border DTC & global Apps scaling vertical personas" },
    price: { zh: "¥7,800", en: "$1,090" },
    period: { zh: "/ 月", en: "/ mo" },
    limit: { zh: "最多接入 50 个跨平台账号 · 多人协同", en: "Up to 50 accounts · Multi-seat workspace" },
    nodes: 50,
    popular: true,
    color: TOKENS.blue,
    features: [
      { zh: "最多管理 50 个账号（DecorLife / Pixverse / 汽配同款）", en: "Manage up to 50 accounts (DecorLife / Pixverse scale)" },
      { zh: "AI 智能对标筛选：自动过滤真人贴生成全新画面", en: "AI benchmark screening skips vlogs & builds fresh cuts" },
      { zh: "支持 AI 数字人口播批量生产，免海外实拍", en: "AI digital human host production with zero studio shoots" },
      { zh: "团队凭据隔离 + 异常风控自动暂停 + 发后查链", en: "Private credentials + risk auto-pause + post-live link checks" },
    ],
  },
  {
    id: "enterprise-cluster",
    name: { zh: "百号集群 & 独立设备定制版", en: "100+ Cluster & iPhone Rack" },
    tagline: { zh: "适合百号级声量矩阵与一机一号实体 iPhone 物理托管", en: "Enterprise 100+ concurrency with optional 1-to-1 physical iPhone racks" },
    price: { zh: "定制报价", en: "Custom" },
    period: { zh: "", en: "" },
    limit: { zh: "100+ 账号并发 · 可选独立实体 iPhone 托管", en: "100+ concurrent accounts · Optional iPhone hosting" },
    nodes: 100,
    color: TOKENS.lavender,
    features: [
      { zh: "支持 99+ 账号同工作区并发运营与千次级任务调度", en: "99+ accounts in one workspace with 1,000+ weekly runs" },
      { zh: "可选配「一机一号」独立实体 iPhone 与 Live 实时诊断", en: "Optional 1-to-1 physical iPhones with live screen grid" },
      { zh: "定制行业筛选规则与专属品牌数字人训练", en: "Custom industry screening rules & brand avatar training" },
      { zh: "专属客户成功经理陪跑首月账号拆解与冷启动", en: "Dedicated launch engineer for Month-1 rollout" },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-reedit",
    q: { zh: "Matrix 是把别人的爆款原片二次剪辑拿去混发吗？", en: "Does Matrix simply re-edit or repost existing viral clips?" },
    a: {
      zh: "不是二次剪辑。当你在营销助手指定参考某个对标账号的近期作品时，AI 学习的是它的爆款题材、钩子节奏与叙事结构，并结合你的产品卖点生成全新的画面、字幕和英文标签；同时会自动跳过纯真人日记等不适合复用的帖子，避免搬运降权。",
      en: "Never. When you point Marketing Agent at a benchmark account, it extracts only the winning hook pacing and narrative structure, generates completely fresh visuals, captions and English tags for your product, and automatically skips personal vlogs.",
    },
  },
  {
    id: "faq-safety",
    q: { zh: "几十上百个账号放在同一个后台，账号安全和数据隔离怎么做？", en: "How are account security and team isolation guaranteed at scale?" },
    a: {
      zh: "系统在权限层面做了严格隔离，账号登录信息仅对本团队成员可见；素材库按「项目 - 账号 - 日期」规范归档防止多号混发同片。同时后台配备异常监测与自动暂停机制，一旦某账号遇到平台提示或风险征兆会立刻停止执行并在总览提醒；高安全需求客户（如谷音）还可选择一机一号实体 iPhone 托管并实时巡检屏幕。",
      en: "Credentials stay strictly private to your workspace, and media assets are archived by Project-Account-Date so two accounts never upload the same file. Anomaly auto-pause halts any account immediately upon a platform prompt, and optional 1-to-1 physical iPhone hosting provides live screen diagnostics.",
    },
  },
  {
    id: "faq-avatar",
    q: { zh: "没有海外实拍团队或出镜达人，能做欧美本地化短视频吗？", en: "Can we run localized US/EU video accounts without an overseas shoot crew?" },
    a: {
      zh: "可以。参考 LIFEFRIEND 美国女性健康案例，团队直接在后台结合 AI 数字人技术打造了 2 位医生专家号与 2 位不同年龄段主妇人设号，不用联系海外实拍模特就累计发出 263 条科普短视频；此外视频模板中心内置了开箱、腕表拆解、美妆对比、广告片等 12 类模版可直接替换商品生成。",
      en: "Yes. Like LIFEFRIEND Wellness, you can pair AI digital human avatars across doctor and consumer personas (263 US videos shipped with zero live studio shoots), or drop your product into 12 built-in template categories.",
    },
  },
  {
    id: "faq-start",
    q: { zh: "我们第一次尝试社媒矩阵，建议从多少个账号起步？", en: "How many accounts should a team launch with on day one?" },
    a: {
      zh: "建议先走小规模验证：挑选 1–2 个目标平台、先配置 5–10 个细分账号（如先分出 3 个不同卖点或人设方向）。在总览里跑通从「营销助手出计划 → 做内容 → 日历发布 → 日常暖号 → 数据复盘」的完整闭环，看到跑出来的号和内容模型后，再复制扩号到 30–99 个规模。",
      en: "Start with a focused 5–10 account pilot across 1–2 platforms to test 3 distinct value angles or personas. Once your first winning accounts emerge inside the analytics overview, replicate seamlessly to 30–99+ accounts.",
    },
  },
];

export const CAPACITY_SEGMENTS = [
  { id: "tiktok", label: { zh: "TikTok 托管节点", en: "TikTok nodes" }, count: 68, color: TOKENS.pink, samplePrefix: "@tk.matrix." },
  { id: "x", label: { zh: "X 百号声量节点", en: "X cluster nodes" }, count: 48, color: TOKENS.blue, samplePrefix: "@x.voice." },
  { id: "ig", label: { zh: "Instagram Reels 节点", en: "Instagram Reels" }, count: 32, color: TOKENS.green, samplePrefix: "@ig.reels." },
  { id: "other", label: { zh: "YT / FB / Reddit / Threads", en: "YT / FB / RD / TH" }, count: 28, color: TOKENS.lavender, samplePrefix: "@omni.node." },
];
export const TOTAL_CAPACITY_NODES = 200;

export function tBi(text: BiText, lang: Lang): string {
  return text[lang];
}
