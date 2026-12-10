import { CONTACT_URL } from '../../../shared/links';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import {
  FEATURED_CASES,
  type FeaturedCaseStudy,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';
import { ClientLogoMark, type ClientLogoId } from './ClientLogoMark';

interface MatchedScreenshotItem {
  id: string;
  labelZh: string;
  labelEn: string;
  kind: 'overview' | 'account' | 'workspace';
  src: string;
  captionZh: string;
  captionEn: string;
  roleZh: string;
  roleEn: string;
  statZh: string;
  statEn: string;
}

interface CaseMediaConfig {
  logoId: ClientLogoId;
  clientZh: string;
  clientEn: string;
  navDescZh: string;
  navDescEn: string;
  platformSummaryEn: string;
  headlineEn: string;
  metricLabelEn: string;
  secLabelsEn: string[];
  screenshots: MatchedScreenshotItem[];
}

const CASE_SHOWCASE_IDS = [
  'alibaba-intl',
  'pixverse-warmup',
  'decorlife-app',
  'lifefriend-health',
  'guyin-devices',
  'ai-99-accounts',
  'ai-contest-6',
  'auto-parts-36',
  'cross-platform-45',
  'facebook-10',
] as const;

const CASE_MEDIA_MAP: Record<string, CaseMediaConfig> = {
  'alibaba-intl': {
    logoId: 'alibaba',
    clientZh: 'Alibaba.com',
    clientEn: 'Alibaba.com',
    navDescZh: 'TikTok · 23 号',
    navDescEn: 'TK · 23 Accts',
    platformSummaryEn: 'TikTok · 23 Niche Accounts (16 Qualified)',
    headlineEn: '16 product-niche TikTok accounts shipped 580 videos in 2 months, generating 16.25M+ views.',
    metricLabelEn: '60-Day Cumulative Video Views',
    secLabelsEn: ['Videos Posted', 'Qualified Followers', '10K / 100K Viral'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '实测账号合集',
        labelEn: 'All Accounts',
        kind: 'overview',
        src: '/assets/cases/alibaba-accounts.png',
        captionZh: '4 大垂类实跑主页对比（手串 / 贺卡 / 玩具 / 户外）',
        captionEn: '4 Niche TikTok Profiles Side-by-Side',
        roleZh: '按品类分人设直出视频与爆款结构复刻',
        roleEn: 'Category-specific personas with viral format replication',
        statZh: '580 条发布 · 1,625万+ 播放',
        statEn: '580 Videos · 16.25M+ Views',
      },
      {
        id: 'bracelet',
        labelZh: '@diy.BraceletCrafts',
        labelEn: '@diy.BraceletCrafts',
        kind: 'account',
        src: '/assets/cases/alibaba-bracelet.png',
        captionZh: '水晶手串垂类号主页（含置顶 126.3万 / 44.1万 / 26.6万 播放爆款）',
        captionEn: 'Crystal Bracelet Account (Pinned 1.26M / 441K / 266K hits)',
        roleZh: '手串串珠过程 + 国际站独立短链承接',
        roleEn: 'Bracelet crafting process + Alibaba short-link funnel',
        statZh: '1.1万 粉 · 5.6万 赞',
        statEn: '11K Followers · 56K Likes',
      },
      {
        id: 'papercraft',
        labelZh: '@diy.papercrafting',
        labelEn: '@diy.papercrafting',
        kind: 'account',
        src: '/assets/cases/alibaba-papercraft.png',
        captionZh: 'DIY 贺卡火漆章垂类号主页',
        captionEn: 'DIY Paper Cards Account Profile',
        roleZh: '手工多层立体贺卡展示 · 过千粉达标号',
        roleEn: 'Handmade layered card showcase · Qualified tier',
        statZh: '1,585 粉 · 8,964 赞',
        statEn: '1,585 Followers · 8,964 Likes',
      },
      {
        id: 'funtoys',
        labelZh: '@fun.toys',
        labelEn: '@fun.toys',
        kind: 'account',
        src: '/assets/cases/alibaba-funtoys.png',
        captionZh: '创意减压玩具微缩屋垂类号主页',
        captionEn: 'Creative Desk Toys Account Profile',
        roleZh: '微缩模型开箱与桌面解压测评',
        roleEn: 'Miniature kit unboxing & ASMR desk toys',
        statZh: '1,350 粉 · 1.8万 赞',
        statEn: '1,350 Followers · 18K Likes',
      },
      {
        id: 'outdoors',
        labelZh: '@travelleroutdoors',
        labelEn: '@travelleroutdoors',
        kind: 'account',
        src: '/assets/cases/alibaba-outdoors.png',
        captionZh: '户外露营装备垂类号主页',
        captionEn: 'Camping & Outdoor Gear Profile',
        roleZh: '快搭帐篷与露营炉具实战演示',
        roleEn: '5-min camp setup & outdoor gear demos',
        statZh: '581 粉 · 3,431 赞',
        statEn: '581 Followers · 3,431 Likes',
      },
      {
        id: 'workspace',
        labelZh: '后台·内容发布',
        labelEn: 'Publishing Queue',
        kind: 'workspace',
        src: '/assets/cases/alibaba-workspace.png',
        captionZh: '阿里工作区「内容发布」真实任务队列截图',
        captionEn: 'Alibaba Matrix Workspace · Scheduled Publishing Queue',
        roleZh: '按选品号精准分配文案、话题标签与排期时间',
        roleEn: 'Per-account captions, hashtags & scheduled publish times',
        statZh: '4 账号定时队列全自动排期',
        statEn: 'Automated multi-account schedule',
      },
      {
        id: 'calendar',
        labelZh: '后台·发布日历',
        labelEn: 'Publish Calendar',
        kind: 'workspace',
        src: '/assets/cases/alibaba-calendar.png',
        captionZh: '阿里工作区「发布日历」分选品账号周排期视图（12/07–12/13）',
        captionEn: 'Alibaba Workspace · Weekly Color-Coded Calendar',
        roleZh: '按手串 / 贺卡 / 玩具 / 户外分色排布每周直发时段',
        roleEn: 'Weekly calendar color-coded across 4 core niche personas',
        statZh: '周排期到点自动触发直发',
        statEn: 'Automated weekly release slots',
      },
    ],
  },
  'pixverse-warmup': {
    logoId: 'pixverse',
    clientZh: 'PixVerse',
    clientEn: 'PixVerse',
    navDescZh: 'TikTok · 27 号',
    navDescEn: 'TK · 27 Accts',
    platformSummaryEn: 'TikTok · 27 Progressive Warmup Accounts',
    headlineEn: '27 fresh accounts warmed through Browse → Search → Follow → Engage, crossing 15,000 organic launch views.',
    metricLabelEn: 'Cold-Start Organic Views',
    secLabelsEn: ['Synced Accounts', 'Net New Followers', 'Real Interactions'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '全部 9 账号实测',
        labelEn: 'All 9 Accounts',
        kind: 'overview',
        src: '/assets/cases/pixverse-accounts.png',
        captionZh: 'PixVerse 全量 9 组冷启账号实测主页合集（材料第 13 页）',
        captionEn: 'PixVerse All 9 Live Cold-Start TikTok Profiles (PDF p.13)',
        roleZh: '先浏览/搜索/关注渐进养号，再放量发 AI 创意短片',
        roleEn: 'Progressive Browse/Search/Follow warmup before AI video rollout',
        statZh: '562 粉 · 15,000 自然观看',
        statEn: '562 Followers · 15,000 Organic Views',
      },
      {
        id: 'daniel',
        labelZh: '@daniel_techdaily',
        labelEn: '@daniel_techdaily',
        kind: 'account',
        src: '/assets/cases/pixverse-daniel.png',
        captionZh: 'Daniel AI 工具测评人设号（单条置顶破 63.2K 播放）',
        captionEn: 'Daniel AI Tech Tester (63.2K Pinned Views)',
        roleZh: 'AI 工具测评推荐人设 · 置顶爆款 63.2K / 22.3K',
        roleEn: 'AI tool tester persona · Top pinned hits 63.2K & 22.3K',
        statZh: '479 粉 · 2,769 赞',
        statEn: '479 Followers · 2,769 Likes',
      },
      {
        id: 'ava',
        labelZh: '@ava_magic',
        labelEn: '@ava_magic',
        kind: 'account',
        src: '/assets/cases/pixverse-ava.png',
        captionZh: 'Ava 学习与效率奇幻技巧号（置顶 53.7K 播放）',
        captionEn: 'Ava Student AI Hacks (53.7K Pinned Views)',
        roleZh: '大学生 AI 学习技巧分享 · 最高单条 53.7K',
        roleEn: 'Student AI study tips · Peak clip 53.7K views',
        statZh: '475 粉 · 2,065 赞',
        statEn: '475 Followers · 2,065 Likes',
      },
      {
        id: 'jason',
        labelZh: '@jason_tech',
        labelEn: '@jason_tech',
        kind: 'account',
        src: '/assets/cases/pixverse-jason.png',
        captionZh: 'Jason 极客 AI 实测号（536 粉）',
        captionEn: 'Jason Tech Geek Profile (536 Followers)',
        roleZh: '极客特效工具对比 · 单条置顶 20.3K / 12.3K',
        roleEn: 'Tech utility demos · Pinned clips 20.3K & 12.3K',
        statZh: '536 粉 · 1,903 赞',
        statEn: '536 Followers · 1,903 Likes',
      },
      {
        id: 'ethan',
        labelZh: '@ethan_build2026',
        labelEn: '@ethan_build2026',
        kind: 'account',
        src: '/assets/cases/pixverse-ethan.png',
        captionZh: 'Ethan 通俗 AI 科普号（置顶 31.7K 播放）',
        captionEn: 'Ethan AI Explainer (31.7K Pinned Views)',
        roleZh: '极简 AI 原理拆解 · 置顶 31.7K / 12.3K / 11.4K',
        roleEn: 'Simple AI explainers · Pinned 31.7K / 12.3K / 11.4K',
        statZh: '369 粉 · 1,797 赞',
        statEn: '369 Followers · 1,797 Likes',
      },
      {
        id: 'noah',
        labelZh: '@noah_editingtips',
        labelEn: '@noah_editingtips',
        kind: 'account',
        src: '/assets/cases/pixverse-noah.png',
        captionZh: 'Noah 视频剪辑特效技巧号（515 粉 · 置顶 36.4K）',
        captionEn: 'Noah AI Video Editing (515 Followers · 36.4K)',
        roleZh: 'AI 视频剪辑实战 · 置顶 36.4K / 13.8K',
        roleEn: 'AI video editing tips · Pinned 36.4K & 13.8K',
        statZh: '515 粉 · 2,412 赞',
        statEn: '515 Followers · 2,412 Likes',
      },
      {
        id: 'sofia',
        labelZh: '@sofia_viral01',
        labelEn: '@sofia_viral01',
        kind: 'account',
        src: '/assets/cases/pixverse-sofia.png',
        captionZh: 'Sofia 电商卖货 AI 视觉号（置顶 31.5K 播放）',
        captionEn: 'Sofia E-Commerce AI Visuals (31.5K Views)',
        roleZh: '美妆与电商产品 AI 场景生成 · 置顶 31.5K',
        roleEn: 'E-commerce product AI visuals · 31.5K pinned clip',
        statZh: '239 粉 · 1,011 赞',
        statEn: '239 Followers · 1,011 Likes',
      },
      {
        id: 'chloe',
        labelZh: '@chloe_life02',
        labelEn: '@chloe_life02',
        kind: 'account',
        src: '/assets/cases/pixverse-chloe.png',
        captionZh: 'Chloe 日常 AI 生活灵感号（置顶 24.3K）',
        captionEn: 'Chloe Daily AI Hacks (24.3K Pinned)',
        roleZh: '生活方式 AI 创意 · 置顶 24.3K / 12.1K / 11.1K',
        roleEn: 'Daily life AI hacks · Pinned 24.3K / 12.1K / 11.1K',
        statZh: '270 粉 · 1,091 赞',
        statEn: '270 Followers · 1,091 Likes',
      },
      {
        id: 'jake',
        labelZh: '@jake_ent01',
        labelEn: '@jake_ent01',
        kind: 'account',
        src: '/assets/cases/pixverse-jake.png',
        captionZh: 'Jake 娱乐创意混剪号（置顶 20.4K）',
        captionEn: 'Jake Entertainment AI Edits (20.4K)',
        roleZh: '娱乐向 AI 特效测试 · 置顶 20.4K / 14.3K',
        roleEn: 'Entertainment AI trends · Pinned 20.4K & 14.3K',
        statZh: '226 粉 · 731 赞',
        statEn: '226 Followers · 731 Likes',
      },
      {
        id: 'liam',
        labelZh: '@liam_clip01',
        labelEn: '@liam_clip01',
        kind: 'account',
        src: '/assets/cases/pixverse-liam.png',
        captionZh: 'Liam 快节奏剪辑号（置顶 13.3K）',
        captionEn: 'Liam Fast AI Clips (13.3K Views)',
        roleZh: 'AI 短片快速成片 · 置顶 13.3K / 11.2K',
        roleEn: 'Fast AI clip creation · Pinned 13.3K & 11.2K',
        statZh: '307 粉 · 2,045 赞',
        statEn: '307 Followers · 2,045 Likes',
      },
      {
        id: 'workspace',
        labelZh: '后台·27号台账',
        labelEn: '27-Acct Ledger',
        kind: 'workspace',
        src: '/assets/cases/pixverse-workspace.png',
        captionZh: 'PixVerse 工作区「Your accounts (27)」全量账号管理台账',
        captionEn: 'PixVerse Workspace · 27 Synced Accounts Ledger',
        roleZh: '单列表统一查看 27 个 TikTok 在线状态、作品数与执行记录',
        roleEn: 'Single unified view across all 27 Online TikTok accounts',
        statZh: '27/27 全部 Online 运行中',
        statEn: '27/27 Online & Active',
      },
    ],
  },
  'decorlife-app': {
    logoId: 'decorlife',
    clientZh: 'DecorLife APP',
    clientEn: 'DecorLife APP',
    navDescZh: 'TikTok · 7 号',
    navDescEn: 'TK · 7 Accts',
    platformSummaryEn: 'TikTok · 7 Interior Design Accounts',
    headlineEn: '288 isolated direct posts with zero mix-ups; AI stay & quiet-luxury feeds drove 5.3% engagement.',
    metricLabelEn: 'Top Account Engagement (@staysomewherebeautiful)',
    secLabelsEn: ['Published Posts', 'Queued Posts', 'Asset Naming'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '全部 7 账号实测',
        labelEn: 'All 7 Accounts',
        kind: 'overview',
        src: '/assets/cases/decorlife-accounts.png',
        captionZh: 'DecorLife 全部 7 组室内设计人设实测主页对比（材料第 15 页）',
        captionEn: 'DecorLife All 7 Interior Design Personas Side-by-Side (PDF p.15)',
        roleZh: '拆分为梦想民宿 / 静奢建筑 / 花园 / 小木屋 / 居家 / 复古灯 / 慢晨',
        roleEn: 'Split across stays, quiet luxury, gardens, cabin, home & lighting personas',
        statZh: '288 条已发布 · 最高 5.3% 互动率',
        statEn: '288 Published · 5.3% Top Engagement',
      },
      {
        id: 'staysomewhere',
        labelZh: '@staysomewherebeautiful',
        labelEn: '@staysomewherebeautiful',
        kind: 'account',
        src: '/assets/cases/decorlife-staysomewhere.png',
        captionZh: 'AI 梦想民宿打卡主号（实测互动率 5.3%）',
        captionEn: 'Stay Somewhere Beautiful (5.3% Engagement Rate)',
        roleZh: '核心引流主号 · 美丽空间沉浸式打卡测试',
        roleEn: 'Hero funnel account · Checking into beautiful homes',
        statZh: '27 粉 · 579 赞 · 5.3% 互动',
        statEn: '27 Followers · 579 Likes · 5.3% Eng',
      },
      {
        id: 'quietaddress',
        labelZh: '@thequietaddress',
        labelEn: '@thequietaddress',
        kind: 'account',
        src: '/assets/cases/decorlife-quietaddress.png',
        captionZh: 'AI 静奢建筑美学号（@thequietaddress）',
        captionEn: 'The Quiet Address (@thequietaddress)',
        roleZh: '极简建筑材质与无喧嚣空间设计',
        roleEn: 'Honest materials & quiet architectural aesthetics',
        statZh: '12 粉 · 179 赞',
        statEn: '12 Followers · 179 Likes',
      },
      {
        id: 'wheregardens',
        labelZh: '@wheregardensgrow',
        labelEn: '@wheregardensgrow',
        kind: 'account',
        src: '/assets/cases/decorlife-wheregardens.png',
        captionZh: 'AI 庭院花园与慢生活号（@wheregardensgrow）',
        captionEn: 'Where gardens grow (@wheregardensgrow)',
        roleZh: '花园庭院改造与绿色居家灵感',
        roleEn: 'Garden escape concepts & green living design',
        statZh: '7 粉 · 147 赞',
        statEn: '7 Followers · 147 Likes',
      },
      {
        id: 'littleelsewhere',
        labelZh: '@littleelsewhere2',
        labelEn: '@littleelsewhere2',
        kind: 'account',
        src: '/assets/cases/decorlife-littleelsewhere.png',
        captionZh: 'Well AI 林间小木屋逃离号（@littleelsewhere2）',
        captionEn: 'Well Tiny Homes (@littleelsewhere2)',
        roleZh: '周末躲进林间小木屋 App 场景引流演示',
        roleEn: 'Tiny woodland cabin escape CTA funnel',
        statZh: '12 粉 · 212 赞',
        statEn: '12 Followers · 212 Likes',
      },
      {
        id: 'leo',
        labelZh: '@leo_athome',
        labelEn: '@leo_athome',
        kind: 'account',
        src: '/assets/cases/decorlife-leo.png',
        captionZh: 'Leo 温馨居家软装号（@leo_athome）',
        captionEn: 'Leo Home Interiors (@leo_athome)',
        roleZh: '暖调餐厨与卧室日常室内设计分享',
        roleEn: 'Warm dining & bedroom daily interior inspiration',
        statZh: '13 粉 · 162 赞',
        statEn: '13 Followers · 162 Likes',
      },
      {
        id: 'sunday',
        labelZh: 'Sunday Slowly',
        labelEn: 'Sunday Slowly',
        kind: 'account',
        src: '/assets/cases/decorlife-sunday.png',
        captionZh: 'Sunday Slowly 慢晨居家美学号',
        captionEn: 'Sunday Slowly Profile',
        roleZh: '周日慢生活光影空间概念渲染',
        roleEn: 'Slow mornings & sunlit room concepts',
        statZh: '5 粉 · 207 赞',
        statEn: '5 Followers · 207 Likes',
      },
      {
        id: 'peachlamp',
        labelZh: 'Peach Lamp Club',
        labelEn: 'Peach Lamp Club',
        kind: 'account',
        src: '/assets/cases/decorlife-peachlamp.png',
        captionZh: 'Peach Lamp Club 复古灯光单品号',
        captionEn: 'Peach Lamp Club Profile',
        roleZh: '复古氛围灯具与高饱和撞色房间',
        roleEn: 'Retro lighting & bold-color interior styling',
        statZh: '6 粉 · 31 赞',
        statEn: '6 Followers · 31 Likes',
      },
      {
        id: 'calendar',
        labelZh: '后台·发布日历',
        labelEn: 'Calendar (288)',
        kind: 'workspace',
        src: '/assets/cases/decorlife-calendar.png',
        captionZh: 'DecorLife 工作区「发布日历」累计成功 288 条（材料第 5 页）',
        captionEn: 'DecorLife Calendar · 288 Published & Scheduled Queue',
        roleZh: '原片定时发布队列（成功 288 · 计划 2 · 所有任务 332）',
        roleEn: 'Direct post calendar (288 Succeeded · 2 Planned · 332 Total)',
        statZh: '288 条已成功自动直发',
        statEn: '288 Posts Auto-Published',
      },
      {
        id: 'workspace',
        labelZh: '后台·媒体库',
        labelEn: 'Media Library',
        kind: 'workspace',
        src: '/assets/cases/decorlife-workspace.png',
        captionZh: 'DecorLife 工作区「媒体库」按账号+日期隔离命名截图（材料第 6 页）',
        captionEn: 'DecorLife Media Library · Per-Account Isolated Assets',
        roleZh: '严格按 DecorLife CTA - 账号 - 日期 隔离，零混发错号',
        roleEn: 'Named strictly by CTA-Account-Date for zero mix-ups',
        statZh: '7 账号专属素材一比一绑定',
        statEn: '1-to-1 account asset isolation',
      },
      {
        id: 'automation',
        labelZh: '后台·发后自动化',
        labelEn: 'Post Automation',
        kind: 'workspace',
        src: '/assets/cases/decorlife-automation.png',
        captionZh: 'DecorLife「自动化」发后置顶、取链接与核对任务记录（材料第 6 页）',
        captionEn: 'DecorLife Automation · Pin Comment & Bio Link Checks',
        roleZh: '发片后自动执行置顶评论、复制链接与转化路径核查',
        roleEn: 'Automated post-publish comment pinning & link verification',
        statZh: '873 项收尾与互动任务可审计',
        statEn: '873 Auditable Post-Publish Tasks',
      },
    ],
  },
  'lifefriend-health': {
    logoId: 'lifefriend',
    clientZh: 'LIFEFRIEND',
    clientEn: 'LIFEFRIEND',
    navDescZh: 'TikTok · 4 数字人',
    navDescEn: 'TK · 4 Avatars',
    platformSummaryEn: 'TikTok · 4 AI Avatar Doctor & Mom Accounts',
    headlineEn: 'Zero overseas physical shoots: 2 AI doctor personas + 2 mom personas published 263 localized videos.',
    metricLabelEn: 'Videos Published by Nov 10',
    secLabelsEn: ['MD Avatars', 'Mom Personas', 'Shoot Cost'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '4 组数字人总览',
        labelEn: 'All 4 Avatars',
        kind: 'overview',
        src: '/assets/cases/lifefriend-accounts.png',
        captionZh: '男医生 / 女医生 / 35+ 妈妈 / 45+ 妈妈 4 组 AI 数字人矩阵',
        captionEn: '2 AI Doctors + 2 Mom Personas Side-by-Side',
        roleZh: '医生权威科普 + 同龄女性共情双轨并跑覆盖美国女性健康市场',
        roleEn: 'Doctor authority + relatable mom empathy across US segments',
        statZh: '无实拍累计发出 263 条视频',
        statEn: '263 Videos · Zero Physical Shoots',
      },
      {
        id: 'ethan',
        labelZh: 'Dr. Ethan (男医生)',
        labelEn: 'Dr. Ethan (MD)',
        kind: 'account',
        src: '/assets/cases/lifefriend-ethan.png',
        captionZh: '@dr.ethanpcoshormonehelp 男医生 PCOS 激素科普号',
        captionEn: '@dr.ethanpcoshormonehelp · PCOS & Hormones',
        roleZh: '诊室白大褂 AI 数字人口播，专注 PCOS 与内分泌调理',
        roleEn: 'AI doctor avatar covering PCOS & hormone balance',
        statZh: '男医生权威人设 · 281 赞',
        statEn: 'MD Authority Persona · 281 Likes',
      },
      {
        id: 'emma',
        labelZh: 'Dr. Emma (女医生)',
        labelEn: 'Dr. Emma (MD)',
        kind: 'account',
        src: '/assets/cases/lifefriend-emma.png',
        captionZh: '@dr.emma_usfertilityguide 女医生备孕指导号',
        captionEn: '@dr.emma_usfertilityguide · Fertility Guide',
        roleZh: '女医生诊室场景，围绕美国女性备孕周期与营养解答',
        roleEn: 'Female MD persona for US fertility & cycle prep',
        statZh: '女医生科普人设 · 106 赞',
        statEn: 'Fertility MD Persona · 106 Likes',
      },
      {
        id: 'lina',
        labelZh: 'Mama Lina (35+)',
        labelEn: 'Mama Lina (35+)',
        kind: 'account',
        src: '/assets/cases/lifefriend-lina.png',
        captionZh: '@hormonalhealthformoms 35+ 主妇产后荷尔蒙号（1,777 赞）',
        captionEn: '@hormonalhealthformoms · 35+ Mom (1,777 Likes)',
        roleZh: '高共鸣 35+ 主妇口播，探讨产后疲惫与荷尔蒙恢复',
        roleEn: '35+ mom voice on postpartum energy & hormones',
        statZh: '38 粉 · 1,777 赞（互动最高）',
        statEn: '38 Followers · 1,777 Likes',
      },
      {
        id: 'maya',
        labelZh: 'Mama Maya (45+)',
        labelEn: 'Mama Maya (45+)',
        kind: 'account',
        src: '/assets/cases/lifefriend-maya.png',
        captionZh: '@menopausebodytalks 45+ 更年期女性日常号（430 赞）',
        captionEn: '@menopausebodytalks · 45+ Menopause (430 Likes)',
        roleZh: '45+ 熟龄女性围绝经期睡眠与潮热日常应对分享',
        roleEn: '45+ lifestyle talks on sleep & perimenopause',
        statZh: '16 粉 · 430 赞',
        statEn: '16 Followers · 430 Likes',
      },
      {
        id: 'publishing',
        labelZh: '后台·内容发布',
        labelEn: 'Content Publishing',
        kind: 'workspace',
        src: '/assets/cases/lifefriend-publishing.png',
        captionZh: 'LIFEFRIEND 工作区「内容发布」待发任务列表（材料第 26 页上）',
        captionEn: 'LIFEFRIEND Content Publishing Queue (PDF p.26)',
        roleZh: '按 4 组人设生成独立英文口播文案、话题标签与排期时间',
        roleEn: 'Per-persona English copy, hashtags & target slots',
        statZh: '4 个人设周日更队列已排期',
        statEn: 'All 4 Persona Queues Scheduled',
      },
      {
        id: 'workspace',
        labelZh: '后台·发布日历',
        labelEn: 'Publish Calendar',
        kind: 'workspace',
        src: '/assets/cases/lifefriend-workspace.png',
        captionZh: 'LIFEFRIEND 工作区「发布日历」分人设自动错峰排期（材料第 26 页下）',
        captionEn: 'LIFEFRIEND Workspace · Persona Color-Coded Schedule',
        roleZh: '男医生 / 女医生 / 35+妈妈 / 45+妈妈 按不同时段分色自动排发',
        roleEn: 'Color-coded weekly calendar staggered across all 4 personas',
        statZh: '每周错峰自动直发无冲突',
        statEn: 'Automated staggered weekly schedule',
      },
    ],
  },
  'guyin-devices': {
    logoId: 'guyin',
    clientZh: '谷音 Guyin',
    clientEn: 'Guyin Hardware',
    navDescZh: '33 台独立 iPhone',
    navDescEn: '33 Live iPhones',
    platformSummaryEn: 'TikTok 27 + IG 3 + YT 3 · 33 Dedicated iPhones',
    headlineEn: '33 cross-platform accounts bound 1-to-1 to 33 isolated iPhones with live screen diagnostics.',
    metricLabelEn: 'Live Dedicated iPhones Online',
    secLabelsEn: ['TikTok Posts', 'Total Likes', 'Top Single Views'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '全部 7 台真机实拍',
        labelEn: 'All 7 Devices',
        kind: 'overview',
        src: '/assets/cases/guyin-accounts.png',
        captionZh: 'TikTok + Instagram 实体 iPhone 全部 7 台实跑屏幕对比（材料第 22 页）',
        captionEn: 'All 7 Dedicated iPhone Screens (TikTok & Instagram · PDF p.22)',
        roleZh: '33 个跨平台号各自绑定一台独立实体 iPhone，杜绝关联风控',
        roleEn: '33 accounts mapped 1-to-1 to isolated iPhones',
        statZh: '556 条作品 · 6,050 累计赞',
        statEn: '556 Posts · 6,050 Likes',
      },
      {
        id: 'rpfm',
        labelZh: '@rpfmojrrj9 (#01)',
        labelEn: '@rpfmojrrj9 (#01)',
        kind: 'account',
        src: '/assets/cases/guyin-rpfm.png',
        captionZh: '谷音 TikTok 主力号 @rpfmojrrj9（生涯播放 5,291 次）',
        captionEn: '@rpfmojrrj9 TikTok Profile (5,291 Views)',
        roleZh: '独立物理手机托管运行 · 全组互动榜第一',
        roleEn: 'Hosted on dedicated iPhone #01 · Highest matrix views',
        statZh: '5,291 播放 · 815 赞 · 367 互动',
        statEn: '5,291 Views · 815 Likes',
      },
      {
        id: 'x4hx',
        labelZh: '@x4hx1dv889 (#02)',
        labelEn: '@x4hx1dv889 (#02)',
        kind: 'account',
        src: '/assets/cases/guyin-x4hx.png',
        captionZh: '谷音 TikTok 带货种草号 @x4hx1dv889（1,170 赞）',
        captionEn: '@x4hx1dv889 TikTok Profile (1,170 Likes)',
        roleZh: '独立真机多品实拍发布 · 单号累计破千赞',
        roleEn: 'Product & lifestyle showcase · 1,170+ likes',
        statZh: '59 粉 · 1,170 赞',
        statEn: '59 Followers · 1,170 Likes',
      },
      {
        id: 'b5pm',
        labelZh: '@b5pmetec61 (#03)',
        labelEn: '@b5pmetec61 (#03)',
        kind: 'account',
        src: '/assets/cases/guyin-b5pm.png',
        captionZh: '谷音 TikTok 服饰风格号 @b5pmetec61（823 赞）',
        captionEn: '@b5pmetec61 TikTok Profile (823 Likes)',
        roleZh: '一机一号长期活跃 · 稳定产出时尚搭配内容',
        roleEn: 'Long-term warm outfit feed on isolated iPhone',
        statZh: '11 粉 · 823 赞',
        statEn: '11 Followers · 823 Likes',
      },
      {
        id: 'uski',
        labelZh: '@uskiextbv2 (#04)',
        labelEn: '@uskiextbv2 (#04)',
        kind: 'account',
        src: '/assets/cases/guyin-uski.png',
        captionZh: '谷音 TikTok 个性穿搭号 @uskiextbv2（403 赞）',
        captionEn: '@uskiextbv2 TikTok Profile (403 Likes)',
        roleZh: '独立真机养号与风格试探节点',
        roleEn: 'Isolated iPhone style-testing node',
        statZh: '12 粉 · 403 赞',
        statEn: '12 Followers · 403 Likes',
      },
      {
        id: 'jbgul',
        labelZh: '@jbgul5ni35 (#05)',
        labelEn: '@jbgul5ni35 (#05)',
        kind: 'account',
        src: '/assets/cases/guyin-jjcpo.png',
        captionZh: '谷音 TikTok 潮流穿搭测试号 @jbgul5ni35（3,650 生涯播放）',
        captionEn: '@jbgul5ni35 TikTok Streetwear Profile (3,650 Views)',
        roleZh: '独立真机运行 · 后台记录 179 互动 / 3,650 观看',
        roleEn: 'Isolated iPhone · 179 interactions & 3,650 views',
        statZh: '5 粉 · 173 赞 · 3,650 播放',
        statEn: '5 Followers · 173 Likes · 3,650 Views',
      },
      {
        id: 'igwhite',
        labelZh: 'IG white.verity.king',
        labelEn: 'IG white.verity',
        kind: 'account',
        src: '/assets/cases/guyin-ig-white.png',
        captionZh: '谷音 Instagram 专业号 white.verity.king（20 篇贴文）',
        captionEn: 'Instagram Professional Account (20 Posts)',
        roleZh: '同集群 Instagram 创作者模式账号管理',
        roleEn: 'Instagram creator profile on same cluster',
        statZh: 'IG 专业面板已开通 · 20 贴',
        statEn: 'IG Pro Dashboard · 20 Posts',
      },
      {
        id: 'igperez',
        labelZh: 'IG perezgarciajohn',
        labelEn: 'IG perezgarcia',
        kind: 'account',
        src: '/assets/cases/guyin-ig-perez.png',
        captionZh: '谷音 Instagram 专业号 perezgarciajohn（49 篇贴文）',
        captionEn: 'Instagram Professional Account (49 Posts)',
        roleZh: '同工作区管理多端跨平台社媒资产',
        roleEn: 'Multi-platform IG asset alongside TikTok fleet',
        statZh: '49 贴 · 30 日数据追踪',
        statEn: '49 Posts · 30d Tracking',
      },
      {
        id: 'workspace',
        labelZh: '后台·33号台账',
        labelEn: '33-Fleet Ledger',
        kind: 'workspace',
        src: '/assets/cases/guyin-workspace.png',
        captionZh: '谷音工作区「Your accounts (33/33 Active)」真机集群后台（材料第 23 页上）',
        captionEn: 'Guyin Workspace · 33 Active Hardware-Bound Accounts',
        roleZh: '同时纳管 TikTok + Instagram + YouTube 并支持实时屏幕诊断',
        roleEn: 'Unified fleet console with live iPhone screen diagnostics',
        statZh: '33/33 全部 Active 在线',
        statEn: '33/33 Active & Online',
      },
      {
        id: 'analytics',
        labelZh: '后台·数据分析',
        labelEn: 'Account Analytics',
        kind: 'workspace',
        src: '/assets/cases/guyin-analytics.png',
        captionZh: '谷音「Analytics -> Performance by account」单号播放与互动排行（材料第 23 页下）',
        captionEn: 'Guyin Analytics · Performance by Account Leaderboard',
        roleZh: '@rpfmojrrj9 (5,291播)、@pzicgpnha2 (3,885播)、@x4hx1dv889 (3,201播) 一屏对比',
        roleEn: 'Side-by-side lifetime views & interaction tracking across devices',
        statZh: '单号最高 5,291 次观看',
        statEn: 'Top Account: 5,291 Views',
      },
    ],
  },
  'ai-99-accounts': {
    logoId: 'ai-99',
    clientZh: '某 AI 工具客户',
    clientEn: 'AI Tool (99 X Accts)',
    navDescZh: 'X · 99 账号',
    navDescEn: 'X · 99 Accts',
    platformSummaryEn: 'X (Twitter) · 99-Account Coordinated Cluster',
    headlineEn: '99/99 X accounts active in one console, shipping 178 posts & 1,357 warm-up runs in 7 days.',
    metricLabelEn: 'Concurrent Online X Accounts',
    secLabelsEn: ['7-Day Output', 'Key Actions', 'Warm-Up Tasks'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '8 路真机实时屏',
        labelEn: '8 Live X Screens',
        kind: 'overview',
        src: '/assets/cases/ai-tool-screens.png',
        captionZh: 'AI 工具测评矩阵「Live device screens」8 台实机 X 实时画面（材料第 9 页）',
        captionEn: 'AI Tool Matrix · 8 Live X Device Screens (PDF p.9)',
        roleZh: '覆盖 Seedance 2.5 视频测评、动作喜剧、商业短片、美食与城市 vlog 搜索流',
        roleEn: 'Seedance 2.5 tests, action comedy, commercial film & city vlog feeds',
        statZh: '99/99 在线 · 近7天 178 内容',
        statEn: '99/99 Active · 178 Posts / 7d',
      },
      {
        id: 'row1',
        labelZh: '上排·Seedance 实测流',
        labelEn: 'Row 1 · Seedance 2.5',
        kind: 'account',
        src: '/assets/cases/ai-tool-row1.png',
        captionZh: '上排 4 台设备 X 帖子发布与互动实拍画面',
        captionEn: 'Top 4 Live X Streams: Seedance 2.5 & Viral Thread Tests',
        roleZh: '按不同评测视角分发 AI 视频测试案例与提示词帖',
        roleEn: 'Publishing AI generation showcases & prompt breakdowns',
        statZh: '单帖已触发自然讨论与点赞',
        statEn: 'Organic Views & Thread Engagement',
      },
      {
        id: 'row2',
        labelZh: '下排·主题搜索暖号流',
        labelEn: 'Row 2 · Niche Searches',
        kind: 'account',
        src: '/assets/cases/ai-tool-row2.png',
        captionZh: '下排 4 台设备正在执行动作喜剧 / 商业短片 / 美食 / vlog 搜索暖号',
        captionEn: 'Bottom 4 Streams: Niche Search Warm-Up in Progress',
        roleZh: '系统按设定话题自动搜索与浏览，持续建立垂直账号标签权重',
        roleEn: 'Automated keyword searches keeping account interest graphs pure',
        statZh: '已完成 1,357 项浏览交互任务',
        statEn: '1,357 Niche Warm-Up Tasks Done',
      },
      {
        id: 'workspace',
        labelZh: '后台·自动化队列',
        labelEn: 'Automation Tasks',
        kind: 'workspace',
        src: '/assets/cases/ai-tool-automation.png',
        captionZh: '99 X 账号「自动化」分组主题 10 分钟拟人暖号任务队列（材料第 10 页）',
        captionEn: '99-Account X Automation Queue (10-min Organic Sessions)',
        roleZh: '精准执行动作喜剧、定格动画、慢生活 vlog 等 10 分钟浏览并留存秒级耗时',
        roleEn: '10-minute topic sessions logged with exact completion timestamps',
        statZh: '2,680 项任务调度 · 精准耗时留痕',
        statEn: '2,680 Scheduled Tasks Audited',
      },
    ],
  },
  'ai-contest-6': {
    logoId: 'ai-contest',
    clientZh: 'AI 视频赛事推广',
    clientEn: 'AI Video Contest',
    navDescZh: 'X/YT/TK · 6 号',
    navDescEn: 'X/YT/TK · 6',
    platformSummaryEn: 'X · YouTube · TikTok · 6 Campaign Accounts',
    headlineEn: 'One Campaigns Agent chat screened 5 benchmark posts, filtered talking heads, and built 3 launch clips.',
    metricLabelEn: 'Single-Prompt Screen → Build',
    secLabelsEn: ['Channels', 'Account Scale', 'Clip Formats'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '后台·营销助手筛选',
        labelEn: 'Agent Screening',
        kind: 'workspace',
        src: '/assets/cases/ai-contest-agent.png',
        captionZh: '「营销助手」对标帖子智能筛选表 #1134–#1139（材料第 11 页上）',
        captionEn: 'Campaigns Agent Benchmark Screening Table #1134–#1139 (PDF p.11)',
        roleZh: '自动跳过真人特写 (#1134 / #1138)，锁定高视觉冲击 (#1135 / #1139) 重制',
        roleEn: 'Automatically skips talking-head clips (#1134/#1138) and approves #1135/#1139',
        statZh: '一次对话 5 选 2 防重筛选完成',
        statEn: 'Zero-Duplicate Benchmark Filtering',
      },
      {
        id: 'tasks',
        labelZh: '后台·3条成片任务',
        labelEn: '3 Content Tasks',
        kind: 'workspace',
        src: '/assets/cases/ai-contest-tasks.png',
        captionZh: '「内容任务」自动生成的 3 条英文配文与 15s / 45s 赛事成片（材料第 11 页中）',
        captionEn: 'Generated Content Tasks: 3 English Captioned Contest Videos (PDF p.11)',
        roleZh: '自动生成 Nothing Happened Cat (15s)、Chroma Awards S2 (45s) 与黑五对决 (15s)',
        roleEn: 'Completed 15s/45s edits with event hashtags ready for calendar queuing',
        statZh: '3/3 Completed · 待排期直发',
        statEn: '3/3 Completed · Ready to Schedule',
      },
    ],
  },
  'auto-parts-36': {
    logoId: 'auto-parts',
    clientZh: '某汽配电商客户',
    clientEn: 'Auto Parts (36 Accts)',
    navDescZh: 'TK/IG/YT/X · 36',
    navDescEn: '4 Platforms · 36',
    platformSummaryEn: 'TikTok 14 · Instagram 9 · YouTube 8 · X 5',
    headlineEn: '36 off-road & Jeep modification accounts synchronized across 4 channels with daily DIY tutorial warm-up.',
    metricLabelEn: 'Cross-Channel Auto Accounts',
    secLabelsEn: ['TikTok / IG', 'YouTube / X', 'Daily Warm-Up'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '8 路真机实时屏',
        labelEn: '8 Live Screens',
        kind: 'overview',
        src: '/assets/cases/autoparts-screens.png',
        captionZh: '汽配电商「Live device screens」4 平台 8 路越野改装实机画面（材料第 17 页）',
        captionEn: 'Auto Parts Matrix · 8 Live Multi-Platform Device Screens (PDF p.17)',
        roleZh: '统一巡检 TikTok、X、YouTube 与 TikTok Shop 越野车改装实时画面流',
        roleEn: 'Live visual monitoring across TikTok, X, YouTube & TikTok Shop feeds',
        statZh: '36 账号横跨 4 大海外平台',
        statEn: '36 Accounts · 4 Channels Synced',
      },
      {
        id: 'row1',
        labelZh: '上排·Jeep 与 SEMA 流',
        labelEn: 'Row 1 · Jeep & SEMA',
        kind: 'account',
        src: '/assets/cases/autoparts-row1.png',
        captionZh: '上排 4 屏：Jeep Wrangler / #Hellephant SEMA / X 资讯 / MOJAVE 实拍',
        captionEn: 'Top Row: Jeep Wrangler, #Hellephant SEMA News & Mojave Mods',
        roleZh: '覆盖美系越野车改装热议词与真实车主场景推荐流',
        roleEn: 'Targeted engagement across Jeep SEMA news & Mojave enthusiast streams',
        statZh: '14 TK + 9 IG + 5 X 垂直聚焦',
        statEn: '14 TK + 9 IG + 5 X Aligned',
      },
      {
        id: 'row2',
        labelZh: '下排·TK Shop 与 YT 改装',
        labelEn: 'Row 2 · Shop & YT',
        kind: 'account',
        src: '/assets/cases/autoparts-row2.png',
        captionZh: '下排 4 屏：TikTok Shop 带货 / YouTube 夜间灯效 / DIY 搜索词 / 2026 Wrangler',
        captionEn: 'Bottom Row: TikTok Shop, YouTube Build & 2026 Wrangler Search',
        roleZh: '引导账号持续浏览 DIY 安装教程与平价改装配件买家词',
        roleEn: 'Warming accounts on DIY dash install & budget truck mod queries',
        statZh: '每日 20 分钟定向安装教程养号',
        statEn: '20-Min Daily DIY Tutorial Warmup',
      },
    ],
  },
  'cross-platform-45': {
    logoId: 'cross-platform',
    clientZh: '某跨平台客户',
    clientEn: 'Cross-Platform (45)',
    navDescZh: '6 平台 · 45 号',
    navDescEn: '6 Channels · 45',
    platformSummaryEn: 'X · TikTok · IG · FB · Reddit · Threads · 45 Accounts',
    headlineEn: '45 cross-platform accounts managed from one ledger with 104 posts successfully delivered.',
    metricLabelEn: 'Unified Calendar Posts Shipped',
    secLabelsEn: ['Unified Accounts', 'Platforms Covered', 'Calendar Pool'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '8 路跨平台实时屏',
        labelEn: '8 Live Screens',
        kind: 'overview',
        src: '/assets/cases/crossplat-screens.png',
        captionZh: '跨平台运营客户「Live device screens」8 台设备混合界面（材料第 19 页）',
        captionEn: 'Cross-Platform Fleet · 8 Live Multi-Channel Device Screens (PDF p.19)',
        roleZh: '同屏预览 X 图文、TikTok 视频、AI 珠宝搜索与花园设计推广内容',
        roleEn: 'Simultaneous monitoring of X threads, TikTok video & search streams',
        statZh: '45 个跨平台账号统一管控',
        statEn: '45 Multi-Platform Accounts',
      },
      {
        id: 'calendar',
        labelZh: '后台·发布日历 (104)',
        labelEn: 'Calendar (104)',
        kind: 'workspace',
        src: '/assets/cases/crossplat-calendar.png',
        captionZh: '跨平台「发布日历」列表视图：X 与 TikTok 内容同表显示已成功 104 条（材料第 20 页上）',
        captionEn: 'Cross-Platform Publishing Calendar · 104 Succeeded Posts (PDF p.20)',
        roleZh: '将 X 帖子与 TikTok 视频纳入同一列表追踪成功状态与执行详情',
        roleEn: 'Combined X & TikTok publishing ledger tracking 104 completed drops',
        statZh: '成功 104 / 总任务 155',
        statEn: '104 Succeeded / 155 Total',
      },
      {
        id: 'row1',
        labelZh: '上排·多平台资讯与种草',
        labelEn: 'Row 1 · X & TK Feeds',
        kind: 'account',
        src: '/assets/cases/crossplat-row1.png',
        captionZh: '上排 4 屏：Peony 主页 / AI 珠宝搜索 / X 风景贴 / TikTok 推荐流',
        captionEn: 'Top Row: Peony Web, AI Jewelry Search, X.com & TikTok Feeds',
        roleZh: '按平台原生习惯分发短贴与视频，保持多样化社区足迹',
        roleEn: 'Platform-native browsing and posting cadence across channels',
        statZh: '6 大平台独立身份隔离',
        statEn: '6-Platform Native Cadence',
      },
      {
        id: 'row2',
        labelZh: '下排·设计引流与话题互动',
        labelEn: 'Row 2 · Search & X',
        kind: 'account',
        src: '/assets/cases/crossplat-row2.png',
        captionZh: '下排 4 屏：户外犬类内容 / DecorLife 花园搜词 / Fabergé 胸针 X 贴 / 团队长文',
        captionEn: 'Bottom Row: Jeep Dog, DecorLife Search & X Collectible Posts',
        roleZh: '跨平台关键词搜词曝光与话题讨论协同触达',
        roleEn: 'Coordinated keyword search & topic discovery across apps',
        statZh: '多渠道联合口碑沉淀',
        statEn: 'Multi-Channel Word-of-Mouth',
      },
    ],
  },
  'facebook-10': {
    logoId: 'facebook',
    clientZh: '某 Facebook 客户',
    clientEn: 'Facebook (10 Accts)',
    navDescZh: 'Facebook · 10 号',
    navDescEn: 'FB · 10 Accts',
    platformSummaryEn: 'Facebook · 10 Natural-Language Engagement Accounts',
    headlineEn: '10 Facebook accounts powered purely by natural-language tasks, completing 227 key actions in 7 days.',
    metricLabelEn: 'Completed Automation History',
    secLabelsEn: ['7D Key Actions', 'Managed FB Accts', 'Session Durations'],
    screenshots: [
      {
        id: 'overview',
        labelZh: '4 路 FB 实时屏',
        labelEn: '4 Live FB Screens',
        kind: 'overview',
        src: '/assets/cases/facebook-screens.png',
        captionZh: 'Facebook 运营矩阵「Live device screens」4 路实机实时画面（材料第 20 页下）',
        captionEn: 'Facebook Fleet · 4 Live Device Screens (PDF p.20)',
        roleZh: '模拟真实用户执行设计师衣橱、运动穿搭、手绘美食动画与本土食品搜寻互动',
        roleEn: 'Organic FB search & feed engagement across apparel & culinary niches',
        statZh: '近 7 天完成 227 次关键行动',
        statEn: '227 Key Actions in 7 Days',
      },
      {
        id: 'automation',
        labelZh: '后台·自然语言任务',
        labelEn: 'NL Task Console',
        kind: 'workspace',
        src: '/assets/cases/facebook-automation.png',
        captionZh: 'Facebook「自动化 -> 自然语言任务」执行明细与秒级耗时（材料第 21 页）',
        captionEn: 'Facebook Automation · Natural-Language Task Log (PDF p.21)',
        roleZh: '直接输入文字指令控制浏览、搜词、关注与讨论，每次记录精准完成时间与耗时',
        roleEn: 'Plain-text instructions audited with exact completion duration (584s–1426s)',
        statZh: '累计 302 项任务已闭环',
        statEn: '302 Tasks Completed',
      },
    ],
  },
};

