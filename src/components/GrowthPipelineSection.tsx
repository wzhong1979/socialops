import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarClock,
  Compass,
  Flame,
  ShieldAlert,
  Smartphone,
  Users,
  Video,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface GrowthPipelineSectionProps {
  onSelectGoalForBrief: (contextNote: string) => void;
}

const SCENARIO_SPARK: Record<string, number[]> = {
  crossborder: [22, 38, 54, 71, 86, 100],
  'saas-app': [30, 44, 58, 76, 88, 96],
  'health-ip': [18, 35, 52, 68, 82, 92],
  'device-isolation': [64, 70, 78, 84, 91, 98],
};

export function GrowthPipelineSection({
  onSelectGoalForBrief,
}: GrowthPipelineSectionProps) {
  const { lang, t } = useLanguage();
  const [selectedScenarioId, setSelectedScenarioId] = useState('crossborder');

  const scenarios = [
    {
      id: 'crossborder',
      label: t('跨境品类矩阵引流', 'Cross-Border Category Traffic'),
      client: t('阿里国际站 TikTok 矩阵', 'Alibaba.com TikTok Matrix'),
      scale: t('23 个账号（16 个达标号）', '23 Accounts (16 Qualified)'),
      metric: t('1,625万+ 播放 · 78,281 粉', '16.25M+ Views · 78,281 Followers'),
    },
    {
      id: 'saas-app',
      label: t('App 与 AI 工具全域推广', 'App & AI Tool Distribution'),
      client: t('DecorLife & PixVerse 矩阵', 'DecorLife & PixVerse Matrix'),
      scale: t('7–99 个跨平台账号协同', '7–99 Cross-Platform Accounts'),
      metric: t('288 发布零串号 · 130 行动/周', '288 Posts · 130 Key Actions/Wk'),
    },
    {
      id: 'health-ip',
      label: t('大健康 / 消费品人设 IP', 'Health & Consumer IP Avatars'),
      client: t('LIFEFRIEND 保健品矩阵', 'LIFEFRIEND US Health Matrix'),
      scale: t('4 组美区专家/主妇人设号', '4 US Doctor & Mom Persona Accounts'),
      metric: t('零实拍累计 263 条科普', '263 AI Avatar Videos (Zero Shoot)'),
    },
    {
      id: 'device-isolation',
      label: t('实体 iPhone 隔离运营', 'Dedicated iPhone Isolation'),
      client: t('谷音 33 台设备矩阵', 'Guyin 33-iPhone Cluster'),
      scale: t('33 台在线 iPhone（TK+IG+YT）', '33 Live iPhones (TK + IG + YT)'),
      metric: t('556 条作品 · 6,050 点赞', '556 Videos · 6,050 Likes'),
    },
  ];

  const steps = [
    {
      icon: Compass,
      title: t('定方向', 'Strategy'),
      desc: t('品牌词直出账号矩阵计划', 'Turn brand brief into weekly plan'),
      tag: t('概述 · 营销助手', 'Overview · Agent'),
    },
    {
      icon: Users,
      title: t('配账号', 'Accounts'),
      desc: t('7 平台台账 + 手机实时屏', 'Unified ledger + live phone screens'),
      tag: t('账户 · 高级诊断', 'Accounts · Diagnostics'),
    },
    {
      icon: Video,
      title: t('做内容', 'Create'),
      desc: t('拆爆款结构生成全新成片', 'Remix viral hooks into fresh cuts'),
      tag: t('营销助手 · 视频模板', 'Agent · Templates'),
    },
    {
      icon: CalendarClock,
      title: t('排期发布', 'Schedule'),
      desc: t('素材隔离入库 + 日历直发', 'Isolated library + calendar publish'),
      tag: t('出版日历 · 素材库', 'Calendar · Library'),
    },
    {
      icon: Flame,
      title: t('日常活跃', 'Warmup'),
      desc: t('浏览搜索关注按节奏暖号', 'Scheduled browsing & peer warmup'),
      tag: t('自动化 · 执行历史', 'Automation · Logs'),
    },
    {
      icon: BarChart3,
      title: t('看结果', 'Analytics'),
      desc: t('分账号对比观看与互动率', 'Track views & engagement per account'),
      tag: t('总览 · 数据分析', 'Overview · Analytics'),
    },
  ];

  const activeScenario =
    scenarios.find((s) => s.id === selectedScenarioId) ?? scenarios[0];
  const bars = SCENARIO_SPARK[activeScenario.id] ?? [30, 50, 70, 85, 95, 100];

  return (
    <section
      id="workflow"
      className="border-b border-white/[0.08] bg-[#08040f] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
              {t('6 步自动化运转链路', '6-Step Matrix Engine')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t('从定方向到分账号复盘，图标化一眼看清', 'From Brief to Per-Account Scale in 6 Steps')}
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <Bot className="h-4 w-4" />
            <span>
              {t(
                'AI 结构化创作 · 绝非二次剪辑',
                'Structure-Based Original Creation · Never Re-Cut Clips'
              )}
            </span>
          </div>
        </div>

        {/* Scenario Bar */}
        <div className="mt-9 rounded-xl border border-white/[0.1] bg-white/[0.02] p-5">
          <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
            {scenarios.map((scenario) => {
              const isSelected = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(scenario.id)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-white/[0.04] text-white/65 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {scenario.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="text-xs font-medium text-emerald-400">
                {t('标杆实测', 'Benchmark')} · {activeScenario.client}
              </div>
              <h3 className="mt-1.5 text-lg font-semibold text-white">
                {activeScenario.scale}
              </h3>
              <div className="font-data mt-2 text-2xl font-semibold text-[#60A5FA]">
                {activeScenario.metric}
              </div>
            </div>

            <div className="flex items-end gap-2 rounded-lg border border-white/[0.08] bg-[#06030d] px-4 py-3 lg:col-span-4">
              {bars.map((val, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-16 w-full items-end rounded-xs bg-white/[0.03]">
                    <div
                      className="w-full rounded-xs bg-gradient-to-t from-[#2563EB] to-emerald-400"
                      style={{ height: `${val}%` }}
                    />
                  </div>
                  <span className="font-data text-[10px] text-white/40">
                    M{idx + 1}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end lg:col-span-3">
              <button
                type="button"
                onClick={() =>
                  onSelectGoalForBrief(
                    lang === 'zh'
                      ? `意向场景：${activeScenario.label}（${activeScenario.client}）`
                      : `Target Scenario: ${activeScenario.label} (${activeScenario.client})`
                  )
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/[0.1]"
              >
                {t('按此场景配置矩阵', 'Use This Blueprint')}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 6 Visual Icon Steps */}
        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-white/[0.02] p-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#2563EB]/15 text-[#60A5FA]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-data text-xs font-semibold text-white/40">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">
                    {step.desc}
                  </p>
                </div>
                <div className="mt-3 border-t border-white/[0.06] pt-2 text-[11px] text-emerald-400">
                  {step.tag}
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Icon Security Strip */}
        <div className="mt-6 grid gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <div className="text-xs font-semibold text-white">
                {t('团队数据隔离', 'Team Credential Isolation')}
              </div>
              <div className="text-[11px] text-white/55">
                {t('凭据仅本团队可见 · 素材不串号', 'Private credentials & per-account asset lock')}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <div className="text-xs font-semibold text-white">
                {t('异常自动暂停', 'Anomaly Auto-Pause')}
              </div>
              <div className="text-[11px] text-white/55">
                {t('监测平台风控征兆即刻停机提醒', 'Auto-halts immediately on platform alerts')}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Smartphone className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <div className="text-xs font-semibold text-white">
                {t('33+ iPhone 实时诊断', 'Live iPhone Screen Grid')}
              </div>
              <div className="text-[11px] text-white/55">
                {t('一机一号物理环境 · 屏幕在线巡检', '1-to-1 hardware isolation with live inspection')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
