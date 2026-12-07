export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PlatformCardItem {
  id: string;
  name: string;
  cnRole: string;
  accentHex: string;
  headlineStat: string;
  summary: string;
  capabilities: string[];
  realHandleSample: string;
}

export interface TargetScenario {
  id: string;
  label: string;
  title: string;
  summary: string;
  benchmarkClient: string;
  accountScale: string;
  highlightMetric: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  detail: string;
  moduleTag: string;
}

export interface ScreeningLogEntry {
  id: string;
  date: string;
  title: string;
  verdict: '通过' | '跳过';
  reason: string;
}

export interface ContentTaskRow {
  title: string;
  caption: string;
  generatedAt: string;
  status: '已生成' | '待排期' | '已发布';
  duration: string;
}

export interface VideoTemplateCard {
  id: string;
  category: string;
  title: string;
  duration: string;
  styleNote: string;
  accentClass: string;
}

export interface DiagnosticDevice {
  slot: string;
  handle: string;
  platform: 'TikTok' | 'Instagram' | 'YouTube' | 'X';
  niche: string;
  status: '在线运行' | '暖号中' | '待发布';
  views: string;
  likes: string;
}

export interface CalendarScheduleItem {
  day: string;
  dateLabel: string;
  account: string;
  platform: string;
  title: string;
  time: string;
  state: '成功' | '已安排';
}

export interface MediaAssetItem {
  filename: string;
  account: string;
  date: string;
  type: '口播成片' | '开箱模板' | '静奢建筑' | '产品混剪';
  usageStatus: '草稿使用' | '已排期' | '待绑定';
}

export interface AutomationTaskEntry {
  taskName: string;
  account: string;
  timestamp: string;
  duration: string;
  status: '已完成' | '待执行' | '执行中';
}

export interface AccountAnalyticsRow {
  account: string;
  platform: string;
  nicheNote: string;
  followers: string;
  interactions: string;
  works: string;
  published: string;
  views: string;
  status: '正常活跃' | '稳定发布';
}

export interface FeaturedCaseStudy {
  id: string;
  client: string;
  industry: string;
  platformSummary: string;
  headline: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  secondaryMetrics: { label: string; value: string }[];
  visualMode:
    | 'alibaba-matrix'
    | 'guyin-devices'
    | 'decorlife-calendar'
    | 'ai-99-overview'
    | 'lifefriend-avatars'
    | 'pixverse-warmup'
    | 'ai-contest-tasks'
    | 'auto-parts-screens'
    | 'cross-platform-calendar'
    | 'facebook-automation';
  accountSamples: { handle: string; role: string; stat: string }[];
  workflowBreakdown: string[];
  diagnosticHighlight: string;
}

export interface ClientOverviewRow {
  client: string;
  platforms: string;
  accountCount: string;
  coreCapability: string;
  verifiedResult: string;
  category: '跨境电商' | 'AI / App' | '品牌出海' | '多平台运营';
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: string;
  scaleLimit: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '1,625万+',
    label: '阿里国际站两月播放量',
    detail: '580 条视频发布 · 167 条破万播放',
  },
  {
    value: '99 个',
    label: '单工作区同步账号矩阵',
    detail: '7 天产出 178 条内容 · 130 项关键行动',
  },
  {
    value: '33 台',
    label: '独立 iPhone 实时托管',
    detail: '27 TikTok + 3 IG + 3 YT 实时屏幕诊断',
  },
  {
    value: '7 大平台',
    label: '统一后台协同运营',
    detail: 'TikTok · IG · X · YT · FB · Reddit · Threads',
  },
];

export const PLATFORM_CARDS: PlatformCardItem[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    cnRole: '短视频矩阵引流与数字人口播',
    accentHex: '#25F4EE',
    headlineStat: '580 条实测 · 41 条破十万',
    summary:
      '适合跨境电商选品拆箱、女装穿戴甲、水晶手串、AI数字人健康科普与 App 场景展示，支持账号与素材严格隔离。',
    capabilities: [
      '按品类/人设拆分子账号与对标博主备注',
      '内置 12 类视频模板（开箱、对比、广告、UGC）',
      '支持独立物理 iPhone 绑定与实时屏幕巡检',
    ],
    realHandleSample: '@diy.BraceletCrafts · 1.1万粉 / 5.6万赞',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    cnRole: 'Reels 与高质感视觉矩阵分发',
    accentHex: '#E1306C',
    headlineStat: '多平台同素材跨号隔离排期',
    summary:
      '面向家居设计、美妆香氛、户外与汽配品牌，统一管理 Reels 短片排期与日常关注、点赞互动节奏。',
    capabilities: [
      '素材库按「账号+日期」命名防混发',
      '支持 360° 产品拆解与静奢建筑风格模板',
      '与 TikTok / YouTube 共用同一套日历队列',
    ],
    realHandleSample: '@thequietaddress · 静奢建筑设计模板',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    cnRole: '百号级声量矩阵与主题暖号',
    accentHex: '#94A3B8',
    headlineStat: '99 账号实测 · 日均 178 内容',
    summary:
      '单工作区即可管理 99 个 X 账号，自动按主题（喜剧、定格动画、AI 工具测评）每日暖号浏览并执行 AI 筛选创作。',
    capabilities: [
      '自然语言指令驱动：筛选热点帖子并自动判定通过/跳过',
      '7 天完成 1,357 项主题浏览与互动任务',
      '每账号独立标注「对标博主」与粉丝/互动走势',
    ],
    realHandleSample: 'AI 工具测评矩阵 · 99/99 在线活跃',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    cnRole: 'Shorts 赛事传播与 DIY 长尾流量',
    accentHex: '#FF0000',
    headlineStat: '36 账号多平台汽配/赛事联动',
    summary:
      '同步承接 AI 视频筛选与新片制作，适用于赛事征集混剪、汽配 DIY 改装教程及品牌出海短视频沉淀。',
    capabilities: [
      '一句指令从对标号生成 15s–45s 全新结构成片',
      '统一归档已发布视频数、观看次数与互动率',
      '支持与 TikTok、IG 账号共用实时设备诊所',
    ],
    realHandleSample: '越野汽配矩阵 · 8 个 YT 号同步教程浏览',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    cnRole: '日常活跃互动与精准主题触达',
    accentHex: '#1877F2',
    headlineStat: '10 账号 7 天 227 关键行动',
    summary:
      '通过纯自然语言配置日常任务清单（浏览相关内容、搜索主题、关注同类账号、参与讨论），自动留痕执行时长与结果。',
    capabilities: [
      '近 7 天稳定完成 302 项自动化互动任务',
      '单次任务耗时精确记录（如 623.5 秒）与异常中断保护',
      '账号出现风控征兆立即自动暂停并弹窗提示',
    ],
    realHandleSample: 'FB 矩阵号 · 近7天 227 关键行动',
  },
  {
    id: 'reddit-threads',
    name: 'Reddit & Threads',
    cnRole: '高信任社区讨论与跨平台口碑',
    accentHex: '#FF4500',
    headlineStat: '45 账号跨平台统一台账',
    summary:
      '把 Reddit 与 Threads 纳入同一套 Matrix 工作台，和主流短视频平台一起追踪发布状态、互动数据与账户健康度。',
    capabilities: [
      '6 平台账号集中列表查看在线状态与作品数量',
      '按行业话题温养账号社区权重，避免机械刷屏',
      '分账号与时间范围一键导出复盘数据',
    ],
    realHandleSample: '跨平台运营客户 · 104 条已发布协同',
  },
];

