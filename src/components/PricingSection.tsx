import { CONTACT_URL } from '../data/contact';
import { Clapperboard, Layers } from 'lucide-react';
import { PRICING_PLANS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export function PricingSection() {
  const { lang, t } = useLanguage();
  const groups = [
    {
      title: t('Matrix 平台套餐', 'Matrix platform plans'),
      description: t('管理社媒账号、调度 iPhone 任务并使用智能助手。', 'Account management, iPhone task scheduling, and agent access.'),
      label: t('参考月费 · 人民币', 'Indicative monthly rates · CNY'),
      icon: Layers,
      rows: PRICING_PLANS.map(({ id, name, accounts, members, monthlyCny }) => {
        const seats = members === null
          ? t('成员不限', 'Unlimited members')
          : t(`${members} 位成员`, `${members} ${members === 1 ? 'member' : 'members'}`);
        return {
          id,
          name: name[lang],
          detail: `${t(`${accounts} 个账号`, `${accounts} accounts`)} · ${seats}`,
          value: t('¥', 'CN¥') + monthlyCny.toLocaleString('en-US'),
        };
      }),
      monthly: true,
    },
    {
      title: t('视频模型加购包', 'Video model packages'),
      description: t('在 Matrix 中生成视频，费用取决于模型、视频时长和分辨率。', 'Generate videos in Matrix. Costs depend on the model, video length, and resolution.'),
      label: t('按需加购 · 单独报价', 'Optional add-on · By quote'),
      icon: Clapperboard,
      rows: [
        { id: 'starter', name: t('体验包', 'Starter pack'), detail: t('用少量视频测试风格和生成效果。', 'Test styles and results with a few clips.'), value: t('一次性', 'One-time') },
        { id: 'monthly', name: t('月度包', 'Monthly pack'), detail: t('适合每月持续发布视频的团队。', 'For teams that publish consistently each month.'), value: t('按月', 'Monthly') },
        { id: 'volume', name: t('批量包', 'Volume pack'), detail: t('适合为多个账号批量生成视频。', 'For batch generation across multiple accounts.'), value: t('定制报价', 'Custom quote') },
      ],
      monthly: false,
    },
  ];

  return (
    <section id="pricing" className="scroll-mt-16 border-b border-white/[0.08] bg-[#100e17] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('套餐与价格', 'Plans and pricing')}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-violet-100/75">
            {t('按账号数量选择 Matrix 月度套餐，需要生成视频时可另购视频模型包。', 'Choose a monthly Matrix plan based on your account count. Add a video model package when you need to generate videos.')}
          </p>
        </header>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {groups.map(({ title, description, label, icon: Icon, rows, monthly }) => (
            <article key={monthly ? 'platform' : 'video'} className={`flex min-w-0 flex-col rounded-2xl border p-5 sm:p-7 ${monthly ? 'border-[#353040] bg-[#181521]' : 'border-[#514160] bg-linear-to-b from-[#241b31] to-[#181521]'}`}>
              <div className="flex flex-1 items-start gap-3">
                <Icon aria-hidden="true" className="size-10 shrink-0 rounded-lg border border-violet-300/25 bg-violet-300/10 p-2 text-violet-300" />
                <div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-violet-100/75">{description}</p>
                </div>
              </div>
              <p className="mt-6 mb-3 w-fit rounded border border-violet-300/30 px-2.5 py-1 text-xs text-violet-100">{label}</p>
              <dl>
                {rows.map(({ id, name, detail, value }) => (
                  <div key={id} className="flex min-h-20 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-white/10 py-3">
                    <dt className="min-w-0 flex-1 basis-36">
                      <span className="block font-semibold">{name}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-violet-100/75">{detail}</span>
                    </dt>
                    <dd className="whitespace-nowrap text-right">
                      <span className={monthly ? 'text-2xl font-bold tracking-tight' : 'text-sm font-semibold text-violet-200'}>{value}</span>
                      {monthly && <span className="ml-1 text-sm text-violet-100/70">{t('/月', '/mo')}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-violet-300/25 bg-[#231a30] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h3 className="text-lg font-semibold">{t('获取团队报价', 'Get a quote for your team')}</h3>
            <p className="mt-1 text-sm leading-relaxed text-violet-100/75">
              {t('提供账号数量和预计每月视频产量，了解适合团队的套餐费用与额度。', 'Share your account count and expected monthly video volume for plan pricing and allowances.')}
            </p>
          </div>
          <a
            href={CONTACT_URL}
            className="shrink-0 cursor-pointer rounded-lg bg-violet-300 px-5 py-3 text-sm font-semibold text-violet-950 hover:bg-violet-200">
            {t('咨询报价', 'Request pricing')}
          </a>
        </div>
      </div>
    </section>
  );
}
