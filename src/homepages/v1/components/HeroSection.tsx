import { CONTACT_URL } from '../../../shared/links';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Globe2,
  Play,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ClientLogoMark, type ClientLogoId } from './ClientLogoMark';
import { MatrixMotionDiagram } from './MatrixMotionDiagram';

const FEATURED_LOGOS: {
  id: ClientLogoId;
  labelZh?: string;
  labelEn?: string;
  metricValueZh: string;
  metricValueEn: string;
  metricLabelZh: string;
  metricLabelEn: string;
  accountsValueZh: string;
  accountsValueEn: string;
  accountsLabelZh: string;
  accountsLabelEn: string;
}[] = [
  {
    id: 'alibaba',
    metricValueZh: '1,625万+',
    metricValueEn: '16.25M+',
    metricLabelZh: '60天自然播放量',
    metricLabelEn: '60D Organic Views',
    accountsValueZh: '23个号',
    accountsValueEn: '23 Accts',
    accountsLabelZh: 'TikTok 矩阵',
    accountsLabelEn: 'TikTok Matrix',
  },
  {
    id: 'pixverse',
    metricValueZh: '1.5万+',
    metricValueEn: '15K+',
    metricLabelZh: '冷启测试播放量',
    metricLabelEn: 'Warmup Views',
    accountsValueZh: '27个号',
    accountsValueEn: '27 Accts',
    accountsLabelZh: 'TikTok 矩阵',
    accountsLabelEn: 'TikTok Matrix',
  },
  {
    id: 'decorlife',
    metricValueZh: '5.3%',
    metricValueEn: '5.3%',
    metricLabelZh: '平均互动率 · 288条',
    metricLabelEn: 'Avg Engagement · 288 Posts',
    accountsValueZh: '7个号',
    accountsValueEn: '7 Accts',
    accountsLabelZh: 'TikTok 矩阵',
    accountsLabelEn: 'TikTok Matrix',
  },
  {
    id: 'lifefriend',
    metricValueZh: '263条',
    metricValueEn: '263 Clips',
    metricLabelZh: 'AI数字人成片',
    metricLabelEn: 'AI Avatar Videos',
    accountsValueZh: '4个号',
    accountsValueEn: '4 Accts',
    accountsLabelZh: '人设账号',
    accountsLabelEn: 'Persona Matrix',
  },
  {
    id: 'guyin',
    labelZh: '谷音 Guyin',
    labelEn: 'Guyin Hardware',
    metricValueZh: '556条',
    metricValueEn: '556 Posts',
    metricLabelZh: '跨平台分发作品',
    metricLabelEn: 'Cross-Platform Posts',
    accountsValueZh: '33台真机',
    accountsValueEn: '33 iPhones',
    accountsLabelZh: '实机矩阵',
    accountsLabelEn: 'Device Matrix',
  },
];

