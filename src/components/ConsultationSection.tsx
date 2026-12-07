import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PLATFORM_OPTIONS } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

interface ConsultationSectionProps {
  preselectedChannel: string | null;
  preselectedNote: string | null;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function ConsultationSection({
  preselectedChannel,
  preselectedNote,
  nameInputRef,
}: ConsultationSectionProps) {
  const { lang, t } = useLanguage();

  const scaleOptions =
    lang === 'zh'
      ? [
          '5–10 个账号（小规模验证）',
          '15–30 个账号（垂直品类/人设矩阵）',
          '30–50 个账号（跨平台多区域扩张）',
          '99+ 账号或需要实体 iPhone 托管',
        ]
      : [
          '5–10 Accounts (Pilot Validation)',
          '15–30 Accounts (Niche Persona Matrix)',
          '30–50 Accounts (Cross-Platform Expansion)',
          '99+ Accounts or Dedicated iPhone Hosting',
        ];

  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'TikTok',
  ]);
  const [accountScale, setAccountScale] = useState(scaleOptions[0]);
  const [contentDirection, setContentDirection] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAccountScale(scaleOptions[0]);
  }, [lang]);

  useEffect(() => {
    if (preselectedChannel) {
      setSelectedPlatforms((prev) =>
        prev.includes(preselectedChannel) ? prev : [...prev, preselectedChannel]
      );
      setSubmitted(false);
    }
  }, [preselectedChannel]);

  useEffect(() => {
    if (preselectedNote) {
      setContentDirection((prev) =>
        prev.includes(preselectedNote)
          ? prev
          : prev
            ? `${preselectedNote}\n${prev}`
            : preselectedNote
      );
      setSubmitted(false);
    }
  }, [preselectedNote]);

  const onboardNodes = [
    {
      num: '01',
      title: t('目标平台', 'Target Channels'),
      icon: Globe2,
      sub: t('1–2 平台切入', 'Start with 1–2 channels'),
    },
    {
      num: '02',
      title: t('账号规模', 'Matrix Scale'),
      icon: Layers,
      sub: t('5–10 号起步', 'Launch 5–10 pilot accts'),
    },
    {
      num: '03',
      title: t('内容方向', 'Content Focus'),
      icon: Compass,
      sub: t('品类 / 对标号', 'Niche / Benchmarks'),
    },
    {
      num: '04',
      title: t('沟通开通', 'Live Onboarding'),
      icon: MessageSquare,
      sub: t('1 对 1 演示', '1-on-1 workspace setup'),
    },
  ];

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((item) => item !== platform)
        : [...prev, platform]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactInfo.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="consultation"
      className="border-b border-white/[0.08] bg-[#06030d] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
              {t('预约演示 · 4 步快速开通', 'Book Demo · 4-Step Launch')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t('先跑小规模验证，再复制放量', 'Validate Small, Then Scale to 100+')}
            </h2>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {onboardNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.num}
                    className="rounded-xl border border-white/[0.09] bg-white/[0.025] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-4 w-4 text-emerald-400" />
                      <span className="font-data text-xs text-white/40">{node.num}</span>
                    </div>
                    <div className="mt-2.5 text-sm font-semibold text-white">{node.title}</div>
                    <div className="mt-0.5 text-xs text-white/55">{node.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.12] bg-[#0a0612] p-6 sm:p-7">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {t('已收到预约申请', 'Demo Request Received')}
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    {t('我们将针对', 'We are preparing a pilot workspace for')}{' '}
                    {selectedPlatforms.join(' / ') || 'All Platforms'} · {accountScale}{' '}
                    {t('准备演示工作区，并联系', 'and will reach out via')}{' '}
                    <span className="font-data text-emerald-400">{contactInfo}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 cursor-pointer rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-white/80 hover:bg-white/5"
                  >
                    {t('修改预约信息', 'Edit Request')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="block text-xs font-semibold text-white/80">
                      {t('1. 目标平台', '1. Target Platforms')}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PLATFORM_OPTIONS.map((platform) => {
                        const checked = selectedPlatforms.includes(platform);
                        return (
                          <button
                            key={platform}
                            type="button"
                            onClick={() => togglePlatform(platform)}
                            className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                              checked
                                ? 'border-[#3B82F6] bg-[#2563EB]/20 text-white'
                                : 'border-white/[0.1] bg-white/[0.02] text-white/60 hover:text-white'
                            }`}
                          >
                            {platform}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="matrix-scale"
                      className="block text-xs font-semibold text-white/80"
                    >
                      {t('2. 预计账号规模', '2. Estimated Account Scale')}
                    </label>
                    <select
                      id="matrix-scale"
                      value={accountScale}
                      onChange={(e) => setAccountScale(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-white/[0.12] bg-[#06030d] px-3.5 py-2.5 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
                    >
                      {scaleOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="matrix-direction"
                      className="block text-xs font-semibold text-white/80"
                    >
                      {t('3. 内容方向 / 对标号（选填）', '3. Content Direction / Benchmarks (Optional)')}
                    </label>
                    <input
                      id="matrix-direction"
                      type="text"
                      value={contentDirection}
                      onChange={(e) => setContentDirection(e.target.value)}
                      placeholder={t(
                        '例：家居设计 App 出海 / 穿戴甲品类引流 / 需要实体手机托管',
                        'e.g. Interior AI app launch / Cross-border DTC / Dedicated iPhone cluster'
                      )}
                      className="mt-1.5 w-full rounded-md border border-white/[0.12] bg-[#06030d] px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="matrix-name"
                        className="block text-xs font-semibold text-white/80"
                      >
                        {t('4. 称呼 *', '4. Your Name *')}
                      </label>
                      <input
                        ref={nameInputRef}
                        id="matrix-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t('姓名 / 团队名', 'Name / Team')}
                        className="mt-1.5 w-full rounded-md border border-white/[0.12] bg-[#06030d] px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="matrix-contact"
                        className="block text-xs font-semibold text-white/80"
                      >
                        {t('微信 / 邮箱 / 电话 *', 'WeChat / Email / Phone *')}
                      </label>
                      <input
                        id="matrix-contact"
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder={t('联系方式', 'Contact details')}
                        className="mt-1.5 w-full rounded-md border border-white/[0.12] bg-[#06030d] px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                  >
                    <Send className="h-4 w-4" />
                    {t('预约演示与小规模开通', 'Book Live Demo & Pilot')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
