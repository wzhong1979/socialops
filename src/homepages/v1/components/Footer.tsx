import { CONTACT_URL } from '../../../shared/links';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#06030d] py-10 text-xs text-white/50">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-emerald-600 text-[11px] font-bold text-white">
            M
          </span>
          <span className="font-semibold text-white/85">
            {t('Matrix 社媒矩阵运营平台', 'Matrix Social Matrix OS')}
          </span>
          <span className="text-white/30">·</span>
          <span>
            5,000+ {t('账号', 'Accts')} · 100M+ {t('关注', 'Reach')} · 7{' '}
            {t('大平台', 'Platforms')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#platforms" className="hover:text-white">
            {t('平台覆盖', 'Platforms')}
          </a>
          <a href="#workflow" className="hover:text-white">
            {t('运转流程', 'Workflow')}
          </a>
          <a href="#dashboard" className="hover:text-white">
            {t('系统界面', 'Console')}
          </a>
          <a href="#mcp" className="hover:text-white">
            MCP
          </a>
          <a href="#cases" className="hover:text-white">
            {t('客户案例', 'Cases')}
          </a>
          <a href="#pricing" className="hover:text-white">
            {t('套餐方案', 'Pricing')}
          </a>
          <a href={CONTACT_URL} className="hover:text-white">
            {t('预约演示', 'Book Demo')}
          </a>
        </div>
      </div>
    </footer>
  );
}
