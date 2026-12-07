import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy } from 'lucide-react';
import { WORKSPACE_URL } from '../data/contact';
import { useLanguage } from '../i18n/LanguageContext';

const MCP_SNIPPET = `POST /mcp
Authorization: Bearer <token>

initialize
tools/list
tools/call matrix_list_accounts
tools/call matrix_get_task`;

export function McpIntegrationSection() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const bullets = [
    t('发现团队可用的全部 Matrix 工具', 'Discover tools available to your team'),
    t('执行受控操作前支持人工审核确认', 'Review controlled actions before execution'),
    t('查询任务执行状态与可用结果回执', 'Query task status and available receipts'),
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="mcp"
      aria-labelledby="mcp-heading"
      className="relative scroll-mt-16 overflow-hidden border-b border-white/[0.08] bg-[#100b1d] py-18 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-[380px] w-[540px] rounded-full bg-[#a78bfa]/[0.09] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <h2
              id="mcp-heading"
              className="text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]"
            >
              {lang === 'zh' ? (
                <>
                  <span className="block">通过 MCP</span>
                  <span className="block">接入你的 Agent。</span>
                </>
              ) : (
                <>
                  <span className="block">Connect</span>
                  <span className="block">your agent</span>
                  <span className="block">through MCP.</span>
                </>
              )}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
              {t(
                '发现用于账号、人设、素材与任务的 Matrix 工具。通过 HTTPS 与 Bearer 令牌安全连接。',
                'Discover Matrix tools for accounts, personas, assets and tasks. Connect with HTTPS and Bearer authentication.'
              )}
            </p>

            <ul className="mt-6 space-y-3 text-sm text-white/85">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#c4b5fd]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={WORKSPACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c4b5fd] transition-colors hover:text-white"
            >
              <span>{t('打开 Matrix SaaS', 'Open Matrix SaaS')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Right Example Tool Sequence Code Card */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-[#c4b5fd]/20 bg-[#0c0814] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
              <figcaption
                id="mcp-code-caption"
                className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#1c152b] px-4 py-3 text-xs font-medium text-white/75"
              >
                <span className="inline-flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-[#c4b5fd]" aria-hidden="true" />
                  <span>{t('示例工具调用序列', 'Example tool sequence')}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/75 transition-colors hover:border-white/25 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">{t('已复制', 'Copied')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{t('复制', 'Copy')}</span>
                    </>
                  )}
                </button>
              </figcaption>

              <pre
                role="region"
                aria-labelledby="mcp-code-caption"
                tabIndex={0}
                className="font-data overflow-x-auto p-5 text-[13px] leading-7 text-white/90 sm:p-6 sm:text-sm"
              >
                <code>
                  <span className="font-semibold text-[#c4b5fd]">POST</span>{' '}
                  <span className="text-white/95">/mcp</span>
                  {'\n'}
                  <span className="text-white/80">Authorization: Bearer &lt;token&gt;</span>
                </code>
                <span
                  aria-hidden="true"
                  className="my-4 block h-px w-full bg-white/[0.1]"
                />
                <code>
                  {'  '}
                  <span className="text-white/75">initialize</span>
                  {'\n  '}
                  <span className="text-white/75">tools/list</span>
                  {'\n  '}
                  <span className="text-[#c4b5fd]">tools/call</span>{' '}
                  <span className="text-white">matrix_list_accounts</span>
                  {'\n  '}
                  <span className="text-[#c4b5fd]">tools/call</span>{' '}
                  <span className="text-white">matrix_get_task</span>
                </code>
              </pre>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
