import { useState } from 'react';
import { CalendarDays, ChartNoAxesCombined, Clapperboard, Users, Wallet } from 'lucide-react';
import { PRICING_PLANS } from '../data/studioData';
import { formatUsd, toUsdCents } from '../data/usdPricing';
import { useLanguage } from '../i18n/LanguageContext';

const startingPlan = PRICING_PLANS[0];
const startingPrice = formatUsd(toUsdCents(startingPlan.monthlyCny));
const icons = [Clapperboard, CalendarDays, Users, ChartNoAxesCombined, Wallet];
const criteria = [
  ['内容制作', 'Content creation'],
  ['排期发布', 'Scheduling'],
  ['团队协作', 'Collaboration'],
  ['数据复盘', 'Reporting'],
  ['起步费用 · USD', 'Starting price · USD'],
] as const;

const products = [
  {
    name: 'SocialOps / Matrix', url: '#pricing', price: startingPrice,
    billing: ['每月 · 5 个账号', 'per month · 5 accounts'],
    features: [
      [['300+ 视频模板', '300+ video templates'], ['对话生成素材', 'Create media in chat']],
      [['按账号和时区排期', 'Schedule by account and time zone'], ['iPhone 任务记录', 'iPhone task logs']],
      [['项目对话', 'Project chats'], ['团队素材库', 'Shared media library']],
      [['各渠道内容与账号表现', 'Content and account metrics by channel'], ['任务执行情况', 'Task activity']],
    ],
  },
  {
    name: 'PostPlanify', url: 'https://postplanify.com/pricing', price: '$99',
    billing: ['每月 · 15 个账号', 'per month · 15 profiles'],
    features: [
      [['AI 辅助写稿', 'AI writing'], ['按渠道改写', 'Channel-specific edits']],
      [['共享日历', 'Shared calendar'], ['批量排期', 'Bulk scheduling']],
      [['客户独立工作区', 'Client workspaces'], ['成员不限', 'Unlimited members']],
      [['账号表现', 'Account analytics'], ['内容报告', 'Content reports']],
    ],
  },
  {
    name: 'Hootsuite', url: 'https://www.hootsuite.com/plans', price: '$69',
    billing: ['每月 · 年付，5 个账号', 'per month, billed annually · 5 profiles'],
    features: [
      [['集中编写多渠道帖子', 'Multi-channel post editor']],
      [['多渠道日历', 'Cross-channel calendar'], ['批量排期', 'Bulk scheduling']],
      [['团队分工', 'Team assignments'], ['内容审批', 'Content approvals']],
      [['互动率', 'Engagement rates'], ['行业基准', 'Industry benchmarks']],
    ],
  },
  {
    name: 'Agorapulse', url: 'https://www.agorapulse.com/pricing/', price: '$79',
    billing: ['每人每月 · 年付', 'per user/month, billed annually'],
    features: [
      [['素材库', 'Media library'], ['内容草稿', 'Post drafts']],
      [['按渠道或地区筛选日历', 'Calendar filters by channel or region']],
      [['评论分派', 'Comment assignment'], ['待办队列', 'Review queues']],
      [['竞品表现', 'Competitor performance'], ['社媒投入回报', 'Social ROI']],
    ],
  },
  {
    name: 'Sprout Social', url: 'https://sproutsocial.com/pricing/', price: '$79',
    billing: ['每人每月 · 年付', 'per user/month, billed annually'],
    features: [
      [['活动素材库', 'Campaign asset library']],
      [['跨渠道内容日历', 'Cross-channel calendar']],
      [['角色分工', 'Team roles'], ['发布审批', 'Publishing approvals']],
      [['跨渠道报告', 'Cross-channel reports'], ['投资回报报告', 'ROI reports']],
    ],
  },
  {
    name: 'Metricool', url: 'https://metricool.com/pricing/', price: '$0',
    billing: ['1 个品牌免费；5 个品牌 $20/月起，年付', '1 brand free. 5 brands from $20/mo, billed annually.'],
    features: [
      [['AI 辅助写稿', 'AI writing'], ['按品牌管理素材', 'Brand-specific content']],
      [['各品牌独立发布日历', 'A calendar for each brand']],
      [['品牌工作区', 'Brand workspaces'], ['高阶套餐审批', 'Approvals on higher tiers']],
      [['竞品对照', 'Competitor benchmarks'], ['定期报告', 'Recurring reports']],
    ],
  },
] as const;

