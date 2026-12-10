import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../data/studioData';
import { formatUsd, toUsdCents } from '../data/usdPricing';
import { useLanguage } from '../i18n/LanguageContext';

const startingPlan = PRICING_PLANS[0];
const startingPrice = formatUsd(toUsdCents(startingPlan.monthlyCny));

type LocalizedText = readonly [zh: string, en: string];
type CellValue = 'yes' | 'no' | LocalizedText;

interface CompetitorProduct {
  id: string;
  name: string;
  badge: string;
  url: string;
  isPrimary?: boolean;
  price: string;
  billing: LocalizedText;
}

const PRODUCTS: CompetitorProduct[] = [
  {
    id: 'matrix',
    name: 'Matrix',
    badge: 'M',
    url: '#pricing',
    isPrimary: true,
    price: startingPrice,
    billing: ['每月 · 5 个账号', 'per month · 5 accounts'],
  },
  {
    id: 'postplanify',
    name: 'PostPlanify',
    badge: 'P',
    url: 'https://postplanify.com/pricing',
    price: '$99',
    billing: ['每月 · 15 个账号', 'per month · 15 profiles'],
  },
  {
    id: 'hootsuite',
    name: 'Hootsuite',
    badge: 'H',
    url: 'https://www.hootsuite.com/plans',
    price: '$69',
    billing: ['每月 · 年付，5 账号', 'per mo annual · 5 profiles'],
  },
  {
    id: 'agorapulse',
    name: 'Agorapulse',
    badge: 'A',
    url: 'https://www.agorapulse.com/pricing/',
    price: '$79',
    billing: ['每人每月 · 年付', 'per user/mo · annual'],
  },
  {
    id: 'sprout',
    name: 'Sprout Social',
    badge: 'S',
    url: 'https://sproutsocial.com/pricing/',
    price: '$79',
    billing: ['每人每月 · 年付', 'per user/mo · annual'],
  },
  {
    id: 'metricool',
    name: 'Metricool',
    badge: 'Me',
    url: 'https://metricool.com/pricing/',
    price: '$0',
    billing: ['1 品牌免费 · 5 品牌 $20 起', '1 brand free · 5 from $20/mo'],
  },
];

interface FeatureRow {
  label: LocalizedText;
  values: Record<string, CellValue>;
}

const FEATURE_ROWS: FeatureRow[] = [
  {
    label: ['跨平台排期发布日历', 'Cross-channel publishing calendar'],
    values: {
      matrix: 'yes',
      postplanify: 'yes',
      hootsuite: 'yes',
      agorapulse: 'yes',
      sprout: 'yes',
      metricool: 'yes',
    },
  },
  {
    label: ['300+ 视频模板库', '300+ video templates'],
    values: {
      matrix: 'yes',
      postplanify: 'no',
      hootsuite: 'no',
      agorapulse: 'no',
      sprout: 'no',
      metricool: 'no',
    },
  },
  {
    label: ['对话式 AI 生成成片', 'Chat-to-video creation'],
    values: {
      matrix: 'yes',
      postplanify: ['仅 AI 写稿', 'AI copy only'],
      hootsuite: 'no',
      agorapulse: 'no',
      sprout: 'no',
      metricool: ['仅 AI 写稿', 'AI copy only'],
    },
  },
  {
    label: ['按账号隔离素材库', 'Per-account media library'],
    values: {
      matrix: 'yes',
      postplanify: ['按客户空间', 'By workspace'],
      hootsuite: ['共享素材', 'Shared library'],
      agorapulse: 'yes',
      sprout: 'yes',
      metricool: ['按品牌', 'By brand'],
    },
  },
  {
    label: ['独立 iPhone 真机执行与诊断', 'Dedicated iPhone execution & live view'],
    values: {
      matrix: 'yes',
      postplanify: 'no',
      hootsuite: 'no',
      agorapulse: 'no',
      sprout: 'no',
      metricool: 'no',
    },
  },
  {
    label: ['自然语言日常养号互动', 'Natural-language daily warm-up'],
    values: {
      matrix: 'yes',
      postplanify: 'no',
      hootsuite: 'no',
      agorapulse: 'no',
      sprout: 'no',
      metricool: 'no',
    },
  },
  {
    label: ['MCP Agent 工具协议接入', 'MCP agent tool integration'],
    values: {
      matrix: 'yes',
      postplanify: 'no',
      hootsuite: 'no',
      agorapulse: 'no',
      sprout: 'no',
      metricool: 'no',
    },
  },
  {
    label: ['团队协作与审批流', 'Team collaboration & approvals'],
    values: {
      matrix: 'yes',
      postplanify: ['成员不限', 'Unlimited seats'],
      hootsuite: 'yes',
      agorapulse: 'yes',
      sprout: 'yes',
      metricool: ['高阶套餐', 'Higher tiers'],
    },
  },
  {
    label: ['分账号数据与任务复盘', 'Per-account analytics & task logs'],
    values: {
      matrix: 'yes',
      postplanify: ['账号报告', 'Account reports'],
      hootsuite: ['互动与基准', 'Benchmarks'],
      agorapulse: ['社媒 ROI', 'Social ROI'],
      sprout: ['跨渠道报告', 'Cross-channel'],
      metricool: ['定期报告', 'Recurring'],
    },
  },
];

