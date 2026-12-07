import { useLanguage } from '../i18n/LanguageContext';

const scenarios = [
  {
    name: ['账号定位', 'Account planning'],
    matrix: ['按品类和人设拆分账号，为每个账号设定对标博主和每周选题。', 'Plan weekly topics for each account around its niche, persona and reference creators.'],
    tool: 'Metricool', url: 'https://metricool.com/pricing/',
    focus: ['按品牌整理账号，持续跟踪竞品表现。', 'Organize profiles by brand and track competitors over time.'],
  },
  {
    name: ['视频制作', 'Video creation'],
    matrix: ['从 300 多个模板中选样片，在 Agent 对话里替换商品、人物或场景。', 'Choose from 300+ video templates and swap products, people or scenes in the agent chat.'],
    tool: 'Predis.ai', url: 'https://predis.ai/pricing/',
    focus: ['从商品素材生成图片、短视频和广告变体。', 'Turn product assets into images, short videos and ad variants.'],
  },
  {
    name: ['多账号发布', 'Multi-account publishing'],
    matrix: ['在日历核对账号、素材和时区，发布后可查看 iPhone 任务执行记录。', 'Check the account, asset and time zone in the calendar, then review the iPhone publishing task.'],
    tool: 'GeeLark', url: 'https://www.geelark.com/',
    focus: ['在云 Android 手机和浏览器环境中安排多账号任务。', 'Schedule tasks across accounts on cloud Android phones and browser profiles.'],
  },
  {
    name: ['团队协作', 'Team collaboration'],
    matrix: ['按项目和账号归档素材，在团队总览查看待审核内容。', 'Organize assets by project and account, and see which items are waiting for review.'],
    tool: 'SocialPilot', url: 'https://www.socialpilot.co/plans',
    focus: ['Premium 支持客户审稿和带代理商品牌的报告。', 'The Premium plan includes client approvals and agency-branded reports.'],
  },
  {
    name: ['互动获客', 'Lead generation'],
    matrix: ['发布后检查置顶评论和引导链接，确认观众能找到落地页。', 'Check pinned comments and links after publishing so viewers can reach the landing page.'],
    tool: 'Manychat', url: 'https://manychat.com/pricing',
    focus: ['由评论触发私信，收集联系方式并给线索打标签。', 'Trigger DMs from comments, collect contact details and tag leads.'],
  },
  {
    name: ['数据复盘', 'Performance review'],
    matrix: ['按账号和时间比较观看、互动与任务执行结果，决定下一轮制作方向。', 'Compare views, engagement and task results by account and date to plan the next batch.'],
    tool: 'Sprout Social', url: 'https://sproutsocial.com/pricing/',
    focus: ['Professional 提供竞品、内容标签和付费内容分析。', 'The Professional plan adds competitor, tag and paid-content insights.'],
  },
] as const;

export function GrowthComparison() {
  const { lang, t } = useLanguage();
  const i = lang === 'zh' ? 0 : 1;
  const otherTools = t('同类工具', 'Comparable tools');
  return (
    <section id="comparison" aria-labelledby="comparison-title" className="scroll-mt-16 border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="comparison-title" className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">{t('社媒增长工具对比', 'Social media growth tools compared')}</h2>
        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/[0.025]">
          <table aria-labelledby="comparison-title" className="w-full table-fixed text-left text-sm leading-relaxed">
            <thead className="max-sm:sr-only">
              <tr className="border-b border-white/10 bg-white/[0.04] text-white/80">
                <th scope="col" className="w-1/5 px-5 py-4">{t('增长场景', 'Workflow')}</th>
                <th scope="col" className="w-2/5 px-5 py-4 text-[#93C5FD]">SocialOps / Matrix</th>
                <th scope="col" className="px-5 py-4">{otherTools}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 max-sm:block">
              {scenarios.map(row => (
                <tr key={row.tool} className="align-top max-sm:block max-sm:space-y-2 max-sm:p-4">
                  <th scope="row" className="font-semibold text-white max-sm:block sm:px-5 sm:py-4">{row.name[i]}</th>
                  <td className="text-white/80 max-sm:block sm:px-5 sm:py-4"><span className="mr-2 font-semibold text-[#93C5FD] sm:hidden">Matrix</span>{row.matrix[i]}</td>
                  <td className="text-white/70 max-sm:block sm:px-5 sm:py-4"><a href={row.url} className="mr-2 font-semibold text-[#93C5FD] underline decoration-blue-400/40 underline-offset-4 hover:text-white">{row.tool}</a>{row.focus[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
