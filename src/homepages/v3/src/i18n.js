const STORAGE_KEY = 'matrix.folio.lang.v1';
const VALID_LANGS = ['zh', 'en'];

let currentLang = VALID_LANGS.includes(document.documentElement.dataset.lang)
  ? document.documentElement.dataset.lang
  : 'zh';

const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export const COPY = {
  zh: {
    soWorkbench: '进入工作台 →',
    soLogin: '登录工作台',
    htmlLang: 'zh-CN',
    metaTitle: 'Matrix Social Studio — 多平台社媒矩阵运营平台',
    metaDesc: 'Matrix Social Studio 多平台社媒矩阵运营平台：把 TikTok、Instagram、X、YouTube、Facebook、Reddit 与 Threads 账号放进同一个后台，实现 AI 结构化内容生成、日历排期发布、日常暖号互动与分账号数据复盘。',
    skipLink: '跳至正文内容',
    pagerLabel: '章节',
    pagerMobilePrefix: '章节',
    pagerPrevAria: '上一章',
    pagerNextAria: '下一章',
    pagerNavAria: '章节导航',
    langSwitchLabel: 'EN',
    langSwitchAria: '切换为英文界面',
    langAnnounce: '已切换为简体中文界面',
    themeBtnLabel: '主题面板',

    // Section 01
    mastheadMeta: '多平台社媒矩阵运营平台 · 7 大海外社媒 · 10 组真实客户实证 · 290 个实测账号样本',
    s01Kicker: '01 — 平台总览 · Matrix Social Studio',
    s01H1L1: '一人驾驭庞大',
    s01H1L2: '社媒基建，引爆',
    s01H1L3: '真实口碑增长。',
    s01Lede: '将 TikTok、Instagram、X、YouTube、Facebook、Reddit 与 Threads 账号收归同一个后台：AI 按爆款结构生成全新成片、按日历准点自动直发、自然语言下发日常暖号任务，并在实体 iPhone 实时屏幕诊断与分账号复盘中沉淀复利增长。',
    s01CtaPrimary: '预约演示与试运行 →',
    s01CtaSecondary: '查看 10 组客户实测矩阵 ↓',
    s01ChartTitle: '实测矩阵账号点阵图，每格代表 1 个在管账号',
    s01ModeAll: '全部',
    s01ModePlatform: '按平台',
    s01ModeIndustry: '按行业',
    s01ModeScale: '按规模',
    kpi1Num: '150',
    kpi1Unit: '亿+',
    kpi1Cap: '全平台客户累计自然播放与有机分发曝光',
    kpi2Num: '5,000',
    kpi2Unit: '+',
    kpi2Cap: '活跃营销矩阵账号，统一接入 7 大海外社媒',
    kpi3Num: '100',
    kpi3Unit: 'M+',
    kpi3Cap: '累计为跨境品牌与出海 App 沉淀真实粉丝关注',
    kpi4Num: '5.3',
    kpi4Unit: '%',
    kpi4Cap: 'DecorLife 核心号实测自然互动率（行业基线 1.8%）',
    kpi4Delta: '↑ 3.5 pp',
    scrollCue: '向下滚动，或按 J / K 键浏览全部 10 组交互式矩阵洞察（按 G 切换 12 栏印刷网格）↓',

    // Section 02
    s02ChartATitle: '7 大海外社媒平台接入构成（100% 堆叠分布）',
    s02ChartBTitle: '四大核心业务场景账号分布（可排序）',
    s02Kicker: '02 — 七大平台统一后台',
    s02H2L1: '同一套工作台，',
    s02H2L2: '打通七大海外',
    s02H2L3: '社媒矩阵账号。',
    s02P1: 'Matrix 将 TikTok、Instagram、X (Twitter)、YouTube、Facebook、Reddit 与 Threads 全部纳入统一台账。运营人员在单一视图即可查看所有账号的在线状态、粉丝增量、作品数量与「对标博主」备注。',
    s02P2: '从阿里国际站 23 个 TikTok 细分选品号，到单工作区 99 个 X 测评账号与 45 账号跨六大平台代运营矩阵，系统按「项目 - 账号 - 日期」规范隔离每一份素材，彻底杜绝多号混发同片。',
    s02P3: '左侧汇总表追踪了 10 组标杆客户共 290 个实测账号的赛道分布与月均产出。将第 01 章总览点阵图切换至「按行业」后，悬停或聚焦本页任意表格行即可实时联动高亮对应账号集群。',
    s02P4: '每一幅图表下方均提供「查看数据表」展开按钮，确保可视化图形与结构化明细数据同步透明呈现。',

    // Section 03
    s03Kicker: '03 — 效能跃迁对比',
    s03H2L1: '用哑铃图直击',
    s03H2L2: '传统手工与矩阵',
    s03H2L3: '自动化的效能差。',
    s03P1: '传统社媒运营往往陷入反复剪辑、手动切换设备、错漏发后外链与人工刷屏暖号的低效泥潭。哑铃图中空心圆标注传统手工基线，实心圆锚定接入 Matrix Social Studio 后的实测达标率。',
    s03P2: '紫罗兰连接线代表关键能力跃升——多号零混发隔离率升至 99%（+45 pp）、实体设备实时巡检达 98%（+76 pp）、单人覆盖 30+ 账号能力提升 +73 pp；朱红线则清晰呈现重复人工剪辑耗时从 68% 骤降至 14%。',
    s03P3: '点击右侧分段排序按钮，可按 Matrix 表现、净提升幅度或传统基线平滑重排全部 8 项指标，配对的数据明细表也会实时同步排序。',
    s03P4: '通过 AI 拆解爆款结构自动生成全新画面与文案，搭配 12 类视频模板（开箱、对比、静奢建筑、AI 数字人口播等），极小团队也能持续高频产出优质本地化内容。',
    s03ChartTitle: '传统手工运营 vs Matrix 自动化矩阵（8 项核心指标）',
    s03SortMatrix: '按 Matrix 表现',
    s03SortDelta: '按提升幅度',
    s03SortManual: '按传统基线',

    // Section 04
    s04P1: '本页采用旋转大字百分比柱状图，实时对比不同标杆客户的矩阵运行构成。点击右侧任一客户实证标签，三根主柱高度、旋转滚动大数字与左侧核心指标摘要将同步联动更新。',
    s04P2: '在阿里国际站实操中，团队将穿戴甲、水晶手串、DIY 贺卡、露营装备拆为 23 个独立垂直号，两月发布 580 条视频，跑出 167 条破万与 41 条破十万播放爆款，累计收割 1,625 万+ 自然曝光。',
    s04P3: '在谷音 33 台实体 iPhone 矩阵与某 AI 工具 99 个 X 账号矩阵中，全量账号保持 99% 在线活跃，风控异常即刻自动暂停并在总览预警，让团队把精力聚焦于放大跑出来的爆款账号。',
    s04P4: '支持点击柱条或使用键盘左右方向键逐项检视精准占比与对比基线差值。',
    s04Kicker: '04 — 标杆客户实证表现',
    s04H2L1: '按客户实证切换，',
    s04H2L2: '实时检视矩阵',
    s04H2L3: '产出与执行构成。',
    s04BtnAll: '全部实证',
    s04BtnAlibaba: '阿里国际站',
    s04BtnGuyin: '谷音实机',
    s04BtnDecor: 'DecorLife',
    s04BtnAiX: 'AI 百号 X 矩阵',

    // Section 05
    s05Kicker: '05 — 六步运营闭环',
    s05H2L1: '从定方向到看结果，',
    s05H2L2: '六步跑通自然',
    s05H2L3: '流量增长飞轮。',
    s05P1: 'Matrix 将复杂的多账号社媒运营收敛为清晰的六步闭环：01 定方向 → 02 配账号 → 03 做内容 → 04 排期发布 → 05 日常活跃 → 06 看结果。右侧 SVG 增长轨迹随页面滚动实时绘制，直观呈现矩阵从冷启动到稳定放量的成熟度爬坡。',
    s05P2: '点击右侧时间轴上的任意方形节点（或用键盘左右方向键切换），下方详情卡片将同步展示对应后台模块、具体操作机制与业务价值。',
    s05ChartTitle: '矩阵增长成熟度轨迹与六步功能闭环节点',

    // Section 06
    s06Kicker: '06 — 复合放量演进',
    s06H2L1: '随滚动拆解百号',
    s06H2L2: '矩阵八周复合',
    s06H2L3: '自然流量爬坡。',
    s06LeadBody: '左侧固定叙事步骤随滚动自动联动右侧堆叠柱状图，演示多平台矩阵在 8 周内如何从冷启动验证（92 万曝光）逐级放量至 2,390 万+ 预测曝光；您也可随时开关任意渠道图例或切换绝对值 / 占比视图。',
    s06Tab0: 'W1–W2 冷启',
    s06Tab1: 'W3–W5 爆款',
    s06Tab2: 'W6–W8 全域',
    s06Step0Kicker: '阶段 01 · 冷启动验证与暖号养权',
    s06Step0Title: 'W1–W2：自然语言暖号与社群权重沉淀',
    s06Step0Body: '聚焦「X 百号声量」与「FB / Reddit 社区」渠道。参考 Pixverse 与 Facebook 客户实践，通过「浏览 → 搜索 → 关注 → 温和参与讨论」建立真实账号画像，避免新号冷启直接硬发导致限流。',
    s06Step1Kicker: '阶段 02 · 爆款结构复制放量',
    s06Step1Title: 'W3–W5：TikTok 垂直细分矩阵接管主增长',
    s06Step1Body: '高亮「TikTok 短视频」核心增长极。参考阿里国际站 16 个细分选品号与 LIFEFRIEND 4 组 AI 数字人医生/主妇人设号，复用已验证的高互动视频结构批量成片，单周曝光跃升至百万级。',
    s06Step2Kicker: '阶段 03 · 七平台协同与预测放量',
    s06Step2Title: 'W6–W8e：全渠道复利协同与规模扩号',
    s06Step2Body: '恢复全部 4 条内容渠道全彩展示，叠加 Instagram Reels 静奢视觉、YouTube Shorts 教程与赛事混剪；右侧斜线柱条清晰标示第 8 周扩号后的自然流量预测区间。',
    s06ModeAbs: '绝对曝光量',
    s06ModeShare: '渠道占比',

    // Section 07
    s07Kicker: '07 — 能力与平台适配热力图',
    s07H2L1: '十类出海业务场景，',
    s07H2L2: '精准匹配高回报',
    s07H2L3: '海外社媒矩阵。',
    s07P1: '全幅 10×5 热力矩阵量化了跨境选品、AI 工具百号测评、出海 App 静奢视觉、大健康数字人口播与越野汽配 DIY 等十类真实业务在各平台的实战适配度。点击任意列头即可实时排序，或拖动阈值滑块筛选高分组合。',
    s07P2: '每个单元格均支持鼠标十字准星聚焦、悬停对比综合推荐分差，以及完整的键盘方向键网格导航；移动端自动冻结首列名称便于横向比对。',
    s07ThreshPre: '高亮适配度不低于',
    s07ThreshSuf: '分',
    s07RampLabel: '适配度分档',

    // Section 08
    s08WaffleTitle: '10×10 账号环境隔离与风控保护覆盖（每 100 账号）',
    s08WaffleAll: '全部规模',
    s08WafflePilot: '小规模',
    s08WaffleTeam: '团队矩阵',
    s08WaffleCluster: '百号实机',
    s08WaffleCap: '每 100 个在管账号中已配置独立硬件或指纹隔离环境',
    s08LikertTitle: '合作客户上线 30 天运营体验李克特评估',
    s08LikertOrig: '默认顺序',
    s08LikertAgree: '按认同度排序',
    s08Kicker: '08 — 安全隔离与实证口碑',
    s08H2L1: '一机一号底层隔离，',
    s08H2L2: '护航百号矩阵',
    s08H2L3: '合规稳定长跑。',
    s08P1: '面对企业最关注的多号安全问题，Matrix 在权限、素材与物理设备三层构建防线：账号登录凭证仅对本团队成员可见；素材库强制按「项目 - 账号 - 日期」隔离归档，杜绝混发。',
    s08P2: '对高安全需求客户（如谷音 33 账号矩阵），支持「一机一号」独立实体 iPhone 托管，运营团队可在后台「高级诊断」直接预览每一块真机实时屏幕状态。',
    s08P3: '一旦任意账号在暖号或发布过程中遇到平台弹窗或风控征兆，自动化引擎将毫秒级暂停该账号队列并在总览标红提醒，完整保留秒级执行日志以供追溯。',
    s08P4: '下方 3 组实证数字浓缩了合作客户从验证期走向规模长跑的核心信任基石。',
    s08Stat1Cap: 'AI 工具客户百号 X 矩阵实测在线活跃率',
    s08Stat2Unit: '台',
    s08Stat2Cap: '实体 iPhone 7×24 实时屏幕巡检托管',
    s08Stat3Cap: '认同素材按账号隔离彻底杜绝串号混发',

    // Section 09
    s09Kicker: '09 — 规模效应回归分析',
    s09H2L1: '实时 OLS 回归验证',
    s09H2L2: '矩阵扩号带来的',
    s09H2L3: '曝光成本下降。',
    s09P1Pre: '通过 30 组跨行业矩阵运行快照的多形状散点图与实时最小二乘（OLS）线性回归可以看到：在当前筛选样本下，矩阵自动化成熟度每提高 1 分，单千次自然曝光综合成本指数平均下降 ',
    s09P1Suf: '。',
    s09P2: '五种不同几何形状（圆、方、三角、菱形、空心环）确保即便在黑白公报主题下，跨赛道分布也一目了然。',
    s09P3: '使用右侧的行业开关与最低成熟度滑块筛选子集，回归斜率与拟合优度 R² 将实时重算，未入选样本淡化为背景参照。',
    s09P4: '键盘用户按 Tab 进入画布后，可通过上下左右方向键在活跃数据点之间按空间方位跳转检视。',
    s09SlopeLabel: 'OLS 实时回归斜率',
    s09R2Label: '模型拟合优度',
    s09ChartTitle: '综合曝光成本指数 (y) vs 矩阵成熟度评分 (x)，30 组快照',
    s09MinLabel: '最低成熟度',
    s09TrendToggle: '显示 OLS 趋势线',

    // Section 10
    s10LeftTitle: '小规模验证 90 天后客户扩号决策占比…',
    s10Kicker: '10 — 10 组真实客户实证与开通方案',
    s10H2L1: '检索全部标杆矩阵，',
    s10H2L2: '导出实测台账或',
    s10H2L3: '开启小规模验证。',
    s10P1: '我们建议所有首次搭建社媒矩阵的团队走「小规模验证 → 锁定跑通模型 → 批量扩号」路线：先用 5–10 个细分账号跑通内容生成、日历直发与日常暖号闭环。',
    s10P2: '下方完整汇总了 10 组真实客户实测矩阵台账（支持关键词搜索、分类筛选、多列排序与一键导出 UTF-8 CSV），以及按账号规模透明定档的开通方案与常见问题解答。',
    s10CtaPrimary: '申请 5–10 号小规模验证 →',
    s10CtaSecondary: '对比 3 档矩阵方案 ↓',
    s10TableTitle: '10 组真实客户社媒矩阵实测索引表',
    s10SearchPlaceholder: '搜索客户、平台或实测成果…',
    s10CatAll: '全部',
    s10CatEcom: '跨境电商',
    s10CatAi: 'AI / App',
    s10CatBrand: '品牌出海',
    s10CatMulti: '多平台运营',
    s10CsvBtn: '导出 CSV ↓',

    // Pricing
    pricingKicker: '小规模验证 → 规模扩号',
    pricingTitle: '按账号规模灵活开通矩阵方案',
    pricingNote: '所有方案均支持 7 大海外社媒与全套数据复盘',
    plan1Tag: '方案 01 · 冷启动验证',
    plan1Name: '小规模验证版',
    plan1Unit: '/ 月',
    plan1Sub: '最多接入 10 个社媒账号（全平台通用）',
    plan1F1: '7 大平台任意接入 10 个矩阵账号',
    plan1F2: '营销助手自动输出周运营计划与爆款脚本',
    plan1F3: '12 类视频模板 + 按账号隔离素材库',
    plan1F4: '月/周/列表发布日历直发与分账号复盘报表',
    plan1Btn: '申请小规模验证开通 →',
    plan2Tag: '方案 02 · 主力推荐',
    plan2Name: '团队矩阵版',
    plan2Unit: '/ 月',
    plan2Sub: '最多接入 50 个社媒账号 · 多成员协同',
    plan2F1: '最多 50 账号跨平台多成员协同（含权限隔离）',
    plan2F2: 'AI 智能筛选跳过真人贴，按爆款结构生成新片',
    plan2F3: '支持 AI 数字人口播批量生产，免海外实拍',
    plan2F4: '发后外链与置顶自动核查 + 异常风控自动暂停',
    plan2Btn: '预约团队矩阵版演示 →',
    plan3Tag: '方案 03 · 集团化出海',
    plan3Name: '百号集群 & 独立设备版',
    plan3Price: '定制报价',
    plan3Sub: '100+ 账号并发 · 可选实体 iPhone 一机一号托管',
    plan3F1: '支持 99+ 账号同工作区并发与千次级日常活跃调度',
    plan3F2: '可选配「一机一号」独立实体 iPhone 托管环境',
    plan3F3: '高级诊断实时查看每块真机手机屏幕状态',
    plan3F4: '专属顾问定制行业 AI 筛选规则与首月冷启规划',
    plan3Btn: '联系定制百号集群方案 →',

    // FAQ
    faqKicker: '常见问题 · FAQ',
    faqTitle: '关于原创结构生成、账号安全与冷启动起步',
    faqQ1: 'Matrix 是把别人的爆款原片二次剪辑拿去混发吗？',
    faqA1: '不是二次剪辑。当你在营销助手指定参考某个对标账号的近期作品时，AI 学习的是它的爆款题材、钩子节奏与叙事结构，并结合你的产品卖点生成全新的画面、字幕和英文标签；同时会自动跳过纯真人日记等不适合复用的帖子，彻底避免搬运降权。',
    faqQ2: '几十上百个账号放在同一个后台，账号安全和数据隔离怎么做？',
    faqA2: '系统在权限层面做了严格隔离，账号登录信息仅对本团队成员可见；素材库按「项目 - 账号 - 日期」规范归档防止多号混发同片。同时后台配备异常监测与自动暂停机制，一旦某账号遇到平台提示或风险征兆会立刻停止执行并在总览提醒；对安全性要求极高的客户（如谷音），还可选择一机一号的独立实体 iPhone 托管并随时查看实时手机屏幕。',
    faqQ3: '没有海外实拍团队或出镜达人，能做欧美本地化短视频吗？',
    faqA3: '可以。参考 LIFEFRIEND 美国女性健康案例，团队直接在后台结合 AI 数字人技术打造了 2 位医生专家号与 2 位不同年龄段的主妇人设号，无需联系海外实拍模特就累计发出 263 条科普短视频；视频模板中心亦内置开箱、腕表拆解、美妆对比、广告片等 12 类模板可直接替换商品生成。',
    faqQ4: '我们第一次尝试社媒矩阵，建议从多少个账号起步？',
    faqA4: '建议先走小规模验证：挑选 1–2 个目标平台、先配置 5–10 个细分账号（例如拆出 3 个不同卖点或人设方向）。在总览里跑通「营销助手出计划 → 做内容 → 日历发布 → 日常暖号 → 数据复盘」的完整闭环，锁定跑出来的账号模型后，再复制扩号至 30–99 个规模。',

    // Footer
    footerSub: '多平台社媒矩阵运营平台',
    footerCol2Title: '覆盖海外平台',
    footerCol2Text: 'TikTok · Instagram · X (Twitter) · YouTube · Facebook · Reddit · Threads 七大社媒统一台账、排期直发与复盘分析。',
    footerCol3Title: '交互与无障碍特性',
    footerCol3Text: '10 组响应式 SVG 数据可视化、7 套 WCAG 2.2 AA 实时切换配色主题、中英双语切换、键盘快捷键（J / K / 1–0 / G）与 CSV 导出。',
    footerCol4Title: '立即预约试运行',
    footerCol4Text: '从 5–10 个细分账号开启小规模验证，或定制百号集群与实体 iPhone 一机一号托管方案。',
    footerCta: '预约演示 →',
    footerCopy: '© 2026 Matrix Social Studio · 10 组客户实测矩阵全景展示',
    backTop: '返回顶部 ↑',

    // Theme Panel
    themeTitle: '主题控制面板',
    themeClose: '关闭',
    themeMeta: '色彩主题（WCAG 2.2 AA 对比度验证）',
    themeLede: '即时重绘全站纸面、SVG 图表与交互控件，版式结构保持不变。',
    themeReset: '恢复默认',
    themeSaved: '已保存在本机',
    themeStorageDisabled: '本地存储不可用',
    themeAnnouncePre: '当前主题：',

    // Consult Modal
    consultTitle: '预约演示与试运行',
    consultMeta: 'Matrix Social Studio · 1 对 1 实机后台演示',
    consultLede: '提交目标平台与预期账号规模，方案顾问将在 1 个工作日内为您安排真实后台操作演示与首月矩阵拆解建议。',
    consultPlanLabel: '意向开通方案',
    consultPlanOpt1: '小规模验证版 (¥2,980/月 · 10 账号)',
    consultPlanOpt2: '团队矩阵版 (¥7,800/月 · 50 账号)',
    consultPlanOpt3: '百号集群 & 独立设备定制版 (100+ 账号)',
    consultScaleLabel: '预计账号规模',
    consultScaleOpt1: '5–10 个账号（小规模验证）',
    consultScaleOpt2: '15–30 个账号（垂直品类/人设矩阵）',
    consultScaleOpt3: '30–50 个账号（跨平台多区域扩张）',
    consultScaleOpt4: '99+ 账号或需要实体 iPhone 托管',
    consultPlatLabel: '目标海外平台（可多选）',
    consultNameLabel: '您的称呼 / 品牌名称 *',
    consultNamePh: '例如：张明 · 某某出海品牌',
    consultContactLabel: '微信号 / 手机号或企业邮箱 *',
    consultContactPh: '便于发送演示会议链接',
    consultNoteLabel: '产品品类或对标方向（选填）',
    consultNotePh: '例如：希望用 15 个 TikTok 号推广 AI 设计 App，需要按账号隔离素材与日历直发。',
    consultSubmit: '提交演示预约 →',
    consultErr: '请填写您的称呼以及微信号 / 手机号或企业邮箱，便于顾问与您预约演示。',
    consultOkTag: '本地演示 · 未发送',
    consultOkTitle: '演示需求预览已生成',
    consultOkDesc: '此表单仅演示交互，内容未发送或保存。若要预约，请通过现有联系渠道联系团队。',
    consultOkReset: '继续提交其他需求',
    consultFooterNote: '本地交互演示 · 不发送表单数据',
    consultSummaryTpl: (name, plan, scale, plats) => `${name} · 意向方案：${plan} · 规模：${scale} · 目标平台：${plats}`,

    // Shared UI & chart labels
    viewTable: '查看数据表 ↓',
    hideTable: '收起数据表 ↑',
    defaultSource: '数据来源：Matrix Social Studio 10 组真实客户实测台账（n = 290）',
    totalLabel: '合计',
    accountsUnit: '个',
    postsUnit: '条',
    ptsUnit: '分',
    wanUnit: '万',
    forecastLabel: '预测',
    manualLegend: '传统手工',
    matrixLegend: 'Matrix 矩阵',
    whyPrefix: '业务价值：',
    hmMobileCue: '左右滑动表格以查看全部平台评分 →',
    hmHighlighted: (c, t) => `已高亮 ${c} / ${t} 格`,
    waffleCatSolid: '独立环境 / 实体机',
    waffleCatHatch: '风控巡检保护',
    waffleCatHollow: '待冷启队列',
    likertCats: ['强烈不认同', '不认同', '中立', '认同', '强烈认同'],
    scatterAxisY: '单千次曝光综合成本指数',
    scatterAxisX: '矩阵规模与自动化成熟度 →',
    scatterSlopeUnit: (sign, v) => `${sign}${v} 点 / 成熟度分`,
    scatterSlopeInline: (v) => `${v} 个基点`,
    scatterInsufficient: '样本不足',
    tableCountTpl: (shown, total, accts) => `当前显示 ${shown} / ${total} 组客户实测矩阵（合计 ${accts} 个账号）`,
    emptySearchTpl: (q) => `未找到与「${q}」匹配的客户实测案例。`,
    clearFilters: '清空筛选条件',

    // Interactive Showcases (SaaS Console, 10-Client Gallery, Workflow & Reels)
    scKicker: 'MATRIX SAAS 工作台真实界面',
    scTitle: '从运营总览、项目会话到数据分析 · 全链路一屏掌控',
    scSub: '支持点击左侧 7 大功能模块、切换团队/百号工作区、检索账号，以及在近 7 天 / 近 30 天监测视图间实时切换。',
    cgKicker: '全 10 组客户实测矩阵案例集',
    cgTitle: '按客户纵向切换，查看各账号与系统后台实拍截图',
    cgSub: '10 组客户案例完整收录 · 左侧切换客户，右侧核对 61 张真机主页与后台原图',
    modalClose: '关闭'
  },

  en: {
    soWorkbench: 'Enter workbench →',
    soLogin: 'Log in to workbench',
    htmlLang: 'en',
    metaTitle: 'Matrix Social Studio — Multi-Platform Social Matrix Operations',
    metaDesc: 'Unify TikTok, Instagram, X, YouTube, Facebook, Reddit, and Threads in one workspace with AI structured video creation, calendar auto-publishing, natural-language account warm-up, and per-account analytics.',
    skipLink: 'Skip to main content',
    pagerLabel: 'Section',
    pagerMobilePrefix: 'Sec',
    pagerPrevAria: 'Previous section',
    pagerNextAria: 'Next section',
    pagerNavAria: 'Section navigation',
    langSwitchLabel: '中文',
    langSwitchAria: 'Switch interface to Simplified Chinese',
    langAnnounce: 'Switched interface to English',
    themeBtnLabel: 'Themes',

    // Section 01
    mastheadMeta: 'Multi-Platform Social Matrix Platform · 7 Global Networks · 10 Verified Deployments · 290 Active Accounts',
    s01Kicker: '01 — Platform Overview · Matrix Social Studio',
    s01H1L1: 'One operator,',
    s01H1L2: 'massive social scale,',
    s01H1L3: 'organic momentum.',
    s01Lede: 'Bring TikTok, Instagram, X, YouTube, Facebook, Reddit, and Threads into a single command desk: generate original videos from proven viral structures, schedule auto-publishing on a unified calendar, run natural-language warm-up routines, and inspect real iPhone screens live.',
    s01CtaPrimary: 'Book a Live Demo →',
    s01CtaSecondary: 'Explore 10 Client Deployments ↓',
    s01ChartTitle: 'Verified matrix account dot-plot — each square represents 1 managed account',
    s01ModeAll: 'All',
    s01ModePlatform: 'Platform',
    s01ModeIndustry: 'Industry',
    s01ModeScale: 'Scale',
    kpi1Num: '15',
    kpi1Unit: 'B+',
    kpi1Cap: 'Cumulative organic views delivered across client matrices',
    kpi2Num: '5,000',
    kpi2Unit: '+',
    kpi2Cap: 'Active marketing accounts unified across 7 global networks',
    kpi3Num: '100',
    kpi3Unit: 'M+',
    kpi3Cap: 'Authentic followers built for global e-commerce and apps',
    kpi4Num: '5.3',
    kpi4Unit: '%',
    kpi4Cap: 'DecorLife flagship organic engagement rate (1.8% baseline)',
    kpi4Delta: '↑ 3.5 pp',
    scrollCue: 'Scroll down or press J / K to explore all 10 interactive matrix spreads (press G for the 12-column editorial grid) ↓',

    // Section 02
    s02ChartATitle: '7 Global Social Networks — Account Mix (100% Stacked)',
    s02ChartBTitle: 'Account Distribution by Business Vertical (Sortable)',
    s02Kicker: '02 — Unified Seven-Platform Workspace',
    s02H2L1: 'One unified desk',
    s02H2L2: 'across seven global',
    s02H2L3: 'social networks.',
    s02P1: 'Matrix consolidates TikTok, Instagram, X (Twitter), YouTube, Facebook, Reddit, and Threads into a single ledger. Operators inspect live online status, follower velocity, post counts, and benchmark creator notes from one view.',
    s02P2: 'From Alibaba.com’s 23 vertical TikTok merchandising accounts to a 99-account X product review fleet and a 45-account six-platform agency desk, every asset is isolated by Project – Account – Date to eliminate duplicate cross-posting.',
    s02P3: 'The sortable table opposite tracks all 290 verified client accounts by vertical and monthly output. Switch Spread 01 to “Industry” and hover or focus any row here to cross-highlight that cluster live.',
    s02P4: 'Every visualization includes an expandable “View table” toggle below its caption so structured source figures stay transparent beside every chart.',

    // Section 03
    s03Kicker: '03 — Operational Efficiency Delta',
    s03H2L1: 'Measured gains',
    s03H2L2: 'from manual ops',
    s03H2L3: 'to matrix scale.',
    s03P1: 'Manual social teams bog down in repetitive re-editing, device juggling, missed bio-link checks, and erratic warm-up scrolling. Hollow circles mark the manual baseline; solid dots anchor verified Matrix Social Studio performance.',
    s03P2: 'Series-A connectors highlight capability leaps—zero-collision asset isolation rises to 99% (+45 pp), live hardware screen inspection reaches 98% (+76 pp), and 30+ account single-operator coverage climbs +73 pp—while repetitive editing drops from 68% to 14%.',
    s03P3: 'Use the segmented controls opposite to re-rank all eight metrics by Matrix score, net improvement, or manual baseline; the paired data table updates in lockstep.',
    s03P4: 'By distilling viral pacing into brand-new visuals and scripts across 12 built-in video templates—unboxing, side-by-side reviews, quiet luxury, and AI presenters—lean teams publish localized content daily.',
    s03ChartTitle: 'Manual Workflows vs. Matrix Automation (8 Core Metrics)',
    s03SortMatrix: 'By Matrix Score',
    s03SortDelta: 'By Net Gain',
    s03SortManual: 'By Manual Baseline',

    // Section 04
    s04P1: 'Oversized rotated percentage columns compare live execution across flagship deployments. Switch any client benchmark opposite to animate column heights, rolling numerals, and the headline takeaway simultaneously.',
    s04P2: 'In the Alibaba.com deployment, 23 niche TikTok channels covering press-on nails, crystal bracelets, DIY cards, and camping gear shipped 580 videos in two months—producing 167 posts over 10K views, 41 over 100K, and 16.25M+ organic views.',
    s04P3: 'Across Guyin’s 33 physical iPhone fleet and a 99-account X workspace for an AI tool, uptime holds at 99%. Any platform prompt automatically pauses that account queue and flags the overview immediately.',
    s04P4: 'Click any bar or use the Left and Right arrow keys to inspect exact shares and variances against the full-sample average.',
    s04Kicker: '04 — Verified Client Benchmarks',
    s04H2L1: 'Switch live cases',
    s04H2L2: 'to audit matrix',
    s04H2L3: 'execution mix.',
    s04BtnAll: 'All Cases',
    s04BtnAlibaba: 'Alibaba.com',
    s04BtnGuyin: 'Guyin Fleet',
    s04BtnDecor: 'DecorLife',
    s04BtnAiX: 'AI 99-X Fleet',

    // Section 05
    s05Kicker: '05 — Six-Step Growth Loop',
    s05H2L1: 'Six disciplined steps',
    s05H2L2: 'from direction',
    s05H2L3: 'to compounding reach.',
    s05P1: 'Matrix distills multi-account operations into six repeatable stages: 01 Strategy → 02 Accounts → 03 Content → 04 Schedule → 05 Warm-Up → 06 Review. The SVG trajectory opposite draws itself as you scroll, tracing maturity from launch to scale.',
    s05P2: 'Select any milestone square along the horizontal rail—or navigate with Left/Right arrow keys—to inspect the corresponding workspace module, execution workflow, and business impact below.',
    s05ChartTitle: 'Matrix Maturity Curve & Six-Step Operational Rail',

    // Section 06
    s06Kicker: '06 — Compounding Volume Ramp',
    s06H2L1: 'Eight-week organic',
    s06H2L2: 'reach ramp across',
    s06H2L3: 'channel cohorts.',
    s06LeadBody: 'Scroll through the three narrative chapters on the left to spotlight each channel cohort in the sticky stacked column chart—tracking organic impressions from 920K in Week 1 to a projected 23.9M+ by Week 8.',
    s06Tab0: 'W1–W2 Warm-Up',
    s06Tab1: 'W3–W5 Viral',
    s06Tab2: 'W6–W8 Scale',
    s06Step0Kicker: 'Phase 01 · Cold-Start Warm-Up & Trust',
    s06Step0Title: 'W1–W2: Natural-language warm-up and community seeding',
    s06Step0Body: 'Spotlights X Fleet and FB / Reddit communities. Mirroring Pixverse and Facebook deployments, accounts follow a gradual Browse → Search → Follow → Gentle Reply cadence to build authentic signals before heavy publishing.',
    s06Step1Kicker: 'Phase 02 · Repeatable Viral Structure',
    s06Step1Title: 'W3–W5: Vertical TikTok clusters drive breakout reach',
    s06Step1Body: 'Highlights TikTok Short Video as the primary growth engine. Drawing on Alibaba.com’s 16 niche accounts and LIFEFRIEND’s 4 AI presenter personas, winning hooks scale across accounts into millions of weekly views.',
    s06Step2Kicker: 'Phase 03 · Omnichannel Synergy & Expansion',
    s06Step2Title: 'W6–W8e: Seven-network compounding and scale projection',
    s06Step2Body: 'Restores all four channel streams in full color—layering Instagram Reels aesthetic storytelling, YouTube Shorts tutorials, and creator highlight cuts—with hatched W8e bars marking projected scale.',
    s06ModeAbs: 'Absolute Reach',
    s06ModeShare: 'Channel Share',

    // Section 07
    s07Kicker: '07 — Capability × Platform Fit Matrix',
    s07H2L1: 'Ten global playbooks,',
    s07H2L2: 'mapped to their',
    s07H2L3: 'highest-yield networks.',
    s07P1: 'This full-width 10×5 heatmap scores real-world platform fit across cross-border merchandising, 99-account AI product reviews, quiet-luxury app launches, AI healthcare presenters, and off-road DIY channels. Click any column header to rank or drag the threshold slider.',
    s07P2: 'Every cell supports crosshair focus, delta comparison against the weighted composite score, and full arrow-key grid navigation—with a frozen left column on mobile.',
    s07ThreshPre: 'Highlight fit score ≥',
    s07ThreshSuf: 'pts',
    s07RampLabel: 'Fit Score Scale',

    // Section 08
    s08WaffleTitle: '10×10 Isolation & Risk-Protection Coverage (per 100 Accounts)',
    s08WaffleAll: 'All Tiers',
    s08WafflePilot: 'Pilot',
    s08WaffleTeam: 'Team Matrix',
    s08WaffleCluster: '100+ Fleet',
    s08WaffleCap: 'Accounts per 100 running in isolated hardware or fingerprint environments',
    s08LikertTitle: '30-Day Post-Launch Client Evaluation (Diverging Likert)',
    s08LikertOrig: 'Default Order',
    s08LikertAgree: 'By Agreement',
    s08Kicker: '08 — Isolation Safety & Client Trust',
    s08H2L1: 'One device per account,',
    s08H2L2: 'engineered for',
    s08H2L3: 'compliant scale.',
    s08P1: 'Matrix defends multi-account fleets across three layers: credentials stay strictly scoped to your team, while every media asset is archived by Project – Account – Date to prevent cross-account duplication.',
    s08P2: 'For maximum isolation (such as Guyin’s 33-account cluster), dedicated physical iPhone hosting assigns one device per account—letting operators inspect every live handset screen inside Advanced Diagnostics.',
    s08P3: 'Whenever an account encounters a platform verification prompt or anomaly, the automation engine pauses that queue within milliseconds, surfaces an overview alert, and preserves second-level logs.',
    s08P4: 'Three verified trust benchmarks below summarize how teams move from cautious pilots to durable fleet operations.',
    s08Stat1Cap: 'Online uptime verified on a 99-account X fleet',
    s08Stat2Unit: 'units',
    s08Stat2Cap: 'Dedicated physical iPhones with 24/7 live screen view',
    s08Stat3Cap: 'Clients confirming zero cross-posting via isolated libraries',

    // Section 09
    s09Kicker: '09 — Scale Economics Regression',
    s09H2L1: 'Live OLS regression',
    s09H2L2: 'proves lower CPM',
    s09H2L3: 'at matrix maturity.',
    s09P1Pre: 'Across 30 cross-industry operational snapshots, real-time Ordinary Least Squares (OLS) regression confirms that every 1-point gain in matrix automation maturity reduces effective organic CPM index by ',
    s09P1Suf: '.',
    s09P2: 'Five distinct geometric point shapes—circle, square, triangle, diamond, and hollow ring—keep every vertical legible even in monochrome Gazette mode.',
    s09P3: 'Toggle industry chips or raise the maturity floor opposite to recompute slope and R² live while filtered-out points recede into context.',
    s09P4: 'Keyboard users can Tab into the plot and traverse active data points spatially with all four arrow keys.',
    s09SlopeLabel: 'Live OLS Slope',
    s09R2Label: 'Goodness of Fit',
    s09ChartTitle: 'Effective Reach Cost Index (y) vs. Matrix Maturity Score (x), 30 Snapshots',
    s09MinLabel: 'Min Maturity',
    s09TrendToggle: 'Show OLS trendline',

    // Section 10
    s10LeftTitle: 'Client expansion decisions 90 days post-pilot…',
    s10Kicker: '10 — Verified Deployments & Plans',
    s10H2L1: 'Audit every fleet,',
    s10H2L2: 'export the ledger,',
    s10H2L3: 'or launch a pilot.',
    s10P1: 'We recommend every new matrix team follow a disciplined path: start with a 5–10 account pilot to prove content structure, calendar publishing, and warm-up cadence before multiplying seats.',
    s10P2: 'Search, filter, sort, and export the full 10-client verified deployment ledger below as UTF-8 CSV, then compare transparent account-tier plans and answers to common technical questions.',
    s10CtaPrimary: 'Start a 5–10 Account Pilot →',
    s10CtaSecondary: 'Compare 3 Plans ↓',
    s10TableTitle: 'Verified 10-Client Social Matrix Ledger',
    s10SearchPlaceholder: 'Search client, network, or outcome…',
    s10CatAll: 'All',
    s10CatEcom: 'E-Commerce',
    s10CatAi: 'AI / App',
    s10CatBrand: 'Global Brand',
    s10CatMulti: 'Multi-Network',
    s10CsvBtn: 'Export CSV ↓',

    // Pricing
    pricingKicker: 'Pilot Validation → Fleet Expansion',
    pricingTitle: 'Transparent Plans Scaled by Account Fleet',
    pricingNote: 'Every tier includes all 7 global networks and full analytics',
    plan1Tag: 'Tier 01 · Pilot Validation',
    plan1Name: 'Pilot Starter',
    plan1Unit: '/ mo',
    plan1Sub: 'Up to 10 social accounts across all 7 networks',
    plan1F1: 'Connect up to 10 accounts on any of 7 supported platforms',
    plan1F2: 'AI marketing assistant for weekly plans and hook scripts',
    plan1F3: '12 video templates + per-account isolated media library',
    plan1F4: 'Month / week / list publishing calendar & account analytics',
    plan1Btn: 'Request Pilot Access →',
    plan2Tag: 'Tier 02 · Most Popular',
    plan2Name: 'Team Matrix',
    plan2Unit: '/ mo',
    plan2Sub: 'Up to 50 social accounts · Multi-member workspace',
    plan2F1: 'Up to 50 accounts with role-scoped team collaboration',
    plan2F2: 'Smart AI filtering skips real-person vlogs to craft original cuts',
    plan2F3: 'Batch AI presenter videos without overseas studio shoots',
    plan2F4: 'Post-publish pinned comments, bio-link audits & auto-pause',
    plan2Btn: 'Book Team Matrix Demo →',
    plan3Tag: 'Tier 03 · Enterprise Fleet',
    plan3Name: '100+ Fleet & Dedicated iPhone',
    plan3Price: 'Custom',
    plan3Sub: '100+ concurrent accounts · Optional 1-to-1 physical iPhones',
    plan3F1: '99+ accounts in one workspace with thousand-task warm-up',
    plan3F2: 'Optional 1-to-1 dedicated physical iPhone hosting cluster',
    plan3F3: 'Live screen inspection for every handset in Diagnostics',
    plan3F4: 'Dedicated strategist for AI filtering rules & 30-day launch',
    plan3Btn: 'Configure Custom Fleet →',

    // FAQ
    faqKicker: 'Frequently Asked Questions',
    faqTitle: 'Original Creation, Account Safety, and Starting Small',
    faqQ1: 'Does Matrix remix or re-upload other creators’ existing videos?',
    faqA1: 'No. When you point the Marketing Assistant to a benchmark account, AI studies only its topic angle, opening hook pacing, and narrative structure—then generates completely new visuals, captions, and localized hashtags around your product while skipping real-person diary posts to avoid duplicate penalties.',
    faqQ2: 'How are account security and isolation handled for dozens or hundreds of accounts?',
    faqA2: 'Credentials remain strictly scoped to your team workspace, and media libraries enforce Project – Account – Date isolation so two accounts never publish the same cut. Automated anomaly detection pauses any flagged queue immediately, and high-security clients (like Guyin) can opt for 1-to-1 physical iPhone hosting with live screen previews.',
    faqQ3: 'Can we produce localized Western short videos without an overseas studio?',
    faqA3: 'Yes. In the LIFEFRIEND US wellness deployment, the team built two AI physician personas and two homemaker personas directly inside Matrix—shipping 263 localized educational shorts without filming talent abroad. Twelve built-in templates (unboxing, watch macro, beauty compare, ad spots) also swap your product in directly.',
    faqQ4: 'How many accounts should a first-time team launch with?',
    faqA4: 'Start with a focused pilot: pick 1–2 priority networks and 5–10 niche accounts spanning three distinct angles or personas. Once the full loop—AI plan, content creation, calendar auto-publish, warm-up, and per-account analytics—proves repeatable, scale the winning formats to 30–99+ accounts.',

    // Footer
    footerSub: 'Multi-Platform Social Matrix Platform',
    footerCol2Title: 'Supported Networks',
    footerCol2Text: 'TikTok · Instagram · X (Twitter) · YouTube · Facebook · Reddit · Threads — unified ledger, auto-publishing, and per-account analytics.',
    footerCol3Title: 'Interactive & Accessible',
    footerCol3Text: '10 responsive SVG visualizations, 7 WCAG 2.2 AA themes, bilingual CN / EN switching, keyboard navigation (J / K / 1–0 / G), and UTF-8 CSV export.',
    footerCol4Title: 'Schedule a Pilot',
    footerCol4Text: 'Start with a 5–10 account pilot or configure a 100+ fleet with dedicated 1-to-1 physical iPhone hosting.',
    footerCta: 'Book Live Demo →',
    footerCopy: '© 2026 Matrix Social Studio · 10 Verified Client Matrix Deployments',
    backTop: 'Back to top ↑',

    // Theme Panel
    themeTitle: 'Theme Control Panel',
    themeClose: 'Close',
    themeMeta: 'Color Themes (WCAG 2.2 AA Verified)',
    themeLede: 'Instantly repaints paper surfaces, SVG charts, and controls while preserving the editorial grid.',
    themeReset: 'Reset Default',
    themeSaved: 'Saved on this device',
    themeStorageDisabled: 'Local storage unavailable',
    themeAnnouncePre: 'Active theme: ',

    // Consult Modal
    consultTitle: 'Book a Live Demo & Pilot',
    consultMeta: 'Matrix Social Studio · 1-on-1 Live Console Walkthrough',
    consultLede: 'Share your target networks and planned fleet size. A solution advisor will schedule a live console walkthrough and 30-day matrix blueprint within one business day.',
    consultPlanLabel: 'Preferred Plan',
    consultPlanOpt1: 'Pilot Starter (¥2,980/mo · 10 accounts)',
    consultPlanOpt2: 'Team Matrix (¥7,800/mo · 50 accounts)',
    consultPlanOpt3: '100+ Fleet & Dedicated iPhone (Custom)',
    consultScaleLabel: 'Target Fleet Size',
    consultScaleOpt1: '5–10 accounts (Pilot validation)',
    consultScaleOpt2: '15–30 accounts (Vertical / persona fleet)',
    consultScaleOpt3: '30–50 accounts (Multi-region expansion)',
    consultScaleOpt4: '99+ accounts or dedicated physical iPhones',
    consultPlatLabel: 'Target Networks (multi-select)',
    consultNameLabel: 'Your Name / Brand *',
    consultNamePh: 'e.g. Alex Chen · Global App Studio',
    consultContactLabel: 'Work Email / WeChat / Phone *',
    consultContactPh: 'Where we should send the live demo invite',
    consultNoteLabel: 'Category or Benchmark Notes (optional)',
    consultNotePh: 'e.g. Launching 15 TikTok accounts for an AI design app with isolated libraries and auto-scheduling.',
    consultSubmit: 'Request Live Demo →',
    consultErr: 'Please enter your name and work email, phone, or WeChat so our team can send the demo link.',
    consultOkTag: 'Local demo · Not sent',
    consultOkTitle: 'Your demo request preview is ready',
    consultOkDesc: 'This form demonstrates the interaction only. Nothing was sent or saved. Contact the team through the existing contact channel to book a demo.',
    consultOkReset: 'Submit another request',
    consultFooterNote: 'Local interaction demo · Form data is not sent',
    consultSummaryTpl: (name, plan, scale, plats) => `${name} · Plan: ${plan} · Scale: ${scale} · Networks: ${plats}`,

    // Shared UI & chart labels
    viewTable: 'View table ↓',
    hideTable: 'Hide table ↑',
    defaultSource: 'Source: Matrix Social Studio 10 Verified Client Deployments (n = 290)',
    totalLabel: 'Total',
    accountsUnit: '',
    postsUnit: '',
    ptsUnit: 'pts',
    wanUnit: '0K',
    forecastLabel: 'Est.',
    manualLegend: 'Manual Ops',
    matrixLegend: 'Matrix Auto',
    whyPrefix: 'Business Value: ',
    hmMobileCue: 'Swipe horizontally to inspect all platform scores →',
    hmHighlighted: (c, t) => `${c} / ${t} cells highlighted`,
    waffleCatSolid: 'Isolated / Physical iPhone',
    waffleCatHatch: 'Risk-Guarded Queue',
    waffleCatHollow: 'Cold-Start Queue',
    likertCats: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
    scatterAxisY: 'Effective Reach Cost Index (CPM)',
    scatterAxisX: 'Matrix Scale & Automation Maturity →',
    scatterSlopeUnit: (sign, v) => `${sign}${v} pts / maturity pt`,
    scatterSlopeInline: (v) => `${v} index points`,
    scatterInsufficient: 'Insufficient data',
    tableCountTpl: (shown, total, accts) => `Showing ${shown} of ${total} verified client deployments (${accts} accounts)`,
    emptySearchTpl: (q) => `No client deployments matched “${q}”.`,
    clearFilters: 'Clear filters',

    // Interactive Showcases (SaaS Console, 10-Client Gallery, Workflow & Reels)
    scKicker: 'MATRIX SAAS LIVE WORKSPACE',
    scTitle: 'Operations Overview, Campaigns Agent & Analytics in One Screen',
    scSub: 'Switch across all 7 workspace modules, toggle between Team (9) and Cluster (99), search accounts, and inspect 7-day vs. 30-day activity.',
    cgKicker: 'ALL 10 VERIFIED CLIENT MATRIX DEPLOYMENTS',
    cgTitle: 'Switch Clients Vertically to Inspect Live Accounts & Backend Captures',
    cgSub: 'All 10 real client deployments · pick any client on the left to inspect 61 unretouched profile and workspace captures',
    modalClose: 'Close'
  }
};

