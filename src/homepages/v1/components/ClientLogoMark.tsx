import { useId } from 'react';
import {
  Bot,
  Car,
  Film,
  Layers,
  Share2,
} from 'lucide-react';

export type ClientLogoId =
  | 'alibaba'
  | 'pixverse'
  | 'decorlife'
  | 'lifefriend'
  | 'guyin'
  | 'ai-99'
  | 'ai-contest'
  | 'auto-parts'
  | 'cross-platform'
  | 'facebook';

export function ClientLogoMark({
  id,
  size = 'md',
  label,
}: {
  id: ClientLogoId;
  size?: 'sm' | 'md';
  label?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const boxSize = size === 'sm' ? 'h-6 w-6' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-[13px]' : 'text-[15px]';

  if (id === 'alibaba') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <svg viewBox="0 0 36 36" className={`${boxSize} shrink-0`} aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#FF6A00" />
          <g transform="translate(4.8 4.8) scale(1.1)">
            <path
              fill="#FFFFFF"
              d="M14.391 16.22c-.963.044-.865-.459-.302-1.234 1.32-1.768 3.82-4.236 3.906-5.982.151-2.283-2.143-3.026-4.501-3.004-1.645.022-3.344.492-4.501.906C5 8.315 2.489 10.576.909 13.076-.768 15.554-.216 17.923 3.322 18c2.716-.109 4.48-.862 6.32-1.802.01 0-5.086 1.453-6.958.383l-.008-.002c-.193-.11-.404-.264-.457-.683-.012-.885 1.46-1.802 2.283-2.097v-1.533a5.374 5.374 0 0 0 1.955.366 5.378 5.378 0 0 0 3.472-1.265c.037.13.056.278.044.447h.371c.048-.394-.172-.706-.172-.706-.333-.529-.915-.52-.915-.52s.315.137.529.466a4.953 4.953 0 0 1-4.665.932l1.21-1.2-.336-.874c2.435-.852 4.48-1.507 7.812-2.085l-.746-.624.389-.24c2.01.568 3.325.985 3.253 2.051a2.672 2.672 0 0 1-.202.611c-.584 1.158-2.326 3.09-3.029 3.898-.465.535-.92 1.06-1.245 1.562-.335.503-.54.971-.551 1.42.043 3.504 10.334-1.64 12.324-3.003-2.943 1.266-6.113 2.489-9.609 2.718Z"
            />
          </g>
        </svg>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? 'Alibaba.com'}
        </span>
      </div>
    );
  }

  if (id === 'pixverse') {
    const grad0 = `pixverse-grad-0-${uid}`;
    const grad1 = `pixverse-grad-1-${uid}`;

    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <svg viewBox="0 0 36 36" className={`${boxSize} shrink-0`} aria-hidden="true">
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id={grad0}
              x1="-5.894"
              x2="13.185"
              y1="5.53"
              y2="23.781"
            >
              <stop stopColor="#FE9E58" />
              <stop offset="0.396" stopColor="#E470EC" />
              <stop offset="1" stopColor="#442FBA" />
            </linearGradient>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id={grad1}
              x1="15.931"
              x2="-3.149"
              y1="5.396"
              y2="23.647"
            >
              <stop stopColor="#FFA052" />
              <stop offset="0.396" stopColor="#E36CFA" stopOpacity="0.85" />
              <stop offset="1" stopColor="#442FBA" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          <rect
            width="36"
            height="36"
            rx="8"
            fill="#140D28"
            stroke="rgba(228,112,236,0.28)"
            strokeWidth="1"
          />
          <g transform="translate(6 6)">
            <path
              d="M10.998 23.837L5 21.015V5.569c0-.733.32-1.547.84-2.065l1.386-1.387 6.064 19.729c.426 1.377-.987 2.605-2.292 1.991z"
              fill={`url(#${grad0})`}
            />
            <path
              d="M19.36 8.43L12.517.905A2.765 2.765 0 008.517.81L5.84 3.504c-.511.584-.803 1.198-.803 1.93V20.88l13.699-8.219a2.765 2.765 0 00.623-4.23"
              fill={`url(#${grad1})`}
            />
          </g>
        </svg>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? 'PixVerse'}
        </span>
      </div>
    );
  }

  if (id === 'decorlife') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <svg viewBox="0 0 36 36" className={`${boxSize} shrink-0`} aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1D4ED8" />
          <path
            d="M9 17L18 9.5L27 17V26.5H20.8V19.8H15.2V26.5H9V17Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? 'DecorLife'}
        </span>
      </div>
    );
  }

  if (id === 'lifefriend') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <svg viewBox="0 0 36 36" className={`${boxSize} shrink-0`} aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#059669" />
          <path
            d="M18 9C13.5 11.2 10.7 14.6 10.7 19.1C10.7 23.4 14 26.5 18 26.5C22 26.5 25.3 23.4 25.3 19.1C25.3 14.6 22.5 11.2 18 9Z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
          />
          <path d="M18 13.5V22.5M14 18H22" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? 'LIFEFRIEND'}
        </span>
      </div>
    );
  }

  if (id === 'guyin') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <svg viewBox="0 0 36 36" className={`${boxSize} shrink-0`} aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.4" />
          <rect x="9" y="14.5" width="2.8" height="7" rx="1.2" fill="#38BDF8" />
          <rect x="14" y="10" width="2.8" height="16" rx="1.2" fill="#25F4EE" />
          <rect x="19" y="12.5" width="2.8" height="11" rx="1.2" fill="#38BDF8" />
          <rect x="24" y="16" width="2.8" height="4" rx="1.2" fill="#10B981" />
        </svg>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? '谷音 Guyin'}
        </span>
      </div>
    );
  }

  if (id === 'ai-99') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <span className={`flex ${boxSize} shrink-0 items-center justify-center rounded-lg border border-slate-500/40 bg-slate-900 text-slate-200`}>
          <Bot className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        </span>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? 'AI 工具测评'}
        </span>
      </div>
    );
  }

  if (id === 'ai-contest') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <span className={`flex ${boxSize} shrink-0 items-center justify-center rounded-lg border border-violet-400/40 bg-violet-950/70 text-violet-300`}>
          <Film className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        </span>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? 'AI 赛事推广'}
        </span>
      </div>
    );
  }

  if (id === 'auto-parts') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <span className={`flex ${boxSize} shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-950/60 text-amber-300`}>
          <Car className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        </span>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? '越野汽配电商'}
        </span>
      </div>
    );
  }

  if (id === 'cross-platform') {
    return (
      <div className="inline-flex min-w-0 items-center gap-2">
        <span className={`flex ${boxSize} shrink-0 items-center justify-center rounded-lg border border-teal-400/40 bg-teal-950/60 text-teal-300`}>
          <Layers className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        </span>
        <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
          {label ?? '跨平台运营'}
        </span>
      </div>
    );
  }

  return (
    <div className="inline-flex min-w-0 items-center gap-2">
      <span className={`flex ${boxSize} shrink-0 items-center justify-center rounded-lg border border-blue-400/40 bg-blue-950/70 text-blue-300`}>
        <Share2 className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      </span>
      <span className={`truncate ${textSize} font-bold tracking-tight text-white`}>
        {label ?? 'Facebook 运营'}
      </span>
    </div>
  );
}