function StatusCell({
  value,
  locale,
  supportedLabel,
  unsupportedLabel,
}: {
  value: CellValue;
  locale: 0 | 1;
  supportedLabel: string;
  unsupportedLabel: string;
}) {
  if (value === 'yes') {
    return (
      <span
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_0_0_1px_rgba(34,197,94,0.35)]"
        role="img"
        aria-label={supportedLabel}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
      </span>
    );
  }

  if (value === 'no') {
    return (
      <span
        className="text-sm font-medium text-white/30"
        aria-label={unsupportedLabel}
      >
        —
      </span>
    );
  }

  return (
    <span className="text-[13px] leading-snug text-white/60">
      {value[locale]}
    </span>
  );
}

export function GrowthComparison() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState('postplanify');
  const locale: 0 | 1 = lang === 'zh' ? 0 : 1;
  const supportedLabel = t('支持', 'Supported');
  const unsupportedLabel = t('不支持', 'Not supported');

  const columnVisibilityClass = (product: CompetitorProduct) => {
    if (product.isPrimary) return 'bg-white/[0.02]';
    return product.id === selectedId ? '' : 'hidden lg:table-cell';
  };

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-title"
      className="scroll-mt-16 border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
            {t('能力矩阵对比', 'Capability Matrix')}
          </p>
          <h2
            id="comparison-title"
            className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            {t('社媒运营工具对比', 'Social media tools compared')}
          </h2>
          <p className="mt-2.5 text-sm text-white/60">
            {t(
              '一眼看清 Matrix 与传统排期工具在内容生成、真机执行、养号与 Agent 接入上的差异。',
              'See how Matrix compares against traditional schedulers across creation, device execution, warm-up, and MCP.'
            )}
          </p>
        </div>

        {/* Mobile competitor selector */}
        <div className="mt-6 flex items-center justify-end gap-3 text-sm lg:hidden">
          <label htmlFor="comparison-product" className="text-white/65">
            {t('对比产品', 'Compare with')}
          </label>
          <select
            id="comparison-product"
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
            className="rounded-lg border border-white/15 bg-[#121318] px-3 py-2 text-white focus-visible:outline-blue-400"
          >
            {PRODUCTS.slice(1).map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        {/* Clean dark matrix table inspired by reference */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121318] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] lg:mt-9">
          <table
            aria-labelledby="comparison-title"
            className="w-full table-fixed border-collapse text-left"
          >
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th
                  scope="col"
                  className="w-[40%] px-3.5 py-4 text-xs font-medium text-white/45 sm:px-6 lg:w-[24%]"
                >
                  {t('核心能力', 'Feature')}
                </th>
                {PRODUCTS.map((product) => (
                  <th
                    scope="col"
                    key={product.id}
                    className={`${columnVisibilityClass(product)} px-2.5 py-4 sm:px-4`}
                  >
                    <a
                      href={product.url}
                      target={product.isPrimary ? undefined : '_blank'}
                      rel={product.isPrimary ? undefined : 'noopener noreferrer'}
                      className="inline-flex max-w-full items-center gap-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-85 sm:gap-2 sm:text-sm"
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-bold sm:h-7 sm:w-7 sm:rounded-lg sm:text-xs ${
                          product.isPrimary
                            ? 'bg-emerald-600 text-white shadow-[0_0_16px_-4px_rgba(16,185,129,0.8)]'
                            : 'border border-white/10 bg-white/[0.08] text-white/70'
                        }`}
                      >
                        {product.badge}
                      </span>
                      <span className="truncate">{product.name}</span>
                    </a>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {FEATURE_ROWS.map((row) => (
                <tr
                  key={row.label[1]}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <th
                    scope="row"
                    className="px-4 py-4 text-sm font-medium text-white/90 sm:px-6"
                  >
                    {row.label[locale]}
                  </th>
                  {PRODUCTS.map((product) => (
                    <td
                      key={product.id}
                      className={`${columnVisibilityClass(product)} px-3 py-4 align-middle sm:px-4`}
                    >
                      <StatusCell
                        value={row.values[product.id]}
                        locale={locale}
                        supportedLabel={supportedLabel}
                        unsupportedLabel={unsupportedLabel}
                      />
                    </td>
                  ))}
                </tr>
              ))}

              {/* Starting Price Row */}
              <tr className="bg-white/[0.02]">
                <th
                  scope="row"
                  className="px-4 py-5 text-sm font-semibold text-white sm:px-6"
                >
                  {t('起步费用 · USD', 'Starting price · USD')}
                </th>
                {PRODUCTS.map((product) => (
                  <td
                    key={product.id}
                    className={`${columnVisibilityClass(product)} px-3 py-5 align-top sm:px-4`}
                  >
                    <strong
                      className={`block text-lg font-bold tabular-nums ${
                        product.isPrimary ? 'text-emerald-400' : 'text-white'
                      }`}
                    >
                      {product.price}
                    </strong>
                    <span className="mt-1 block text-xs leading-snug text-white/50">
                      {product.billing[locale]}
                    </span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-3.5 text-xs text-white/50">
          {t('功能随套餐而异。竞品选自 ', 'Features vary by plan. Competitors are the top five in the ')}
          <a
            className="underline decoration-white/30 underline-offset-4 hover:text-white"
            href="https://www.sorank.com/zh/blog-geo-seo/best-social-media-management-tools"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('SoRank 中文榜单前五名', 'SoRank Chinese edition')}
          </a>
          {t('。', '.')}
        </p>
      </div>
    </section>
  );
}