const EN_METRIC_VALUE_MAP: Record<string, string> = {
  '1,625万+': '16.25M+',
  '580 条': '580 Videos',
  '167 / 41 条': '167 / 41',
  '33 台': '33 iPhones',
  '556 条': '556 Posts',
  '5,291 次': '5,291 Views',
  '288 条': '288 Posts',
  '2 条': '2 Queued',
  '项目-账号-日期': 'Project-Acct-Date',
  '178 条': '178 Posts',
  '130 次': '130 Actions',
  '1,357 项': '1,357 Tasks',
  '263 条': '263 Clips',
  '2 个（男/女医生）': '2 (M/F Doctors)',
  '2 个（35+ / 45+）': '2 (35+ / 45+)',
  '接近 0': 'Near $0',
  '27 个 TikTok': '27 TikToks',
  '562 粉': '562 Followers',
  '276 次': '276 Actions',
  '5 选 3': '5 → 3 Clips',
  '6 个账号': '6 Accounts',
  '15s / 45s 双制式': '15s / 45s Formats',
  '36 个': '36 Accts',
  '14 + 9 个': '14 + 9',
  '8 + 5 个': '8 + 5',
  '20 分钟 / 组': '20 min / grp',
  '104 条': '104 Posts',
  '45 个': '45 Accts',
  '6 大海外平台': '6 Global Platforms',
  '155 项': '155 Tasks',
  '302 项': '302 Tasks',
  '227 次': '227 Actions',
  '10 个': '10 Accts',
};

