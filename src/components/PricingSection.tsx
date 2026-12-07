import { ArrowRight, Check, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface PricingSectionProps {
  onSelectPlan: (planContext: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const { t } = useLanguage();

  const plans = [
    {
      id: 'starter-matrix',
      icon: Layers,
      name: t('小规模验证版', 'Starter Pilot'),
      price: '¥2,980',
      period: t('/ 月', '/ mo'),
      limit: t('最多接入 10 个社媒账号（全平台通用）', 'Up to 10 accounts (all 7 platforms)'),
      popular: false,
      features: [
        t('7 平台任意接入 10 个账号', 'Any 10 accounts across 7 platforms'),
        t('营销助手周计划与结构脚本', 'Weekly strategy agent & viral scripts'),
        t('12 类视频模板 + 隔离素材库', '12 video templates + isolated assets'),
        t('日历直发 + 分账号复盘报表', 'Auto calendar + per-account analytics'),
      ],
      cta: t('申请小规模验证', 'Start Pilot'),
    },
    {
      id: 'growth-matrix',
      icon: ShieldCheck,
      name: t('团队矩阵版', 'Growth Matrix'),
      price: '¥7,800',
      period: t('/ 月', '/ mo'),
      limit: t('最多接入 50 个社媒账号 · 多成员协同', 'Up to 50 accounts · Team Workspace'),
      popular: true,
      features: [
        t('最多 50 账号多成员协同', 'Up to 50 multi-seat accounts'),
        t('AI 自动过滤真人贴生成新片', 'AI screening & fresh structural cuts'),
        t('AI 数字人口播免海外实拍', 'AI digital avatars (zero studio shoot)'),
        t('发后链接核查 + 异常自动暂停', 'Post link checks + auto-pause guard'),
      ],
      cta: t('预约团队版演示', 'Book Team Demo'),
    },
    {
      id: 'enterprise-cluster',
      icon: Smartphone,
      name: t('百号集群 & 独立设备版', 'Enterprise Cluster'),
      price: t('定制报价', 'Custom'),
      period: '',
      limit: t('100+ 账号并发 · 可选实体 iPhone 托管', '100+ accounts · Dedicated iPhone Nodes'),
      popular: false,
      features: [
        t('99+ 账号同工作区并发运营', '99+ concurrent workspace accounts'),
        t('可选「一机一号」iPhone 托管', '1-to-1 physical iPhone hosting'),
        t('Live 手机屏幕实时巡检诊断', 'Live mobile screen diagnostic grid'),
        t('专属顾问定制行业筛选规则', 'Dedicated rollout & custom AI rules'),
      ],
      cta: t('定制百号集群方案', 'Contact Sales'),
    },
  ];

  return (
    <section
      id="pricing"
      className="border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
            {t('小规模验证 → 规模扩号', 'Start Small → Scale Fast')}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('按账号规模灵活开通矩阵方案', 'Flexible Plans Built Around Account Scale')}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-6 ${
                  plan.popular
                    ? 'border-[#3B82F6]/60 bg-gradient-to-b from-[#2563EB]/[0.14] to-white/[0.02]'
                    : 'border-white/[0.1] bg-white/[0.02]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-[#60A5FA]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {plan.name}
                      </h3>
                    </div>
                    {plan.popular && (
                      <span className="text-xs font-semibold text-[#60A5FA]">
                        {t('主力推荐', 'Most Popular')}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 border-b border-white/[0.08] pb-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-data text-3xl font-semibold text-white">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-xs text-white/50">{plan.period}</span>
                      )}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-emerald-400">
                      {plan.limit}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(`${plan.name} (${plan.limit})`)}
                  className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-[#2563EB] text-white hover:bg-[#3B82F6]'
                      : 'border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