export function t(key) {
  const dict = COPY[currentLang] || COPY.zh;
  return dict[key] !== undefined ? dict[key] : (COPY.zh[key] ?? key);
}

export function applyStaticTranslations() {
  const dict = COPY[currentLang] || COPY.zh;
  document.documentElement.lang = dict.htmlLang;
  document.documentElement.dataset.lang = currentLang;
  document.title = dict.metaTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key] !== undefined) node.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) node.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const key = node.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) node.setAttribute('aria-label', dict[key]);
  });

  // Sync KPI 1 countup attribute so numbers stay accurate when switching (150 亿+ vs 15 B+)
  const kpi1El = document.getElementById('kpi1Val');
  if (kpi1El) {
    kpi1El.setAttribute('data-countup', dict.kpi1Num);
    kpi1El.textContent = dict.kpi1Num;
  }
}

export function setLang(nextLang) {
  if (!VALID_LANGS.includes(nextLang) || nextLang === currentLang) return;
  currentLang = nextLang;
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch (_) {}

  const run = () => {
    applyStaticTranslations();
    listeners.forEach((fn) => fn(currentLang));
    const live = document.getElementById('liveRegion');
    if (live) live.textContent = t('langAnnounce');
  };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof document.startViewTransition === 'function') {
    try {
      document.startViewTransition(run);
      return;
    } catch (_) {}
  }
  run();
}
