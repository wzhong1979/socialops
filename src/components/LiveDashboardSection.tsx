import { useState } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  Calendar,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Edit3,
  Eye,
  Film,
  FolderOpen,
  HelpCircle,
  LayoutDashboard,
  Lock,
  Monitor,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  ACCOUNT_ANALYTICS_ROWS,
  AGENT_PRESET_PROMPTS,
  CALENDAR_SCHEDULES,
  CONTENT_TASKS,
  DIAGNOSTIC_DEVICES,
  MEDIA_ASSETS,
  SCREENING_LOG_ENTRIES,
  VIDEO_TEMPLATES,
} from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

type ConsoleTabId =
  | 'overview'
  | 'agent'
  | 'accounts'
  | 'templates'
  | 'publishing'
  | 'library'
  | 'analytics';

type AgentTaskGroup = 'creation' | 'weekly' | 'daily';

interface AgentTaskCard {
  id: string;
  group: AgentTaskGroup;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  promptZh: string;
  promptEn: string;
  icon: typeof Play;
}

const AGENT_TASK_CARDS: AgentTaskCard[] = [
  // CONTENT GENERATION (2)
  {
    id: 'recreate-video',
    group: 'creation',
    titleZh: '复刻创作爆款视频',
    titleEn: 'Recreate a video',
    descZh: '粘贴对标帖子链接或上传视频，按结构生成新片',
    descEn: 'Paste a post URL or upload a video to edit.',
    promptZh: '基于高互动对标视频结构，重构脚本与画面，新生成 3 条 15-45 秒英文版短视频。',
    promptEn: 'Extract the winning hook from the reference URL and generate 3 original 15-45s clips.',
    icon: Play,
  },
  {
    id: 'benchmark-account',
    group: 'creation',
    titleZh: '对标账号批量分析',
    titleEn: 'Benchmark an account',
    descZh: '输入对标主页链接，自动筛掉低效贴并复刻合适结构',
    descEn: 'Use a profile URL to review posts and recreate a suitable video.',
    promptZh: '参考对标账号最近 7 天高互动作品，跳过纯真人出镜日常，新生成 3 条英文版视频并附带标签。',
    promptEn: 'Review top posts from the benchmark profile, skip talking-head vlogs, and generate 3 videos.',
    icon: BarChart3,
  },
  // WEEKLY OPERATIONS (2)
  {
    id: 'new-warmup-week',
    group: 'weekly',
    titleZh: '新账号冷启动预热周',
    titleEn: 'New account warm-up week',
    descZh: '为新注册或刚接入的矩阵账号编排首周安全养号计划',
    descEn: 'Prepare a weekly plan for new accounts.',
    promptZh: '为 27 个新接入的 TikTok 账号生成第 1 周渐进预热策略：浏览垂类内容、搜索长尾词并关注同类号。',
    promptEn: 'Build a week-1 safe warm-up schedule for 27 newly connected TikTok accounts.',
    icon: Calendar,
  },
  {
    id: 'existing-preheat-week',
    group: 'weekly',
    titleZh: '既有账号活动预热周',
    titleEn: 'Existing account pre-heat week',
    descZh: '围绕下周营销活动，提前建立账号互动基准与话题权重',
    descEn: 'Set a baseline for the next campaign.',
    promptZh: '为即将上线黑五活动矩阵设立互动基准线，提前 7 天预热相关品类话题。',
    promptEn: 'Set an engagement baseline and pre-heat niche topics for next week campaign accounts.',
    icon: RefreshCw,
  },
  // DAILY TASKS (6)
  {
    id: 'set-persona',
    group: 'daily',
    titleZh: '设定账号垂直人设',
    titleEn: 'Set account persona',
    descZh: '明确垂类方向、目标受众与口播语气',
    descEn: 'Niche, audience and voice',
    promptZh: '为新增设的美区居家设计号配置“静奢建筑设计师”人设与英文文案语气。',
    promptEn: 'Configure quiet-luxury interior designer persona, target US audience, and captions.',
    icon: Users,
  },
  {
    id: 'search-warmup',
    group: 'daily',
    titleZh: '关键词搜索与浏览暖号',
    titleEn: 'Search warm-up',
    descZh: '每个达标账号每日拟人搜索浏览 5 分钟',
    descEn: '5 minutes per eligible account',
    promptZh: '按各账号垂直关键词每日执行 5 分钟搜索与拟人浏览暖号，并记录执行耗时。',
    promptEn: 'Run 5-minute keyword search and organic browse warm-up per eligible account.',
    icon: Search,
  },
  {
    id: 'edit-profile',
    group: 'daily',
    titleZh: '批量完善主页资料',
    titleEn: 'Edit profile',
    descZh: '统一核查账号昵称、Bio 简介与头像配置',
    descEn: 'Name, bio and profile photo',
    promptZh: '核对全部活跃矩阵号的主页名称、Bio 导流引导语与头像一致性。',
    promptEn: 'Audit and align account display names, bio call-to-actions, and avatars.',
    icon: Edit3,
  },
  {
    id: 'collect-data',
    group: 'daily',
    titleZh: '采集账号最新表现数据',
    titleEn: 'Collect account data',
    descZh: '同步近期帖子播放、点赞、评论与涨粉变化',
    descEn: 'Metrics and recent posts',
    promptZh: '采集 Matrix team 1 近 7 天全部已发作品的曝光、完播与互动数据。',
    promptEn: 'Collect latest metrics and recent post snapshots across all active team accounts.',
    icon: BarChart3,
  },
  {
    id: 'account-overview',
    group: 'daily',
    titleZh: '巡检账号健康度总览',
    titleEn: 'Account overview',
    descZh: '排查在线状态、日活任务与待处理优先事项',
    descEn: 'Status, activity and priorities',
    promptZh: '输出当前工作区账号健康度巡检报告，标记任何需要关注的队列或权限异常。',
    promptEn: 'Summarize status, live device availability, and immediate priorities across accounts.',
    icon: Eye,
  },
  {
    id: 'niche-weekly-report',
    group: 'daily',
    titleZh: '生成垂类 7 日趋势周报',
    titleEn: 'Niche weekly report',
    descZh: '复盘近 7 天垂类爆款走势并规划下周选题',
    descEn: 'Review seven days of trends and plan next week topics',
    promptZh: '复盘近 7 天家居设计与 AI 创意垂类热点趋势，输出下周 6 条推荐选题。',
    promptEn: 'Analyze 7-day niche trend velocity and outline next week creative topics.',
    icon: Compass,
  },
];

const OVERVIEW_7D_SERIES = [
  { label: '12/01', content: 4, actions: 12 },
  { label: '12/02', content: 6, actions: 15 },
  { label: '12/03', content: 3, actions: 11 },
  { label: '12/04', content: 7, actions: 19 },
  { label: '12/05', content: 5, actions: 16 },
  { label: '12/06', content: 4, actions: 17 },
  { label: '12/07', content: 6, actions: 17 },
];

const OVERVIEW_30D_SERIES = [
  { label: 'W1', content: 28, actions: 88 },
  { label: 'W2', content: 34, actions: 102 },
  { label: 'W3', content: 41, actions: 124 },
  { label: 'W4', content: 35, actions: 107 },
];

