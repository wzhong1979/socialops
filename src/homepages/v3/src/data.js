import { getLang } from './i18n.js';

const BILINGUAL_DATA = {
  palette: ['var(--violet)', 'var(--vermilion)', 'var(--magenta)', 'var(--ink)', 'var(--neutral-data)'],

  sections: [
    { id: 's01', num: '01', short: { zh: '平台总览', en: 'Overview' }, folioL: '002', folioR: '003' },
    { id: 's02', num: '02', short: { zh: '七大平台', en: 'Networks' }, folioL: '010', folioR: '011' },
    { id: 's03', num: '03', short: { zh: '效能对比', en: 'Efficiency' }, folioL: '018', folioR: '019' },
    { id: 's04', num: '04', short: { zh: '实证表现', en: 'Benchmarks' }, folioL: '026', folioR: '027' },
    { id: 's05', num: '05', short: { zh: '六步闭环', en: 'Workflow' }, folioL: '034', folioR: '035' },
    { id: 's06', num: '06', short: { zh: '复合放量', en: 'Reach Ramp' }, folioL: '042', folioR: '043' },
    { id: 's07', num: '07', short: { zh: '适配热力', en: 'Fit Matrix' }, folioL: '050', folioR: '051' },
    { id: 's08', num: '08', short: { zh: '安全与口碑', en: 'Safety & Trust' }, folioL: '058', folioR: '059' },
    { id: 's09', num: '09', short: { zh: '规模回归', en: 'Regression' }, folioL: '066', folioR: '067' },
    { id: 's10', num: '10', short: { zh: '客户与方案', en: 'Cases & Plans' }, folioL: '074', folioR: '075' }
  ],

  heroMatrix: {
    total: 290,
    platform: [
      { key: 'x', name: { zh: 'X (Twitter)', en: 'X (Twitter)' }, count: 114 },
      { key: 'tiktok', name: { zh: 'TikTok', en: 'TikTok' }, count: 111 },
      { key: 'ig', name: { zh: 'Instagram', en: 'Instagram' }, count: 24 },
      { key: 'yt', name: { zh: 'YouTube', en: 'YouTube' }, count: 17 },
      { key: 'community', name: { zh: 'FB / Reddit / Threads', en: 'FB / Reddit / Threads' }, count: 24 }
    ],
    industry: [
      { key: 'ai', name: { zh: 'AI 工具与 App', en: 'AI Tools & Apps' }, count: 172 },
      { key: 'ecommerce', name: { zh: '跨境电商与汽配', en: 'E-Commerce & Auto' }, count: 59 },
      { key: 'agency', name: { zh: '多平台代运营', en: 'Multi-Platform Ops' }, count: 55 },
      { key: 'health', name: { zh: '大健康消费品', en: 'Health & Wellness' }, count: 4 }
    ],
    scale: [
      { key: 'cluster', name: { zh: '百号集群 (99+)', en: '100+ Fleet (99+)' }, count: 99 },
      { key: 'mid', name: { zh: '中型矩阵 (30–50)', en: 'Mid Fleet (30–50)' }, count: 114 },
      { key: 'growth', name: { zh: '垂直成长 (15–29)', en: 'Growth (15–29)' }, count: 50 },
      { key: 'pilot', name: { zh: '冷启验证 (4–14)', en: 'Pilot (4–14)' }, count: 27 }
    ]
  },

  platformShare: [
    { name: { zh: 'X (Twitter)', en: 'X (Twitter)' }, value: 39, color: 'var(--violet)', text: 'var(--on-violet)' },
    { name: { zh: 'TikTok', en: 'TikTok' }, value: 38, color: 'var(--vermilion)', text: 'var(--on-vermilion)' },
    { name: { zh: 'Instagram', en: 'Instagram' }, value: 8, color: 'var(--magenta)', text: 'var(--on-magenta)' },
    { name: { zh: 'YouTube', en: 'YouTube' }, value: 6, color: 'var(--ink)', text: 'var(--paper)' },
    { name: { zh: 'FB / 社区', en: 'FB / Comm.' }, value: 9, color: 'var(--neutral-data)', text: 'var(--ink)' }
  ],

  industryBreakdown: [
    { key: 'ai', industry: { zh: 'AI 工具与 App', en: 'AI Tools & Apps' }, n: 172, share: 59.3, monthlyOutput: 1180 },
    { key: 'ecommerce', industry: { zh: '跨境电商与汽配', en: 'E-Commerce & Auto' }, n: 59, share: 20.3, monthlyOutput: 640 },
    { key: 'agency', industry: { zh: '多平台代运营', en: 'Multi-Platform Ops' }, n: 55, share: 19.0, monthlyOutput: 410 },
    { key: 'health', industry: { zh: '大健康消费品', en: 'Health & Wellness' }, n: 4, share: 1.4, monthlyOutput: 132 }
  ],

  efficiencyComparison: [
    { id: 'iso', item: { zh: '多号零混发隔离率', en: 'Zero-Collision Asset Isolation' }, manual: 54, matrix: 99 },
    { id: 'warm', item: { zh: '7天暖号任务闭环率', en: '7-Day Warm-Up Completion' }, manual: 32, matrix: 94 },
    { id: 'ai', item: { zh: '爆款结构 AI 新片复用', en: 'AI Viral-Structure Adaptation' }, manual: 18, matrix: 86 },
    { id: 'cal', item: { zh: '按日历准点直发率', en: 'On-Time Calendar Publishing' }, manual: 46, matrix: 96 },
    { id: 'bio', item: { zh: '发后外链与置顶自检', en: 'Post-Publish Bio & Pin Audit' }, manual: 14, matrix: 92 },
    { id: 'dev', item: { zh: '实体设备实时巡检率', en: 'Live Device Screen Diagnostics' }, manual: 22, matrix: 98 },
    { id: 'cov', item: { zh: '单人覆盖 30+ 账号能力', en: '30+ Accounts per Operator' }, manual: 11, matrix: 84 },
    { id: 'edit', item: { zh: '重复人工剪辑耗时占比', en: 'Manual Re-Editing Time Share' }, manual: 68, matrix: 14 }
  ],

  casePerformance: {
    maxAll: 100,
    labels: {
      zh: ['在线 / 排期执行率', '自然互动 / 达标率', '异常拦截 / 人工介入'],
      en: ['Uptime / Schedule Delivery', 'Organic Target Hit Rate', 'Anomaly Pause / Review']
    },
    colors: ['var(--violet)', 'var(--vermilion)', 'var(--magenta)'],
    clients: {
      all: {
        name: { zh: '全部实证', en: 'All Cases' },
        n: 290,
        values: [94, 68, 6],
        leadNum: '94 %',
        leadCap: {
          zh: '在全部 290 个客户实测账号中实现稳定排期直发与暖号闭环，68% 达成自然破万或目标互动率，仅 6% 触发风控暂停需人工复核。',
          en: 'Across all 290 verified client accounts, 94% sustain automated scheduling and warm-up loops, 68% hit organic breakout targets, and only 6% trigger risk pauses.'
        }
      },
      alibaba: {
        name: { zh: '阿里国际站', en: 'Alibaba.com' },
        n: 23,
        values: [96, 70, 4],
        leadNum: '70 %',
        leadCap: {
          zh: '23 个 TikTok 细分选品号中 16 个核心号（70%）突破千粉门槛，两月产出 580 条视频收割 1,625 万+ 自然播放。',
          en: '16 of 23 vertical TikTok merchandising channels (70%) surpassed 1K followers, shipping 580 videos in two months for 16.25M+ organic views.'
        }
      },
      guyin: {
        name: { zh: '谷音实机', en: 'Guyin Fleet' },
        n: 33,
        values: [99, 64, 3],
        leadNum: '99 %',
        leadCap: {
          zh: '33 台物理 iPhone 一机一号跨 TikTok / IG / YT 稳定在线，后台高级诊断实时查看每块屏幕，累计沉淀 556 条作品。',
          en: '33 dedicated physical iPhones stay 99% online across TikTok, IG, and YT with live diagnostic screen previews and 556 published posts.'
        }
      },
      decorlife: {
        name: { zh: 'DecorLife', en: 'DecorLife' },
        n: 7,
        values: [87, 76, 5],
        leadNum: '87 %',
        leadCap: {
          zh: '332 项任务中 288 条（87%）成功定时直发且零混号，核心号 @staysomewherebeautiful 实现 5.3% 自然互动率。',
          en: '288 of 332 tasks (87%) auto-published with zero cross-posting; flagship @staysomewherebeautiful achieved a 5.3% organic engagement rate.'
        }
      },
      aix: {
        name: { zh: 'AI 百号 X 矩阵', en: 'AI 99-X Fleet' },
        n: 99,
        values: [99, 62, 2],
        leadNum: '99 %',
        leadCap: {
          zh: '单工作区 99/99 个 X 账号全量在线，7 天完成 1,357 项主题浏览互动与日均 178 条筛选创作内容。',
          en: '99/99 X accounts online in a single workspace—completing 1,357 topic warm-up actions and 178 curated creations over 7 days.'
        }
      }
    }
  },

  workflowLine: [
    { step: 1, label: { zh: '01 定方向', en: '01 Strategy' }, value: 14 },
    { step: 2, label: { zh: '02 配账号', en: '02 Accounts' }, value: 26 },
    { step: 3, label: { zh: '03 做内容', en: '03 Content' }, value: 44 },
    { step: 4, label: { zh: '04 排期发布', en: '04 Schedule' }, value: 63 },
    { step: 5, label: { zh: '05 日常活跃', en: '05 Warm-Up' }, value: 78 },
    { step: 6, label: { zh: '06 看结果', en: '06 Analytics' }, value: 92 }
  ],

  workflowSteps: [
    {
      id: 'step-01',
      pos: 1,
      stepLabel: { zh: '步骤 01', en: 'Step 01' },
      short: { zh: '定方向', en: 'Strategy' },
      module: { zh: '概述 · 营销助手', en: 'Overview · AI Assistant' },
      title: { zh: '输入品牌与卖点，自动输出矩阵配置方案', en: 'Brief your brand and product to generate a matrix blueprint' },
      summary: {
        zh: '向营销助手说明品牌定位、目标市场或产品卖点，系统自动拆解账号矩阵配置建议、对标参考思路与每周运营计划。',
        en: 'Share your brand positioning, target market, and selling points—the AI assistant outputs an account persona map, benchmark creators, and weekly calendar.'
      },
      why: {
        zh: '将冷启动调研从数天压缩至几分钟，明确每个细分人设与对标账号方向。',
        en: 'Compresses launch research from days into minutes with clear positioning per account.'
      }
    },
    {
      id: 'step-02',
      pos: 2,
      stepLabel: { zh: '步骤 02', en: 'Step 02' },
      short: { zh: '配账号', en: 'Accounts' },
      module: { zh: '账户 · 高级诊断', en: 'Accounts · Diagnostics' },
      title: { zh: '7 大平台账号统一台账，支持实体 iPhone 绑定', en: 'Unified 7-network ledger with dedicated physical iPhone pairing' },
      summary: {
        zh: '在同一列表查看所有账号的平台归属、在线状态、粉丝/作品/点赞数据与「对标博主」备注；支持实体 iPhone 实时屏幕诊断。',
        en: 'Track network ownership, uptime, followers, posts, and benchmark notes in one view—with live handset screen previews for physical iPhone clusters.'
      },
      why: {
        zh: '登录凭证仅对本团队可见，彻底告别散乱表格与多人交接风控隐患。',
        en: 'Keeps credentials strictly scoped to your team, replacing fragile spreadsheets and risky handoffs.'
      }
    },
    {
      id: 'step-03',
      pos: 3,
      stepLabel: { zh: '步骤 03', en: 'Step 03' },
      short: { zh: '做内容', en: 'Content' },
      module: { zh: '营销助手 · 视频模板', en: 'AI Studio · Templates' },
      title: { zh: '拆解爆款题材结构生成全新成片，绝非二次剪辑', en: 'Distill viral hooks into original cuts—never recycled clips' },
      summary: {
        zh: '指令助手参考对标号近期高互动结构创作，AI 自动过滤纯真人出镜帖并生成全新画面、新文案与英文标签，内置 12 类视频模板与 AI 数字人口播。',
        en: 'Instruct AI to model recent high-performing structures; it automatically skips real-person diary clips and produces fresh footage, captions, and localized tags across 12 templates.'
      },
      why: {
        zh: '没有海外实拍团队也能日更本地化内容，避免搬运降权。',
        en: 'Ships localized daily shorts without overseas film crews while avoiding duplicate-content penalties.'
      }
    },
    {
      id: 'step-04',
      pos: 4,
      stepLabel: { zh: '步骤 04', en: 'Step 04' },
      short: { zh: '排期发布', en: 'Schedule' },
      module: { zh: '出版(日历) · 媒体库', en: 'Calendar · Media Library' },
      title: { zh: '素材按「项目-账号-日期」隔离入库，到点自动直发', en: 'Project–Account–Date isolated libraries with timed auto-publish' },
      summary: {
        zh: '生成成片规范归档至团队素材库，排入月/周/列表发布日历定时直发，发布后自动执行置顶引导评论并核查主页 Bio 外链。',
        en: 'Finished videos file cleanly by Project – Account – Date, publish automatically from a visual calendar, and run post-publish pinned comment and bio-link checks.'
      },
      why: {
        zh: '从源头杜绝多号混发同片，让每一条自然曝光都精准承接转化。',
        en: 'Eliminates cross-account collisions and ensures every organic spike converts cleanly.'
      }
    },
    {
      id: 'step-05',
      pos: 5,
      stepLabel: { zh: '步骤 05', en: 'Step 05' },
      short: { zh: '日常活跃', en: 'Warm-Up' },
      module: { zh: '自动化 · 执行历史', en: 'Automation · Logs' },
      title: { zh: '自然语言设定暖号任务，模拟真实浏览节奏', en: 'Natural-language warm-up routines with human browsing cadence' },
      summary: {
        zh: '用文字写出浏览、搜索、关注与温和参与讨论的要求即可下发执行，精确留痕秒级耗时，遇到风控征兆立即自动暂停并提醒。',
        en: 'Describe browse, search, follow, and gentle reply tasks in plain language; second-level logs track every run and auto-pause immediately on any risk signal.'
      },
      why: {
        zh: '运营无需编写复杂脚本，新号预热与老号养权全程合规透明。',
        en: 'Zero scripting required—keeping cold-start warm-up and long-term account trust transparent.'
      }
    },
    {
      id: 'step-06',
      pos: 6,
      stepLabel: { zh: '步骤 06', en: 'Step 06' },
      short: { zh: '看结果', en: 'Analytics' },
      module: { zh: '总览 · 数据分析', en: 'Overview · Analytics' },
      title: { zh: '总览监测待审核与异常，按账号维度复盘放量', en: 'Monitor approvals and compare per-account breakout velocity' },
      summary: {
        zh: '打开总览即时掌握等待审核、需关注账号与已安排帖子；在数据分析模块按账号对比观看次数与互动率，快速锁定跑出来的爆款号复制扩量。',
        en: 'Review pending approvals, flagged accounts, and scheduled queues from Overview, then benchmark views and engagement per account to replicate winning formats.'
      },
      why: {
        zh: '形成「小规模验证 → 锁定跑通模型 → 批量扩号」的可控增长飞轮。',
        en: 'Creates a disciplined Pilot → Proven Model → Fleet Expansion compounding loop.'
      }
    }
  ],

  growthVolume: {
    series: [
      { key: 'tiktok', label: { zh: 'TikTok 短视频', en: 'TikTok Shorts' }, color: 'var(--violet)' },
      { key: 'x', label: { zh: 'X 百号声量', en: 'X Fleet' }, color: 'var(--vermilion)' },
      { key: 'igyt', label: { zh: 'IG & YT 视觉', en: 'IG & YT Visuals' }, color: 'var(--magenta)' },
      { key: 'community', label: { zh: 'FB / Reddit 社区', en: 'FB / Reddit' }, color: 'var(--ink)' }
    ],
    weeks: [
      { week: 'W1', tiktok: 42, x: 28, igyt: 14, community: 8, est: false },
      { week: 'W2', tiktok: 86, x: 54, igyt: 26, community: 15, est: false },
      { week: 'W3', tiktok: 184, x: 92, igyt: 48, community: 24, est: false },
      { week: 'W4', tiktok: 340, x: 138, igyt: 76, community: 38, est: false },
      { week: 'W5', tiktok: 560, x: 196, igyt: 118, community: 54, est: false },
      { week: 'W6', tiktok: 820, x: 264, igyt: 168, community: 78, est: false },
      { week: 'W7', tiktok: 1140, x: 342, igyt: 224, community: 106, est: false },
      { week: 'W8e', tiktok: 1520, x: 430, igyt: 295, community: 145, est: true }
    ]
  },

  scenarioHeatmap: {
    cols: {
      zh: ['TikTok', 'Instagram', 'X (Twitter)', 'YouTube', '综合推荐'],
      en: ['TikTok', 'Instagram', 'X (Twitter)', 'YouTube', 'Composite']
    },
    rows: [
      { sector: { zh: '跨境选品实拍矩阵（穿戴甲/手串/露营）', en: 'Cross-Border Merchandising Matrix' }, vals: [96, 82, 44, 72, 86] },
      { sector: { zh: 'AI 工具百号测评与热点跟评', en: 'AI Tool 99-Account Review Fleet' }, vals: [74, 52, 98, 68, 84] },
      { sector: { zh: '出海 App 静奢视觉与民宿打卡', en: 'Global App Quiet-Luxury Reels' }, vals: [92, 94, 56, 66, 85] },
      { sector: { zh: '大健康 AI 数字人医生/主妇口播', en: 'Health AI Presenter Personas' }, vals: [94, 78, 38, 76, 82] },
      { sector: { zh: '越野汽配 DIY 改装教程养号', en: 'Off-Road Auto DIY Tutorials' }, vals: [86, 80, 58, 92, 83] },
      { sector: { zh: 'AI 赛事混剪征集与跨平台分发', en: 'AI Contest Highlight Distribution' }, vals: [84, 72, 88, 90, 85] },
      { sector: { zh: '实体 iPhone 一机一号隔离托管', en: '1-to-1 Physical iPhone Hosting' }, vals: [98, 90, 76, 82, 91] },
      { sector: { zh: '自然语言日常暖号与合规互动', en: 'Natural-Language Warm-Up Loops' }, vals: [88, 84, 94, 70, 87] },
      { sector: { zh: '发布后自动置顶与 Bio 外链自检', en: 'Auto-Pin & Bio-Link Verification' }, vals: [92, 86, 82, 64, 84] },
      { sector: { zh: '12 类模板多语种批量结构成片', en: '12-Template Localized Batch Video' }, vals: [90, 88, 62, 80, 83] }
    ]
  },

  safetyWaffle: {
    all: { name: { zh: '全部规模', en: 'All Tiers' }, isolated: 64, guarded: 28, queued: 8 },
    pilot: { name: { zh: '小规模验证', en: 'Pilot (5–10)' }, isolated: 42, guarded: 46, queued: 12 },
    team: { name: { zh: '团队矩阵', en: 'Team Matrix' }, isolated: 68, guarded: 26, queued: 6 },
    cluster: { name: { zh: '百号实机集群', en: '100+ Fleet' }, isolated: 88, guarded: 10, queued: 2 }
  },

  clientLikert: [
    { id: 1, text: { zh: 'AI 拆解爆款结构生成全新片，彻底避免搬运降权', en: 'AI models viral structure into fresh cuts without duplicate penalties' }, vals: [2, 5, 11, 44, 38] },
    { id: 2, text: { zh: '按「项目-账号-日期」隔离素材库杜绝多号混发', en: 'Project–Account–Date isolation eliminates cross-account mix-ups' }, vals: [1, 3, 9, 41, 46] },
    { id: 3, text: { zh: '实体 iPhone 实时屏幕诊断显著降低人工巡检成本', en: 'Live iPhone screen diagnostics cut manual inspection overhead' }, vals: [2, 6, 14, 39, 39] },
    { id: 4, text: { zh: '自然语言配置暖号任务，运营无需编写复杂脚本', en: 'Natural-language warm-up setup requires zero scripting' }, vals: [3, 7, 15, 43, 32] },
    { id: 5, text: { zh: '单人可稳定托管 30+ 跨平台账号并按周复盘扩量', en: 'One operator reliably manages 30+ accounts with weekly reviews' }, vals: [4, 8, 16, 40, 32] }
  ],

  scaleScatter: {
    sectors: [
      { key: 'ecom', name: { zh: '跨境电商', en: 'E-Commerce' }, color: 'var(--violet)', shape: 'circle' },
      { key: 'ai', name: { zh: 'AI 工具', en: 'AI Tools' }, color: 'var(--vermilion)', shape: 'square' },
      { key: 'app', name: { zh: '出海 App', en: 'Global Apps' }, color: 'var(--magenta)', shape: 'triangle' },
      { key: 'health', name: { zh: '大健康 IP', en: 'Health IP' }, color: 'var(--ink)', shape: 'diamond' },
      { key: 'auto', name: { zh: '汽配 / 垂直', en: 'Auto / Niche' }, color: 'var(--ink-3)', shape: 'hollow' }
    ],
    points: [
      { id: 1, sectorKey: 'ecom', score: 22, cpm: 186 },
      { id: 2, sectorKey: 'ecom', score: 36, cpm: 164 },
      { id: 3, sectorKey: 'ecom', score: 52, cpm: 142 },
      { id: 4, sectorKey: 'ecom', score: 68, cpm: 121 },
      { id: 5, sectorKey: 'ecom', score: 82, cpm: 102 },
      { id: 6, sectorKey: 'ecom', score: 92, cpm: 88 },
      { id: 7, sectorKey: 'ai', score: 18, cpm: 194 },
      { id: 8, sectorKey: 'ai', score: 34, cpm: 170 },
      { id: 9, sectorKey: 'ai', score: 49, cpm: 148 },
      { id: 10, sectorKey: 'ai', score: 65, cpm: 126 },
      { id: 11, sectorKey: 'ai', score: 84, cpm: 98 },
      { id: 12, sectorKey: 'ai', score: 96, cpm: 82 },
      { id: 13, sectorKey: 'app', score: 26, cpm: 180 },
      { id: 14, sectorKey: 'app', score: 41, cpm: 158 },
      { id: 15, sectorKey: 'app', score: 57, cpm: 134 },
      { id: 16, sectorKey: 'app', score: 72, cpm: 116 },
      { id: 17, sectorKey: 'app', score: 86, cpm: 96 },
      { id: 18, sectorKey: 'app', score: 91, cpm: 90 },
      { id: 19, sectorKey: 'health', score: 24, cpm: 184 },
      { id: 20, sectorKey: 'health', score: 38, cpm: 166 },
      { id: 21, sectorKey: 'health', score: 54, cpm: 139 },
      { id: 22, sectorKey: 'health', score: 66, cpm: 124 },
      { id: 23, sectorKey: 'health', score: 78, cpm: 109 },
      { id: 24, sectorKey: 'health', score: 88, cpm: 95 },
      { id: 25, sectorKey: 'auto', score: 20, cpm: 192 },
      { id: 26, sectorKey: 'auto', score: 33, cpm: 172 },
      { id: 27, sectorKey: 'auto', score: 47, cpm: 151 },
      { id: 28, sectorKey: 'auto', score: 62, cpm: 130 },
      { id: 29, sectorKey: 'auto', score: 75, cpm: 112 },
      { id: 30, sectorKey: 'auto', score: 85, cpm: 99 }
    ]
  },

  expansionBars: {
    maxAll: 60,
    labels: {
      zh: ['扩大账号规模', '维持当前体量', '内容结构调优'],
      en: ['Expand Account Fleet', 'Hold Current Size', 'Refine Content Hooks']
    },
    colors: ['var(--vermilion)', 'var(--violet)', 'var(--magenta)'],
    values: [54, 38, 8]
  },

  clientIndex: [
    {
      client: { zh: '阿里国际站', en: 'Alibaba.com' },
      catKey: 'ecommerce',
      category: { zh: '跨境电商', en: 'E-Commerce' },
      platforms: 'TikTok',
      accounts: 23,
      maturity: 94,
      activity: 96,
      capability: { zh: '16+ 细分品类号内容生产与爆款结构复刻', en: '16+ vertical SKU channels & viral hook replication' },
      result: { zh: '两月发布 580 条 · 1,625万+ 播放 · 7.8万粉', en: '580 posts in 2 mos · 16.25M+ views · 78K followers' },
      trend: [18, 34, 52, 71, 86, 96]
    },
    {
      client: { zh: '谷音多平台矩阵', en: 'Guyin Multi-Platform' },
      catKey: 'ai',
      category: { zh: 'AI / App', en: 'AI / App' },
      platforms: 'TikTok · IG · YT',
      accounts: 33,
      maturity: 98,
      activity: 95,
      capability: { zh: '33 台独立 iPhone 托管 + 实时屏幕高级诊断', en: '33 dedicated iPhones + live screen diagnostics' },
      result: { zh: '556 条 TikTok 作品 · 6,050 赞 · 单号 5,291 播', en: '556 TikTok posts · 6,050 likes · 5,291 views/acct' },
      trend: [24, 42, 58, 74, 88, 95]
    },
    {
      client: { zh: 'DecorLife APP', en: 'DecorLife App' },
      catKey: 'ai',
      category: { zh: 'AI / App', en: 'AI / App' },
      platforms: 'TikTok',
      accounts: 7,
      maturity: 91,
      activity: 92,
      capability: { zh: '素材按账号+日期隔离 · 日历直发 · 外链自检', en: 'Account-date asset isolation · auto-schedule · bio audit' },
      result: { zh: '288 条零串号已发布 · 核心号互动率 5.3%', en: '288 zero-collision posts · 5.3% flagship engagement' },
      trend: [20, 38, 54, 68, 82, 92]
    },
    {
      client: { zh: '某 AI 工具百号矩阵', en: 'AI Tool 99-Account Fleet' },
      catKey: 'ai',
      category: { zh: 'AI / App', en: 'AI / App' },
      platforms: 'X (Twitter)',
      accounts: 99,
      maturity: 97,
      activity: 99,
      capability: { zh: '百号总览监测 + 分组主题浏览暖号', en: '99-seat overview monitor + grouped topic warm-up' },
      result: { zh: '99/99 在线 · 7天 178 内容 · 1,357 项任务完成', en: '99/99 online · 178 posts/wk · 1,357 tasks completed' },
      trend: [30, 50, 68, 82, 93, 99]
    },
    {
      client: { zh: 'LIFEFRIEND 保健品', en: 'LIFEFRIEND Wellness' },
      catKey: 'brand',
      category: { zh: '品牌出海', en: 'Global Brand' },
      platforms: 'TikTok',
      accounts: 4,
      maturity: 86,
      activity: 89,
      capability: { zh: 'AI 数字人医生与主妇分身口播矩阵', en: 'AI physician & homemaker presenter personas' },
      result: { zh: '零真人实拍累计发出 263 条美区健康科普', en: '263 localized US health shorts with zero studio shoots' },
      trend: [15, 29, 46, 62, 77, 89]
    },
    {
      client: { zh: 'Pixverse', en: 'Pixverse' },
      catKey: 'ai',
      category: { zh: 'AI / App', en: 'AI / App' },
      platforms: 'TikTok',
      accounts: 27,
      maturity: 84,
      activity: 88,
      capability: { zh: '浏览 → 搜索 → 关注 → 讨论 渐进式冷启动', en: 'Browse → Search → Follow → Reply cold-start ramp' },
      result: { zh: '562 粉 · 276 互动 · 15,000 冷启自然观看', en: '562 followers · 276 engagements · 15K cold-start views' },
      trend: [12, 26, 41, 59, 75, 88]
    },
    {
      client: { zh: '某 AI 视频赛事推广', en: 'AI Video Contest Campaign' },
      catKey: 'ai',
      category: { zh: 'AI / App', en: 'AI / App' },
      platforms: 'X · YT · TikTok',
      accounts: 6,
      maturity: 89,
      activity: 90,
      capability: { zh: '对标帖智能筛选（跳过真人）+ 一键出 3 条新片', en: 'Smart non-human post filtering + 3-cut batch output' },
      result: { zh: '单指令完成 5 选 3 判定并自动排期 3 条成片', en: '5-to-3 AI screening & 3 auto-scheduled cuts per prompt' },
      trend: [16, 32, 48, 64, 79, 90]
    },
    {
      client: { zh: '某越野汽配电商', en: 'Off-Road Auto Parts DTC' },
      catKey: 'ecommerce',
      category: { zh: '跨境电商', en: 'E-Commerce' },
      platforms: 'TK · IG · YT · X',
      accounts: 36,
      maturity: 90,
      activity: 91,
      capability: { zh: '14 TK + 9 IG + 8 YT + 5 X 同步改装 DIY 养号', en: '14 TK + 9 IG + 8 YT + 5 X synchronized DIY warm-up' },
      result: { zh: '36 个越野改装号每日自动浏览教程 20 分钟', en: '36 off-road accounts auto-warming 20 min daily on DIY' },
      trend: [22, 36, 51, 67, 81, 91]
    },
    {
      client: { zh: '某跨平台代运营团队', en: 'Cross-Network Agency Desk' },
      catKey: 'multi',
      category: { zh: '多平台运营', en: 'Multi-Network' },
      platforms: 'X·TK·IG·FB·RD·TH',
      accounts: 45,
      maturity: 93,
      activity: 94,
      capability: { zh: '六大海外社媒统一台账 · 发布与互动汇总复盘', en: 'Six-network unified ledger & consolidated reporting' },
      result: { zh: '45 账号统一管理并完成 104 条内容协同发布', en: '45 unified accounts shipping 104 coordinated posts' },
      trend: [25, 40, 56, 72, 85, 94]
    },
    {
      client: { zh: '某 Facebook 运营矩阵', en: 'Facebook Community Fleet' },
      catKey: 'multi',
      category: { zh: '多平台运营', en: 'Multi-Network' },
      platforms: 'Facebook',
      accounts: 10,
      maturity: 85,
      activity: 87,
      capability: { zh: '自然语言任务流：浏览、搜索、关注与讨论留痕', en: 'Natural-language browse, search, follow & reply logs' },
      result: { zh: '7 天完成 227 关键行动 · 302 项任务已闭环', en: '227 key actions & 302 verified tasks closed in 7 days' },
      trend: [14, 28, 44, 60, 74, 87]
    }
  ],

  themes: [
    {
      id: 'lavender-press',
      name: { zh: '薰衣草画报 · Lavender Press', en: 'Lavender Press' },
      desc: { zh: '默认刊物版式：紫罗兰眉条、淡紫纸面、朱红数据信号。', en: 'Default editorial edition: violet band, tinted paper, vermilion signal.' }
    },
    {
      id: 'newsprint',
      name: { zh: '温暖新闻纸 · Newsprint', en: 'Newsprint' },
      desc: { zh: '经典无涂布暖纸、黑墨眉条、钴蓝与砖红双色印制。', en: 'Warm uncoated stock, ink header band, cobalt & brick-red inks.' }
    },
    {
      id: 'night-edition',
      name: { zh: '午夜特刊 · Night Edition', en: 'Night Edition' },
      desc: { zh: '深炭纸面配琥珀眉条，适合夜间巡检与深色阅读。', en: 'Deep charcoal paper with amber band for low-light inspection.' }
    },
    {
      id: 'gazette-mono',
      name: { zh: '黑白公报 · Gazette Mono', en: 'Gazette Mono' },
      desc: { zh: '极简纯白纸面与黑白灰阶，突出排版与数据层次。', en: 'Crisp white sheet and pure greyscale hierarchy.' }
    },
    {
      id: 'swiss-poster',
      name: { zh: '瑞士海报 · Swiss Poster', en: 'Swiss Poster' },
      desc: { zh: '国际主义正红与纯黑主调，配以克制钴蓝对比。', en: 'International typographic red and black with restrained cobalt.' }
    },
    {
      id: 'forest-ochre',
      name: { zh: '林间赭石 · Forest & Ochre', en: 'Forest & Ochre' },
      desc: { zh: '燕麦纸基搭配森林绿与赭石，沉稳长文数据阅读。', en: 'Oatmeal stock paired with forest green and deep ochre.' }
    },
    {
      id: 'riso-pastel',
      name: { zh: '孔版印刷 · Riso Pastel', en: 'Riso Pastel' },
      desc: { zh: '双滚筒 Risograph 质感：荧光粉与孔版蓝落在米纸上。', en: 'Two-drum Risograph fluorescent pink and medium blue on cream.' }
    }
  ]
};