export const TARGET_SCENARIOS: TargetScenario[] = [
  {
    id: 'crossborder',
    label: '跨境品类矩阵引流',
    title: '一个行业拆出 16+ 细分垂直号，批量承接全球自然流量',
    summary:
      '参考阿里国际站实操：将蜡烛首饰打包、水晶手串、穿戴甲、桌游、露营装备等拆为独立账号，两个月发布 580 条视频收获 1,625 万+ 播放。',
    benchmarkClient: '阿里国际站 TikTok 矩阵',
    accountScale: '23 个账号（16 个核心达标号）',
    highlightMetric: '1,625万+ 播放 · 78,281 净增粉',
  },
  {
    id: 'saas-app',
    label: 'App 与 AI 工具全域推广',
    title: '用 AI 拆解爆款结构重新生成新片，十号到百号协同放量',
    summary:
      '参考 DecorLife APP 与 AI 工具客户：营销助手自动筛掉真人出镜等低效帖，按爆款结构生成全新英文配文与画面，并自动完成置顶与外链维护。',
    benchmarkClient: 'DecorLife & AI 工具矩阵',
    accountScale: '7 个垂直设计号 / 99 个 X 测评号',
    highlightMetric: '288 条发布零混号 · 130 关键行动/周',
  },
  {
    id: 'health-ip',
    label: '大健康 / 消费品人设 IP',
    title: 'AI 数字人医生与真实受众分身，零实拍日更垂直科普',
    summary:
      '参考 LIFEFRIEND 女性健康案例：围绕 PCOS 激素、备孕、产后与更年期建立 4 个不同人设号，结合 AI 数字人口播快速跑通美国垂直市场。',
    benchmarkClient: 'LIFEFRIEND 保健品矩阵',
    accountScale: '4 组美区 TikTok 专家/主妇人设号',
    highlightMetric: '累计 263 条高垂直口播视频',
  },
  {
    id: 'device-isolation',
    label: '高安全实体设备隔离运营',
    title: '一机一号真实物理环境托管，后台实时查看每块手机屏幕',
    summary:
      '参考谷音多平台矩阵：33 个账号对应 33 台独立 iPhone，在 Matrix「高级诊断」直接预览实时屏幕状态，登录凭证仅对本团队成员可见。',
    benchmarkClient: '谷音多平台设备矩阵',
    accountScale: '33 台在线 iPhone（27 TK + 3 IG + 3 YT）',
    highlightMetric: '556 条作品 · 6,050 点赞稳定运行',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: '01',
    title: '定方向',
    subtitle: '首页输入品牌与目标，直接给出配置方案',
    detail:
      '向营销助手说明品牌定位、目标市场或产品卖点，系统自动拆解账号矩阵配置建议、对标参考思路与每周运营计划。',
    moduleTag: '概述 · 营销助手',
  },
  {
    stepNumber: '02',
    title: '配账号',
    subtitle: '7 大平台账号统一台账，绑定实体设备',
    detail:
      '在同一列表查看所有账号的平台归属、在线状态、粉丝/作品/点赞数据与「对标博主」备注；支持实体 iPhone 实时屏幕诊断。',
    moduleTag: '账户 · 高级诊断',
  },
  {
    stepNumber: '03',
    title: '做内容',
    subtitle: '拆解爆款题材结构生成全新片，绝非二次剪辑',
    detail:
      '指令助手「参考某个对标号近期高互动结构创作」，AI 自动过滤低效贴并生成全新画面、新文案与英文标签，也可一键套用 12 类视频模板。',
    moduleTag: '营销助手 · 视频模板',
  },
  {
    stepNumber: '04',
    title: '排期发布',
    subtitle: '素材按账号隔离入库，进日历到点自动发出',
    detail:
      '生成成片按「项目 - 账号 - 日期」规范归档至团队素材库，排入月/周/列表发布日历定时直发，发后自动执行置顶或检查外链。',
    moduleTag: '出版(日历) · 媒体库',
  },
  {
    stepNumber: '05',
    title: '日常活跃',
    subtitle: '按设定节奏浏览、搜索、关注与温和参与讨论',
    detail:
      '用自然语言设定新号预热周或日常活跃任务，系统按设定时长模拟真实浏览习惯，异常提示即刻暂停并保留完整执行历史。',
    moduleTag: '自动化 · 执行历史',
  },
  {
    stepNumber: '06',
    title: '看结果',
    subtitle: '总览监测异常，数据分析按账号复盘放量',
    detail:
      '打开总览即时掌握「等待审核」「需关注账号」「已安排帖子」；在数据分析模块按账号对比观看次数与互动率，快速锁定跑出来的账号。',
    moduleTag: '总览 · 数据分析',
  },
];

