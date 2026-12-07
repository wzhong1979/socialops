import { CONTACT_URL, WORKSPACE_URL } from '../data/contact';
import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: '#platforms', label: t('平台覆盖', 'Platforms') },
    { href: '#workflow', label: t('内容工作流', 'Workflow') },
    { href: '#dashboard', label: t('系统界面', 'Console') },
    { href: '#mcp', label: 'MCP' },
    { href: '#cases', label: t('客户案例', 'Cases') },
    { href: '#pricing', label: t('套餐方案', 'Pricing') },
    { href: '#faq', label: t('常见问题', 'FAQ') },
  ];

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/[0.08] bg-[#06030d]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-600 text-sm font-bold tracking-tight text-white">
            M
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            Matrix
            <span className="ml-1.5 text-sm font-normal text-white/55">
              {t('社媒矩阵运营平台', 'Social Matrix OS')}
            </span>
          </span>
        </a>

        <nav aria-label={t('主导航', 'Primary navigation')} className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/65 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Clean Bilingual Toggle */}
          <div
            role="group"
            aria-label={t('语言切换', 'Language switcher')}
            className="flex items-center rounded-md border border-white/[0.12] bg-white/[0.03] p-0.5 text-xs"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-white/45" />
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`cursor-pointer rounded px-2 py-1 font-medium transition-colors ${
                lang === 'zh'
                  ? 'bg-white/15 text-white'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer rounded px-2 py-1 font-medium transition-colors ${
                lang === 'en'
                  ? 'bg-white/15 text-white'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={WORKSPACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden cursor-pointer rounded-md border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-white/85 whitespace-nowrap transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white md:inline-flex"
          >
            {t('登录工作台', 'Log in')}
          </a>

          <a
            href={CONTACT_URL}
            className="hidden cursor-pointer rounded-md bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B82F6] md:inline-flex"
          >
            {t('预约演示', 'Book Demo')}
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t('关闭菜单', 'Close menu') : t('打开菜单', 'Open menu')}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/10 text-white/80 hover:bg-white/5 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-white/10 bg-[#08040f] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-medium text-white/75 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WORKSPACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/90"
            >
              {t('登录工作台', 'Log in')}
            </a>
            <a
              href={CONTACT_URL}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t('预约演示', 'Book Demo')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
