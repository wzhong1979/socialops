import { useState } from 'react';
import { Clapperboard, Layers, Minus, Plus } from 'lucide-react';
import { cnyPerUsd, formatUsd, toUsdCents } from '../data/usdPricing';
import { CONTACT_URL } from '../../../shared/links';
import { PRICING_PLANS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

const videoPackMinutes = 10;
const videoPackCents = toUsdCents(40);

function readQuantity(input: string, unitCost: number) {
  const count = Number(input);
  const valid = /^\d*$/.test(input) && Number.isSafeInteger(count * unitCost);
  return { input, count, valid };
}

interface QuantityControlProps {
  id: string;
  label: string;
  quantity: ReturnType<typeof readQuantity>;
  unitCost: number;
  onChange: (value: string) => void;
}

function QuantityControl({ id, label, quantity, unitCost, onChange }: QuantityControlProps) {
  const { t } = useLanguage();
  const { input, count, valid } = quantity;
  return (
    <div className="flex w-fit items-center overflow-hidden rounded-lg border border-white/15 bg-[#080710]">
      <button type="button" aria-label={t('减少', 'Decrease') + ' ' + label} disabled={!valid || count === 0} onClick={() => onChange(String(count - 1))} className="grid size-10 place-items-center text-white/75 hover:bg-white/10 disabled:opacity-30"><Minus aria-hidden="true" className="size-4" /></button>
      <input id={'qty-' + id} type="text" inputMode="numeric" aria-label={t('数量', 'Quantity') + ' · ' + label} aria-invalid={!valid}
        className="w-12 border-x border-white/10 bg-transparent py-2 text-center text-sm font-semibold tabular-nums focus:outline-[#60A5FA]"
        value={input} onFocus={e => e.target.select()} onChange={e => onChange(e.target.value)} onBlur={() => { if (valid) onChange(String(count)); }} />
      <button type="button" aria-label={t('增加', 'Increase') + ' ' + label} disabled={!valid || !Number.isSafeInteger((count + 1) * unitCost)} onClick={() => onChange(String(count + 1))} className="grid size-10 place-items-center text-[#60A5FA] hover:bg-blue-400/10 disabled:opacity-30"><Plus aria-hidden="true" className="size-4" /></button>
    </div>
  );
}

export function PricingSection() {
  const { lang, t } = useLanguage();
  const [quantities, setQuantities] = useState<Record<string, string>>({ personal: '1' });
  const setQuantity = (id: string, value: string) => {
    setQuantities(previous => ({ ...previous, [id]: value }));
  };
  const lines = PRICING_PLANS.map(plan => {
    const monthlyCents = toUsdCents(plan.monthlyCny);
    const quantity = readQuantity(quantities[plan.id] ?? '0', monthlyCents);
    return { ...plan, ...quantity, monthlyCents, subtotal: quantity.count * monthlyCents };
  });
  const selected = lines.filter(line => line.valid && line.count > 0);
  const monthlyTotal = selected.reduce((sum, line) => sum + line.subtotal, 0);
  const video = readQuantity(quantities.video ?? '0', videoPackCents);
  const videoFee = video.count * videoPackCents;
  const total = monthlyTotal + videoFee;
  const valid = video.valid && lines.every(line => line.valid) && Number.isSafeInteger(total);
  const videoLabel = t('视频合成时长包', 'Video synthesis pack');

  return (
    <section id="pricing" className="scroll-mt-16 border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t('套餐与价格', 'Plans and pricing')}</h2>
          <p className="mt-3 text-base text-white/65">{t('按账号规模选择平台套餐，按所需分钟数加购视频合成时长。', 'Choose a platform plan by account capacity and add video synthesis minutes as needed.')}</p>
          <p className="mt-2 text-sm text-white/55">
            {t('价格以美元显示，按', 'Prices in USD, converted at the ')}
            <a className="underline underline-offset-2 hover:text-white" href="https://fred.stlouisfed.org/series/EXCHUS">{t('美联储 2026 年 11 月平均汇率', 'November 2026 Federal Reserve average')}</a>
            {t('折算。', '. ')}1 USD = {cnyPerUsd} CNY
          </p>
        </header>

        <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-5 sm:p-7">
            <h3 className="flex items-center gap-3 text-xl font-semibold"><Layers aria-hidden="true" className="size-5 text-[#60A5FA]" />{t('Matrix 平台套餐', 'Matrix platform plans')}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{t('每套包含账号管理、iPhone 任务调度和智能助手。', 'Each plan includes account management, iPhone task scheduling and agent access.')}</p>
            <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
              {lines.map(line => {
                const { id, name, accounts, members, monthlyCents } = line;
                const planName = name[lang];
                const seats = members === null ? t('成员不限', 'Unlimited members')
                  : t(`${members} 位成员`, `${members} ${members === 1 ? 'member' : 'members'}`);
                return (
                  <div key={id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                    <div>
                      <label htmlFor={'qty-' + id} className="font-semibold">{planName}</label>
                      <p className="mt-1 text-sm text-white/60">{t(`${accounts} 个账号`, `${accounts} accounts`)} · {seats}</p>
                    </div>
                    <p className="text-right"><strong className="text-xl tracking-tight tabular-nums">{formatUsd(monthlyCents)}</strong><span className="ml-1 text-sm text-white/60">{t('/月', '/mo')}</span></p>
                    <div className="col-span-2 sm:col-span-1">
                      <QuantityControl id={id} label={planName} quantity={line} unitCost={monthlyCents} onChange={value => setQuantity(id, value)} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-white/10 pt-5">
              <label htmlFor="qty-video" className="flex items-center gap-2 font-semibold"><Clapperboard aria-hidden="true" className="size-5 text-[#5EEAD4]" />{videoLabel}</label>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-white/75">{t(`每份 ${videoPackMinutes} 分钟，${formatUsd(videoPackCents)}，一次性加购。`, `Each pack adds ${videoPackMinutes} minutes for a one-time ${formatUsd(videoPackCents)}.`)}</p>
                <QuantityControl id="video" label={videoLabel} quantity={video} unitCost={videoPackCents} onChange={value => setQuantity('video', value)} />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col rounded-xl border border-blue-400/30 bg-linear-to-br from-[#101d34] via-[#0d1424] to-[#0b0a15] p-5 sm:p-7">
            <h3 className="text-xl font-semibold">{t('费用估算', 'Estimated total')}</h3>
            <div aria-live="polite" aria-atomic="true" className="mt-5 flex-1">
              {valid ? <>
                <p className="break-words text-4xl font-bold tracking-tight text-[#93C5FD] tabular-nums sm:text-5xl">{formatUsd(total)}</p>
                <p className="mt-2 text-sm text-white/65">{t(`首月合计 · 平台月费与一次性加购`, `First month · platform fees and one-time add-ons`)}</p>
                <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  {selected.map(line => <div key={line.id} className="flex flex-wrap justify-between gap-2">
                    <dt className="text-white/75">{line.name[lang]} · {formatUsd(line.monthlyCents)} × {line.count.toLocaleString('en-US')}</dt>
                    <dd className="tabular-nums">{formatUsd(line.subtotal)}{t('/月','/mo')}</dd>
                  </div>)}
                  {selected.length === 0 && video.count === 0 && <div><dt className="text-white/65">{t('选择平台套餐或视频时长包即可查看明细。','Add a platform plan or video pack to see the breakdown.')}</dt><dd /></div>}
                  <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 pt-3"><dt>{t('平台月费小计', 'Platform monthly subtotal')}</dt><dd>{formatUsd(monthlyTotal)}</dd></div>
                  <div className="flex flex-wrap justify-between gap-2"><dt>{t(`视频合成 · ${video.count} 份（${video.count * videoPackMinutes} 分钟）`, `Video synthesis · ${video.count} ${video.count === 1 ? 'pack' : 'packs'} (${video.count * videoPackMinutes} min)`)}</dt><dd>{formatUsd(videoFee)}</dd></div>
                </dl>
              </> : <p className="text-amber-200">{t('请输入有效的非负整数数量以计算报价。','Enter a valid whole-number quantity of zero or more to calculate the estimate.')}</p>}
            </div>
            <a href={CONTACT_URL} className="mt-6 inline-flex w-fit rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6]">{t('按此配置预约开通', 'Request This Plan')}</a>
          </div>
        </div>


      </div>
    </section>
  );
}