export const AGENT_PRESET_PROMPTS = [
  {
    id: 'benchmark-video',
    label: '参考对标账号结构批量创作',
    prompt:
      '参考对标账号最近 7 天互动最高的视频，跳过纯真人出镜日常，提炼爆款结构，新生成 3 条 15-45 秒英文版短视频并附带话题标签。',
  },
  {
    id: 'warmup-week',
    label: '新账号 7 天预热冷启动计划',
    prompt:
      '为 27 个新接入的 TikTok 账号配置第 1 周预热策略：每日浏览对应垂类内容 10 分钟、搜索 2 个长尾词、关注 1 位同类创作者并温和互动 1 条。',
  },
  {
    id: 'post-publish-clean',
    label: '发后评论区维护与转化检查',
    prompt:
      '针对 DecorLife 今日已发布的 6 条短视频，发布 30 分钟后检查视频是否正常公开可见、置顶引导下载评论并核对主页链接状态。',
  },
];

export const SCREENING_LOG_ENTRIES: ScreeningLogEntry[] = [
  {
    id: '#1134',
    date: '2026-11-24',
    title: 'Creator Vlog: Morning Studio Coffee & Desk Setup',
    verdict: '跳过',
    reason: '真人出镜日常口播占比过高，不适合无真人矩阵模板复刻',
  },
  {
    id: '#1135',
    date: '2026-11-24',
    title: 'Chroma Crystal Awards Season 2 Official Montage',
    verdict: '通过',
    reason: '高视觉冲击剪辑结构，适合重制 45s 赛事亮点混剪',
  },
  {
    id: '#1138',
    date: '2026-11-23',
    title: 'Personal Diary Reflection in Rainy Tokyo',
    verdict: '跳过',
    reason: '强个人叙事难以复用至工具评测类矩阵账号',
  },
  {
    id: '#1139',
    date: '2026-11-23',
    title: 'Nothing Happened Just Dance Cat Looping Trend',
    verdict: '通过',
    reason: '15s 高完播节奏模板，适合替换宠物+产品反转画面',
  },
  {
    id: '#1141',
    date: '2026-11-22',
    title: 'Black Friday Cat Boxing Face-Off Viral Edit',
    verdict: '通过',
    reason: '强钩子对比节奏，可直接匹配黑五促销卖点生成新片',
  },
];

export const CONTENT_TASKS: ContentTaskRow[] = [
  {
    title: 'Nothing Happened Just Dance Cat 15s',
    caption:
      'Wait for the drop at 0:06. Built this looping cat scene in seconds. #aivideo #catdance #creativeai',
    generatedAt: '11-24 14:22',
    status: '已发布',
    duration: '15s',
  },
  {
    title: 'Chroma Crystal Awards Season 2 Montage 45s',
    caption:
      'Season 2 visual showcase is open. Submit your wildest AI scene before Friday. #chromaawards #filmmaking',
    generatedAt: '11-24 14:25',
    status: '待排期',
    duration: '45s',
  },
  {
    title: 'Black Friday Cat Boxing Face-Off 15s',
    caption:
      'Round 1 vs Round 2 energy for your Black Friday deal drop. #blackfriday #viralshort #motiondesign',
    generatedAt: '11-24 14:28',
    status: '已生成',
    duration: '15s',
  },
  {
    title: 'Quiet Luxury Mediterranean Villa Reveal',
    caption:
      'One photo turned into 3 architectural mood concepts in DecorLife. #interiordesign #quietluxury #homedecor',
    generatedAt: '11-24 11:05',
    status: '已发布',
    duration: '18s',
  },
];

export const VIDEO_TEMPLATES: VideoTemplateCard[] = [
  {
    id: 'tpl-watch',
    category: '广告',
    title: '机械腕表 360° 悬浮爆炸拆解片',
    duration: '15s',
    styleNote: '工业微距 · 精密金属光影',
    accentClass: 'from-sky-500/25 via-indigo-500/10 to-transparent',
  },
  {
    id: 'tpl-unbox',
    category: '产品开箱',
    title: '香氛蜡烛 / 礼盒第一视角开箱 ASMR',
    duration: '20s',
    styleNote: '丝带拆封 · 礼物仪式感高完播',
    accentClass: 'from-amber-500/25 via-orange-500/10 to-transparent',
  },
  {
    id: 'tpl-nail',
    category: '美妆',
    title: '穿戴甲上手对比与自然光特写展示',
    duration: '12s',
    styleNote: '前后对比 · 强购买引导',
    accentClass: 'from-rose-500/25 via-pink-500/10 to-transparent',
  },
  {
    id: 'tpl-ugc',
    category: 'UGC',
    title: 'AI 数字人健康顾问科普口播模板',
    duration: '30s',
    styleNote: '美式诊所景别 · 自动双语字幕',
    accentClass: 'from-emerald-500/25 via-teal-500/10 to-transparent',
  },
  {
    id: 'tpl-bf',
    category: '黑色星期五',
    title: '汽水罐冰镇水珠爆裂与促销倒计时',
    duration: '15s',
    styleNote: '高速快切 · 强折扣视觉冲击',
    accentClass: 'from-violet-500/25 via-purple-500/10 to-transparent',
  },
  {
    id: 'tpl-kitchen',
    category: '餐饮',
    title: '便携榨汁机多色果饮一镜到底演示',
    duration: '18s',
    styleNote: '居家台面 · 厨房好物高频转化',
    accentClass: 'from-cyan-500/25 via-blue-500/10 to-transparent',
  },
];

export const DIAGNOSTIC_DEVICES: DiagnosticDevice[] = [
  {
    slot: 'iPhone #01',
    handle: '@rpfmojrrj9',
    platform: 'TikTok',
    niche: '好物混剪测试',
    status: '在线运行',
    views: '5,291',
    likes: '367 互动',
  },
  {
    slot: 'iPhone #02',
    handle: '@pzicgpnha2',
    platform: 'TikTok',
    niche: '生活创意短片',
    status: '在线运行',
    views: '3,885',
    likes: '345 互动',
  },
  {
    slot: 'iPhone #03',
    handle: '@x4hx1dv889',
    platform: 'TikTok',
    niche: '垂类场景测试',
    status: '暖号中',
    views: '2,940',
    likes: '275 互动',
  },
  {
    slot: 'iPhone #04',
    handle: '@diy.BraceletCrafts',
    platform: 'TikTok',
    niche: '水晶手串定制',
    status: '在线运行',
    views: '148万+',
    likes: '5.6万赞',
  },
  {
    slot: 'iPhone #05',
    handle: '@staysomewherebeautiful',
    platform: 'TikTok',
    niche: 'AI 梦想民宿',
    status: '待发布',
    views: '42.6万',
    likes: '5.3% 互动',
  },
  {
    slot: 'iPhone #06',
    handle: '@dr.ethanpcoshormonehelp',
    platform: 'TikTok',
    niche: 'PCOS 健康科普',
    status: '在线运行',
    views: '31.4万',
    likes: '1.8万赞',
  },
  {
    slot: 'iPhone #07',
    handle: '@thequietaddress',
    platform: 'Instagram',
    niche: '静奢建筑灵感',
    status: '在线运行',
    views: '18.2万',
    likes: '9,420 赞',
  },
  {
    slot: 'iPhone #08',
    handle: '@space.imagine',
    platform: 'YouTube',
    niche: 'AI 特效 Shorts',
    status: '暖号中',
    views: '15,000',
    likes: '276 互动',
  },
];