export function HeroSection() {
  const { lang, t } = useLanguage();
  const [liveViews, setLiveViews] = useState(15028416320);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveViews((prev) => prev + Math.floor(180 + Math.random() * 240));
    }, 850);
    return () => window.clearInterval(timer);
  }, []);

  const secondaryMetrics = [
    {
      eyebrow: t('矩阵规模', 'Matrix Scale'),
      value: '5,000+',
      sub: t('活跃营销矩阵账号', 'Active Matrix Accounts'),
      icon: Users,
    },
    {
      eyebrow: t('受众沉淀', 'Audience Growth'),
      value: '100M+',
      sub: t('累计产生用户关注', 'Followers Generated'),
      icon: TrendingUp,
    },
    {
      eyebrow: t('全域渠道', 'Global Channels'),
      value: t('7大平台', '7 Platforms'),
      sub: 'TK · IG · X · YT · FB · Reddit · Threads',
      icon: Globe2,
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#06030d]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[460px] w-[860px] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.16] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {/* Top Centered Main Title + Multi-Color Typography (Inspired by SocialGrowthEngine) */}
        <div className="mx-auto max-w-4xl text-center">
          {/* Unboxed Multi-Color Kicker */}
          <p className="text-xs font-semibold tracking-[0.14em] sm:text-[13px]">
            <span className="text-[#5EEAD4]">
              {t('极小团队驾驭庞大社媒基建', 'Lean Team · Massive Social Infrastructure')}
            </span>
            <span className="mx-2 text-white/30" aria-hidden="true">·</span>
            <span className="text-[#60A5FA]">
              {t('7 大平台协同分发', '7 Global Platforms')}
            </span>
            <span className="mx-2 text-white/30" aria-hidden="true">·</span>
            <span className="text-[#C4B5FD]">
              {t('引爆真实口碑增长', 'Explosive Organic Growth')}
            </span>
          </p>

          {/* Primary Multi-Color Display Headline */}
          <h1 className="mt-4 text-balance text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
            {lang === 'zh' ? (
              <>
                <span className="block">
                  一人驾驭
                  <span className="bg-gradient-to-r from-[#5EEAD4] via-[#38BDF8] to-[#60A5FA] bg-clip-text text-transparent">
                    庞大社媒基建
                  </span>
                </span>
                <span className="mt-2 block">
                  引爆
                  <span className="bg-gradient-to-r from-[#34D399] via-[#A78BFA] to-[#FB923C] bg-clip-text text-transparent">
                    爆发级口碑影响力
                  </span>
                </span>
              </>
            ) : (
              <>
                <span className="block">
                  Lean Team.{' '}
                  <span className="bg-gradient-to-r from-[#5EEAD4] via-[#38BDF8] to-[#60A5FA] bg-clip-text text-transparent">
                    Massive Infrastructure.
                  </span>
                </span>
                <span className="mt-2 block">
                  Ignite{' '}
                  <span className="bg-gradient-to-r from-[#34D399] via-[#A78BFA] to-[#FB923C] bg-clip-text text-transparent">
                    Explosive Word-of-Mouth.
                  </span>
                </span>
              </>
            )}
          </h1>

          {/* Multi-Accent Subheadline */}
          <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
            {lang === 'zh' ? (
              <>
                集{' '}
                <span className="font-semibold text-[#5EEAD4]">快速内容生成</span>
                、
                <span className="font-semibold text-[#60A5FA]">高频爆款测试</span>
                {' '}与{' '}
                <span className="font-semibold text-[#C4B5FD]">全网有机口碑传播</span>
                {' '}于一体——让极小团队也能持续打造优质内容，并以口口相传的方式沉淀{' '}
                <span className="font-semibold text-[#FDBA74]">真实业务增长</span>。
              </>
            ) : (
              <>
                Unite{' '}
                <span className="font-semibold text-[#5EEAD4]">rapid content creation</span>
                ,{' '}
                <span className="font-semibold text-[#60A5FA]">viral hook testing</span>
                , and{' '}
                <span className="font-semibold text-[#C4B5FD]">organic word-of-mouth</span>
                —giving lean teams full command over enterprise-scale social gravity and{' '}
                <span className="font-semibold text-[#FDBA74]">compounding revenue growth</span>.
              </>
            )}
          </p>

          {/* Centered CTA Pair */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={CONTACT_URL}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B82F6]"
            >
              {t('预约演示与试运行', 'Book Live Demo')}
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/90 whitespace-nowrap transition-colors hover:bg-white/[0.08]"
            >
              <Play className="h-3.5 w-3.5 text-emerald-400" />
              {t('体验系统后台', 'Explore Console')}
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-18">
        <MatrixMotionDiagram />
        {/* Authoritative Proof Strip — Unified 3-Tier Typographic Rhythm */}
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/[0.12] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-[1.6fr_0.75fr_0.75fr_1.1fr]">
          {/* Highlighted First Cell: Large Live Platform-Wide Views (~150亿+ / 15B+) */}
          <div className="flex flex-col justify-center bg-gradient-to-br from-[#0A2528] via-[#091520] to-[#08040f] px-6 py-5 ring-1 ring-inset ring-[#5EEAD4]/20">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#99F6E4]">
              <Eye className="h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
              <span>{t('全平台用户总播放', 'Total Platform Views')}</span>
            </div>
            <div className="font-data mt-2 text-[1.9rem] font-bold leading-none tracking-tight text-[#5EEAD4] tabular-nums sm:text-[2.15rem]">
              {liveViews.toLocaleString('en-US')}+
            </div>
            <div className="mt-2 text-xs text-white/60">
              {t('累计约 150 亿+ 自然观看与分发曝光', '~15B+ organic views & rising in real time')}
            </div>
          </div>

          {secondaryMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.value}
                className="flex flex-col justify-center bg-[#08040f] px-5 py-5"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.04em] text-white/50">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>{metric.eyebrow}</span>
                </div>
                <div className="mt-2 text-2xl font-bold leading-none tracking-tight text-white tabular-nums sm:text-[1.7rem]">
                  {metric.value}
                </div>
                <div className="mt-2 truncate text-xs text-white/55">
                  {metric.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Client Showcase Grid — Crisp Identity -> Primary Metric Headline -> Matrix Account Footer */}
        <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.1] bg-[#090512]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-5 py-3">
            <div className="text-xs font-semibold tracking-[0.08em] text-white/65">
              {t('头部出海与 AI 客户矩阵实证', 'Verified Global Client Deployments')}
            </div>
            <a
              href="#cases"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:text-white"
            >
              {t('查看全部 10 组实测案例', 'Explore all 10 client cases')}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
            {FEATURED_LOGOS.map((item) => (
              <a
                key={item.id}
                href="#cases"
                className="group flex flex-col justify-between px-5 py-4 transition-colors hover:bg-white/[0.03]"
              >
                <div>
                  <ClientLogoMark
                    id={item.id}
                    label={
                      item.labelZh && item.labelEn
                        ? t(item.labelZh, item.labelEn)
                        : undefined
                    }
                  />

                  {/* Primary Metric Headline + Subtitle */}
                  <div className="mt-4">
                    <div className="text-[1.4rem] font-bold leading-none tracking-tight text-emerald-400 tabular-nums group-hover:text-emerald-300">
                      {t(item.metricValueZh, item.metricValueEn)}
                    </div>
                    <div className="mt-1.5 text-xs text-white/55">
                      {t(item.metricLabelZh, item.metricLabelEn)}
                    </div>
                  </div>
                </div>

                {/* Secondary Matrix Scale Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-2.5 text-xs">
                  <span className="text-white/45">
                    {t(item.accountsLabelZh, item.accountsLabelEn)}
                  </span>
                  <span className="font-semibold text-white/90 tabular-nums">
                    {t(item.accountsValueZh, item.accountsValueEn)}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