const ANALYTICS_7D_BARS = [
  { day: '12/01', interactions: 1420 },
  { day: '12/02', interactions: 1980 },
  { day: '12/03', interactions: 1650 },
  { day: '12/04', interactions: 2840 },
  { day: '12/05', interactions: 2310 },
  { day: '12/06', interactions: 3120 },
  { day: '12/07', interactions: 3680 },
];

export function LiveDashboardSection() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ConsoleTabId>('overview');
  const [workspaceMode, setWorkspaceMode] = useState<'team1' | 'cluster99'>('team1');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showLoginView, setShowLoginView] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [overviewWindow, setOverviewWindow] = useState<'7d' | '30d'>('7d');
  const [agentSubMode, setAgentSubMode] = useState<'common' | 'project'>('project');
  const [selectedTaskId, setSelectedTaskId] = useState<string>('benchmark-account');
  const [agentPrompt, setAgentPrompt] = useState(AGENT_PRESET_PROMPTS[0].prompt);
  const [screeningFilter, setScreeningFilter] = useState<'全部' | '通过' | '跳过'>('全部');

  const [accountsSubView, setAccountsSubView] = useState<'devices' | 'list'>('devices');
  const [autoPauseEnabled, setAutoPauseEnabled] = useState(true);
  const [templateCategory, setTemplateCategory] = useState('全部');
  const [analyticsRange, setAnalyticsRange] = useState<'7d' | 'lifetime' | 'empty'>('7d');
  const [exportedNote, setExportedNote] = useState(false);

  const isMobilePreview = viewportMode === 'mobile';
  const activeAccountsValue = workspaceMode === 'team1' ? '9/9' : '99/99';
  const workspaceLabel = workspaceMode === 'team1' ? 'Matrix team 1' : 'X Buzz Cluster (99)';

  const navItems: {
    id: ConsoleTabId;
    label: string;
    badge?: string;
    isAgent?: boolean;
  }[] = [
    { id: 'overview', label: t('运营总览', 'Overview') },
    { id: 'agent', label: t('营销助手', 'Campaigns agent'), isAgent: true },
    { id: 'accounts', label: t('矩阵账号', 'Accounts'), badge: workspaceMode === 'team1' ? '9' : '99' },
    { id: 'templates', label: t('视频模板', 'Video templates') },
    { id: 'publishing', label: t('发布日历', 'Publishing'), badge: '3' },
    { id: 'library', label: t('素材库', 'Media library') },
    { id: 'analytics', label: t('数据分析', 'Analytics') },
  ];

  const currentNavLabel =
    navItems.find((item) => item.id === activeTab)?.label ?? 'Overview';

  const filteredScreening =
    screeningFilter === '全部'
      ? SCREENING_LOG_ENTRIES
      : SCREENING_LOG_ENTRIES.filter((item) => item.verdict === screeningFilter);

  const filteredTemplates =
    templateCategory === '全部'
      ? VIDEO_TEMPLATES
      : VIDEO_TEMPLATES.filter((tpl) => tpl.category === templateCategory);

  const q = searchQuery.trim().toLowerCase();
  const filteredAccounts = ACCOUNT_ANALYTICS_ROWS.filter(
    (r) =>
      !q ||
      r.account.toLowerCase().includes(q) ||
      r.platform.toLowerCase().includes(q) ||
      r.nicheNote.toLowerCase().includes(q)
  );
  const filteredDevices = DIAGNOSTIC_DEVICES.filter(
    (d) =>
      !q ||
      d.handle.toLowerCase().includes(q) ||
      d.platform.toLowerCase().includes(q) ||
      d.niche.toLowerCase().includes(q)
  );

  const overviewSeries = overviewWindow === '7d' ? OVERVIEW_7D_SERIES : OVERVIEW_30D_SERIES;
  const maxSeriesVal = overviewWindow === '7d' ? 20 : 130;

  const templateCats = [
    { key: '全部', label: t('全部', 'All') },
    { key: '广告', label: t('广告', 'Ads') },
    { key: '产品开箱', label: t('开箱', 'Unboxing') },
    { key: '美妆', label: t('美妆', 'Beauty') },
    { key: 'UGC', label: 'UGC' },
    { key: '黑色星期五', label: t('黑五', 'Black Friday') },
    { key: '餐饮', label: t('餐饮', 'Food') },
  ];

  return (
    <section
      id="dashboard"
      className="border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Authentic SaaS Preview Controls */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
              {t('Matrix SaaS 工作台真实界面', 'Matrix SaaS Workspace Preview')}
            </p>
            <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t(
                '从运营总览、项目会话到数据分析 · 全链路一屏掌控',
                'Control Room, Campaigns Agent & Analytics in One Workspace'
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Viewport Switcher: Desktop vs Mobile 390x844 (PDF p.7) */}
            <div className="flex items-center rounded-lg border border-white/[0.12] bg-white/[0.03] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-medium whitespace-nowrap transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                {t('桌面端工作台', 'Desktop')}
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-medium whitespace-nowrap transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                {t('移动端 390×844', 'Mobile 390×844')}
              </button>
            </div>

            {/* Login Entrance Toggle (PDF p.2) */}
            <button
              type="button"
              onClick={() => setShowLoginView((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                showLoginView
                  ? 'border-[#5EEAD4]/50 bg-[#0F766E]/25 text-[#9AE9F2]'
                  : 'border-white/[0.12] bg-white/[0.03] text-white/75 hover:text-white'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              {showLoginView
                ? t('返回工作台', 'Return to Workspace')
                : t('查看登录入口', 'Control Room Login')}
            </button>
          </div>
        </div>

        {/* Authentic Matrix SaaS Container — Uniform Fixed Height Across All Tabs & Views */}
        <div
          className={`mx-auto mt-8 h-[760px] overflow-hidden rounded-xl border border-white/[0.15] shadow-[0_28px_90px_rgba(0,0,0,0.75)] transition-all ${
            isMobilePreview ? 'max-w-[390px]' : 'w-full'
          }`}
        >
          {showLoginView ? (
            /* === PDF PAGE 2: AUTHENTIC SPLIT LOGIN / CONTROL ROOM === */
            <div
              className={`grid h-full overflow-y-auto ${
                isMobilePreview ? 'grid-cols-1' : 'lg:grid-cols-12'
              }`}
            >
              <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#07131B] via-[#0B232B] to-[#0E3F3E] p-7 text-white lg:col-span-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#7CEAD4] text-xs font-extrabold text-[#071821]">
                    M
                  </span>
                  <span className="text-lg font-bold tracking-tight">matrix.</span>
                </div>

                <div className="my-8">
                  <div className="text-[10px] font-semibold tracking-[0.2em] text-[#7CEAD4] uppercase">
                    SOCIAL OPERATIONS
                  </div>
                  <h3 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    Your campaign control room.
                  </h3>
                  <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-white/70">
                    {t(
                      '一站式规划品牌矩阵简报、AI 结构化生成视频内容并编排 7 大平台自动发布日历。',
                      'Plan campaigns, create content and manage publishing across your social accounts.'
                    )}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    <div className="rounded-lg border border-white/15 bg-white/[0.05] p-3">
                      <div className="mb-1.5 h-0.5 w-4 bg-[#7CEAD4]" />
                      <div className="text-xs font-semibold">Plan</div>
                      <div className="mt-0.5 text-[11px] text-white/60">
                        {t('Campaign 简报', 'Campaign briefs')}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/15 bg-white/[0.05] p-3">
                      <div className="mb-1.5 h-0.5 w-4 bg-[#60A5FA]" />
                      <div className="text-xs font-semibold">Create</div>
                      <div className="mt-0.5 text-[11px] text-white/60">
                        {t('内容工坊', 'Content studio')}
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/15 bg-white/[0.05] p-3">
                      <div className="mb-1.5 h-0.5 w-4 bg-[#D5BBFF]" />
                      <div className="text-xs font-semibold">Publish</div>
                      <div className="mt-0.5 text-[11px] text-white/60">
                        {t('多平台日历', 'Channel calendar')}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-white/45">
                  Matrix SaaS Control Room · Alex Morgan Demo
                </div>
              </div>

              <div className="flex flex-col justify-center bg-[#07121A] p-7 text-white lg:col-span-6 lg:p-10">
                <div className="mx-auto w-full max-w-sm">
                  <h4 className="text-2xl font-bold tracking-tight">Sign in with Matrix.</h4>
                  <p className="mt-1.5 text-xs text-white/60">
                    {t(
                      '使用预设团队演示身份一键进入下方 Matrix SaaS 工作台。',
                      'Explore the preview with the sample workspace below.'
                    )}
                  </p>

                  <div className="mt-5 space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                    <div>
                      <label className="block text-[11px] font-medium text-white/75">
                        Matrix username
                      </label>
                      <input
                        type="text"
                        readOnly
                        value="Alex Morgan"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0C1B25] px-3 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-white/75">
                        Password
                      </label>
                      <input
                        type="password"
                        readOnly
                        value="••••••••••"
                        className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0C1B25] px-3 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLoginView(false);
                        setActiveTab('overview');
                      }}
                      className="w-full cursor-pointer rounded-lg bg-[#7CEAD4] px-4 py-2.5 text-xs font-bold text-[#071821] transition-colors hover:bg-[#9AE9F2]"
                    >
                      Enter demo workspace
                    </button>
                  </div>

                  <p className="mt-4 text-center text-[11px] text-white/45">
                    Demo workspace · Sample data
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* === AUTHENTIC MATRIX SAAS SHELL (DARK TEAL SIDEBAR + #E6E8EB TOPBAR + CLEAN CANVAS) === */
            <div className="flex h-full overflow-hidden bg-[#F4F6F8] text-[#23313B]">
              {/* Left Sidebar (#0C1821) — Compact Icon Rail on 390px Mobile (PDF p.7), Full Rail on Desktop (PDF p.3) */}
              <aside
                className={`flex shrink-0 flex-col justify-between bg-[#0C1821] text-white transition-all ${
                  isMobilePreview ? 'w-14 px-2 py-3' : 'w-16 px-2 py-4 lg:w-60 lg:px-3.5'
                }`}
              >
                <div>
                  {/* Brand Header */}
                  <div className="flex items-center justify-between px-1 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#7CEAD4] text-xs font-extrabold text-[#071821]">
                        M
                      </span>
                      {!isMobilePreview && (
                        <span className="hidden text-base font-bold tracking-tight text-white lg:inline">
                          matrix.
                        </span>
                      )}
                    </div>
                    {!isMobilePreview && (
                      <ChevronLeft className="hidden h-4 w-4 text-white/40 lg:block" />
                    )}
                  </div>

                  {/* Current Workspace Switcher */}
                  {!isMobilePreview && (
                    <button
                      type="button"
                      onClick={() =>
                        setWorkspaceMode((prev) => (prev === 'team1' ? 'cluster99' : 'team1'))
                      }
                      className="mt-1 hidden w-full cursor-pointer items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-left hover:bg-white/[0.08] lg:flex"
                    >
                      <div className="min-w-0">
                        <div className="text-[9px] font-semibold tracking-wider text-white/45 uppercase">
                          CURRENT WORKSPACE
                        </div>
                        <div className="truncate text-xs font-semibold text-white">
                          {workspaceLabel}
                        </div>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/50" />
                    </button>
                  )}

                  {/* WORKSPACE Nav */}
                  <div className="mt-4">
                    {!isMobilePreview && (
                      <div className="mb-1.5 hidden px-2 text-[9px] font-semibold tracking-wider text-white/40 uppercase lg:block">
                        WORKSPACE
                      </div>
                    )}
                    <nav aria-label="Matrix SaaS sidebar" className="space-y-1">
                      {navItems.map((item) => {
                        const active = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            title={item.label}
                            onClick={() => setActiveTab(item.id)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                              active
                                ? item.isAgent
                                  ? 'bg-[#D5BBFF]/15 text-[#D5BBFF] ring-1 ring-[#D5BBFF]/40'
                                  : 'bg-[#9AE9F2]/15 text-[#9AE9F2] ring-1 ring-[#9AE9F2]/35'
                                : item.isAgent
                                  ? 'border border-[#D5BBFF]/30 bg-[#D5BBFF]/[0.06] text-[#D5BBFF] hover:bg-[#D5BBFF]/15'
                                  : 'text-white/70 hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              {item.id === 'overview' && <LayoutDashboard className="h-4 w-4 shrink-0" />}
                              {item.id === 'agent' && <Bot className="h-4 w-4 shrink-0" />}
                              {item.id === 'accounts' && <Users className="h-4 w-4 shrink-0" />}
                              {item.id === 'templates' && <Film className="h-4 w-4 shrink-0" />}
                              {item.id === 'publishing' && <Calendar className="h-4 w-4 shrink-0" />}
                              {item.id === 'library' && <FolderOpen className="h-4 w-4 shrink-0" />}
                              {item.id === 'analytics' && <BarChart3 className="h-4 w-4 shrink-0" />}
                              {!isMobilePreview && (
                                <span className="hidden truncate lg:inline">{item.label}</span>
                              )}
                            </span>

                            {!isMobilePreview && item.badge && (
                              <span className="font-data hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/80 lg:inline">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </nav>
                  </div>
                </div>

                {/* ACCOUNT Footer */}
                <div className="border-t border-white/10 pt-3">
                  {!isMobilePreview && (
                    <div className="mb-2 hidden space-y-1 px-1 text-[11px] text-white/55 lg:block">
                      <div className="flex items-center gap-2 py-1">
                        <Settings className="h-3.5 w-3.5" />
                        <span>{t('工作区设置', 'Settings')}</span>
                      </div>
                      <div className="flex items-center gap-2 py-1">
                        <HelpCircle className="h-3.5 w-3.5" />
                        <span>{t('新手帮助', 'Help & getting started')}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.04] p-1.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E4B57] text-[10px] font-bold text-[#9AE9F2]">
                      AM
                    </span>
                    {!isMobilePreview && (
                      <div className="hidden min-w-0 lg:block">
                        <div className="truncate text-xs font-semibold text-white">Alex Morgan</div>
                        <div className="truncate text-[10px] text-white/50">Account operator</div>
                      </div>
                    )}
                  </div>
                </div>
              </aside>

              {/* Right Main Viewport */}
              <div className="flex h-full min-w-0 flex-1 flex-col">
                {/* Top Breadcrumb Bar (#E6E8EB, PDF p.3) */}
                <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-300/70 bg-[#E6E8EB] px-4 text-[#23313B] sm:px-5">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    {!isMobilePreview && (
                      <>
                        <span className="text-slate-500">Workspace</span>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                      </>
                    )}
                    <span className="text-[#23313B]">{currentNavLabel}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {!isMobilePreview && (
                      <div className="relative hidden sm:block">
                        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={t('搜索账号...', 'Find an account...')}
                          className="w-44 rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-8 text-[11px] text-[#23313B] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                        />
                        <span className="font-data pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400">
                          ⌘K
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setWorkspaceMode((prev) => (prev === 'team1' ? 'cluster99' : 'team1'))
                      }
                      className="hidden cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-[#23313B] hover:bg-slate-50 sm:inline-flex"
                    >
                      {workspaceLabel}
                    </button>

                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D1F2EB] text-[10px] font-bold text-[#0F5132]">
                      AM
                    </span>

                    <button
                      type="button"
                      onClick={() => setShowLoginView(true)}
                      className="cursor-pointer rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-[#23313B] hover:bg-slate-100"
                    >
                      {t('退出', 'Sign out')}
                    </button>
                  </div>
                </header>

                {/* Light Workspace Content Canvas */}
                <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                  {/* === VIEW 1: OVERVIEW (PDF p. 1) === */}
                  {activeTab === 'overview' && (
                    <div className="space-y-4">
                      {/* Deep Ocean-Teal Operations Banner */}
                      <div className="rounded-2xl bg-gradient-to-br from-[#0B1E26] via-[#0F333B] to-[#0D4A46] p-5 text-white shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-[10px] font-semibold tracking-[0.16em] text-[#9AE9F2]/80 uppercase">
                              OPERATIONS DASHBOARD
                            </div>
                            <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                              {t('欢迎回来，Alex Morgan', 'Welcome back, Alex Morgan')}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveTab('analytics')}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-white/20"
                          >
                            {t('查看数据分析', 'View analytics')}
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>

                        <div
                          className={`mt-4 grid gap-3 ${
                            isMobilePreview ? 'grid-cols-1' : 'lg:grid-cols-12'
                          }`}
                        >
                          {/* 4 Glass KPI Tiles */}
                          <div className="grid grid-cols-2 gap-2.5 lg:col-span-8">
                            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5">
                              <div className="text-[11px] text-white/70">
                                {t('活跃矩阵账号', 'Active accounts')}
                              </div>
                              <div className="font-data mt-1 text-2xl font-bold text-white">
                                {activeAccountsValue}
                              </div>
                              <div className="mt-1 text-[10px] text-white/55">
                                {t('独立身份与真机状态正常', 'Identity verified separately')}
                              </div>
                            </div>

                            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5">
                              <div className="text-[11px] text-white/70">
                                {t('运行中营销计划', 'Active campaigns')}
                              </div>
                              <div className="font-data mt-1 text-2xl font-bold text-white">4</div>
                              <div className="mt-1 text-[10px] text-white/55">
                                {t('当前并发执行主题矩阵', 'Plans currently operated')}
                              </div>
                            </div>

                            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5">
                              <div className="text-[11px] text-white/70">
                                {t('已审核待用成片', 'Approved content')}
                              </div>
                              <div className="font-data mt-1 text-2xl font-bold text-white">
                                {workspaceMode === 'team1' ? '24' : '178'}
                              </div>
                              <div className="mt-1 text-[10px] text-white/55">
                                {t('已完成 AI 质检入库', 'Studio reviewed outputs')}
                              </div>
                            </div>

                            <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5">
                              <div className="text-[11px] text-white/70">
                                {t('已排期发布队列', 'Scheduled posts')}
                              </div>
                              <div className="font-data mt-1 text-2xl font-bold text-white">
                                {workspaceMode === 'team1' ? '3' : '69'}
                              </div>
                              <div className="mt-1 text-[10px] text-white/55">
                                {t('当前团队原片日历队列', 'Original Matrix calendar queue')}
                              </div>
                            </div>
                          </div>

                          {/* Right Publishing Queue Panel */}
                          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.08] p-4 lg:col-span-4">
                            <div>
                              <div className="text-[10px] font-semibold tracking-wider text-[#9AE9F2] uppercase">
                                PUBLISHING QUEUE
                              </div>
                              <div className="mt-2 text-xs text-white/70">Instagram</div>
                              <div className="mt-0.5 text-base font-bold leading-snug text-white">
                                Studio journal · winter edition
                              </div>
                              <div className="font-data mt-1.5 text-[11px] text-white/65">
                                @studio · Dec 8, 9:00 AM
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveTab('publishing')}
                              className="mt-3 inline-flex w-fit cursor-pointer items-center gap-1 rounded-full bg-[#7CEAD4] px-3 py-1.5 text-[11px] font-bold text-[#071821] hover:bg-[#9AE9F2]"
                            >
                              {t('打开发布日历', 'Open calendar')}
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* 3 Action Status Strips (PDF p. 1) */}
                      <div
                        className={`grid gap-3 ${
                          isMobilePreview ? 'grid-cols-1' : 'sm:grid-cols-3'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveTab('templates')}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#0F766E]/40"
                        >
                          <div className="text-xs font-bold text-[#23313B]">
                            {t('3 条待人工审核', '3 awaiting review')}
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500">
                            {t('查看待发版本与配文 →', 'Review content versions →')}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setActiveTab('accounts')}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#0F766E]/40"
                        >
                          <div className="text-xs font-bold text-emerald-700">
                            {t('0 个账号异常需处理', '0 accounts needs attention')}
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500">
                            {t('核查历史风控与在线状态 →', 'Review recorded account status →')}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => setActiveTab('publishing')}
                          className="cursor-pointer rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#0F766E]/40"
                        >
                          <div className="text-xs font-bold text-[#23313B]">
                            {t('检查下一条发布队列', 'Check your publishing queue')}
                          </div>
                          <div className="mt-1 text-[11px] text-slate-500">
                            {t('审批、素材文件与账号校验 →', 'Approval, file and account checks →')}
                          </div>
                        </button>
                      </div>

                      {/* Bottom Two Panels: Daily Activity Monitor + Up Next */}
                      <div
                        className={`grid gap-3 ${
                          isMobilePreview ? 'grid-cols-1' : 'lg:grid-cols-12'
                        }`}
                      >
                        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-8">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="text-xs font-bold text-[#23313B]">
                                Daily activity monitor
                              </div>
                              <div className="text-[11px] text-slate-500">
                                {t(
                                  '内容创作、在线账号、关键行动与影响力走势',
                                  'Content, accounts, execution & influence'
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px]">
                              <button
                                type="button"
                                onClick={() => setOverviewWindow('7d')}
                                className={`cursor-pointer rounded border px-2 py-1 font-medium ${
                                  overviewWindow === '7d'
                                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                                    : 'border-slate-200 text-slate-600'
                                }`}
                              >
                                Last 7 days
                              </button>
                              <button
                                type="button"
                                onClick={() => setOverviewWindow('30d')}
                                className={`cursor-pointer rounded border px-2 py-1 font-medium ${
                                  overviewWindow === '30d'
                                    ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                                    : 'border-slate-200 text-slate-600'
                                }`}
                              >
                                Last 30 days
                              </button>
                            </div>
                          </div>

                          <div className="mt-3 grid grid-cols-4 gap-2 border-b border-slate-100 pb-3">
                            <div>
                              <div className="text-[10px] text-slate-500">Content</div>
                              <div className="font-data text-lg font-bold text-[#23313B]">
                                {overviewWindow === '7d' ? '35' : '138'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-slate-500">Accounts</div>
                              <div className="font-data text-lg font-bold text-[#23313B]">
                                {activeAccountsValue}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-slate-500">Key actions</div>
                              <div className="font-data text-lg font-bold text-[#0F766E]">
                                {overviewWindow === '7d' ? '107' : '421'}
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-slate-500">Influence</div>
                              <div className="font-data text-lg font-bold text-[#23313B]">
                                1.62M
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 grid grid-cols-7 gap-2">
                            {overviewSeries.map((pt) => (
                              <div key={pt.label} className="flex flex-col items-center">
                                <div className="flex h-20 w-full items-end gap-1 rounded bg-slate-50 p-1">
                                  <div
                                    className="w-1/2 rounded-xs bg-[#0F766E]"
                                    style={{ height: `${Math.round((pt.actions / maxSeriesVal) * 100)}%` }}
                                  />
                                  <div
                                    className="w-1/2 rounded-xs bg-[#5EEAD4]"
                                    style={{ height: `${Math.round((pt.content / maxSeriesVal) * 100)}%` }}
                                  />
                                </div>
                                <span className="font-data mt-1 text-[10px] text-slate-500">
                                  {pt.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 lg:col-span-4">
                          <div>
                            <div className="flex items-center justify-between">
                              <div className="text-xs font-bold text-[#23313B]">Up next</div>
                              <span className="font-data text-[11px] font-semibold text-[#0F766E]">
                                3 {t('条排期', 'Queued')}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              Original Matrix planned publications
                            </p>

                            <div className="mt-3 space-y-2">
                              {CALENDAR_SCHEDULES.slice(0, 3).map((item) => (
                                <div
                                  key={item.account}
                                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-[11px]"
                                >
                                  <div className="flex justify-between font-semibold text-[#23313B]">
                                    <span className="truncate">{item.title}</span>
                                  </div>
                                  <div className="font-data mt-1 flex justify-between text-[10px] text-slate-500">
                                    <span>{item.platform} · {item.account}</span>
                                    <span>{item.dateLabel}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* === VIEW 2: CAMPAIGNS AGENT / PROJECT CHATS (PDF pp. 4-5) === */}
                  {activeTab === 'agent' && (
                    <div className="space-y-4">
                      {/* Header Bar with Common Assistant vs Project Chats */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-[#23313B]">Campaigns agent</h3>
                          <button
                            type="button"
                            onClick={() => setAgentSubMode('project')}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#0C1821] px-2.5 py-1 text-[11px] font-semibold text-white"
                          >
                            <Plus className="h-3 w-3" />
                            New chat
                          </button>
                        </div>

                        <div className="flex rounded-lg border border-slate-300 bg-white p-0.5 text-[11px]">
                          <button
                            type="button"
                            onClick={() => setAgentSubMode('common')}
                            className={`cursor-pointer rounded-md px-2.5 py-1 font-medium ${
                              agentSubMode === 'common'
                                ? 'bg-[#D5BBFF]/40 font-semibold text-[#23313B]'
                                : 'text-slate-600'
                            }`}
                          >
                            Common assistant
                          </button>
                          <button
                            type="button"
                            onClick={() => setAgentSubMode('project')}
                            className={`cursor-pointer rounded-md px-2.5 py-1 font-medium ${
                              agentSubMode === 'project'
                                ? 'bg-[#0F766E] font-semibold text-white'
                                : 'text-slate-600'
                            }`}
                          >
                            Project chats
                          </button>
                        </div>
                      </div>

                      {/* Split Workspace Banner (#EDF3F4, PDF p. 4) */}
                      <div
                        className={`grid gap-4 rounded-xl border border-slate-200 bg-[#EDF3F4] p-4 ${
                          isMobilePreview ? 'grid-cols-1' : 'lg:grid-cols-12'
                        }`}
                      >
                        <div className="flex flex-col justify-between lg:col-span-6">
                          <div>
                            <div className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                              PROJECT CHATS
                            </div>
                            <h4 className="mt-1 text-lg font-bold text-[#23313B]">
                              Campaign workspace
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {t(
                                '从策划简报起手，一键生成跨平台周计划或指定日常账号任务。',
                                'Start with a brief, build a weekly plan, or choose a task for your accounts.'
                              )}
                            </p>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const el = document.getElementById('matrix-saas-prompt');
                                el?.focus();
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#0F4C4C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0D3E3E]"
                            >
                              Write a brief
                              <ArrowDownRight className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab('publishing')}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#23313B] hover:bg-slate-50"
                            >
                              View plans
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="rounded-lg border border-slate-200/80 bg-white/80 p-3.5 lg:col-span-6">
                          <div className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                            WORKSPACE STATUS
                          </div>
                          <div className="mt-1.5 flex items-baseline gap-6">
                            <div>
                              <span className="font-data text-xl font-bold text-[#23313B]">
                                {workspaceMode === 'team1' ? 9 : 99}
                              </span>
                              <span className="ml-1.5 text-[11px] text-slate-500">Team accounts</span>
                            </div>
                            <div>
                              <span className="font-data text-xl font-bold text-[#23313B]">3</span>
                              <span className="ml-1.5 text-[11px] text-slate-500">Channels</span>
                            </div>
                          </div>

                          <div className="mt-3 space-y-2 text-[11px]">
                            <div className="text-[10px] text-slate-500">Share of team accounts</div>
                            {[
                              { name: 'TikTok', count: workspaceMode === 'team1' ? 4 : 42, pct: 68 },
                              { name: 'Instagram', count: workspaceMode === 'team1' ? 3 : 33, pct: 52 },
                              { name: 'YouTube', count: workspaceMode === 'team1' ? 2 : 24, pct: 36 },
                            ].map((row) => (
                              <div key={row.name} className="grid grid-cols-12 items-center gap-2">
                                <span className="col-span-3 text-slate-600">{row.name}</span>
                                <div className="col-span-8 h-2 overflow-hidden rounded-full bg-slate-200">
                                  <div
                                    className="h-full rounded-full bg-[#0F766E]"
                                    style={{ width: `${row.pct}%` }}
                                  />
                                </div>
                                <span className="font-data col-span-1 text-right font-semibold text-[#23313B]">
                                  {row.count}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 10 Pastel Grouped Task Cards (Exact PDF p.5 spec: green / purple / blue) */}
                      <div className="space-y-3">
                        {/* Group 1: CONTENT GENERATION (2 green cards) */}
                        <div>
                          <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                            CONTENT GENERATION · {t('内容生成', '2 Tasks')}
                          </div>
                          <div className={`grid gap-2.5 ${isMobilePreview ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                            {AGENT_TASK_CARDS.filter((c) => c.group === 'creation').map((card) => {
                              const Icon = card.icon;
                              const selected = selectedTaskId === card.id;
                              return (
                                <button
                                  key={card.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedTaskId(card.id);
                                    setAgentPrompt(lang === 'zh' ? card.promptZh : card.promptEn);
                                  }}
                                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                                    selected
                                      ? 'border-emerald-500 bg-[#D7F1E0]'
                                      : 'border-[#BCE3C8] bg-[#EDF8F1] hover:bg-[#E1F4E8]'
                                  }`}
                                >
                                  <div className="flex items-start gap-2.5">
                                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-2xs">
                                      <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <div>
                                      <div className="text-xs font-bold text-[#23313B]">
                                        {t(card.titleZh, card.titleEn)}
                                      </div>
                                      <div className="text-[11px] text-slate-600">
                                        {t(card.descZh, card.descEn)}
                                      </div>
                                    </div>
                                  </div>
                                  {selected ? (
                                    <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                                  ) : (
                                    <ArrowRight className="h-4 w-4 shrink-0 text-emerald-700/60" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Group 2: WEEKLY OPERATIONS (2 purple cards) */}
                        <div>
                          <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                            WEEKLY OPERATIONS · {t('每周运营', '2 Tasks')}
                          </div>
                          <div className={`grid gap-2.5 ${isMobilePreview ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                            {AGENT_TASK_CARDS.filter((c) => c.group === 'weekly').map((card) => {
                              const Icon = card.icon;
                              const selected = selectedTaskId === card.id;
                              return (
                                <button
                                  key={card.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedTaskId(card.id);
                                    setAgentPrompt(lang === 'zh' ? card.promptZh : card.promptEn);
                                  }}
                                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                                    selected
                                      ? 'border-violet-500 bg-[#E5D7FC]'
                                      : 'border-[#D9C7FA] bg-[#F4EEFD] hover:bg-[#ECE2FC]'
                                  }`}
                                >
                                  <div className="flex items-start gap-2.5">
                                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-violet-700 shadow-2xs">
                                      <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <div>
                                      <div className="text-xs font-bold text-[#23313B]">
                                        {t(card.titleZh, card.titleEn)}
                                      </div>
                                      <div className="text-[11px] text-slate-600">
                                        {t(card.descZh, card.descEn)}
                                      </div>
                                    </div>
                                  </div>
                                  {selected ? (
                                    <Check className="h-4 w-4 shrink-0 text-violet-700" />
                                  ) : (
                                    <ArrowRight className="h-4 w-4 shrink-0 text-violet-700/60" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Group 3: DAILY TASKS (6 blue cards) */}
                        <div>
                          <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                            DAILY TASKS · {t('日常任务', '6 Tasks')}
                          </div>
                          <div
                            className={`grid gap-2.5 ${
                              isMobilePreview ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'
                            }`}
                          >
                            {AGENT_TASK_CARDS.filter((c) => c.group === 'daily').map((card) => {
                              const Icon = card.icon;
                              const selected = selectedTaskId === card.id;
                              return (
                                <button
                                  key={card.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedTaskId(card.id);
                                    setAgentPrompt(lang === 'zh' ? card.promptZh : card.promptEn);
                                  }}
                                  className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-xl border p-2.5 text-left transition-colors ${
                                    selected
                                      ? 'border-sky-500 bg-[#D7E9FC]'
                                      : 'border-[#C7DCF7] bg-[#EFF5FC] hover:bg-[#E4EEFB]'
                                  }`}
                                >
                                  <div className="flex items-start gap-2">
                                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-sky-700 shadow-2xs">
                                      <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <div className="min-w-0">
                                      <div className="truncate text-xs font-bold text-[#23313B]">
                                        {t(card.titleZh, card.titleEn)}
                                      </div>
                                      <div className="text-[10px] leading-snug text-slate-600">
                                        {t(card.descZh, card.descEn)}
                                      </div>
                                    </div>
                                  </div>
                                  {selected ? (
                                    <Check className="h-3.5 w-3.5 shrink-0 text-sky-700" />
                                  ) : (
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-700/60" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Active Agent Prompt & AI Screening Output */}
                      <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            id="matrix-saas-prompt"
                            type="text"
                            value={agentPrompt}
                            onChange={(e) => setAgentPrompt(e.target.value)}
                            className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-[#23313B] focus:border-[#0F766E] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => setScreeningFilter('全部')}
                            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D5D57]"
                          >
                            <Send className="h-3.5 w-3.5" />
                            {t('执行筛选与生成', 'Run Task')}
                          </button>
                        </div>

                        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11px]">
                            <span className="font-semibold text-[#23313B]">
                              {t('AI 对标筛选实录（5 选 3）', 'AI Screening Verdict (3 of 5 Selected)')}
                            </span>
                            <div className="flex gap-1">
                              {[
                                { key: '全部', label: t('全部', 'All') },
                                { key: '通过', label: t('通过', 'Pass') },
                                { key: '跳过', label: t('跳过', 'Skip') },
                              ].map((f) => (
                                <button
                                  key={f.key}
                                  type="button"
                                  onClick={() => setScreeningFilter(f.key as '全部' | '通过' | '跳过')}
                                  className={`cursor-pointer rounded px-2 py-0.5 ${
                                    screeningFilter === f.key
                                      ? 'bg-[#0F766E] text-white'
                                      : 'text-slate-600'
                                  }`}
                                >
                                  {f.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          <table className="w-full text-left text-xs">
                            <tbody className="divide-y divide-slate-100">
                              {filteredScreening.map((row) => (
                                <tr key={row.id}>
                                  <td className="font-data px-3 py-2 text-slate-500">{row.id}</td>
                                  <td className="px-3 py-2 font-medium text-[#23313B]">{row.title}</td>
                                  <td className="px-3 py-2">
                                    <span
                                      className={
                                        row.verdict === '通过'
                                          ? 'font-semibold text-emerald-700'
                                          : 'text-slate-400'
                                      }
                                    >
                                      {row.verdict === '通过' ? t('通过', 'Pass') : t('跳过', 'Skip')}
                                    </span>
                                  </td>
                                  <td className="px-3 py-2 text-slate-500">{row.reason}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* === VIEW 3: ACCOUNTS & LIVE PHONES === */}
                  {activeTab === 'accounts' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-[#0B1E26] to-[#0F383C] p-4 text-white">
                        <div>
                          <div className="text-[10px] font-semibold tracking-wider text-[#9AE9F2] uppercase">
                            DEVICE & ACCOUNT MATRIX
                          </div>
                          <h3 className="text-base font-bold">
                            {t('33 台实体 iPhone 实时诊所与账号台账', '33 Live iPhone Screens & Account Ledger')}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setAutoPauseEnabled((prev) => !prev)}
                            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-medium ${
                              autoPauseEnabled
                                ? 'border-[#7CEAD4]/50 bg-[#7CEAD4]/15 text-[#9AE9F2]'
                                : 'border-white/20 text-white/70'
                            }`}
                          >
                            <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
                            {t('异常暂停', 'Auto-Pause')}: {autoPauseEnabled ? 'ON' : 'OFF'}
                          </button>

                          <div className="flex rounded-md border border-white/15 bg-white/10 p-0.5 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setAccountsSubView('devices')}
                              className={`cursor-pointer rounded px-2.5 py-1 ${
                                accountsSubView === 'devices' ? 'bg-[#7CEAD4] font-bold text-[#071821]' : 'text-white/75'
                              }`}
                            >
                              {t('Live 手机屏', 'Live Screens')}
                            </button>
                            <button
                              type="button"
                              onClick={() => setAccountsSubView('list')}
                              className={`cursor-pointer rounded px-2.5 py-1 ${
                                accountsSubView === 'list' ? 'bg-[#7CEAD4] font-bold text-[#071821]' : 'text-white/75'
                              }`}
                            >
                              {t('台账列表', 'Ledger')}
                            </button>
                          </div>
                        </div>
                      </div>

                      {accountsSubView === 'devices' ? (
                        <div className={`grid gap-3 ${isMobilePreview ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
                          {filteredDevices.map((device) => (
                            <div
                              key={device.slot}
                              className="rounded-xl border border-slate-200 bg-white p-2.5"
                            >
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-data font-semibold text-slate-600">{device.slot}</span>
                                <span
                                  className={
                                    device.status === '在线运行'
                                      ? 'font-semibold text-emerald-700'
                                      : device.status === '暖号中'
                                        ? 'font-semibold text-sky-700'
                                        : 'font-semibold text-amber-600'
                                  }
                                >
                                  {device.status === '在线运行'
                                    ? t('在线', 'Online')
                                    : device.status === '暖号中'
                                      ? t('暖号', 'Warming')
                                      : t('待发', 'Queued')}
                                </span>
                              </div>
                              <div className="mt-2 flex aspect-[9/11] flex-col justify-between rounded-lg bg-[#0C1821] p-2.5 text-white">
                                <div className="flex justify-between text-[10px] text-white/60">
                                  <span>{device.platform}</span>
                                  <span className="font-data text-[#7CEAD4]">Live</span>
                                </div>
                                <div className="my-auto text-center">
                                  <Play className="mx-auto h-5 w-5 text-white/85" />
                                  <div className="mt-1.5 text-[11px] font-semibold">{device.niche}</div>
                                  <div className="font-data truncate text-[10px] text-white/55">{device.handle}</div>
                                </div>
                                <div className="font-data flex justify-between border-t border-white/10 pt-1 text-[10px] text-white/80">
                                  <span>{device.views}</span>
                                  <span>{device.likes}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                          <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                              <tr>
                                <th className="px-4 py-2.5 font-medium">{t('账号', 'Account')}</th>
                                <th className="px-4 py-2.5 font-medium">{t('平台', 'Platform')}</th>
                                <th className="px-4 py-2.5 font-medium">{t('对标备注', 'Notes')}</th>
                                <th className="px-4 py-2.5 text-right font-medium">{t('粉丝', 'Followers')}</th>
                                <th className="px-4 py-2.5 text-right font-medium">{t('状态', 'Status')}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {filteredAccounts.map((row) => (
                                <tr key={row.account}>
                                  <td className="font-data px-4 py-2.5 font-semibold text-[#23313B]">{row.account}</td>
                                  <td className="px-4 py-2.5 text-slate-600">{row.platform}</td>
                                  <td className="px-4 py-2.5 text-slate-500">{row.nicheNote}</td>
                                  <td className="font-data px-4 py-2.5 text-right font-semibold text-[#23313B]">{row.followers}</td>
                                  <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">
                                    {t('正常活跃', 'Active')}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* === VIEW 4: VIDEO TEMPLATES === */}
                  {activeTab === 'templates' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-bold text-[#23313B]">
                            {t('12 类短视频结构模板', 'Video Templates Studio')}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {t('选择行业模板即可为任意账号一键生成全新原创画面', 'Generate original video compositions from 12 proven structures')}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {templateCats.map((cat) => (
                            <button
                              key={cat.key}
                              type="button"
                              onClick={() => setTemplateCategory(cat.key)}
                              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${
                                templateCategory === cat.key
                                  ? 'bg-[#0F766E] text-white'
                                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className={`grid gap-3 ${isMobilePreview ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                        {filteredTemplates.map((tpl) => (
                          <div
                            key={tpl.id}
                            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                          >
                            <div className="flex h-24 flex-col justify-between bg-gradient-to-br from-[#0C1821] to-[#0F4948] p-3 text-white">
                              <div className="flex justify-between text-[11px]">
                                <span className="font-semibold text-[#7CEAD4]">{tpl.category}</span>
                                <span className="font-data text-white/75">{tpl.duration}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-xs">
                                <Play className="h-3.5 w-3.5 text-[#7CEAD4]" />
                                <span>{tpl.styleNote}</span>
                              </div>
                            </div>
                            <div className="p-3">
                              <div className="text-xs font-bold text-[#23313B]">{tpl.title}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                            <tr>
                              <th className="px-4 py-2 font-medium">{t('近期成片任务', 'Generated Output')}</th>
                              <th className="px-4 py-2 font-medium">{t('时长', 'Dur')}</th>
                              <th className="px-4 py-2 text-right font-medium">{t('状态', 'Status')}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {CONTENT_TASKS.map((task) => (
                              <tr key={task.title}>
                                <td className="px-4 py-2 font-medium text-[#23313B]">{task.title}</td>
                                <td className="font-data px-4 py-2 text-slate-500">{task.duration}</td>
                                <td className="px-4 py-2 text-right font-semibold text-emerald-700">{task.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* === VIEW 5: PUBLISHING CALENDAR === */}
                  {activeTab === 'publishing' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-[#23313B]">
                            {t('跨平台自动发布日历', 'Publishing Calendar')}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {t('按“项目 - 账号 - 日期”绑定排期，发后自动置顶与核查外链', 'Isolated per account with post-publish pinned comment & link checks')}
                          </p>
                        </div>
                      </div>

                      <div className={`grid gap-2.5 ${isMobilePreview ? 'grid-cols-2' : 'grid-cols-4'}`}>
                        <div className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="text-[11px] text-slate-500">{t('待发排期', 'Scheduled')}</div>
                          <div className="font-data text-lg font-bold text-amber-600">3</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="text-[11px] text-slate-500">{t('已成功发布', 'Published')}</div>
                          <div className="font-data text-lg font-bold text-emerald-700">288</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="text-[11px] text-slate-500">{t('待审核草稿', 'Drafts')}</div>
                          <div className="font-data text-lg font-bold text-[#23313B]">42</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-white p-3">
                          <div className="text-[11px] text-slate-500">{t('累计任务', 'Total')}</div>
                          <div className="font-data text-lg font-bold text-[#23313B]">333</div>
                        </div>
                      </div>

                      <div className={`grid gap-3 ${isMobilePreview ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                        {CALENDAR_SCHEDULES.map((item) => (
                          <div
                            key={`${item.dateLabel}-${item.account}`}
                            className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs"
                          >
                            <div className="flex justify-between border-b border-slate-100 pb-2">
                              <span className="font-data font-bold text-[#23313B]">
                                {item.day} {item.dateLabel}
                              </span>
                              <span
                                className={
                                  item.state === '成功'
                                    ? 'font-semibold text-emerald-700'
                                    : 'font-semibold text-amber-600'
                                }
                              >
                                {item.state === '成功' ? t('已发布', 'Published') : t('队列中', 'Queued')}
                              </span>
                            </div>
                            <div className="mt-2 font-semibold text-[#23313B]">{item.title}</div>
                            <div className="font-data mt-2 flex justify-between text-[11px] text-slate-500">
                              <span>{item.platform} · {item.account}</span>
                              <span>{item.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* === VIEW 6: MEDIA LIBRARY === */}
                  {activeTab === 'library' && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-[#23313B]">
                          {t('隔离素材媒体库', 'Media Library')}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {t('强制遵循「项目 - 账号 - 日期」命名防串号规范', 'Strictly named by Project - Account - Date to eliminate cross-posting collisions')}
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        {MEDIA_ASSETS.map((asset) => (
                          <div
                            key={asset.filename}
                            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <FolderOpen className="h-4 w-4 shrink-0 text-[#0F766E]" />
                              <div className="min-w-0">
                                <div className="font-data truncate font-semibold text-[#23313B]">
                                  {asset.filename}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  {asset.account} · {asset.type}
                                </div>
                              </div>
                            </div>
                            <span className="font-semibold text-emerald-700 shrink-0 ml-3">
                              {asset.usageStatus}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* === VIEW 7: ANALYTICS (PDF p. 6 exact structure) === */}
                  {activeTab === 'analytics' && (
                    <div className="space-y-4">
                      {/* Dark Teal Header Banner */}
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0B1E26] via-[#0F333B] to-[#0E4A43] p-5 text-white">
                        <div>
                          <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                            Performance overview
                          </h3>
                          <p className="mt-0.5 text-xs text-white/70">
                            Understand your audience and the content that connects.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <div className="flex rounded-lg border border-white/15 bg-white/10 p-0.5">
                            {[
                              { id: '7d', label: t('近 7 天', 'Last 7 days') },
                              { id: 'lifetime', label: t('累计周期', 'Lifetime') },
                              { id: 'empty', label: t('空窗期演示', 'Empty range') },
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setAnalyticsRange(opt.id as '7d' | 'lifetime' | 'empty')}
                                className={`cursor-pointer rounded-md px-2.5 py-1 font-medium ${
                                  analyticsRange === opt.id
                                    ? 'bg-[#7CEAD4] font-bold text-[#071821]'
                                    : 'text-white/80'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => setExportedNote(true)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-semibold text-[#071821] hover:bg-slate-100"
                          >
                            <Download className="h-3.5 w-3.5" />
                            {exportedNote ? t('已导出 CSV', 'Exported CSV') : 'Export report'}
                          </button>
                        </div>
                      </div>

                      {/* 4 Pastel Summary Cards (PDF p. 6) */}
                      <div
                        className={`grid gap-3 ${
                          isMobilePreview ? 'grid-cols-2' : 'sm:grid-cols-4'
                        }`}
                      >
                        <div className="rounded-xl border border-emerald-200 bg-[#E6F7EE] p-4">
                          <div className="text-[11px] font-medium text-slate-600">Total impressions</div>
                          <div className="font-data mt-1.5 text-2xl font-bold text-[#23313B]">
                            {analyticsRange === 'empty'
                              ? '—'
                              : analyticsRange === '7d'
                                ? '856.9K'
                                : '16.25M'}
                          </div>
                          <div className="mt-1 text-[10px] text-slate-500">
                            Views of collected videos published in this period
                          </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-[#F2F6FA] p-4">
                          <div className="text-[11px] font-medium text-slate-600">Total interactions</div>
                          <div className="font-data mt-1.5 text-2xl font-bold text-[#23313B]">
                            {analyticsRange === 'empty'
                              ? '—'
                              : analyticsRange === '7d'
                                ? '17,000'
                                : '318,400'}
                          </div>
                          <div className="mt-1 text-[10px] text-slate-500">
                            Likes + comments + shares on published works
                          </div>
                        </div>

                        <div className="rounded-xl border border-amber-200/70 bg-[#FAF6EC] p-4">
                          <div className="text-[11px] font-medium text-slate-600">Avg. engagement</div>
                          <div className="font-data mt-1.5 text-2xl font-bold text-[#23313B]">
                            {analyticsRange === 'empty' ? '—' : '5.3%'}
                          </div>
                          <div className="mt-1 text-[10px] text-slate-500">
                            Received interactions ÷ work views
                          </div>
                        </div>

                        <div className="rounded-xl border border-cyan-200/70 bg-[#EEF9FA] p-4">
                          <div className="text-[11px] font-medium text-slate-600">Top channel</div>
                          <div className="font-data mt-1.5 text-2xl font-bold text-[#0F766E]">
                            {analyticsRange === 'empty' ? '—' : 'TikTok'}
                          </div>
                          <div className="mt-1 text-[10px] text-slate-500">
                            By recorded received interactions
                          </div>
                        </div>
                      </div>

                      {/* Daily Received Engagement Chart / Empty State */}
                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-[#23313B]">
                              Daily received engagement
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Collected work snapshots · grouped by publication date
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAnalyticsRange('7d')}
                            className="cursor-pointer rounded border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
                          >
                            Refresh
                          </button>
                        </div>

                        {analyticsRange === 'empty' ? (
                          <div className="flex h-36 flex-col items-center justify-center text-center">
                            <div className="text-xs font-semibold text-[#23313B]">
                              No collected works published in this period.
                            </div>
                            <div className="mt-1 text-[11px] text-slate-500">
                              Choose another date range to inspect the available work snapshots.
                            </div>
                          </div>
                        ) : (
                          <div className="mt-4 grid grid-cols-7 gap-2.5">
                            {ANALYTICS_7D_BARS.map((pt) => (
                              <div key={pt.day} className="flex flex-col items-center">
                                <div className="flex h-28 w-full items-end rounded bg-slate-50 p-1">
                                  <div
                                    className="w-full rounded-xs bg-[#0F766E]"
                                    style={{ height: `${Math.round((pt.interactions / 3800) * 100)}%` }}
                                  />
                                </div>
                                <span className="font-data mt-1 text-[10px] text-slate-500">
                                  {pt.day}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Performance by account Table */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                        <div className="border-b border-slate-200 px-4 py-2.5 text-xs font-bold text-[#23313B]">
                          Performance by account
                        </div>
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-100 bg-slate-50 text-slate-500">
                            <tr>
                              <th className="px-4 py-2 font-medium">Account</th>
                              <th className="px-4 py-2 font-medium">Platform</th>
                              <th className="px-4 py-2 text-right font-medium">Followers</th>
                              <th className="px-4 py-2 text-right font-medium">Interactions</th>
                              <th className="px-4 py-2 text-right font-medium">Views</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {filteredAccounts.map((row) => (
                              <tr key={row.account}>
                                <td className="font-data px-4 py-2.5 font-semibold text-[#23313B]">
                                  {row.account}
                                </td>
                                <td className="px-4 py-2.5 text-slate-600">{row.platform}</td>
                                <td className="font-data px-4 py-2.5 text-right text-[#23313B]">
                                  {row.followers}
                                </td>
                                <td className="font-data px-4 py-2.5 text-right font-medium text-emerald-700">
                                  {row.interactions}
                                </td>
                                <td className="font-data px-4 py-2.5 text-right font-bold text-[#0F766E]">
                                  {row.views}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