export const CALENDAR_SCHEDULES: CalendarScheduleItem[] = [
  {
    day: '周一',
    dateLabel: '12/07',
    account: '@staysomewherebeautiful',
    platform: 'TikTok',
    title: 'AI 悬崖民宿日落改造前后对比',
    time: '09:30 EST',
    state: '成功',
  },
  {
    day: '周二',
    dateLabel: '12/08',
    account: '@thequietaddress',
    platform: 'Instagram',
    title: '静奢极简客厅 3 套材质方案',
    time: '11:00 EST',
    state: '成功',
  },
  {
    day: '周三',
    dateLabel: '12/09',
    account: '@dr.ethanpcoshormonehelp',
    platform: 'TikTok',
    title: '数字人科普：PCOS 作息与饮食误区',
    time: '13:15 EST',
    state: '成功',
  },
  {
    day: '周四',
    dateLabel: '12/10',
    account: '@diy.BraceletCrafts',
    platform: 'TikTok',
    title: '紫水晶与月光石定制穿线全过程',
    time: '16:00 EST',
    state: '成功',
  },
  {
    day: '周五',
    dateLabel: '12/11',
    account: '@wheregardensgrow',
    platform: 'TikTok',
    title: '庭院玻璃花房四季光影设计',
    time: '10:45 EST',
    state: '已安排',
  },
  {
    day: '周六',
    dateLabel: '12/12',
    account: '@space.imagine',
    platform: 'X',
    title: 'Chroma Awards S2 45s 混剪帖',
    time: '18:00 EST',
    state: '已安排',
  },
];

export const MEDIA_ASSETS: MediaAssetItem[] = [
  {
    filename: 'DecorLife CTA - littlesomewhere2 - 20261121.mp4',
    account: '@littlesomewhere2',
    date: '2026-11-21',
    type: '静奢建筑',
    usageStatus: '已排期',
  },
  {
    filename: 'Crystal Bracelet Macro - diy.BraceletCrafts - 20261119.mp4',
    account: '@diy.BraceletCrafts',
    date: '2026-11-19',
    type: '开箱模板',
    usageStatus: '草稿使用',
  },
  {
    filename: 'PCOS Hormone Guide - dr.ethan - 20261110.mp4',
    account: '@dr.ethanpcoshormonehelp',
    date: '2026-11-10',
    type: '口播成片',
    usageStatus: '已排期',
  },
  {
    filename: 'Chroma S2 Montage 45s - space.imagine - 20261124.mp4',
    account: '@space.imagine',
    date: '2026-11-24',
    type: '产品混剪',
    usageStatus: '待绑定',
  },
];

export const AUTOMATION_LOG: AutomationTaskEntry[] = [
  {
    taskName: '动作喜剧类视频浏览 · 10分钟（随机点赞 2 条）',
    account: 'X 测评矩阵 #14',
    timestamp: '今天 14:12',
    duration: '623.5 秒',
    status: '已完成',
  },
  {
    taskName: '定格动画与奇幻短片主题搜索 · 10分钟',
    account: 'X 测评矩阵 #27',
    timestamp: '今天 13:50',
    duration: '598.2 秒',
    status: '已完成',
  },
  {
    taskName: '发布后置顶引导评论并核对主页 Bio 链接',
    account: '@staysomewherebeautiful',
    timestamp: '今天 12:35',
    duration: '84.1 秒',
    status: '已完成',
  },
  {
    taskName: '越野汽配 DIY 改装安装教程浏览 · 20分钟',
    account: '@offroad_build_04',
    timestamp: '队列排程 16:00',
    duration: '预计 1,200 秒',
    status: '待执行',
  },
];

export const ACCOUNT_ANALYTICS_ROWS: AccountAnalyticsRow[] = [
  {
    account: '@diy.BraceletCrafts',
    platform: 'TikTok',
    nicheNote: '对标：手工水晶定制头部号',
    followers: '11,100',
    interactions: '56,000',
    works: '46',
    published: '38',
    views: '3,420,800',
    status: '正常活跃',
  },
  {
    account: '@staysomewherebeautiful',
    platform: 'TikTok',
    nicheNote: '对标：AI 梦想民宿打卡号',
    followers: '8,920',
    interactions: '5.3% 互动率',
    works: '64',
    published: '62',
    views: '1,284,500',
    status: '稳定发布',
  },
  {
    account: '@diy.papercrafting',
    platform: 'TikTok',
    nicheNote: '对标：DIY 贺卡礼品定制',
    followers: '1,585',
    interactions: '8,964',
    works: '39',
    published: '35',
    views: '412,900',
    status: '正常活跃',
  },
  {
    account: '@dr.ethanpcoshormonehelp',
    platform: 'TikTok',
    nicheNote: '对标：美区医生科普口播',
    followers: '6,410',
    interactions: '18,240',
    works: '72',
    published: '70',
    views: '695,300',
    status: '稳定发布',
  },
  {
    account: '@rpfmojrrj9',
    platform: 'TikTok',
    nicheNote: '绑定设备：iPhone #01',
    followers: '428',
    interactions: '367',
    works: '24',
    published: '22',
    views: '5,291',
    status: '正常活跃',
  },
  {
    account: '@pzicgpnha2',
    platform: 'TikTok',
    nicheNote: '绑定设备：iPhone #02',
    followers: '315',
    interactions: '345',
    works: '21',
    published: '19',
    views: '3,885',
    status: '正常活跃',
  },
];

