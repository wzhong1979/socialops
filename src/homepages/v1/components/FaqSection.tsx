import { useState } from 'react';
import { ChevronDown, Lock, Rocket, Sparkles, UserCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function FaqSection() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string>('faq-reedit');

  const items = [
    {
      id: 'faq-reedit',
      icon: Sparkles,
      q: t(
        'Matrix 是把别人的爆款原片二次剪辑拿去混发吗？',
        'Does Matrix simply re-edit or repost existing viral clips?'
      ),
      a: t(
        '不是二创混剪。AI 只提取对标视频的爆款题材与钩子结构，再结合你的商品生成全新画面、配音和英文标签，并自动跳过纯真人日记。',
        'Never. Our agent extracts only the winning narrative structure and pacing, generates completely fresh visuals and captions for your brand, and skips personal creator vlogs automatically.'
      ),
    },
    {
      id: 'faq-safety',
      icon: Lock,
      q: t(
        '几十上百个账号放在同一个后台，账号安全和数据隔离怎么做？',
        'How are account security and team isolation guaranteed at scale?'
      ),
      a: t(
        '账号凭据仅本团队可见；素材按「账号 + 日期」严格隔离；监测到平台风控提示即自动暂停；支持「一机一号」独立 iPhone 实时查看屏幕。',
        'Login credentials stay strictly private to your workspace, media assets are locked per account-date, risk alerts auto-pause execution immediately, and optional 1-to-1 physical iPhone hosting provides real-time screen inspection.'
      ),
    },
    {
      id: 'faq-avatar',
      icon: UserCheck,
      q: t(
        '没有海外实拍团队或出镜达人，能做欧美本地化短视频吗？',
        'Can we run localized US/EU video accounts without an overseas shoot crew?'
      ),
      a: t(
        '可以。参考 LIFEFRIEND 案例，后台结合 AI 数字人打造医生与主妇人设号，零海外实拍累计发布 263 条口播，也可套用 12 类商品模板。',
        'Yes. Like LIFEFRIEND Wellness, you can pair AI digital human avatars across doctor and consumer personas (263 videos shipped with zero live studio shoots) or swap products into 12 built-in template categories.'
      ),
    },
    {
      id: 'faq-start',
      icon: Rocket,
      q: t(
        '我们第一次尝试社媒矩阵，建议从多少个账号起步？',
        'How many accounts should a team launch with on day one?'
      ),
      a: t(
        '先选 1–2 个平台、配置 5–10 个号做小规模验证；跑通做内容、排期和暖号闭环并看到出单号后，再复制到 30–99 个号规模。',
        'Start with a small 5–10 account pilot across 1–2 platforms. Once you validate your winning content structure and warmup cadence, replicate seamlessly to 30–99+ accounts.'
      ),
    },
  ];

  return (
    <section
      id="faq"
      className="border-b border-white/[0.08] bg-[#08040f] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
            {t('常见问题', 'FAQ')}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t('原创度 · 安全隔离 · 起步节奏', 'Originality · Isolation · Rollout')}
          </h2>
        </div>

        <div className="mt-8 divide-y divide-white/[0.08] rounded-xl border border-white/[0.1] bg-[#06030d]">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const Icon = item.icon;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-white sm:text-base">
                    <Icon className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-white/50 transition-transform ${
                      isOpen ? 'rotate-180 text-[#60A5FA]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-12 pb-4 text-sm leading-relaxed text-white/65">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
