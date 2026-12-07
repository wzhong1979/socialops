import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Camera,
  Compass,
  Cpu,
  Film,
  Flame,
  GitBranch,
  HeartHandshake,
  MessageSquare,
  Pause,
  Play,
  RefreshCw,
  Share2,
  SlidersHorizontal,
  Video,
} from 'lucide-react';
import { PLATFORM_CARDS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

interface PlatformCardsSectionProps {
  onSelectPlatform: (platformName: string) => void;
}

type LifecycleStageId = 'design' | 'nurture' | 'publish' | 'review';

interface LifecycleStage {
  id: LifecycleStageId;
  step: string;
  titleZh: string;
  titleEn: string;
  detailZh: string;
  detailEn: string;
  autoFullZh: string;
  autoFullEn: string;
  humanFullZh: string;
  humanFullEn: string;
  kpiZh: string;
  kpiEn: string;
  dispatchZh: string;
  dispatchEn: string;
  accent: string;
  icon: typeof Compass;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'design',
    step: '01',
    titleZh: '矩阵设计规划',
    titleEn: 'Matrix Design',
    detailZh: '预先规划全平台账号分工、人设边界与物理资产隔离。',
    detailEn: 'Map cross-channel account roles, personas, and isolated assets.',
    autoFullZh: '自动拆解爆款模板，生成百号隔离台账',
    autoFullEn: 'Auto-build templates & isolated ledgers',
    humanFullZh: '定调核心卖点与各平台流量配比',
    humanFullEn: 'Set value props & channel mix',
    kpiZh: '100% 防串号隔离',
    kpiEn: '100% Isolated Matrix',
    dispatchZh: '规划蓝图已下发至 6 端账号节点',
    dispatchEn: 'Blueprint dispatched to 6 platform nodes',
    accent: '#60A5FA',
    icon: Compass,
  },
  {
    id: 'nurture',
    step: '02',
    titleZh: '起号陪伴养号',
    titleEn: 'Goal Warmup',
    detailZh: '围绕客户目标模拟真人浏览与互动，稳步养高新号权重。',
    detailEn: 'Simulate buyer-paced browsing and engagement to build trust.',
    autoFullZh: '7×24 拟人浏览、收藏与 1,357+ 组暖号',
    autoFullEn: '24/7 organic browse & 1,357+ warmups',
    humanFullZh: '校准行业关键词与安全熔断阈值',
    humanFullEn: 'Tune keywords & safety auto-pause',
    kpiZh: '99/99 稳定在线',
    kpiEn: '99/99 Warm & Live',
    dispatchZh: '各平台账号正在同步执行拟人养号任务',
    dispatchEn: 'Organic warmup running across 6 platform nodes',
    accent: '#25F4EE',
    icon: HeartHandshake,
  },
  {
    id: 'publish',
    step: '03',
    titleZh: '发帖爆款测投',
    titleEn: 'Viral Testing',
    detailZh: '合成平台数据反馈，多号并发测投快速放大自然流。',
    detailEn: 'Turn live data signals into fast multi-account A/B hook tests.',
    autoFullZh: '580+ 脚本变体并发生成与错峰直发',
    autoFullEn: 'Batch-render & schedule 580+ variants',
    humanFullZh: '锁定破万爆款结构，一键全矩阵放大',
    humanFullEn: 'Pick 10K+ winners to scale cross-channel',
    kpiZh: '167 条破万实测',
    kpiEn: '167 Viral 10K+',
    dispatchZh: '并发发帖与爆款测投指令运行中',
    dispatchEn: 'Concurrent publishing & hook tests active',
    accent: '#F59E0B',
    icon: Flame,
  },
  {
    id: 'review',
    step: '04',
    titleZh: '数据回收复盘',
    titleEn: 'Data Review',
    detailZh: '回收 7 大平台播放与转化归因，反哺下轮策划选题。',
    detailEn: 'Recover cross-channel views & leads to refine next week’s plan.',
    autoFullZh: '自动汇总分号完播、曝光与外链线索',
    autoFullEn: 'Auto-collect retention & link leads',
    humanFullZh: '淘汰低效模板，沉淀高转化爆款公式',
    humanFullEn: 'Prune weak hooks & lock playbooks',
    kpiZh: '150亿+ 累计曝光',
    kpiEn: '15B+ Brand Views',
    dispatchZh: '全端数据实时回流中心，驱动下轮迭代',
    dispatchEn: 'Cross-node telemetry feeding next cycle',
    accent: '#10B981',
    icon: BarChart3,
  },
];