export const FEATURED_CASES: FeaturedCaseStudy[] = [
  {
    id: 'alibaba-intl',
    client: '阿里国际站',
    industry: '跨境 B2B 品类引流',
    platformSummary: 'TikTok · 23 个账号（16 个达标号）',
    headline: '16 个细分选品矩阵号，两月产出 580 条视频收割 1,625 万+ 播放',
    primaryMetric: '1,625万+',
    primaryMetricLabel: '4–5 月累计视频播放量',
    secondaryMetrics: [
      { label: '发布视频总数', value: '580 条' },
      { label: '16 号总粉丝量', value: '78,281' },
      { label: '破万 / 破十万视频', value: '167 / 41 条' },
    ],
    visualMode: 'alibaba-matrix',
    accountSamples: [
      { handle: '穿戴甲垂类号', role: '手工甲片上手展示', stat: '14,000 粉' },
      { handle: '@diy.BraceletCrafts', role: '水晶手串串珠过程', stat: '11,100 粉 · 5.6万赞' },
      { handle: '@diy.papercrafting', role: 'DIY 贺卡火漆章', stat: '1,585 粉 · 8,964赞' },
      { handle: '@fun.toys', role: '创意减压玩具实拍', stat: '1,350 粉 · 1.8万赞' },
    ],
    workflowBreakdown: [
      '把国际站热销选品（穿戴甲、水晶手串、蜡烛首饰打包、桌游、露营、氛围灯等）切为 23 个独立垂直号',
      '单品类持续高频输出，4 月 1 日至 5 月 31 日共发出 580 条视频，跑出 14 条 30 万+ 播放爆款',
      '同时测试火柴人/卡通故事号作为低成本外溢流量补充，16 个核心号全部突破千粉门槛',
    ],
    diagnosticHighlight: '单穿戴甲账号突破 14,000 粉，双水晶手串账号分别破 11,100 与 10,300 粉。',
  },
  {
    id: 'guyin-devices',
    client: '谷音多平台矩阵',
    industry: 'AI 工具 · 实体设备隔离',
    platformSummary: 'TikTok 27 + IG 3 + YT 3 · 共 33 台在线 iPhone',
    headline: '33 个跨平台账号绑定 33 台独立 iPhone，后台实时屏幕诊所护航长跑',
    primaryMetric: '33 台',
    primaryMetricLabel: '实体 iPhone 一机一号实时在线',
    secondaryMetrics: [
      { label: 'TikTok 累计作品', value: '556 条' },
      { label: '累计收获点赞', value: '6,050' },
      { label: '单号最高播放', value: '5,291 次' },
    ],
    visualMode: 'guyin-devices',
    accountSamples: [
      { handle: '@rpfmojrrj9', role: 'iPhone #01 · TikTok', stat: '5,291 播放 · 367 互动' },
      { handle: '@pzicgpnha2', role: 'iPhone #02 · TikTok', stat: '3,885 播放 · 345 互动' },
      { handle: '@x4hx1dv889', role: 'iPhone #03 · TikTok', stat: '61 粉 · 275 互动' },
    ],
    workflowBreakdown: [
      '27 个 TikTok、3 个 Instagram、3 个 YouTube 全部在 Matrix 统一列表按平台管理状态与作品量',
      '通过「高级诊断 -> Live device screens」实时查看每台 iPhone 当前画面，确认零异常掉线',
      '团队账号密码与凭证严格隔离，仅本团队可见，降低多人协作交接风险',
    ],
    diagnosticHighlight: '全量 33 台物理手机 7×24 在线状态透明可视，无需人工逐台翻看真机。',
  },
  {
    id: 'decorlife-app',
    client: 'DecorLife APP',
    industry: 'AI 室内设计出海 App',
    platformSummary: 'TikTok · 7 个场景垂直设计号',
    headline: '288 条零串号精准日更，AI 静奢建筑与梦想民宿拉动 App 转化',
    primaryMetric: '5.3%',
    primaryMetricLabel: '核心号 @staysomewherebeautiful 互动率',
    secondaryMetrics: [
      { label: '累计成功发布', value: '288 条' },
      { label: '待发排期队列', value: '2 条' },
      { label: '账号资产命名', value: '项目-账号-日期' },
    ],
    visualMode: 'decorlife-calendar',
    accountSamples: [
      { handle: '@staysomewherebeautiful', role: 'AI 梦想民宿打卡', stat: '5.3% 互动率' },
      { handle: '@thequietaddress', role: 'AI 静奢建筑空间', stat: '日历定时直发' },
      { handle: '@wheregardensgrow', role: 'AI 花园与小屋逃离', stat: '素材独立隔离' },
    ],
    workflowBreakdown: [
      '围绕同一款设计 App 拆出「民宿打卡」「静奢建筑」「小屋逃离」等 7 个不同风格主题号测试受众',
      '素材库按「DecorLife CTA - 账号 - 日期」规范命名隔离，彻底杜绝多号混发同片',
      '发布后自动执行置顶评论与引导链接核查，确保每一条曝光都能导向 App 下载页',
    ],
    diagnosticHighlight: '所有任务 332 项中 288 条成功发出并完成发后引流自检。',
  },
  {
    id: 'ai-99-accounts',
    client: '某 AI 工具百号测评矩阵',
    industry: 'SaaS / AI 工具海外声量',
    platformSummary: 'X (Twitter) · 99 个账号全量协同',
    headline: '单工作区 99/99 账号稳定在线，7 天产出 178 条内容与 1,357 次主题暖号',
    primaryMetric: '99 / 99',
    primaryMetricLabel: 'X 账号并发在线率',
    secondaryMetrics: [
      { label: '近 7 天产出内容', value: '178 条' },
      { label: '关键互动行动', value: '130 次' },
      { label: '已完成暖号任务', value: '1,357 项' },
    ],
    visualMode: 'ai-99-overview',
    accountSamples: [
      { handle: 'X 账号组 A (动作喜剧)', role: '对标喜剧视频博主', stat: '每日 10 分钟主题浏览' },
      { handle: 'X 账号组 B (定格动画)', role: '对标视觉艺术号', stat: '慢生活 vlog 穿插活跃' },
      { handle: 'X 账号组 C (奇幻短片)', role: 'AI 评测对比首发', stat: '129 已发布 · 41 待发' },
    ],
    workflowBreakdown: [
      '99 个 X 账号集中在一个工作台内，每个账号自带「对标博主」运营备注便于团队交接',
      '打开总览一目了然查看「1 等待审核」「0 需关注异常」「41 已安排帖子」与近 7 天活动曲线',
      '通过营销助手持续执行「动作喜剧 · 10分钟」「定格动画 · 10分钟」等拟人浏览任务养高号重',
    ],
    diagnosticHighlight: '单人可直观掌控百号规模执行进度，无需在几十个浏览器窗口间切换。',
  },
  {
    id: 'lifefriend-health',
    client: 'LIFEFRIEND 保健品',
    industry: '美国女性健康消费品',
    platformSummary: 'TikTok · 4 组数字人专家/主妇号',
    headline: '无需美国实地真人出镜，4 组 AI 数字人矩阵号累计发布 263 条专业科普',
    primaryMetric: '263 条',
    primaryMetricLabel: '截止 11 月 10 日累计发布量',
    secondaryMetrics: [
      { label: '专家医生人设', value: '2 个（男/女医生）' },
      { label: '受众分身主妇号', value: '2 个（35+ / 45+）' },
      { label: '实拍外包成本', value: '接近 0' },
    ],
    visualMode: 'lifefriend-avatars',
    accountSamples: [
      { handle: '@dr.ethanpcoshormonehelp', role: '男医生 · PCOS/激素科普', stat: '数字人高频口播' },
      { handle: '@dr.emma_usfertilityguide', role: '女医生 · 美国备孕指导', stat: '专业诊所景别' },
      { handle: '@hormonalhealthformoms', role: '35+ 主妇 · 荷尔蒙调理', stat: '高共鸣生活倾诉' },
      { handle: '@menopausebodytalks', role: '45+ 主妇 · 更年期健康', stat: '精准年龄分层触达' },
    ],
    workflowBreakdown: [
      '把美国女性健康需求拆分为 PCOS 激素、备孕指导、35+ 产后与 45+ 更年期四个独立垂直人设',
      '结合 AI 数字人口播技术替代昂贵的海外真人模特实拍，保持口型、字幕与景别稳定专业',
      '四个账号并行日更测试不同痛点脚本，截至 11 月 10 日已稳定产出 263 条视频资产',
    ],
    diagnosticHighlight: '用医生权威背书 + 同龄主妇共情双轨并跑，快速打透美区细分健康人群。',
  },
  {
    id: 'pixverse-warmup',
    client: 'Pixverse AI 视频平台',
    industry: 'AI 生成工具日常化运营',
    platformSummary: 'TikTok · 27 个账号渐进养号矩阵',
    headline: '27 个新号按「浏览 → 搜索 → 关注 → 讨论」梯度冷启动，首阶段突破 1.5 万播放',
    primaryMetric: '15,000',
    primaryMetricLabel: '冷启动期自然观看总量',
    secondaryMetrics: [
      { label: '同步孵化账号', value: '27 个 TikTok' },
      { label: '累计真实净粉', value: '562 粉' },
      { label: '真实用户互动', value: '276 次' },
    ],
    visualMode: 'pixverse-warmup',
    accountSamples: [
      { handle: '@space.imagine', role: 'AI 科幻视觉短片', stat: '高完播视觉账号' },
      { handle: '@jake_ent01', role: '娱乐创意特效测试', stat: '日常浏览+互动养号' },
      { handle: '@ava_magic', role: '奇幻转场灵感输出', stat: '渐进式加关注涨权重' },
    ],
    workflowBreakdown: [
      '避免新号一注册就猛发广告片，先用自动化任务执行 10 分钟垂类浏览、关键词搜索与同类关注',
      '在日常活跃权重建立后接入 AI 特效短片与爆款转场模板，降低限流风险',
      '按账号纬度单独追踪涨粉、互动和观看数变化，快速识别值得追加投流的种子号',
    ],
    diagnosticHighlight: '27 个新号平稳渡过冷启动风控敏感期，零批量封号损失。',
  },
  {
    id: 'ai-contest-6',
    client: '某 AI 视频赛事推广客户',
    industry: 'AI 视频创作与赛事营销',
    platformSummary: 'X · YouTube · TikTok · 6 个账号',
    headline: '一次营销助手对话完成 5 选 2 筛选并生成 3 条 15s–45s 赛事推广新片',
    primaryMetric: '5 选 3',
    primaryMetricLabel: '单次对话自动筛选与成片转化',
    secondaryMetrics: [
      { label: '协同平台覆盖', value: 'X / YT / TK' },
      { label: '账号矩阵规模', value: '6 个账号' },
      { label: '成片规格', value: '15s / 45s 双制式' },
    ],
    visualMode: 'ai-contest-tasks',
    accountSamples: [
      { handle: 'Post #1135 (通过)', role: 'Chroma Awards S2 奖杯金属片段', stat: '重制 45s 赛事混剪' },
      { handle: 'Post #1139 (通过)', role: '虎斑猫跳舞高完播节奏', stat: '重制 15s 趣味短片' },
      { handle: 'Post #1134 / #1138 (跳过)', role: '含持续真人特写自动过滤', stat: '防重复防低效拦截' },
    ],
    workflowBreakdown: [
      '营销助手按顺序核查对标历史作品 #1134 至 #1139，自动跳过含持续真人特写的 #1134 与 #1138',
      '选中无真人脸高视觉冲击的 #1135 与 #1139，按相同叙事节奏生成 3 条全新 15s / 45s 视频',
      '自动匹配 #JustDance、#BlackFriday、#AIAwards 等英文参赛话题并推入内容任务列表待排期',
    ],
    diagnosticHighlight: '与历史已复刻的 #1133 自动去重，成片一次对话直入素材库。',
  },
  {
    id: 'auto-parts-36',
    client: '某汽配电商客户',
    industry: '跨境汽车改装与越野配件',
    platformSummary: 'TikTok 14 + IG 9 + YT 8 + X 5 · 共 36 个账号',
    headline: '36 个越野配件账号跨 4 平台统一纳管，按细分改装话题自动养号获客',
    primaryMetric: '36 个',
    primaryMetricLabel: '4 平台越野配件矩阵账号',
    secondaryMetrics: [
      { label: 'TikTok / IG', value: '14 + 9 个' },
      { label: 'YouTube / X', value: '8 + 5 个' },
      { label: '日均主题暖号', value: '20 分钟 / 组' },
    ],
    visualMode: 'auto-parts-screens',
    accountSamples: [
      { handle: 'TikTok 改装矩阵 (14号)', role: 'Jeep Wrangler / 2026 改装件展示', stat: '关联 TikTok Shop 引流' },
      { handle: 'X 车型话题组 (5号)', role: '#Hellephant / SEMA 新品热议', stat: '垂直话题每日追评互动' },
      { handle: 'YouTube / IG (17号)', role: '皮卡车斗架安装 DIY 教程', stat: '长尾安装词精准触达' },
    ],
    workflowBreakdown: [
      '把 14 个 TikTok、9 个 Instagram、8 个 YouTube 与 5 个 X 账号纳入单一矩阵列表协同运营',
      '针对越野车改装群体，编排「改装安装 DIY 教程 · 20分钟」「皮卡车斗架」「平价改装件」等定向浏览任务',
      '所有真机终端实时显示于 Live device screens，直观核查多平台首页推荐流垂类纯度',
    ],
    diagnosticHighlight: '跨 4 个主流海外平台构建完整买家决策漏斗，让新号先熟悉买家生态。',
  },
  {
    id: 'cross-platform-45',
    client: '某跨平台运营客户',
    industry: '全渠道社媒分发与互动',
    platformSummary: 'X · TK · IG · FB · Reddit · Threads · 45 账号',
    headline: '6 大海外平台 45 账号统一管理，发布日历已稳定成功交付 104 条内容',
    primaryMetric: '104 条',
    primaryMetricLabel: '跨平台发布日历成功交付量',
    secondaryMetrics: [
      { label: '统一纳管账号', value: '45 个' },
      { label: '覆盖平台', value: '6 大海外平台' },
      { label: '日历总任务池', value: '155 项' },
    ],
    visualMode: 'cross-platform-calendar',
    accountSamples: [
      { handle: 'TikTok 宠物与生活方式组', role: '中世纪木质咖啡内饰 / 柯基日常', stat: '多号独立排期直发' },
      { handle: 'X 图文观点组', role: '珠宝 / 花园概念 / 互动短贴', stat: '同日历列表统一审阅' },
      { handle: '社区扩展节点', role: 'Instagram / FB / Reddit / Threads', stat: '跨平台日常活跃保持权重' },
    ],
    workflowBreakdown: [
      '45 个账号横跨 X、TikTok、Instagram、Facebook、Reddit、Threads 六大平台，告别多套后台切换',
      '发布日历列表视图将 X 与 TikTok 内容并排展示，「已安排 0 · 成功 104 · 所有任务 155」进度一目了然',
      '配套 8 路实时手机屏幕监测，确保图文、短视频与搜索词互动在不同平台合规落地',
    ],
    diagnosticHighlight: '单套日历列表即可总览 X 与 TikTok 全部已成功直发记录。',
  },
  {
    id: 'facebook-10',
    client: '某 Facebook 运营客户',
    industry: '社群互动与日常活跃托管',
    platformSummary: 'Facebook · 10 个日常互动账号',
    headline: '10 个 Facebook 账号用纯自然语言驱动互动，7 天完成 227 次关键行动',
    primaryMetric: '302 项',
    primaryMetricLabel: '自动化任务历史闭环总量',
    secondaryMetrics: [
      { label: '近 7 天关键行动', value: '227 次' },
      { label: '托管 Facebook 号', value: '10 个' },
      { label: '单次执行时长记录', value: '584s – 1,426s' },
    ],
    visualMode: 'facebook-automation',
    accountSamples: [
      { handle: 'FB 自然语言任务组 A', role: 'Designers Closet / 运动服饰搜索', stat: '单次耗时 745.4 秒完成' },
      { handle: 'FB 自然语言任务组 B', role: '手绘美食动画 / 本地品牌主页互动', stat: '1,426.7 秒深度浏览留痕' },
    ],
    workflowBreakdown: [
      '10 个 Facebook 账号全部采用「自然语言任务」模式：运营只需用文字写出动作要求即可下发执行',
      '系统自动执行浏览、关键词搜索、关注同类与参与讨论，7 天稳定沉淀 227 次关键行动',
      '自动化台账累计记录 646 项调度并成功闭环 302 项任务，每条附带精准秒级完成耗时日志',
    ],
    diagnosticHighlight: '无需编写复杂脚本，纯自然语言指令即完成 Facebook 矩阵日常合规活跃。',
  },
];