function formatCaseValue(val: string, lang: 'zh' | 'en'): string {
  if (lang === 'zh') return val;
  return EN_METRIC_VALUE_MAP[val] ?? val;
}

export function CaseStudiesSection() {
  const { lang, t } = useLanguage();

  const showcaseCases = CASE_SHOWCASE_IDS.map((id) =>
    FEATURED_CASES.find((c) => c.id === id)
  ).filter((c): c is FeaturedCaseStudy => Boolean(c));

  const [activeId, setActiveId] = useState<string>(showcaseCases[0]?.id ?? 'alibaba-intl');
  const [activeShotId, setActiveShotId] = useState<string>('overview');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const activeCase =
    showcaseCases.find((c) => c.id === activeId) ?? showcaseCases[0];
  const media = CASE_MEDIA_MAP[activeCase.id];
  const activeShot =
    media.screenshots.find((s) => s.id === activeShotId) ??
    media.screenshots[0];

  const handleSelectClient = (clientId: string) => {
    setActiveId(clientId);
    setActiveShotId('overview');
  };

  return (
    <section
      id="cases"
      className="border-b border-white/[0.08] bg-[#08040f] py-16 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
              {t('全 10 组客户实测矩阵案例集', 'All 10 Verified Client Matrix Showcases')}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t(
                '按客户纵向切换，查看各账号与系统后台实拍截图',
                'Select Any Client & Inspect Account and Console Captures'
              )}
            </h2>
          </div>
          <p className="text-xs text-white/50">
            {t(
              '10 组客户案例完整收录 · 左侧切换客户，右侧核对真机与后台原图',
              'All 10 PDF client cohorts included · Pick client left, inspect captures right'
            )}
          </p>
        </div>

        {/* Master-Detail Split: Left 10-Client Vertical Nav + Right Matched Showcase Stage */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left Vertical Navigation Rail (All 10 Clients Top-to-Bottom) */}
          <nav
            aria-label={t('客户案例导航', 'Client case navigation')}
            className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:col-span-3 lg:flex lg:flex-col lg:justify-between lg:gap-1.5"
          >
            {showcaseCases.map((item) => {
              const itemMedia = CASE_MEDIA_MAP[item.id];
              const isSelected = item.id === activeCase.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectClient(item.id)}
                  className={`group flex cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#60A5FA]/75 bg-white/[0.08] shadow-[0_8px_24px_-14px_rgba(96,165,250,0.65)]'
                      : 'border-white/[0.08] bg-[#0b0714] hover:border-white/[0.22] hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <ClientLogoMark
                      id={itemMedia.logoId}
                      size="sm"
                      label={lang === 'zh' ? itemMedia.clientZh : itemMedia.clientEn}
                    />
                    <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                      <span className="truncate text-white/50">
                        {lang === 'zh' ? itemMedia.navDescZh : itemMedia.navDescEn}
                      </span>
                      <span className="shrink-0 font-semibold text-emerald-400 tabular-nums">
                        {formatCaseValue(item.primaryMetric, lang)}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`hidden h-3.5 w-3.5 shrink-0 transition-transform lg:block ${
                      isSelected
                        ? 'translate-x-0.5 text-[#60A5FA]'
                        : 'text-white/25 group-hover:text-white/55'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Detail Stage */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.035] via-[#0b0714] to-[#08040f] p-5 sm:p-7 lg:col-span-9">
            {/* Client Summary & Metrics Strip */}
            <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-5 xl:flex-row xl:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <ClientLogoMark
                    id={media.logoId}
                    label={lang === 'zh' ? media.clientZh : media.clientEn}
                  />
                  <span className="text-white/25" aria-hidden="true">/</span>
                  <span className="text-xs font-medium text-[#60A5FA]">
                    {lang === 'zh' ? activeCase.platformSummary : media.platformSummaryEn}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  {lang === 'zh' ? activeCase.headline : media.headlineEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 xl:shrink-0">
                <div>
                  <div className="text-3xl font-bold tracking-tight text-emerald-400 tabular-nums sm:text-4xl">
                    {formatCaseValue(activeCase.primaryMetric, lang)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-white/50">
                    {lang === 'zh' ? activeCase.primaryMetricLabel : media.metricLabelEn}
                  </div>
                </div>

                <a
                  href={CONTACT_URL}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
                >
                  <span>{t('按此方案部署', 'Deploy Blueprint')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Matched Account & Workspace View Selector */}
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2 text-[11px] text-white/45">
                <span>
                  {t(
                    '匹配专有截图（点击单个账号或系统后台即时切换）',
                    'Matched Client Captures (switch individual accounts or Matrix console)'
                  )}
                </span>
                <span className="hidden tabular-nums sm:inline">
                  {media.screenshots.length}{' '}
                  {t('组实测图已关联', 'verified captures')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {media.screenshots.map((shot) => {
                  const isActive = shot.id === activeShot.id;
                  const IconComponent =
                    shot.kind === 'overview'
                      ? LayoutGrid
                      : shot.kind === 'workspace'
                        ? Monitor
                        : Smartphone;

                  return (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setActiveShotId(shot.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? shot.kind === 'workspace'
                            ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
                            : 'border-[#60A5FA]/70 bg-[#2563EB]/20 text-white'
                          : 'border-white/[0.08] bg-white/[0.02] text-white/60 hover:border-white/[0.22] hover:text-white'
                      }`}
                    >
                      <IconComponent className="h-3 w-3 shrink-0 opacity-80" />
                      <span>{lang === 'zh' ? shot.labelZh : shot.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fixed-Dimensions Authentic Screenshot Viewport + Matched Account Readout */}
            <div className="mt-4 grid items-stretch gap-5 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightboxOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxOpen(true);
                    }
                  }}
                  aria-label={t('点击放大查看实测原图', 'Click to zoom verified screenshot')}
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/[0.12] bg-[#f4f5f7] p-3 shadow-2xl transition-colors hover:border-[#60A5FA]/60 sm:p-4"
                >
                  <div className="flex h-[260px] w-full items-center justify-center sm:h-[320px] lg:h-[360px]">
                    <img
                      key={activeShot.src}
                      src={activeShot.src}
                      alt={lang === 'zh' ? activeShot.captionZh : activeShot.captionEn}
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </div>

                  <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-[#08040f]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <ArrowUpRight className="h-3 w-3 text-[#60A5FA]" />
                    <span>{t('放大原图', 'Zoom')}</span>
                  </div>
                </div>
              </div>

              {/* Right Side Readout for Active Account / Client Secondary Metrics */}
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 lg:col-span-4">
                <div>
                  <div className="text-[11px] font-medium text-[#60A5FA]">
                    {activeShot.kind === 'workspace'
                      ? t('客户专属 Matrix 后台截图', 'Client Matrix Console')
                      : activeShot.kind === 'overview'
                        ? t('全部实测账号 / 屏幕总览', 'Full Account / Device Overview')
                        : t('分组实跑屏幕截图', 'Focused Capture View')}
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-white">
                    {lang === 'zh' ? activeShot.labelZh : activeShot.labelEn}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    {lang === 'zh' ? activeShot.roleZh : activeShot.roleEn}
                  </p>
                  <div className="mt-3 text-sm font-semibold text-emerald-400 tabular-nums">
                    {lang === 'zh' ? activeShot.statZh : activeShot.statEn}
                  </div>
                </div>

                {/* Unboxed 3-Metric Hairline Strip */}
                <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
                  {activeCase.secondaryMetrics.map((m, idx) => (
                    <div
                      key={m.label}
                      className="flex items-baseline justify-between gap-3 text-xs"
                    >
                      <span className="truncate text-white/45">
                        {lang === 'zh' ? m.label : media.secLabelsEn[idx] ?? m.label}
                      </span>
                      <span className="shrink-0 font-semibold text-white tabular-nums">
                        {formatCaseValue(m.value, lang)}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/[0.25] hover:text-white whitespace-nowrap"
                >
                  <Maximize2 className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>{t('查看完整案例拆解', 'Full Case Breakdown')}</span>
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-col justify-between gap-1 px-0.5 text-[11px] text-white/45 sm:flex-row sm:items-center">
              <span className="truncate">
                {lang === 'zh' ? activeShot.captionZh : activeShot.captionEn}
              </span>
              <span className="shrink-0 text-white/35">
                {t('汇报材料实测原图 · 非合成示意', 'Original Report Captures · Verified')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Resolution Case & Account Screenshot Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCase.client}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.16] bg-[#0b0714] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <ClientLogoMark
                  id={media.logoId}
                  label={lang === 'zh' ? media.clientZh : media.clientEn}
                />
                <div className="mt-1.5 text-xs font-medium text-[#60A5FA]">
                  {lang === 'zh' ? activeShot.captionZh : activeShot.captionEn}
                </div>
              </div>
              <button
                type="button"
                aria-label={t('关闭弹窗', 'Close modal')}
                onClick={() => setLightboxOpen(false)}
                className="cursor-pointer rounded-md border border-white/10 p-1.5 text-white/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex min-h-[260px] items-center justify-center rounded-xl bg-[#f4f5f7] p-3 sm:min-h-[360px] sm:p-4">
              <img
                key={activeShot.src}
                src={activeShot.src}
                alt={lang === 'zh' ? activeShot.captionZh : activeShot.captionEn}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[480px] w-full rounded-lg object-contain"
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {activeCase.accountSamples.map((acc) => (
                <div
                  key={acc.handle}
                  className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-white">
                      {acc.handle}
                    </div>
                    <div className="mt-0.5 truncate text-white/55">{acc.role}</div>
                  </div>
                  <div className="shrink-0 font-medium text-emerald-400 tabular-nums">
                    {acc.stat}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-xs text-white/75">
              {activeCase.workflowBreakdown.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end gap-3 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="cursor-pointer rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-white/75 hover:text-white"
              >
                {t('关闭', 'Close')}
              </button>
              <a
                href={CONTACT_URL}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6]"
              >
                {t('按此方案部署', 'Deploy This Blueprint')}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