interface StageAction {
  shortAutoZh: string;
  shortAutoEn: string;
  shortHumanZh: string;
  shortHumanEn: string;
  autoZh: string;
  autoEn: string;
  humanZh: string;
  humanEn: string;
}

interface PlatformData {
  icon: typeof Video;
  shortName: string;
  roleEn: string;
  accountsZh: string;
  accountsEn: string;
  resultZh: string;
  resultEn: string;
  stages: Record<LifecycleStageId, StageAction>;
}

const PLATFORM_DETAILS: Record<string, PlatformData> = {
  tiktok: {
    icon: Video,
    shortName: 'TikTok',
    roleEn: 'Short-Video Virality & AI Avatars',
    accountsZh: '2,100+ 账号',
    accountsEn: '2,100+ Accts',
    resultZh: '167 条破万爆款',
    resultEn: '167 Viral 10K+',
    stages: {
      design: {
        shortAutoZh: '12类口播模板',
        shortAutoEn: '12 script kits',
        shortHumanZh: '三层人设边界',
        shortHumanEn: '3-tier personas',
        autoZh: '自动生成12类开箱、数字人口播与爆款脚本模板',
        autoEn: 'Auto-build 12 avatar & unboxing script templates',
        humanZh: '人工划定品牌号、测评号、场景号三层人设定位',
        humanEn: 'Tune 3-tier brand, reviewer, and scenario personas',
      },
      nurture: {
        shortAutoZh: '真机刷垂类流',
        shortAutoEn: 'Niche feed browse',
        shortHumanZh: '校准品类热词',
        shortHumanEn: 'Tune niche tags',
        autoZh: '真机模拟海外买手刷垂类视频并自然点赞停留',
        autoEn: 'Real-device niche video watch & natural likes',
        humanZh: '人工校准行业核心词包与单号每日互动频次',
        humanEn: 'Tune category keywords & safe daily action caps',
      },
      publish: {
        shortAutoZh: '580条钩子并发',
        shortAutoEn: '580 hook variants',
        shortHumanZh: '选定高完播放大',
        shortHumanEn: 'Scale top hooks',
        autoZh: '580条前3秒钩子变体并发生成并错峰定时直发',
        autoEn: 'Batch-publish 580 3-second hook variants',
        humanZh: '人工锁定高完播结构，一键同步全矩阵复刻放大',
        humanEn: 'Pick high-retention hooks to scale across accounts',
      },
      review: {
        shortAutoZh: '回收5s留存破万',
        shortAutoEn: '5s hold tracking',
        shortHumanZh: '迭代低效脚本',
        shortHumanEn: 'Prune weak hooks',
        autoZh: '自动回收5秒留存率、单号破万率与评论意向线索',
        autoEn: 'Track 5s hold rate, 10K+ hits & comment leads',
        humanZh: '淘汰低完播模板，沉淀下周高转化爆款选题库',
        humanEn: 'Retire weak scripts and lock next-week winners',
      },
    },
  },
  instagram: {
    icon: Camera,
    shortName: 'Instagram',
    roleEn: 'Reels & Aesthetic Visual Matrix',
    accountsZh: '680+ 账号',
    accountsEn: '680+ Accts',
    resultZh: '100% 跨号隔离',
    resultEn: '100% Isolated',
    stages: {
      design: {
        shortAutoZh: '按日隔离素材库',
        shortAutoEn: 'Asset isolation',
        shortHumanZh: '静奢排版规范',
        shortHumanEn: 'Grid style guide',
        autoZh: '按「账号 + 日期」自动创建独立素材库，严防混发',
        autoEn: 'Create isolated asset folders by account & date',
        humanZh: '人工定调静奢 Grid 排版风格与 Reels 视觉规范',
        humanEn: 'Define Reels tone and curated Grid visual standards',
      },
      nurture: {
        shortAutoZh: '同风格浏览收藏',
        shortAutoEn: 'Aesthetic saves',
        shortHumanZh: '筛选高净值圈层',
        shortHumanEn: 'Curate peer list',
        autoZh: '定时浏览同美学风格贴文并完成高频点赞与收藏',
        autoEn: 'Browse & save aesthetic peer feeds automatically',
        humanZh: '人工筛选高净值审美圈层对标账号池',
        humanEn: 'Curate high-intent aesthetic peer accounts',
      },
      publish: {
        shortAutoZh: '洗版封面BGM测',
        shortAutoEn: 'Reels cover A/B',
        shortHumanZh: '高收藏母版推流',
        shortHumanEn: 'Boost top Grid',
        autoZh: '复用爆款洗版封面与热曲 BGM 批量测试 Reels',
        autoEn: 'Remix viral hooks and trending audio into Reels',
        humanZh: '人工精选高收藏母版内容重点推向主力转化号',
        humanEn: 'Promote top-saved creative masters to flagship pages',
      },
      review: {
        shortAutoZh: '回收收藏Bio点击',
        shortAutoEn: 'Saves & bio CTR',
        shortHumanZh: '沉淀视觉母版',
        shortHumanEn: 'Lock visual kit',
        autoZh: '自动回收保存比、转发率与主页 Bio 外链点击',
        autoEn: 'Recover saves ratio, shares & bio link CTR',
        humanZh: '沉淀高转化视觉母版库，指导下一轮视觉升级',
        humanEn: 'Archive top-converting visual masters for scaling',
      },
    },
  },
  x: {
    icon: MessageSquare,
    shortName: 'X (Twitter)',
    roleEn: '100-Account Buzz & Topic Warmup',
    accountsZh: '99 台在线',
    accountsEn: '99 Nodes',
    resultZh: '1,357 次暖号',
    resultEn: '1,357 Warmups',
    stages: {
      design: {
        shortAutoZh: '百号角色与对标',
        shortAutoEn: '99 role ledgers',
        shortHumanZh: '发言口径设定',
        shortHumanEn: 'Voice guardrails',
        autoZh: '统一生成99个 X 账号角色分工表与对标博主清单',
        autoEn: 'Map 99 account roles & benchmark creator lists',
        humanZh: '人工设定各组发言口径边界与讨论议题权重',
        humanEn: 'Set brand voice guardrails and topic mix',
      },
      nurture: {
        shortAutoZh: 'AI筛热帖轻互动',
        shortAutoEn: 'AI-screen likes',
        shortHumanZh: '稳步养高权重',
        shortHumanEn: 'Pace trust score',
        autoZh: 'AI 自动筛掉非目标贴，对行业热帖执行拟人浏览点赞',
        autoEn: 'AI-screen feeds for authentic likes & browsing',
        humanZh: '人工把控每日任务节奏与主题偏好，稳步拉升号重',
        humanEn: 'Tune daily cadence to build healthy trust scores',
      },
      publish: {
        shortAutoZh: '长Thread并发测',
        shortAutoEn: 'Thread A/B tests',
        shortHumanZh: '高转评接力推热',
        shortHumanEn: 'Relay hot threads',
        autoZh: '长文 Thread 与产品对比短评批量生成并分时段发布',
        autoEn: 'Schedule long Threads and comparison takes',
        humanZh: '聚焦高互动话题组织矩阵号自然接力评论推热',
        humanEn: 'Coordinate matrix replies around trending threads',
      },
      review: {
        shortAutoZh: '汇总99号曝光点击',
        shortAutoEn: '99-acct metrics',
        shortHumanZh: '调优时段与对标',
        shortHumanEn: 'Refine time slots',
        autoZh: '自动汇总 99/99 号曝光声量、回复数与外链点击',
        autoEn: 'Aggregate 99-account reach, replies & link clicks',
        humanZh: '调优黄金发帖时段与高转化对标博主名单',
        humanEn: 'Refine peak time slots and benchmark targets',
      },
    },
  },
  youtube: {
    icon: Film,
    shortName: 'YouTube',
    roleEn: 'Shorts Campaigns & DIY Long-Tail',
    accountsZh: '36 频道号',
    accountsEn: '36 Channels',
    resultZh: '45s 长尾引流',
    resultEn: 'Search Lift',
    stages: {
      design: {
        shortAutoZh: 'Shorts与SEO词库',
        shortAutoEn: 'Shorts & SEO tags',
        shortHumanZh: '混剪与教程双轨',
        shortHumanEn: '2-track channels',
        autoZh: '配置 Shorts 切片模板与欧美高搜索长尾词库',
        autoEn: 'Configure Shorts slice lines & high-intent SEO tags',
        humanZh: '人工规划赛事混剪爆发号与 DIY 长尾教程号双轨结构',
        humanEn: 'Plan Viral Remix & Evergreen DIY channel tracks',
      },
      nurture: {
        shortAutoZh: 'DIY长停留订阅',
        shortAutoEn: 'Long DIY watch',
        shortHumanZh: '撬动推荐流量',
        shortHumanEn: 'Steer algo feed',
        autoZh: '模拟真实教程受众执行 20 分钟长停留与频道订阅',
        autoEn: 'Simulate 20-min genuine DIY tutorial sessions',
        humanZh: '人工校准首页推荐受众画像，撬动精准推荐流量',
        humanEn: 'Steer initial homepage recommendation audience',
      },
      publish: {
        shortAutoZh: '45s多封面标题测',
        shortAutoEn: 'Title & thumb A/B',
        shortHumanZh: '低滑走推搜索流',
        shortHumanEn: 'Push to search',
        autoZh: '45秒精选片段搭配多套标题封面做并发点击率测试',
        autoEn: 'Test 45s Shorts cuts with multi-cover A/B sets',
        humanZh: '保留低滑走率成片接入搜索引擎长尾词置顶引流',
        humanEn: 'Pin winning cuts to capture evergreen search traffic',
      },
      review: {
        shortAutoZh: '回收搜索与置顶CTR',
        shortAutoEn: 'Search & link CTR',
        shortHumanZh: '深化高留存系列',
        shortHumanEn: 'Expand top series',
        autoZh: '统计自然搜索入流占比、完播曲线与置顶评论点击率',
        autoEn: 'Track search share, watch curve & pinned CTR',
        humanZh: '锁定高留存产品线扩充系列深度教程矩阵',
        humanEn: 'Expand deep-dive tutorial series for top products',
      },
    },
  },
  facebook: {
    icon: Share2,
    shortName: 'Facebook',
    roleEn: 'Automated Community Interactions',
    accountsZh: '10 矩阵号',
    accountsEn: '10 Accts',
    resultZh: '227 互动/周',
    resultEn: '227 Actions/Wk',
    stages: {
      design: {
        shortAutoZh: '区域人设与群组',
        shortAutoEn: 'Local group map',
        shortHumanZh: '主页群组节奏',
        shortHumanEn: 'Page cadence',
        autoZh: '自动匹配目标区域生活化人设资料与垂直群组清单',
        autoEn: 'Match regional personas with targeted group lists',
        humanZh: '人工规划公共主页日更节奏与群组讨论切入角度',
        humanEn: 'Plan brand Page cadence and community angles',
      },
      nurture: {
        shortAutoZh: '自然陪伴留痕',
        shortAutoEn: '623s log warmup',
        shortHumanZh: '设定风控熔断',
        shortHumanEn: 'Set safety caps',
        autoZh: '按自然语言指令每日自动完成浏览、关注与评论留痕',
        autoEn: 'Run natural-language browse, follow & reply tasks',
        humanZh: '人工设定异常风控熔断阈值，异常瞬间自动暂停',
        humanEn: 'Configure automatic risk alerts & safety pauses',
      },
      publish: {
        shortAutoZh: '买家秀群测投',
        shortAutoEn: 'Group proof test',
        shortHumanZh: '高回复话术放大',
        shortHumanEn: 'Scale replies',
        autoZh: '将高赞产品视频与实测买家秀内容分批送入垂直群组',
        autoEn: 'Publish top video proofs across relevant groups',
        humanZh: '筛选评论回复率最高的真实分享话术扩大覆盖',
        humanEn: 'Amplify high-response authentic buyer stories',
      },
      review: {
        shortAutoZh: '汇总7日健康评分',
        shortAutoEn: '7D health & leads',
        shortHumanZh: '调优外链比例',
        shortHumanEn: 'Tune link ratio',
        autoZh: '自动汇总近 7 天 227 次关键互动与账号健康分',
        autoEn: 'Summarize 227 weekly key actions & health score',
        humanZh: '人工调优每日纯互动与外链引导比例以稳保号重',
        humanEn: 'Balance pure engagement vs. link ratio weekly',
      },
    },
  },
  'reddit-threads': {
    icon: Bot,
    shortName: 'Reddit / Threads',
    roleEn: 'Community Discussions & Trust',
    accountsZh: '45 社区号',
    accountsEn: '45 Accts',
    resultZh: '6 端同台账',
    resultEn: '6-App Sync',
    stages: {
      design: {
        shortAutoZh: '6端统一台账表',
        shortAutoEn: 'Unified ledger',
        shortHumanZh: '零硬广分享规范',
        shortHumanEn: 'Zero-spam rules',
        autoZh: '将 Reddit / Threads 与其余 4 端纳入同一账号台账归档',
        autoEn: 'Unify Reddit & Threads into the 6-platform ledger',
        humanZh: '人工制定社区原住民口吻与零硬广真实体验准则',
        humanEn: 'Define zero-hard-sell authentic sharing rules',
      },
      nurture: {
        shortAutoZh: '垂类答疑攒权重',
        shortAutoEn: 'Grow Karma weight',
        shortHumanZh: '抽检原住民语气',
        shortHumanEn: 'Audit peer tone',
        autoZh: '在垂类 Subreddit 与话题下持续回答基础问题积攒权重',
        autoEn: 'Answer niche questions steadily to grow Karma',
        humanZh: '人工抽检语气自然度与板块规避规则，杜绝营销感',
        humanEn: 'Review tone authenticity across strict subreddits',
      },
      publish: {
        shortAutoZh: '痛点对比问答测',
        shortAutoEn: 'Pain-point Q&A',
        shortHumanZh: '跟进高赞自然转化',
        shortHumanEn: 'Join top threads',
        autoZh: '提炼真实用户痛点发布高可读性对比与实测经验贴',
        autoEn: 'Test authentic comparison posts & honest takeaways',
        humanZh: '跟进高赞讨论楼层在追问中自然种草产品优势',
        humanEn: 'Engage top follow-up questions with genuine proof',
      },
      review: {
        shortAutoZh: '谷歌收录与情绪',
        shortAutoEn: 'SEO & sentiment',
        shortHumanZh: '槽点反哺选题库',
        shortHumanEn: 'Feedback to briefs',
        autoZh: '自动统计热门帖 Google 搜索收录排名与社区好评度',
        autoEn: 'Track Google search indexing & community sentiment',
        humanZh: '提炼讨论区真实顾虑与槽点反哺下轮短视频选题',
        humanEn: 'Turn real user objections into next video scripts',
      },
    },
  },
};