export function GrowthComparison() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState('PostPlanify');
  const locale = lang === 'zh' ? 0 : 1;
  const columnClass = (name: string) => name === products[0].name
    ? 'bg-teal-400/[0.07] text-teal-50'
    : name === selected ? 'text-slate-300' : 'hidden text-slate-300 lg:table-cell';

  return (
    <section id="comparison" aria-labelledby="comparison-title" className="scroll-mt-16 border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="comparison-title" className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          {t('社媒运营工具对比', 'Social media tools compared')}
        </h2>
        <div className="mt-6 flex items-center justify-end gap-3 text-sm lg:hidden">
          <label htmlFor="comparison-product" className="text-white/70">{t('对比产品', 'Compare with')}</label>
          <select id="comparison-product" value={selected} onChange={event => setSelected(event.target.value)}
            className="rounded-lg border border-white/20 bg-[#100d18] px-3 py-2 text-white focus-visible:outline-blue-400">
            {products.slice(1).map(product => <option key={product.name}>{product.name}</option>)}
          </select>
        </div>
        <div className="mt-3 overflow-hidden rounded-xl bg-[#0d0b15] lg:mt-8">
          <table aria-labelledby="comparison-title" className="w-full table-fixed text-left text-sm leading-relaxed">
            <thead className="bg-[#192035] text-base">
              <tr>
                <th scope="col" className="w-[26%] px-2.5 py-5 font-bold text-blue-200 sm:px-4 lg:w-[14%]">
                  {t('工作场景', 'Workflow')}
                </th>
                {products.map(product => (
                  <th scope="col" key={product.name} className={columnClass(product.name) + ' px-2.5 py-5 sm:px-4'}>
                    <a href={product.url} className={'font-bold leading-snug hover:underline focus-visible:underline ' + (product === products[0] ? 'text-teal-300' : 'text-white')}>
                      {product.name}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {criteria.map((criterion, row) => {
                const Icon = icons[row];
                const isPrice = row === criteria.length - 1;
                return (
                  <tr key={criterion[1]} className={isPrice ? 'align-top bg-[#151827]' : 'align-top even:bg-white/[0.025]'}>
                    <th scope="row" className="bg-blue-400/[0.05] px-2.5 py-5 font-bold text-blue-100 sm:px-4">
                      <span className="flex flex-col items-start gap-2 xl:flex-row xl:items-center">
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-blue-400" />{criterion[locale]}
                      </span>
                    </th>
                    {products.map(product => (
                      <td key={product.name} className={columnClass(product.name) + ' px-2.5 py-5 sm:px-4'}>
                        {isPrice ? (
                          <>
                            <strong className={'block text-xl tabular-nums ' + (product === products[0] ? 'text-teal-300' : 'text-blue-200')}>{product.price}</strong>
                            <ul role="list" className="mt-1 list-none text-slate-400">
                              <li className="flex gap-1.5"><span aria-hidden="true">-</span><span>{product.billing[locale]}</span></li>
                            </ul>
                          </>
                        ) : (
                          <ul role="list" className="list-none space-y-1.5">
                            {product.features[row].map(item => (
                              <li key={item[1]} className="flex items-baseline gap-1.5">
                                <span aria-hidden="true" className="shrink-0 text-slate-400">-</span>
                                <span>{item[locale]}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-white/60">
          {t('功能随套餐而异。竞品选自 ', 'Features vary by plan. Competitors are the top five in the ')}
          <a className="underline decoration-white/30 underline-offset-4 hover:text-white" href="https://www.sorank.com/zh/blog-geo-seo/best-social-media-management-tools">{t('SoRank 中文榜单前五名', 'SoRank Chinese edition')}</a>{t('。', '.')}
        </p>
      </div>
    </section>
  );
}