export const ALL_CLIENT_MATRIX_ROWS: ClientOverviewRow[] = [
  {
    client: '阿里国际站',
    platforms: 'TikTok',
    accountCount: '23 个',
    coreCapability: '16+ 细分品类号内容生产与爆款结构复刻',
    verifiedResult: '两月发布 580 条 · 1,625万+ 播放 · 7.8万粉',
    category: '跨境电商',
  },
  {
    client: '谷音',
    platforms: 'TikTok · Instagram · YouTube',
    accountCount: '33 个',
    coreCapability: '33 台独立 iPhone 托管 + 实时屏幕高级诊断',
    verifiedResult: '556 条 TikTok 作品 · 6,050 赞 · 最高单号 5,291 播',
    category: 'AI / App',
  },
  {
    client: 'DecorLife APP',
    platforms: 'TikTok',
    accountCount: '7 个',
    coreCapability: '素材按账号+日期隔离 · 发布日历 · 发后链接核查',
    verifiedResult: '288 条已发布 · 单号互动率 5.3%',
    category: 'AI / App',
  },
  {
    client: '某 AI 工具客户',
    platforms: 'X (Twitter)',
    accountCount: '99 个',
    coreCapability: '百号总览监测 + 分组主题浏览暖号',
    verifiedResult: '99/99 在线 · 7天 178 内容 · 1,357 项任务完成',
    category: 'AI / App',
  },
  {
    client: 'LIFEFRIEND 保健品',
    platforms: 'TikTok',
    accountCount: '4 个',
    coreCapability: 'AI 数字人医生与主妇分身口播矩阵',
    verifiedResult: '无真人实拍累计发出 263 条美区健康科普',
    category: '品牌出海',
  },
  {
    client: 'Pixverse',
    platforms: 'TikTok',
    accountCount: '27 个',
    coreCapability: '浏览 → 搜索 → 关注 → 讨论 渐进式冷启动',
    verifiedResult: '562 粉 · 276 互动 · 15,000 冷启自然观看',
    category: 'AI / App',
  },
  {
    client: '某 AI 视频工具（赛事推广）',
    platforms: 'X · YouTube · TikTok',
    accountCount: '6 个',
    coreCapability: '对标帖智能筛选（跳过真人/通过混剪）+ 一键出 3 条新片',
    verifiedResult: '单指令完成 5 选 3 判定并自动排期 3 条成片',
    category: 'AI / App',
  },
  {
    client: '某汽配电商客户',
    platforms: 'TikTok · Instagram · YouTube · X',
    accountCount: '36 个',
    coreCapability: '14 TK + 9 IG + 8 YT + 5 X 同步改装 DIY 话题养号',
    verifiedResult: '36 个越野改装号每日自动浏览安装教程 20 分钟',
    category: '跨境电商',
  },
  {
    client: '某跨平台运营客户',
    platforms: 'X · TikTok · IG · FB · Reddit · Threads',
    accountCount: '45 个',
    coreCapability: '六大海外社媒统一台账 · 发布与互动汇总分析',
    verifiedResult: '45 账号统一管理并完成 104 条内容协同发布',
    category: '多平台运营',
  },
  {
    client: '某 Facebook 运营客户',
    platforms: 'Facebook',
    accountCount: '10 个',
    coreCapability: '自然语言任务流：浏览、搜索、关注与讨论留痕',
    verifiedResult: '7 天完成 227 关键行动 · 302 项任务已闭环',
    category: '多平台运营',
  },
];