export function getData(lang = getLang()) {
  const L = lang === 'en' ? 'en' : 'zh';
  const pick = (obj) => (obj && typeof obj === 'object' && obj[L] !== undefined ? obj[L] : obj);

  return {
    palette: BILINGUAL_DATA.palette,
    sections: BILINGUAL_DATA.sections.map((s) => ({ ...s, short: pick(s.short) })),
    heroMatrix: {
      total: BILINGUAL_DATA.heroMatrix.total,
      platform: BILINGUAL_DATA.heroMatrix.platform.map((g) => ({ ...g, name: pick(g.name) })),
      industry: BILINGUAL_DATA.heroMatrix.industry.map((g) => ({ ...g, name: pick(g.name) })),
      scale: BILINGUAL_DATA.heroMatrix.scale.map((g) => ({ ...g, name: pick(g.name) }))
    },
    platformShare: BILINGUAL_DATA.platformShare.map((p) => ({ ...p, name: pick(p.name) })),
    industryBreakdown: BILINGUAL_DATA.industryBreakdown.map((r) => ({ ...r, industry: pick(r.industry) })),
    efficiencyComparison: BILINGUAL_DATA.efficiencyComparison.map((r) => ({ ...r, item: pick(r.item) })),
    casePerformance: {
      maxAll: BILINGUAL_DATA.casePerformance.maxAll,
      labels: pick(BILINGUAL_DATA.casePerformance.labels),
      colors: BILINGUAL_DATA.casePerformance.colors,
      clients: Object.fromEntries(
        Object.entries(BILINGUAL_DATA.casePerformance.clients).map(([k, v]) => [
          k,
          { ...v, name: pick(v.name), leadCap: pick(v.leadCap) }
        ])
      )
    },
    workflowLine: BILINGUAL_DATA.workflowLine.map((r) => ({ ...r, label: pick(r.label) })),
    workflowSteps: BILINGUAL_DATA.workflowSteps.map((s) => ({
      ...s,
      stepLabel: pick(s.stepLabel),
      short: pick(s.short),
      module: pick(s.module),
      title: pick(s.title),
      summary: pick(s.summary),
      why: pick(s.why)
    })),
    growthVolume: {
      series: BILINGUAL_DATA.growthVolume.series.map((s) => ({ ...s, label: pick(s.label) })),
      weeks: BILINGUAL_DATA.growthVolume.weeks
    },
    scenarioHeatmap: {
      cols: pick(BILINGUAL_DATA.scenarioHeatmap.cols),
      rows: BILINGUAL_DATA.scenarioHeatmap.rows.map((r) => ({ ...r, sector: pick(r.sector) }))
    },
    safetyWaffle: Object.fromEntries(
      Object.entries(BILINGUAL_DATA.safetyWaffle).map(([k, v]) => [k, { ...v, name: pick(v.name) }])
    ),
    clientLikert: BILINGUAL_DATA.clientLikert.map((r) => ({ ...r, text: pick(r.text) })),
    scaleScatter: {
      sectors: BILINGUAL_DATA.scaleScatter.sectors.map((s) => ({ ...s, name: pick(s.name) })),
      points: BILINGUAL_DATA.scaleScatter.points
    },
    expansionBars: {
      maxAll: BILINGUAL_DATA.expansionBars.maxAll,
      labels: pick(BILINGUAL_DATA.expansionBars.labels),
      colors: BILINGUAL_DATA.expansionBars.colors,
      values: BILINGUAL_DATA.expansionBars.values
    },
    clientIndex: BILINGUAL_DATA.clientIndex.map((c) => ({
      ...c,
      client: pick(c.client),
      category: pick(c.category),
      capability: pick(c.capability),
      result: pick(c.result)
    })),
    themes: BILINGUAL_DATA.themes.map((t) => ({ ...t, name: pick(t.name), desc: pick(t.desc) }))
  };
}