// 6 symmetric node anchor X coordinates matching lg:grid-cols-6 centers inside viewBox 0..1200
const NODE_ANCHORS_X = [100, 300, 500, 700, 900, 1100];

export function PlatformCardsSection({
  onSelectPlatform,
}: PlatformCardsSectionProps) {
  const { lang, t } = useLanguage();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [focusedPlatformIdx, setFocusedPlatformIdx] = useState(0);

  useEffect(() => {
    if (!autoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % LIFECYCLE_STAGES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoAdvance]);

  const activeStage = LIFECYCLE_STAGES[activeStageIdx];
  const ActiveStageIcon = activeStage.icon;
  const focusedCard = PLATFORM_CARDS[focusedPlatformIdx] ?? PLATFORM_CARDS[0];
  const focusedPlatformData = PLATFORM_DETAILS[focusedCard.id];
  const focusedAction = focusedPlatformData.stages[activeStage.id];

  return (
    <section
      id="platforms"
      className="border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
              {t('全生命周期矩阵运营 · 中心调度连线', 'Full-Lifecycle Matrix · Central Command Routing')}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t(
                '中心阶段驱动决策，任务顺着连线精准直达各平台账号',
                'One Central Stage Drives Connected Tasks Across All Platform Nodes'
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAutoAdvance((prev) => !prev)}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg border border-white/[0.12] bg-white/[0.03] px-3 py-2 text-xs font-medium text-white/80 hover:border-white/[0.25] hover:text-white sm:self-auto"
          >
            {autoAdvance ? (
              <Pause className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Play className="h-3.5 w-3.5 text-white/60" />
            )}
            <span>
              {autoAdvance
                ? t('按 01→04 自动推进中', 'Auto-Cycling 01 → 04')
                : t('已暂停 · 点击继续', 'Paused · Resume')}
            </span>
          </button>
        </div>

        {/* Tier 1: Connected 01 → 02 → 03 → 04 Linear Command Stepper */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const isActive = idx === activeStageIdx;
            const StageIcon = stage.icon;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setActiveStageIdx(idx);
                  setAutoAdvance(false);
                }}
                className={`group relative flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-white/[0.06]'
                    : 'border-white/[0.08] bg-[#0a0613] hover:border-white/[0.2] hover:bg-white/[0.03]'
                }`}
                style={
                  isActive
                    ? {
                        borderColor: stage.accent,
                        boxShadow: `0 0 24px -8px ${stage.accent}55`,
                      }
                    : undefined
                }
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
                    style={{
                      borderColor: isActive ? stage.accent : 'rgba(255,255,255,0.14)',
                      backgroundColor: isActive ? `${stage.accent}20` : 'rgba(255,255,255,0.03)',
                      color: isActive ? stage.accent : 'rgba(255,255,255,0.6)',
                    }}
                  >
                    <StageIcon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="text-[11px] font-bold tabular-nums"
                      style={{ color: isActive ? stage.accent : 'rgba(255,255,255,0.45)' }}
                    >
                      {t(`阶段 ${stage.step}`, `Stage ${stage.step}`)}
                    </div>
                    <div className="truncate text-sm font-semibold text-white">
                      {t(stage.titleZh, stage.titleEn)}
                    </div>
                  </div>
                </div>

                {idx < LIFECYCLE_STAGES.length - 1 ? (
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 shrink-0 lg:block"
                    style={{
                      color: isActive ? stage.accent : 'rgba(255,255,255,0.22)',
                    }}
                  />
                ) : (
                  <RefreshCw
                    className="hidden h-3.5 w-3.5 shrink-0 lg:block"
                    style={{
                      color: isActive ? stage.accent : 'rgba(255,255,255,0.22)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tier 2: Central Command Stage Hub */}
        <div
          className="relative mt-4 rounded-2xl border bg-gradient-to-b from-white/[0.045] via-[#0b0714] to-[#080410] p-5 transition-colors duration-300 lg:mx-auto lg:max-w-4xl lg:px-7 lg:py-6"
          style={{
            borderColor: `${activeStage.accent}66`,
          }}
        >
          <div className="grid gap-5 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full border"
                    style={{
                      borderColor: `${activeStage.accent}66`,
                      backgroundColor: `${activeStage.accent}18`,
                      color: activeStage.accent,
                    }}
                  >
                    <ActiveStageIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div
                      className="text-[11px] font-bold tracking-wider uppercase"
                      style={{ color: activeStage.accent }}
                    >
                      {t(`中心阶段 ${activeStage.step}`, `Central Stage ${activeStage.step}`)}
                    </div>
                    <h3 className="text-lg font-semibold text-white sm:text-xl">
                      {t(activeStage.titleZh, activeStage.titleEn)}
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-semibold text-emerald-400 tabular-nums">
                  {t(activeStage.kpiZh, activeStage.kpiEn)}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                {t(activeStage.detailZh, activeStage.detailEn)}
              </p>

              <div className="mt-3.5 grid gap-2 border-t border-white/[0.08] pt-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-xs">
                  <Cpu
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: activeStage.accent }}
                  />
                  <span className="truncate text-white/90">
                    <strong className="mr-1 font-semibold text-white/50">
                      {t('机器', 'Auto')}
                    </strong>
                    {t(activeStage.autoFullZh, activeStage.autoFullEn)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span className="truncate text-white/75">
                    <strong className="mr-1 font-semibold text-emerald-400">
                      {t('人工', 'Tune')}
                    </strong>
                    {t(activeStage.humanFullZh, activeStage.humanFullEn)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Stage Topology / Signal Mini-Visual */}
            <div className="md:col-span-5">
              <div className="rounded-xl border border-white/[0.08] bg-[#06030d] p-4">
                <div className="flex items-center justify-between text-[11px] text-white/50">
                  <span>{t('当前中心指令流向', 'Active Dispatch Flow')}</span>
                  <span className="font-semibold tabular-nums" style={{ color: activeStage.accent }}>
                    {t('6 端集群同步', '6 Nodes Synced')}
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    {
                      label: t('1. 中心阶段设定目标', '1. Central stage goal set'),
                      done: true,
                    },
                    {
                      label: t('2. 拆解至 6 大平台节点', '2. Dispatched to 6 channels'),
                      done: true,
                    },
                    {
                      label: t('3. 各账号按人设并发执行', '3. Isolated execution live'),
                      done: activeStageIdx >= 1,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 text-xs text-white/85"
                    >
                      <ArrowRight
                        className="h-3 w-3 shrink-0"
                        style={{
                          color: item.done ? activeStage.accent : 'rgba(255,255,255,0.25)',
                        }}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Dispatch Port Badge anchored on exact center axis */}
          <div className="mt-4 flex justify-center lg:mb-[-34px]">
            <div
              className="relative z-10 inline-flex items-center gap-2 rounded-full border bg-[#080410] px-3.5 py-1 text-[11px] font-medium text-white/85 shadow-sm"
              style={{ borderColor: `${activeStage.accent}88` }}
            >
              <GitBranch
                className="h-3 w-3 shrink-0"
                style={{ color: activeStage.accent }}
              />
              <span>{t(activeStage.dispatchZh, activeStage.dispatchEn)}</span>
            </div>
          </div>
        </div>

        {/* SVG Branching Dispatch Tree Connecting Central Hub to All 6 Nodes (Desktop lg+) */}
        <div className="hidden lg:block" aria-hidden="true">
          <svg
            viewBox="0 0 1200 84"
            preserveAspectRatio="none"
            className="h-20 w-full overflow-visible"
          >
            {/* Central Vertical Trunk */}
            <line
              x1="600"
              y1="0"
              x2="600"
              y2="28"
              stroke={activeStage.accent}
              strokeWidth="2.2"
              strokeOpacity="0.85"
            />
            <circle cx="600" cy="28" r="4.5" fill={activeStage.accent} />

            {/* 6 Smooth Branching Wires fanning out to each circular/square node */}
            {NODE_ANCHORS_X.map((targetX, idx) => {
              const isFocused = idx === focusedPlatformIdx;
              const d = `M 600 28 C 600 56, ${targetX} 36, ${targetX} 84`;
              return (
                <g key={targetX}>
                  {/* Base subtle wire */}
                  <path
                    d={d}
                    fill="none"
                    stroke={activeStage.accent}
                    strokeWidth={isFocused ? 2.4 : 1.4}
                    strokeOpacity={isFocused ? 0.95 : 0.32}
                    strokeDasharray={isFocused ? undefined : '4 4'}
                    className="transition-all duration-300"
                  />
                  {/* Traveling pulse along the focused or all active wires */}
                  <circle
                    r={isFocused ? 3.5 : 2.2}
                    fill={activeStage.accent}
                    opacity={isFocused ? 1 : 0.65}
                  >
                    <animateMotion
                      dur={`${1.6 + (idx % 3) * 0.35}s`}
                      repeatCount="indefinite"
                      path={d}
                    />
                  </circle>
                  {/* Terminal docking port right at top of node */}
                  <circle
                    cx={targetX}
                    cy="81"
                    r={isFocused ? 4 : 3}
                    fill="#06030d"
                    stroke={activeStage.accent}
                    strokeWidth={isFocused ? 2 : 1.3}
                    strokeOpacity={isFocused ? 1 : 0.55}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile Simple Vertical Connector */}
        <div className="flex justify-center py-3 lg:hidden" aria-hidden="true">
          <div
            className="h-6 w-0.5 rounded-full"
            style={{ backgroundColor: `${activeStage.accent}88` }}
          />
        </div>

        {/* Tier 3: 6 Compact Square/Circular Platform Account Nodes (1 Row on Desktop matching SVG Wire Targets) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PLATFORM_CARDS.map((card, idx) => {
            const p = PLATFORM_DETAILS[card.id];
            const Icon = p.icon;
            const stageAction = p.stages[activeStage.id];
            const isFocused = idx === focusedPlatformIdx;

            return (
              <div
                key={card.id}
                onMouseEnter={() => setFocusedPlatformIdx(idx)}
                onClick={() => setFocusedPlatformIdx(idx)}
                className={`group relative flex cursor-pointer flex-col items-center justify-between rounded-2xl border p-4 text-center transition-all duration-200 ${
                  isFocused
                    ? 'bg-gradient-to-b from-white/[0.06] to-[#0a0614]'
                    : 'border-white/[0.1] bg-[#090512] hover:border-white/[0.24]'
                }`}
                style={
                  isFocused
                    ? {
                        borderColor: `${activeStage.accent}99`,
                        boxShadow: `0 12px 30px -16px ${activeStage.accent}66`,
                      }
                    : undefined
                }
              >
                {/* Circular Platform Node Emblem */}
                <div className="flex flex-col items-center">
                  <div
                    className="relative flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105"
                    style={{
                      borderColor: isFocused
                        ? activeStage.accent
                        : 'rgba(255,255,255,0.16)',
                      backgroundColor: isFocused
                        ? `${activeStage.accent}18`
                        : 'rgba(255,255,255,0.03)',
                      color: isFocused ? activeStage.accent : 'rgba(255,255,255,0.72)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-2.5 text-sm font-semibold text-white whitespace-nowrap">
                    {p.shortName}
                  </h3>
                  <div className="mt-0.5 text-[11px] font-medium text-white/45 tabular-nums whitespace-nowrap">
                    {t(p.accountsZh, p.accountsEn)}
                  </div>
                </div>

                {/* Compact Single-Line Stage Execution Split */}
                <div className="mt-3 w-full space-y-1 border-t border-white/[0.07] pt-2.5 text-left text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <Cpu
                      className="h-3 w-3 shrink-0"
                      style={{ color: activeStage.accent }}
                    />
                    <span className="shrink-0 text-white/45">
                      {t('自动', 'Auto')}
                    </span>
                    <span className="truncate font-medium text-white/90">
                      {t(stageAction.shortAutoZh, stageAction.shortAutoEn)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3 w-3 shrink-0 text-emerald-400/80" />
                    <span className="shrink-0 text-emerald-400/80">
                      {t('调优', 'Tune')}
                    </span>
                    <span className="truncate text-white/70">
                      {t(stageAction.shortHumanZh, stageAction.shortHumanEn)}
                    </span>
                  </div>
                </div>

                {/* Bottom Action */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPlatform(card.name);
                  }}
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1 border-t border-white/[0.07] pt-2.5 text-[11px] font-semibold text-white/75 transition-colors hover:text-[#60A5FA]"
                >
                  <span>{t('配置该端', 'Configure')}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Focused Node Connected Execution Readout Bar */}
        <div
          className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-white/[0.09] bg-[#090512] px-4 py-3.5 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-white">
              <GitBranch
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: activeStage.accent }}
              />
              <span>
                {t(
                  `当前节点：${focusedCard.name}（${focusedPlatformData.resultZh}）`,
                  `Selected Node: ${focusedCard.name} (${focusedPlatformData.resultEn})`
                )}
              </span>
            </div>
            <span className="text-white/30 hidden sm:inline">|</span>
            <span className="text-white/80">
              <strong className="mr-1.5 text-white/50">{t('自动执行:', 'Auto:')}</strong>
              {t(focusedAction.autoZh, focusedAction.autoEn)}
            </span>
            <span className="text-emerald-400/90">
              <strong className="mr-1.5 text-emerald-400">{t('人工调优:', 'Tune:')}</strong>
              {t(focusedAction.humanZh, focusedAction.humanEn)}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3 text-xs">
            <span className="hidden text-white/45 xl:inline">
              {focusedCard.realHandleSample}
            </span>
            <button
              type="button"
              onClick={() => onSelectPlatform(focusedCard.name)}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#60A5FA] hover:text-white whitespace-nowrap"
            >
              {t(`部署 ${focusedPlatformData.shortName} 节点`, `Deploy ${focusedPlatformData.shortName}`)}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