export const PRICING_PLANS: PricingTier[] = [
  {
    id: 'starter-matrix',
    name: '小规模验证版',
    tagline: '适合品牌冷启动，先用 5–10 个账号跑通发片与选品节奏',
    priceMonthly: '¥2,980',
    scaleLimit: '最多接入 10 个社媒账号（全平台通用）',
    features: [
      '接入 TikTok / IG / X / YT / FB / Reddit / Threads 任意 10 个账号',
      '营销助手：输入品牌与对标号自动生成周计划与脚本',
      '全套 12 类视频模板与按账号隔离的团队素材库',
      '月/周/列表发布日历与自动化暖号任务执行日志',
      '按账号维度查看粉丝、互动与视频观看次数变化',
    ],
    ctaText: '申请小规模验证开通',
  },
  {
    id: 'growth-matrix',
    name: '团队矩阵版',
    tagline: '适合跨境品类卖家与出海 App，多组垂直人设并发放量',
    priceMonthly: '¥7,800',
    scaleLimit: '最多接入 50 个社媒账号 · 多成员协同',
    popular: true,
    features: [
      '最多管理 50 个跨平台账号（支持类似 DecorLife / Pixverse / 汽配矩阵）',
      'AI 智能参考筛选：自动过滤真人贴并按爆款结构生成全新画面',
      '支持 AI 数字人口播批量生产，免海外实拍直出多语言内容',
      '团队数据隔离：登录凭证仅本团队可见 + 异常风控自动暂停保护',
      '发后维护任务链：自动检查链接、置顶引导评论与排期兜底',
    ],
    ctaText: '预约团队矩阵演示',
  },
  {
    id: 'enterprise-cluster',
    name: '百号集群 & 独立设备定制版',
    tagline: '适合百号级声量矩阵、集团化出海与一机一号物理托管需求',
    priceMonthly: '定制报价',
    scaleLimit: '100+ 账号并发 · 可选独立实体 iPhone 集群托管',
    features: [
      '支持 99+ 账号同工作区并发运营与千次级日常活跃任务调度',
      '可选配「一机一号」独立实体 iPhone 托管与 Live 实时屏幕诊断',
      '定制 AI 行业筛选规则与专属品牌数字人形象训练',
      '专属客户成功经理协助规划首月账号拆解与冷启动爬坡',
    ],
    ctaText: '联系定制百号集群方案',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-reedit',
    question: 'Matrix 是把别人的爆款原片二次剪辑拿去混发吗？',
    answer:
      '不是二次剪辑。当你在营销助手指定参考某个对标账号的近期作品时，AI 学习的是它的爆款题材、钩子节奏与叙事结构，并结合你的产品卖点生成全新的画面、字幕和英文标签；同时会自动跳过纯真人日记等不适合复用的帖子，避免搬运降权。',
  },
  {
    id: 'faq-safety',
    question: '几十上百个账号放在同一个后台，账号安全和数据隔离怎么做？',
    answer:
      '系统在权限层面做了严格隔离，账号登录信息仅对本团队成员可见；素材库按「项目 - 账号 - 日期」规范归档防止多号混发同片。同时后台配备异常监测与自动暂停机制，一旦某账号遇到平台提示或风险征兆会立刻停止执行并在总览提醒；对安全性要求极高的客户（如谷音），还可以选择一机一号的独立实体 iPhone 托管并随时查看实时手机屏幕。',
  },
  {
    id: 'faq-avatar',
    question: '没有海外实拍团队或出镜达人，能做欧美本地化短视频吗？',
    answer:
      '可以。参考 LIFEFRIEND 美国女性健康案例，团队直接在后台结合 AI 数字人技术打造了 2 位医生专家号与 2 位不同年龄段的主妇人设号，不用联系海外实拍模特就累计发出 263 条科普短视频；此外视频模板中心也内置了开箱、腕表拆解、美妆对比、广告片等 12 类模版可直接替换商品生成。',
  },
  {
    id: 'faq-start',
    question: '我们第一次尝试社媒矩阵，建议从多少个账号起步？',
    answer:
      '建议先走小规模验证：挑选 1–2 个目标平台、先配置 5–10 个细分账号（如先分出 3 个不同卖点或人设方向）。在总览里跑通从「营销助手出计划 → 做内容 → 日历发布 → 日常暖号 → 数据复盘」的完整闭环，看到跑出来的号和内容模型后，再复制扩号到 30–99 个规模。',
  },
];

export const PLATFORM_OPTIONS = [
  'TikTok',
  'Instagram',
  'X (Twitter)',
  'YouTube',
  'Facebook',
  'Reddit',
  'Threads',
];

export const SCALE_OPTIONS = [
  '5–10 个账号（小规模验证）',
  '15–30 个账号（垂直品类/人设矩阵）',
  '30–50 个账号（跨平台多区域扩张）',
  '99+ 账号或需要实体 iPhone 托管',
];
