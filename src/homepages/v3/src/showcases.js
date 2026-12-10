import { CASE_GALLERY_ITEMS } from './caseGalleryData.js';
import { getLang, onLangChange } from './i18n.js';
import { el, svg as svgEl } from './ui.js';

const bi = (zh, en) => (getLang() === 'en' ? en : zh);

/* ============================================================================
   1. MATRIX SAAS CONSOLE SHOWCASE (Spread 02 — Full Interactive Workspace)
   ============================================================================ */

const CONSOLE_7D = [
  { label: '12/01', content: 4, actions: 12 },
  { label: '12/02', content: 6, actions: 15 },
  { label: '12/03', content: 3, actions: 11 },
  { label: '12/04', content: 7, actions: 19 },
  { label: '12/05', content: 5, actions: 16 },
  { label: '12/06', content: 4, actions: 17 },
  { label: '12/07', content: 6, actions: 17 },
];

const CONSOLE_30D = [
  { label: 'W1', content: 28, actions: 88 },
  { label: 'W2', content: 34, actions: 102 },
  { label: 'W3', content: 41, actions: 124 },
  { label: 'W4', content: 35, actions: 107 },
];

const CONSOLE_UP_NEXT = [
  {
    titleZh: 'AI 悬崖民宿日落改造前后对比',
    titleEn: 'AI Cliffside Villa Sunset Before/After',
    platform: 'TikTok',
    handle: '@staysomewherebeautiful',
    date: '12/07',
    time: '09:30 EST',
    stateZh: '已排期',
    stateEn: 'Scheduled',
  },
  {
    titleZh: '静奢极简客厅 3 套材质方案',
    titleEn: 'Quiet Luxury Living Room · 3 Material Palettes',
    platform: 'Instagram',
    handle: '@thequietaddress',
    date: '12/08',
    time: '11:00 EST',
    stateZh: '已排期',
    stateEn: 'Scheduled',
  },
  {
    titleZh: '数字人科普：PCOS 作息与饮食误区',
    titleEn: 'AI Doctor Explainer: PCOS Sleep & Diet Myths',
    platform: 'TikTok',
    handle: '@dr.ethanpcoshormonehelp',
    date: '12/09',
    time: '13:15 EST',
    stateZh: '已排期',
    stateEn: 'Scheduled',
  },
  {
    titleZh: '紫水晶与月光石定制穿线全过程',
    titleEn: 'Amethyst & Moonstone Custom Beading Process',
    platform: 'TikTok',
    handle: '@diy.BraceletCrafts',
    date: '12/10',
    time: '16:00 EST',
    stateZh: '已排期',
    stateEn: 'Scheduled',
  },
  {
    titleZh: '庭院玻璃花房四季光影设计',
    titleEn: 'Four-Season Glass Greenhouse Courtyard Study',
    platform: 'TikTok',
    handle: '@wheregardensgrow',
    date: '12/11',
    time: '10:45 EST',
    stateZh: '待确认',
    stateEn: 'Queued',
  },
  {
    titleZh: 'Chroma Awards S2 45s 赛事混剪帖',
    titleEn: 'Chroma Awards S2 45s Official Montage Cut',
    platform: 'X',
    handle: '@space.imagine',
    date: '12/12',
    time: '18:00 EST',
    stateZh: '待确认',
    stateEn: 'Queued',
  },
];

const CONSOLE_SCREENING = [
  {
    id: '#1135',
    date: '11-24',
    title: 'Chroma Crystal Awards Season 2 Official Montage',
    verdict: 'pass',
    reasonZh: '高视觉冲击剪辑结构，适合重制 45s 赛事亮点混剪',
    reasonEn: 'High-impact pacing structure; ideal for remaking a 45s highlight cut.',
  },
  {
    id: '#1139',
    date: '11-23',
    title: 'Nothing Happened Just Dance Cat Looping Trend',
    verdict: 'pass',
    reasonZh: '15s 高完播节奏模板，适合替换宠物+产品反转画面',
    reasonEn: '15s high-retention loop format ready for fresh product twist scenes.',
  },
  {
    id: '#1134',
    date: '11-24',
    title: 'Creator Vlog: Morning Studio Coffee & Desk Setup',
    verdict: 'skip',
    reasonZh: '真人出镜日常口播占比过高，自动跳过避免低效复刻',
    reasonEn: 'Heavy face-to-camera vlog footage; auto-skipped for faceless matrix.',
  },
  {
    id: '#1141',
    date: '11-22',
    title: 'Black Friday Cat Boxing Face-Off Viral Edit',
    verdict: 'pass',
    reasonZh: '强钩子对比节奏，直接匹配促销卖点生成全新画面',
    reasonEn: 'Strong contrast hook ready to adapt for seasonal offer creatives.',
  },
  {
    id: '#1138',
    date: '11-23',
    title: 'Personal Diary Reflection in Rainy Tokyo',
    verdict: 'skip',
    reasonZh: '强个人叙事难以复用至工具评测类矩阵账号',
    reasonEn: 'Personal diary monologue unsuitable for repeatable tool benchmarks.',
  },
];

const CONSOLE_DEVICES = [
  { slot: 'iPhone #01', handle: '@diy.BraceletCrafts', platform: 'TikTok', nicheZh: '水晶手串定制', nicheEn: 'Crystal Bracelets', status: 'online', views: '1.48M+', eng: '56K' },
  { slot: 'iPhone #02', handle: '@staysomewherebeautiful', platform: 'TikTok', nicheZh: 'AI 梦想民宿', nicheEn: 'AI Dream Stays', status: 'online', views: '426K', eng: '5.3%' },
  { slot: 'iPhone #03', handle: '@dr.ethanpcoshormonehelp', platform: 'TikTok', nicheZh: 'PCOS 健康科普', nicheEn: 'PCOS Health IP', status: 'online', views: '314K', eng: '18K' },
  { slot: 'iPhone #04', handle: '@thequietaddress', platform: 'Instagram', nicheZh: '静奢建筑灵感', nicheEn: 'Quiet Architecture', status: 'online', views: '182K', eng: '9.4K' },
  { slot: 'iPhone #05', handle: '@rpfmojrrj9', platform: 'TikTok', nicheZh: '好物混剪测试', nicheEn: 'Product Cuts', status: 'online', views: '5,291', eng: '367' },
  { slot: 'iPhone #06', handle: '@x4hx1dv889', platform: 'TikTok', nicheZh: '垂类场景暖号', nicheEn: 'Niche Warm-up', status: 'warmup', views: '2,940', eng: '275' },
  { slot: 'iPhone #07', handle: '@space.imagine', platform: 'YouTube', nicheZh: 'AI 特效 Shorts', nicheEn: 'AI Shorts', status: 'warmup', views: '15.0K', eng: '276' },
  { slot: 'iPhone #08', handle: '@wheregardensgrow', platform: 'TikTok', nicheZh: '庭院花园美学', nicheEn: 'Garden Spaces', status: 'online', views: '94.2K', eng: '4.1%' },
];

const CONSOLE_MEDIA_ASSETS = [
  { file: 'DecorLife CTA - littlesomewhere2 - 20261121.mp4', account: '@littleelsewhere2', date: '2026-11-21', tagZh: '静奢建筑', tagEn: 'Quiet Luxury', statusZh: '已排期', statusEn: 'Scheduled' },
  { file: 'Crystal Bracelet Macro - diy.BraceletCrafts - 20261119.mp4', account: '@diy.BraceletCrafts', date: '2026-11-19', tagZh: '开箱模板', tagEn: 'Unboxing', statusZh: '已发布', statusEn: 'Published' },
  { file: 'PCOS Hormone Guide - dr.ethan - 20261110.mp4', account: '@dr.ethanpcoshormonehelp', date: '2026-11-10', tagZh: '口播成片', tagEn: 'AI Avatar', statusZh: '已排期', statusEn: 'Scheduled' },
  { file: 'Chroma S2 Montage 45s - space.imagine - 20261124.mp4', account: '@space.imagine', date: '2026-11-24', tagZh: '赛事混剪', tagEn: 'Montage', statusZh: '待绑定', statusEn: 'Ready' },
  { file: 'Garden Path Walkthrough - wheregardensgrow - 20261126.mp4', account: '@wheregardensgrow', date: '2026-11-26', tagZh: '空间漫游', tagEn: 'Walkthrough', statusZh: '已排期', statusEn: 'Scheduled' },
];

const CONSOLE_TEMPLATES = [
  { id: 't1', cat: 'ads', catZh: '广告', catEn: 'Ads', titleZh: '机械腕表 360° 悬浮爆炸拆解片', titleEn: 'Mechanical Watch 360° Floating Macro', dur: '15s', img: '/assets/v3/templates/tpl_hardware.jpg', noteZh: '工业微距 · 精密金属光影', noteEn: 'Industrial macro · precision metallic light' },
  { id: 't2', cat: 'unbox', catZh: '产品开箱', catEn: 'Unboxing', titleZh: '香氛礼盒第一视角开箱 ASMR', titleEn: 'Fragrance Gift Box First-Person ASMR', dur: '20s', img: '/assets/v3/templates/tpl_skincare.jpg', noteZh: '丝带拆封 · 仪式感高完播', noteEn: 'Tactile unboxing · high retention hook' },
  { id: 't3', cat: 'spaces', catZh: '家具', catEn: 'Interiors', titleZh: '静奢卧室自然光影空间漫游', titleEn: 'Quiet Luxury Sunlit Room Walkthrough', dur: '18s', img: '/assets/v3/templates/tpl_lifestyle.jpg', noteZh: '平滑运镜 · 材质细节突出', noteEn: 'Smooth Steadicam · natural textile glow' },
  { id: 't4', cat: 'ugc', catZh: 'UGC', catEn: 'UGC', titleZh: 'AI 数字人健康顾问科普口播', titleEn: 'AI Avatar Health Advisor Explainer', dur: '30s', img: '/assets/v3/templates/tpl_production.jpg', noteZh: '美式诊所景别 · 双语字幕', noteEn: 'Clinic framing · auto English captions' },
  { id: 't5', cat: 'beauty', catZh: '美妆', catEn: 'Beauty', titleZh: '护肤滴管微距质地与上手对比', titleEn: 'Skincare Dropper Macro & Before/After', dur: '12s', img: '/assets/v3/templates/tpl_skincare.jpg', noteZh: '强视觉钩子 · 高点击转化', noteEn: 'Texture closeup · strong CTA cadence' },
  { id: 't6', cat: 'food', catZh: '餐饮', catEn: 'Food & Bev', titleZh: '瓶装冷萃茶水纹叶片节奏换品', titleEn: 'Botanical Iced Tea Ripple Product Swap', dur: '15s', img: '/assets/v3/templates/tpl_studio.jpg', noteZh: '保留水纹与节拍 · 一键换品', noteEn: 'Preserve ripples & beat · swap your bottle' },
];

export function initConsoleShowcase(tt) {
  const root = document.getElementById('saasConsoleStage');
  if (!root) return;

  const state = {
    tab: 'overview',
    workspace: 'team1',
    window: '7d',
    search: '',
    screeningFilter: 'all',
    accountsView: 'devices',
    tplCat: 'all',
  };

  const navItems = () => [
    { id: 'overview', icon: 'grid', labelZh: '运营总览', labelEn: 'Overview' },
    { id: 'agent', icon: 'spark', labelZh: '营销助手', labelEn: 'Campaigns agent', accent: true },
    { id: 'accounts', icon: 'users', labelZh: '矩阵账号', labelEn: 'Accounts', badge: state.workspace === 'team1' ? '9' : '99' },
    { id: 'templates', icon: 'film', labelZh: '视频模板', labelEn: 'Video templates' },
    { id: 'publishing', icon: 'cal', labelZh: '发布日历', labelEn: 'Publishing', badge: '3' },
    { id: 'library', icon: 'folder', labelZh: '素材库', labelEn: 'Media library' },
    { id: 'analytics', icon: 'bars', labelZh: '数据分析', labelEn: 'Analytics' },
  ];

  function navGlyph(name) {
    const svg = svgEl('svg', { viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'aria-hidden': 'true' });
    if (name === 'grid') {
      svg.appendChild(svgEl('rect', { x: 2, y: 2, width: 5, height: 5 }));
      svg.appendChild(svgEl('rect', { x: 9, y: 2, width: 5, height: 5 }));
      svg.appendChild(svgEl('rect', { x: 2, y: 9, width: 5, height: 5 }));
      svg.appendChild(svgEl('rect', { x: 9, y: 9, width: 5, height: 5 }));
    } else if (name === 'spark') {
      svg.appendChild(svgEl('path', { d: 'M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M4.5 4.5h7v7h-7z' }));
    } else if (name === 'users') {
      svg.appendChild(svgEl('circle', { cx: 6, cy: 5.5, r: 2.3 }));
      svg.appendChild(svgEl('path', { d: 'M2 13.5c.6-2.2 2.2-3.3 4-3.3s3.4 1.1 4 3.3M10.5 4a2 2 0 1 1 0 4M14 13.5c-.4-1.5-1.3-2.5-2.5-2.9' }));
    } else if (name === 'film') {
      svg.appendChild(svgEl('rect', { x: 2, y: 3, width: 12, height: 10 }));
      svg.appendChild(svgEl('path', { d: 'M5.5 3v10M10.5 3v10M2 6.5h3.5M10.5 6.5H14M2 9.5h3.5M10.5 9.5H14' }));
    } else if (name === 'cal') {
      svg.appendChild(svgEl('rect', { x: 2, y: 3.5, width: 12, height: 10.5 }));
      svg.appendChild(svgEl('path', { d: 'M2 7h12M5.5 1.8v3M10.5 1.8v3' }));
    } else if (name === 'folder') {
      svg.appendChild(svgEl('path', { d: 'M2 4h4l1.5 1.8H14v7.7H2z' }));
    } else {
      svg.appendChild(svgEl('path', { d: 'M3 13V8M8 13V4M13 13V6' }));
    }
    return svg;
  }

  function renderMainContent(container) {
    container.innerHTML = '';
    const is99 = state.workspace === 'cluster99';
    const acctRatio = is99 ? '99/99' : '9/9';
    const q = state.search.trim().toLowerCase();

    if (state.tab === 'overview') {
      // Hero emerald-slate operations banner (matches screenshot 1)
      const hero = el('div', { class: 'sc-hero-card' }, [
        el('div', { class: 'sc-hero-top' }, [
          el('div', {}, [
            el('span', { class: 'sc-hero-kicker', text: 'OPERATIONS DASHBOARD' }),
            el('h4', { class: 'sc-hero-greet', text: bi('欢迎回来，Alex Morgan', 'Welcome back, Alex Morgan') }),
          ]),
          el('button', {
            type: 'button',
            class: 'sc-hero-pill-btn',
            text: bi('查看数据分析 ↗', 'View analytics ↗'),
            onClick: () => { state.tab = 'analytics'; render(); },
          }),
        ]),
        el('div', { class: 'sc-hero-grid' }, [
          el('div', { class: 'sc-hero-kpis' }, [
            el('div', { class: 'sc-kpi-tile' }, [
              el('span', { class: 'sc-kpi-label', text: bi('活跃矩阵账号', 'Active matrix accounts') }),
              el('span', { class: 'sc-kpi-val num', text: acctRatio }),
              el('span', { class: 'sc-kpi-sub', text: bi('独立身份与真机状态正常', 'Isolated identity & live devices OK') }),
            ]),
            el('div', { class: 'sc-kpi-tile' }, [
              el('span', { class: 'sc-kpi-label', text: bi('运行中营销计划', 'Active campaigns') }),
              el('span', { class: 'sc-kpi-val num', text: is99 ? '12' : '4' }),
              el('span', { class: 'sc-kpi-sub', text: bi('当前并发执行主题矩阵', 'Concurrent topic clusters running') }),
            ]),
            el('div', { class: 'sc-kpi-tile' }, [
              el('span', { class: 'sc-kpi-label', text: bi('已审核待用成片', 'Approved clips ready') }),
              el('span', { class: 'sc-kpi-val num', text: is99 ? '118' : '24' }),
              el('span', { class: 'sc-kpi-sub', text: bi('已完成 AI 质检入库', 'Passed AI QA & asset isolation') }),
            ]),
            el('div', { class: 'sc-kpi-tile' }, [
              el('span', { class: 'sc-kpi-label', text: bi('已排期发布队列', 'Scheduled release queue') }),
              el('span', { class: 'sc-kpi-val num', text: is99 ? '18' : '3' }),
              el('span', { class: 'sc-kpi-sub', text: bi('当前团队原片日历队列', 'Queued in team publish calendar') }),
            ]),
          ]),
          el('div', { class: 'sc-queue-card' }, [
            el('div', {}, [
              el('span', { class: 'sc-queue-kicker', text: 'PUBLISHING QUEUE' }),
              el('span', { class: 'sc-queue-plat', text: 'Instagram' }),
              el('div', { class: 'sc-queue-title', text: 'Studio journal · winter edition' }),
              el('div', { class: 'sc-queue-meta num', text: '@studio · Dec 8, 9:00 AM' }),
            ]),
            el('button', {
              type: 'button',
              class: 'sc-queue-cta',
              text: bi('打开发布日历 ↗', 'Open calendar ↗'),
              onClick: () => { state.tab = 'publishing'; render(); },
            }),
          ]),
        ]),
      ]);
      container.appendChild(hero);

      // 3 Action Alert Cards
      const alerts = el('div', { class: 'sc-alert-row' }, [
        el('button', { type: 'button', class: 'sc-alert-card', onClick: () => { state.tab = 'agent'; render(); } }, [
          el('strong', { class: 'sc-alert-title', text: bi('3 条待人工审核', '3 items pending review') }),
          el('span', { class: 'sc-alert-link', text: bi('查看待发版本与配文 →', 'Inspect draft cuts & captions →') }),
        ]),
        el('button', { type: 'button', class: 'sc-alert-card', onClick: () => { state.tab = 'accounts'; render(); } }, [
          el('strong', { class: 'sc-alert-title', text: bi('0 个账号异常需处理', '0 account anomalies detected') }),
          el('span', { class: 'sc-alert-link', text: bi('核查历史风控与在线状态 →', 'Audit risk logs & live status →') }),
        ]),
        el('button', { type: 'button', class: 'sc-alert-card', onClick: () => { state.tab = 'publishing'; render(); } }, [
          el('strong', { class: 'sc-alert-title', text: bi('检查下一条发布队列', 'Inspect next release queue') }),
          el('span', { class: 'sc-alert-link', text: bi('审批、素材文件与账号校验 →', 'Verify assets & account binding →') }),
        ]),
      ]);
      container.appendChild(alerts);

      // Bottom 2-column split: Daily activity monitor + Up next
      const series = state.window === '7d' ? CONSOLE_7D : CONSOLE_30D;
      const maxC = Math.max(...series.map((d) => d.content));
      const maxA = Math.max(...series.map((d) => d.actions));
      const kpiContent = state.window === '7d' ? (is99 ? '178' : '35') : (is99 ? '692' : '138');
      const kpiActions = state.window === '7d' ? (is99 ? '1,357' : '107') : (is99 ? '5,240' : '421');
      const kpiInfluence = state.window === '7d' ? (is99 ? '4.85M' : '1.62M') : (is99 ? '18.4M' : '6.84M');

      const barsWrap = el('div', { class: 'sc-bars-grid' });
      series.forEach((pt) => {
        const col = el('div', { class: 'sc-bar-col', tabindex: '0' }, [
          el('div', { class: 'sc-bar-well' }, [
            el('span', { class: 'sc-bar-primary', style: `height:${Math.round((pt.content / maxC) * 86) + 12}%` }),
            el('span', { class: 'sc-bar-secondary', style: `height:${Math.round((pt.actions / maxA) * 54) + 10}%` }),
          ]),
          el('span', { class: 'sc-bar-lbl num', text: pt.label }),
        ]);
        const showTip = (e) => tt.show(
          bi(`活动监测 · ${pt.label}`, `Activity · ${pt.label}`),
          bi(`${pt.content} 条内容 · ${pt.actions} 次关键行动`, `${pt.content} posts · ${pt.actions} key actions`),
          bi(state.window === '7d' ? '近 7 天日度实测趋势' : '近 30 天周度汇总趋势', state.window === '7d' ? 'Last 7 days daily snapshot' : 'Last 30 days weekly rollup'),
          e
        );
        col.addEventListener('mouseenter', showTip);
        col.addEventListener('mousemove', (e) => tt.move(e));
        col.addEventListener('mouseleave', () => tt.hide());
        col.addEventListener('focus', showTip);
        col.addEventListener('blur', () => tt.hide());
        barsWrap.appendChild(col);
      });

      const monitorCard = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: 'Daily activity monitor' }),
            el('span', { class: 'sc-panel-sub', text: bi('内容创作、在线账号、关键行动与影响力走势', 'Content output, online accounts, key actions & reach') }),
          ]),
          el('div', { class: 'sc-range-tabs', role: 'group' }, [
            el('button', {
              type: 'button',
              class: `sc-range-btn${state.window === '7d' ? ' is-active' : ''}`,
              text: 'Last 7 days',
              onClick: () => { state.window = '7d'; render(); },
            }),
            el('button', {
              type: 'button',
              class: `sc-range-btn${state.window === '30d' ? ' is-active' : ''}`,
              text: 'Last 30 days',
              onClick: () => { state.window = '30d'; render(); },
            }),
          ]),
        ]),
        el('div', { class: 'sc-monitor-kpis' }, [
          el('div', {}, [el('span', { class: 'sc-mk-lbl', text: 'Content' }), el('strong', { class: 'sc-mk-val num', text: kpiContent })]),
          el('div', {}, [el('span', { class: 'sc-mk-lbl', text: 'Accounts' }), el('strong', { class: 'sc-mk-val num', text: acctRatio })]),
          el('div', {}, [el('span', { class: 'sc-mk-lbl', text: 'Key actions' }), el('strong', { class: 'sc-mk-val num', text: kpiActions })]),
          el('div', {}, [el('span', { class: 'sc-mk-lbl', text: 'Influence' }), el('strong', { class: 'sc-mk-val num', text: kpiInfluence })]),
        ]),
        barsWrap,
      ]);

      const upNextCard = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: 'Up next' }),
            el('span', { class: 'sc-panel-sub', text: 'Original Matrix planned publications' }),
          ]),
          el('span', { class: 'sc-panel-badge num', text: bi('3 条排期', '3 queued') }),
        ]),
        el('div', { class: 'sc-upnext-list' }, CONSOLE_UP_NEXT.slice(0, 3).map((item) => (
          el('div', { class: 'sc-upnext-item' }, [
            el('div', { class: 'sc-upnext-title', text: bi(item.titleZh, item.titleEn) }),
            el('div', { class: 'sc-upnext-meta' }, [
              el('span', { text: `${item.platform} · ${item.handle}` }),
              el('span', { class: 'num', text: item.date }),
            ]),
          ])
        ))),
      ]);

      container.appendChild(el('div', { class: 'sc-bottom-grid' }, [monitorCard, upNextCard]));
      return;
    }

    if (state.tab === 'agent') {
      const filtered = state.screeningFilter === 'all'
        ? CONSOLE_SCREENING
        : CONSOLE_SCREENING.filter((x) => x.verdict === state.screeningFilter);

      const promptBox = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: bi('营销助手 · AI 对标筛选与爆款结构成片', 'Campaigns Agent · Benchmark Screening & Remix') }),
            el('span', { class: 'sc-panel-sub', text: bi('自动跳过真人出镜口播，按爆款叙事结构生成全新 15s–45s 成片', 'Auto-skips face-cam vlogs and generates fresh 15s–45s cuts from proven structures') }),
          ]),
          el('div', { class: 'sc-range-tabs' }, [
            ['all', bi('全部 (5)', 'All (5)')],
            ['pass', bi('通过 (3)', 'Pass (3)')],
            ['skip', bi('跳过 (2)', 'Skip (2)')],
          ].map(([k, lbl]) => el('button', {
            type: 'button',
            class: `sc-range-btn${state.screeningFilter === k ? ' is-active' : ''}`,
            text: lbl,
            onClick: () => { state.screeningFilter = k; render(); },
          }))),
        ]),
        el('div', { class: 'sc-prompt-bar' }, [
          el('span', { class: 'sc-prompt-tag', text: 'PROMPT' }),
          el('span', { text: bi('「参考近期 5 条对标作品 #1134–#1141，跳过纯真人出镜，按高完播节奏输出 3 条全新 15s/45s 英文成片并推入日历。」', '"Review benchmark posts #1134–#1141, skip face-cam diaries, and generate 3 fresh 15s/45s cuts into the publish queue."') }),
        ]),
        el('div', { class: 'sc-list-stack' }, filtered.map((row) => (
          el('div', { class: 'sc-list-row' }, [
            el('div', { class: 'sc-list-main' }, [
              el('span', { class: 'num sc-code-id', text: `${row.id} · ${row.date}` }),
              el('strong', { class: 'sc-list-title', text: row.title }),
              el('span', { class: 'sc-list-sub', text: bi(row.reasonZh, row.reasonEn) }),
            ]),
            el('span', {
              class: `sc-status-tag ${row.verdict === 'pass' ? 'is-ok' : 'is-skip'}`,
              text: row.verdict === 'pass' ? bi('通过 · 已成片', 'PASS · GENERATED') : bi('跳过 · 拦截', 'SKIPPED'),
            }),
          ])
        ))),
      ]);
      container.appendChild(promptBox);
      return;
    }

    if (state.tab === 'accounts') {
      const devices = CONSOLE_DEVICES.filter((d) => !q || d.handle.toLowerCase().includes(q) || d.platform.toLowerCase().includes(q) || d.nicheZh.toLowerCase().includes(q) || d.nicheEn.toLowerCase().includes(q));
      const card = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: bi(`矩阵账号与真机诊断 (${acctRatio} 在线)`, `Matrix Accounts & Live Diagnostics (${acctRatio} online)`) }),
            el('span', { class: 'sc-panel-sub', text: bi('一机一号实体 iPhone 隔离托管 · 支持按账号或平台实时检索', 'One-device-per-account isolation · filter via top search bar') }),
          ]),
          el('div', { class: 'sc-range-tabs' }, [
            el('button', { type: 'button', class: `sc-range-btn${state.accountsView === 'devices' ? ' is-active' : ''}`, text: bi('真机矩阵网格', 'Device grid'), onClick: () => { state.accountsView = 'devices'; render(); } }),
            el('button', { type: 'button', class: `sc-range-btn${state.accountsView === 'list' ? ' is-active' : ''}`, text: bi('台账列表', 'Ledger table'), onClick: () => { state.accountsView = 'list'; render(); } }),
          ]),
        ]),
      ]);

      if (state.accountsView === 'devices') {
        card.appendChild(el('div', { class: 'sc-device-grid' }, devices.map((d) => (
          el('div', { class: 'sc-device-card' }, [
            el('div', { class: 'sc-device-top' }, [
              el('span', { class: 'num sc-code-id', text: d.slot }),
              el('span', { class: `sc-status-tag ${d.status === 'online' ? 'is-ok' : 'is-warn'}`, text: d.status === 'online' ? bi('在线运行', 'ONLINE') : bi('暖号中', 'WARM-UP') }),
            ]),
            el('strong', { class: 'sc-device-handle', text: d.handle }),
            el('span', { class: 'sc-list-sub', text: `${d.platform} · ${bi(d.nicheZh, d.nicheEn)}` }),
            el('div', { class: 'sc-device-metrics num' }, [
              el('span', { text: `${bi('播放', 'Views')}: ${d.views}` }),
              el('span', { text: `${bi('互动', 'Eng')}: ${d.eng}` }),
            ]),
          ])
        ))));
      } else {
        card.appendChild(el('div', { class: 'sc-list-stack' }, devices.map((d) => (
          el('div', { class: 'sc-list-row' }, [
            el('div', { class: 'sc-list-main' }, [
              el('strong', { class: 'sc-list-title', text: `${d.handle} · ${d.platform}` }),
              el('span', { class: 'sc-list-sub', text: `${d.slot} · ${bi(d.nicheZh, d.nicheEn)}` }),
            ]),
            el('span', { class: 'num sc-code-id', text: `${d.views} / ${d.eng}` }),
          ])
        ))));
      }
      container.appendChild(card);
      return;
    }

    if (state.tab === 'templates') {
      const cats = [
        ['all', bi('全部', 'All')],
        ['ads', bi('广告', 'Ads')],
        ['unbox', bi('开箱', 'Unboxing')],
        ['beauty', bi('美妆', 'Beauty')],
        ['ugc', 'UGC'],
        ['food', bi('餐饮', 'Food')],
        ['spaces', bi('空间', 'Spaces')],
      ];
      const items = state.tplCat === 'all' ? CONSOLE_TEMPLATES : CONSOLE_TEMPLATES.filter((t) => t.cat === state.tplCat);
      const card = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: bi('视频模板库（300+ 爆款结构一键换品）', 'Video Templates (300+ Proven Structures)') }),
            el('span', { class: 'sc-panel-sub', text: bi('保留镜头节拍与光影结构，一键替换为您的商品或品牌主体', 'Keep proven camera rhythm & lighting while swapping in your product') }),
          ]),
          el('div', { class: 'sc-range-tabs' }, cats.map(([k, lbl]) => el('button', {
            type: 'button',
            class: `sc-range-btn${state.tplCat === k ? ' is-active' : ''}`,
            text: lbl,
            onClick: () => { state.tplCat = k; render(); },
          }))),
        ]),
        el('div', { class: 'sc-tpl-grid' }, items.map((tpl) => (
          el('div', { class: 'sc-tpl-card' }, [
            el('div', { class: 'sc-tpl-thumb' }, [
              el('img', { src: tpl.img, alt: bi(tpl.titleZh, tpl.titleEn), loading: 'lazy' }),
              el('span', { class: 'sc-tpl-dur num', text: tpl.dur }),
            ]),
            el('div', { class: 'sc-tpl-body' }, [
              el('span', { class: 'sc-code-id', text: bi(tpl.catZh, tpl.catEn) }),
              el('strong', { class: 'sc-list-title', text: bi(tpl.titleZh, tpl.titleEn) }),
              el('span', { class: 'sc-list-sub', text: bi(tpl.noteZh, tpl.noteEn) }),
            ]),
          ])
        ))),
      ]);
      container.appendChild(card);
      return;
    }

    if (state.tab === 'publishing') {
      const card = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: bi('多账号发布日历队列（12/07 – 12/12）', 'Multi-Account Publishing Calendar (12/07 – 12/12)') }),
            el('span', { class: 'sc-panel-sub', text: bi('到点自动触发直发，发后自动执行置顶评论与主页外链巡检', 'Timed direct publishing with post-release pin & bio-link checks') }),
          ]),
          el('span', { class: 'sc-panel-badge num', text: bi('6 项周排期', '6 weekly slots') }),
        ]),
        el('div', { class: 'sc-list-stack' }, CONSOLE_UP_NEXT.map((item) => (
          el('div', { class: 'sc-list-row' }, [
            el('div', { class: 'sc-list-main' }, [
              el('span', { class: 'num sc-code-id', text: `${item.date} · ${item.time} · ${item.platform}` }),
              el('strong', { class: 'sc-list-title', text: bi(item.titleZh, item.titleEn) }),
              el('span', { class: 'sc-list-sub', text: item.handle }),
            ]),
            el('span', { class: 'sc-status-tag is-ok', text: bi(item.stateZh, item.stateEn) }),
          ])
        ))),
      ]);
      container.appendChild(card);
      return;
    }

    if (state.tab === 'library') {
      const card = el('div', { class: 'sc-panel-card' }, [
        el('div', { class: 'sc-panel-head' }, [
          el('div', {}, [
            el('strong', { class: 'sc-panel-title', text: bi('按账号隔离素材库（杜绝串号混发）', 'Account-Isolated Media Library') }),
            el('span', { class: 'sc-panel-sub', text: bi('所有成片严格按「项目 - 账号 - 日期」自动命名与绑定', 'Every rendered asset enforces Project – Account – Date isolation') }),
          ]),
          el('span', { class: 'sc-panel-badge num', text: bi('零混发 99%', '99% Isolated') }),
        ]),
        el('div', { class: 'sc-list-stack' }, CONSOLE_MEDIA_ASSETS.map((a) => (
          el('div', { class: 'sc-list-row' }, [
            el('div', { class: 'sc-list-main' }, [
              el('strong', { class: 'sc-list-title num', text: a.file }),
              el('span', { class: 'sc-list-sub', text: `${a.account} · ${a.date} · ${bi(a.tagZh, a.tagEn)}` }),
            ]),
            el('span', { class: 'sc-status-tag is-ok', text: bi(a.statusZh, a.statusEn) }),
          ])
        ))),
      ]);
      container.appendChild(card);
      return;
    }

    // analytics tab
    const rows = [
      { acct: '@diy.BraceletCrafts', plat: 'TikTok', posts: '142', views: '1.48M+', rate: '5.1%' },
      { acct: '@staysomewherebeautiful', plat: 'TikTok', posts: '64', views: '426K', rate: '5.3%' },
      { acct: '@dr.ethanpcoshormonehelp', plat: 'TikTok', posts: '89', views: '314K', rate: '4.8%' },
      { acct: '@thequietaddress', plat: 'Instagram', posts: '51', views: '182K', rate: '4.4%' },
      { acct: '@daniel_techdaily', plat: 'TikTok', posts: '38', views: '149K', rate: '4.9%' },
    ];
    const card = el('div', { class: 'sc-panel-card' }, [
      el('div', { class: 'sc-panel-head' }, [
        el('div', {}, [
          el('strong', { class: 'sc-panel-title', text: bi('分账号数据复盘与爆款表现排行', 'Per-Account Analytics & Viral Leaderboard') }),
          el('span', { class: 'sc-panel-sub', text: bi('实时聚合多平台观看量、互动率与发片节奏，定位值得扩号的模型', 'Unified views, engagement rate & cadence across every account') }),
        ]),
        el('span', { class: 'sc-panel-badge num', text: bi('累计 2.55M+ 播放', '2.55M+ Combined Views') }),
      ]),
      el('div', { class: 'sc-list-stack' }, rows.map((r) => (
        el('div', { class: 'sc-list-row' }, [
          el('div', { class: 'sc-list-main' }, [
            el('strong', { class: 'sc-list-title', text: r.acct }),
            el('span', { class: 'sc-list-sub', text: `${r.plat} · ${r.posts} ${bi('条发布', 'posts')}` }),
          ]),
          el('div', { class: 'sc-analytics-vals num' }, [
            el('strong', { text: r.views }),
            el('span', { class: 'sc-status-tag is-ok', text: r.rate }),
          ]),
        ])
      ))),
    ]);
    container.appendChild(card);
  }

  function render() {
    const items = navItems();
    const activeItem = items.find((i) => i.id === state.tab) || items[0];
    root.innerHTML = '';

    const shell = el('div', { class: 'sc-shell' });

    // Left dark sidebar (exact structural match to Screenshot 1)
    const sidebar = el('aside', { class: 'sc-sidebar', 'aria-label': bi('Matrix 工作台导航', 'Matrix workspace navigation') }, [
      el('div', { class: 'sc-brand-row' }, [
        el('span', { class: 'sc-brand-mark', text: 'M' }),
        el('span', { class: 'sc-brand-name', text: 'matrix.' }),
      ]),
      el('button', {
        type: 'button',
        class: 'sc-ws-switch',
        onClick: () => {
          state.workspace = state.workspace === 'team1' ? 'cluster99' : 'team1';
          render();
        },
        title: bi('点击切换演示工作区（9 号团队 / 99 号百号集群）', 'Click to toggle demo workspace (9-acct team / 99-acct cluster)'),
      }, [
        el('div', {}, [
          el('span', { class: 'sc-ws-kicker', text: 'CURRENT WORKSPACE' }),
          el('strong', { class: 'sc-ws-name', text: state.workspace === 'team1' ? 'Matrix team 1' : 'X Buzz Cluster (99)' }),
        ]),
        el('span', { class: 'sc-ws-arrow', text: '›', 'aria-hidden': 'true' }),
      ]),
      el('span', { class: 'sc-nav-group-lbl', text: 'WORKSPACE' }),
      el('nav', { class: 'sc-nav-list' }, items.map((item) => (
        el('button', {
          type: 'button',
          class: `sc-nav-item${state.tab === item.id ? ' is-active' : ''}${item.accent ? ' is-agent' : ''}`,
          'aria-current': state.tab === item.id ? 'page' : null,
          onClick: () => { state.tab = item.id; render(); },
        }, [
          el('span', { class: 'sc-nav-left' }, [
            navGlyph(item.icon),
            el('span', { text: bi(item.labelZh, item.labelEn) }),
          ]),
          item.badge ? el('span', { class: 'sc-nav-badge num', text: item.badge }) : null,
        ])
      ))),
      el('div', { class: 'sc-sidebar-foot' }, [
        el('div', { class: 'sc-foot-meta' }, [
          el('span', { text: bi('工作区设置', 'Workspace settings') }),
          el('span', { text: bi('新手帮助', 'Help & docs') }),
        ]),
        el('div', { class: 'sc-user-card' }, [
          el('span', { class: 'sc-avatar', text: 'AM' }),
          el('div', {}, [
            el('strong', { text: 'Alex Morgan' }),
            el('span', { text: 'Account operator' }),
          ]),
        ]),
      ]),
    ]);

    // Right console canvas
    const searchInput = el('input', {
      type: 'search',
      class: 'sc-search-input',
      value: state.search,
      placeholder: bi('搜索账号… ⌘K', 'Search accounts… ⌘K'),
      'aria-label': bi('搜索矩阵账号', 'Search matrix accounts'),
    });
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      if (state.tab !== 'accounts' && state.search.trim().length > 0) {
        state.tab = 'accounts';
      }
      renderMainContent(bodyEl);
    });

    const topbar = el('div', { class: 'sc-topbar' }, [
      el('div', { class: 'sc-breadcrumb' }, [
        el('span', { class: 'sc-bc-muted', text: 'Workspace' }),
        el('span', { class: 'sc-bc-sep', text: '›' }),
        el('strong', { text: bi(activeItem.labelZh, activeItem.labelEn) }),
      ]),
      el('div', { class: 'sc-topbar-right' }, [
        searchInput,
        el('button', {
          type: 'button',
          class: 'sc-top-chip',
          text: state.workspace === 'team1' ? 'Matrix team 1' : 'X Cluster 99',
          onClick: () => {
            state.workspace = state.workspace === 'team1' ? 'cluster99' : 'team1';
            render();
          },
        }),
        el('span', { class: 'sc-avatar sc-avatar--sm', text: 'AM' }),
      ]),
    ]);

    const bodyEl = el('div', { class: 'sc-main-body' });
    renderMainContent(bodyEl);

    const canvas = el('div', { class: 'sc-canvas' }, [topbar, bodyEl]);
    shell.appendChild(sidebar);
    shell.appendChild(canvas);
    root.appendChild(shell);
  }

  render();
  onLangChange(render);
}

/* ============================================================================
   2. ALL 10 VERIFIED CLIENT CASE GALLERY (Spread 04 — Vertical Master-Detail)
   ============================================================================ */

const METRIC_EN_MAP = {
  '1,625万+': '16.25M+',
  '263 条': '263 Clips',
  '33 台': '33 Phones',
  '5 选 3': '3 of 5',
  '36 个': '36 Accts',
  '104 条': '104 Posts',
  '302 项': '302 Tasks',
};

const LOGO_MONOS = {
  alibaba: { code: 'AL', tone: '#E86A17' },
  pixverse: { code: 'PV', tone: '#7C63FF' },
  decorlife: { code: 'DL', tone: '#2F6FEB' },
  lifefriend: { code: 'LF', tone: '#14A36E' },
  guyin: { code: 'GY', tone: '#2563EB' },
  'ai-tool': { code: 'AI', tone: '#5A3BE6' },
  'ai-contest': { code: 'CC', tone: '#9B4BD9' },
  autoparts: { code: 'AP', tone: '#C77B14' },
  crossplat: { code: 'CP', tone: '#16967D' },
  facebook: { code: 'FB', tone: '#2B62D9' },
};

function fmtMetric(val) {
  return getLang() === 'en' ? (METRIC_EN_MAP[val] || val) : val;
}

export function initCaseGalleryShowcase(consultModal) {
  const root = document.getElementById('caseGalleryStage');
  if (!root) return;

  const lightbox = document.getElementById('showcaseLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbMeta = document.getElementById('lbMeta');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  const breakdownModal = document.getElementById('caseBreakdownModal');
  const bdTitle = document.getElementById('bdTitle');
  const bdBody = document.getElementById('bdBody');
  const bdClose = document.getElementById('bdClose');

  const state = {
    clientIdx: 0,
    shotIdx: 0,
  };

  function getActiveClient() {
    return CASE_GALLERY_ITEMS[state.clientIdx] || CASE_GALLERY_ITEMS[0];
  }

  function getActiveShot() {
    const c = getActiveClient();
    return c.screenshots[state.shotIdx] || c.screenshots[0];
  }

  function updateLightboxContent() {
    const c = getActiveClient();
    const s = getActiveShot();
    if (!lbImg) return;
    lbImg.src = s.src;
    lbImg.alt = bi(s.captionZh, s.captionEn);
    lbTitle.textContent = `${bi(c.clientZh, c.clientEn)} — ${bi(s.labelZh, s.labelEn)}`;
    lbMeta.textContent = `${bi(s.captionZh, s.captionEn)} · ${state.shotIdx + 1} / ${c.screenshots.length}`;
  }

  function openLightbox() {
    if (!lightbox) return;
    updateLightboxContent();
    if (!lightbox.open) lightbox.showModal();
  }

  function openBreakdown() {
    if (!breakdownModal || !bdBody) return;
    const c = getActiveClient();
    bdTitle.textContent = `${bi(c.clientZh, c.clientEn)} — ${bi('完整案例拆解', 'Full Case Breakdown')}`;
    bdBody.innerHTML = '';

    bdBody.appendChild(el('p', { class: 'bd-lead', text: bi(c.headlineZh, c.headlineEn) }));
    bdBody.appendChild(el('div', { class: 'bd-kpi-strip' }, [
      el('div', { class: 'bd-kpi' }, [
        el('span', { class: 'micro-upper', text: bi(c.primaryMetricLabelZh, c.primaryMetricLabelEn) }),
        el('strong', { class: 'num', text: fmtMetric(c.primaryMetric) }),
      ]),
      ...c.secondaryMetrics.map((m) => el('div', { class: 'bd-kpi' }, [
        el('span', { class: 'micro-upper', text: bi(m.labelZh, m.labelEn) }),
        el('strong', { class: 'num', text: m.value }),
      ])),
    ]));

    bdBody.appendChild(el('h4', { class: 'chart-subhead', style: 'margin-top:var(--s-5);margin-bottom:var(--s-3);', text: bi('矩阵执行链路拆解', 'Execution Workflow Breakdown') }));
    bdBody.appendChild(el('ol', { class: 'bd-steps' }, c.workflowZh.map((step, i) => (
      el('li', {}, [
        el('span', { class: 'num bd-step-idx', text: `0${i + 1}` }),
        el('span', { text: step }),
      ])
    ))));

    if (c.accountSamples && c.accountSamples.length) {
      bdBody.appendChild(el('h4', { class: 'chart-subhead', style: 'margin-top:var(--s-5);margin-bottom:var(--s-3);', text: bi('代表性账号与样本表现', 'Representative Accounts & Benchmarks') }));
      bdBody.appendChild(el('div', { class: 'bd-samples' }, c.accountSamples.map((s) => (
        el('div', { class: 'bd-sample-row' }, [
          el('div', {}, [
            el('strong', { text: s.handle }),
            el('span', { class: 'fig-text', text: s.role }),
          ]),
          el('span', { class: 'num bd-sample-stat', text: s.stat }),
        ])
      ))));
    }

    bdBody.appendChild(el('div', { class: 'bd-highlight' }, [
      el('span', { class: 'micro-upper', text: bi('实测复盘亮点', 'Verified Takeaway') }),
      el('p', { text: c.diagnosticZh }),
    ]));

    bdBody.appendChild(el('div', { style: 'margin-top:var(--s-5);display:flex;gap:var(--s-3);flex-wrap:wrap;' }, [
      el('button', {
        type: 'button',
        class: 'cta-primary',
        text: bi('按此案例方案部署 →', 'Deploy This Blueprint →'),
        onClick: () => {
          breakdownModal.close();
          consultModal.open('team', `${bi('参考客户案例：', 'Reference case: ')}${bi(c.clientZh, c.clientEn)} (${bi(c.platformSummaryZh, c.platformSummaryEn)})`);
        },
      }),
    ]));

    if (!breakdownModal.open) breakdownModal.showModal();
  }

  if (lbClose) lbClose.addEventListener('click', () => lightbox.close());
  if (lbPrev) lbPrev.addEventListener('click', () => {
    const c = getActiveClient();
    state.shotIdx = (state.shotIdx - 1 + c.screenshots.length) % c.screenshots.length;
    updateLightboxContent();
    render();
  });
  if (lbNext) lbNext.addEventListener('click', () => {
    const c = getActiveClient();
    state.shotIdx = (state.shotIdx + 1) % c.screenshots.length;
    updateLightboxContent();
    render();
  });
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') lbPrev.click();
      else if (e.key === 'ArrowRight') lbNext.click();
    });
  }
  if (bdClose) bdClose.addEventListener('click', () => breakdownModal.close());
  if (breakdownModal) breakdownModal.addEventListener('click', (e) => { if (e.target === breakdownModal) breakdownModal.close(); });

  function render() {
    root.innerHTML = '';
    const active = getActiveClient();
    const shot = getActiveShot();
    const mono = LOGO_MONOS[active.logoId] || { code: 'MX', tone: '#5A3BE6' };

    const layout = el('div', { class: 'cg-layout' });

    // Left vertical 10-client selector
    const rail = el('div', { class: 'cg-rail', role: 'tablist', 'aria-label': bi('10 组实测客户列表', '10 verified clients') });
    CASE_GALLERY_ITEMS.forEach((item, idx) => {
      const m = LOGO_MONOS[item.logoId] || { code: 'MX', tone: '#5A3BE6' };
      const isSelected = idx === state.clientIdx;
      const btn = el('button', {
        type: 'button',
        role: 'tab',
        'aria-selected': String(isSelected),
        class: `cg-rail-item${isSelected ? ' is-active' : ''}`,
        onClick: () => {
          state.clientIdx = idx;
          state.shotIdx = 0;
          render();
        },
      }, [
        el('div', { class: 'cg-rail-left' }, [
          el('span', { class: 'cg-logo-badge num', style: `--badge-tone:${m.tone};`, text: m.code }),
          el('div', { class: 'cg-rail-text' }, [
            el('strong', { text: bi(item.clientZh, item.clientEn) }),
            el('span', { class: 'cg-rail-sub', text: bi(item.navDescZh, item.navDescEn) }),
          ]),
        ]),
        el('div', { class: 'cg-rail-right' }, [
          el('span', { class: 'cg-rail-metric num', text: fmtMetric(item.primaryMetric) }),
          el('span', { class: 'cg-rail-chev', text: '›', 'aria-hidden': 'true' }),
        ]),
      ]);
      rail.appendChild(btn);
    });

    // Right inspection stage
    const stage = el('div', { class: 'cg-stage', role: 'tabpanel' });

    // Header row
    stage.appendChild(el('div', { class: 'cg-stage-head' }, [
      el('div', { class: 'cg-stage-ident' }, [
        el('div', { class: 'cg-stage-title-row' }, [
          el('span', { class: 'cg-logo-badge cg-logo-badge--lg num', style: `--badge-tone:${mono.tone};`, text: mono.code }),
          el('h4', { class: 'cg-stage-client', text: bi(active.clientZh, active.clientEn) }),
          el('span', { class: 'cg-stage-slash', text: '/' }),
          el('span', { class: 'cg-stage-plat', text: bi(active.platformSummaryZh, active.platformSummaryEn) }),
        ]),
        el('p', { class: 'cg-stage-headline', text: bi(active.headlineZh, active.headlineEn) }),
      ]),
      el('div', { class: 'cg-stage-kpi-act' }, [
        el('div', { class: 'cg-stage-kpi' }, [
          el('span', { class: 'cg-stage-kpi-val num', text: fmtMetric(active.primaryMetric) }),
          el('span', { class: 'cg-stage-kpi-lbl', text: bi(active.primaryMetricLabelZh, active.primaryMetricLabelEn) }),
        ]),
        el('button', {
          type: 'button',
          class: 'cta-primary cg-deploy-btn',
          text: bi('按此方案部署 →', 'Deploy Blueprint →'),
          onClick: () => consultModal.open('team', `${bi('参考方案：', 'Reference blueprint: ')}${bi(active.clientZh, active.clientEn)} — ${bi(active.platformSummaryZh, active.platformSummaryEn)}`),
        }),
      ]),
    ]));

    // Matched screenshots sub-tabs
    const subTabsWrap = el('div', { class: 'cg-subtabs-wrap' }, [
      el('div', { class: 'cg-subtabs-meta' }, [
        el('span', { text: bi('匹配专有截图（点击单个账号或系统后台即时切换）', 'Matched real captures (click any account or backend tab)') }),
        el('span', { class: 'num', text: bi(`${active.screenshots.length} 组实测图已关联`, `${active.screenshots.length} verified captures linked`) }),
      ]),
      el('div', { class: 'cg-subtabs' }, active.screenshots.map((sc, sIdx) => {
        const kindGlyph = sc.kind === 'overview' ? '⊞' : sc.kind === 'workspace' ? '▣' : '▯';
        return el('button', {
          type: 'button',
          class: `cg-subtab${sIdx === state.shotIdx ? ' is-active' : ''}`,
          'aria-pressed': String(sIdx === state.shotIdx),
          onClick: () => { state.shotIdx = sIdx; render(); },
        }, [
          el('span', { class: 'cg-subtab-ico', text: kindGlyph, 'aria-hidden': 'true' }),
          el('span', { text: bi(sc.labelZh, sc.labelEn) }),
        ]);
      })),
    ]);
    stage.appendChild(subTabsWrap);

    // Body: Image canvas + Right telemetry/breakdown spec card
    const kindLabel = shot.kind === 'overview'
      ? bi('全部实测账号 / 屏幕总览', 'All Accounts / Screen Overview')
      : shot.kind === 'workspace'
        ? bi('Matrix 后台实拍截图', 'Matrix Console Backend Capture')
        : bi('单个实测账号主页', 'Single Live Account Profile');

    const bodyGrid = el('div', { class: 'cg-body-grid' }, [
      el('div', { class: 'cg-viewer-col' }, [
        el('div', { class: 'cg-img-frame' }, [
          el('img', {
            src: shot.src,
            alt: bi(shot.captionZh, shot.captionEn),
            class: 'cg-img',
            loading: 'lazy',
            onClick: openLightbox,
          }),
          el('button', {
            type: 'button',
            class: 'cg-zoom-btn',
            text: bi('↗ 放大原图', '↗ Inspect full'),
            onClick: openLightbox,
          }),
        ]),
        el('div', { class: 'cg-img-foot' }, [
          el('span', { text: bi(shot.captionZh, shot.captionEn) }),
          el('span', { class: 'mono-meta', text: bi('汇报材料实测原图 · 非合成示意', 'Authentic field capture · unretouched') }),
        ]),
      ]),
      el('div', { class: 'cg-spec-col' }, [
        el('div', { class: 'cg-spec-top' }, [
          el('span', { class: 'micro-upper', style: 'color:var(--violet-ink);', text: kindLabel }),
          el('h5', { class: 'cg-spec-title', text: bi(shot.labelZh, shot.labelEn) }),
          el('p', { class: 'cg-spec-role', text: bi(shot.roleZh, shot.roleEn) }),
          el('div', { class: 'cg-spec-stat num', text: bi(shot.statZh, shot.statEn) }),
        ]),
        el('dl', { class: 'cg-spec-metrics' }, active.secondaryMetrics.map((m) => (
          el('div', { class: 'cg-spec-row' }, [
            el('dt', { text: bi(m.labelZh, m.labelEn) }),
            el('dd', { class: 'num', text: m.value }),
          ])
        ))),
        el('button', {
          type: 'button',
          class: 'cg-breakdown-btn',
          text: bi('↗ 查看完整案例拆解', '↗ Full Case Breakdown'),
          onClick: openBreakdown,
        }),
      ]),
    ]);
    stage.appendChild(bodyGrid);

    layout.appendChild(rail);
    layout.appendChild(stage);
    root.appendChild(layout);
  }

  render();
  onLangChange(render);
}

/* ============================================================================
   3. CONTENT WORKFLOW (4 TABS) + FINISHED VIDEO REELS (Spread 05)
   ============================================================================ */

const WORKFLOW_TABS = [
  {
    id: 'template',
    num: '01',
    labelZh: '选模板',
    labelEn: 'Choose Template',
    titleZh: '从 300 多个视频模板里选一个起点',
    titleEn: 'Pick a starting point from 300+ video templates',
    descZh: '按美妆、餐饮、开箱或 UGC 筛选，先看样片，再换成自己的商品图。以瓶装茶特写为例：保留水纹、叶片和镜头节奏，把画面里的茶瓶换成你的产品。',
    descEn: 'Filter across beauty, food, unboxing, or UGC—preview proven shots first, then swap in your product. Keep ripples, botanical lighting, and edit rhythm intact.',
    ctaZh: '浏览模板库',
    ctaEn: 'Browse Template Library',
  },
  {
    id: 'chat',
    num: '02',
    labelZh: '对话制作',
    labelEn: 'Chat Creation',
    titleZh: '用自然语言指令拆解爆款结构，批量生成新片',
    titleEn: 'Turn natural-language briefs into structured video cuts',
    descZh: '向营销助手指定对标账号或卖点方向，AI 自动过滤真人日记等低复用素材，按高完播钩子节奏生成全新画面、英文字幕与话题标签。',
    descEn: 'Point the Campaigns Agent at benchmark accounts or product angles—AI skips low-reusability vlogs and renders original 15s–45s cuts with localized captions.',
    ctaZh: '体验对话制作流程',
    ctaEn: 'Book Agent Walkthrough',
  },
  {
    id: 'schedule',
    num: '03',
    labelZh: '排期发布',
    labelEn: 'Schedule & Publish',
    titleZh: '素材按账号隔离入库，排入发布日历准点直发',
    titleEn: 'Account-isolated media library into timed calendar release',
    descZh: '成片自动按「项目 - 账号 - 日期」归档，按账号分色排入周/月日历队列；发后自动核查主页 Bio 外链与置顶状态，杜绝多号混发。',
    descEn: 'Every cut is archived by Project–Account–Date and scheduled into color-coded calendar slots with automated post-publish bio-link verification.',
    ctaZh: '查看多号排期方案',
    ctaEn: 'Explore Calendar Setup',
  },
  {
    id: 'review',
    num: '04',
    labelZh: '数据复盘',
    labelEn: 'Analytics Review',
    titleZh: '分账号追踪观看与互动率，锁定值得扩号的模型',
    titleEn: 'Track per-account views & engagement to scale winners',
    descZh: '把 TikTok、Instagram、YouTube 与 X 的发布量、自然观看和互动率聚合在同一复盘面板，第一时间识别高回报人设并复制扩号。',
    descEn: 'Compare views, engagement rates, and posting cadence across every persona in one dashboard so you replicate winning templates fast.',
    ctaZh: '获取行业复盘模板',
    ctaEn: 'Request Analytics Demo',
  },
];

const TEMPLATE_CATS = [
  { key: 'all', zh: '全部', en: 'All' },
  { key: 'beauty', zh: '美妆', en: 'Beauty' },
  { key: 'food', zh: '餐饮', en: 'Food & Bev' },
  { key: 'ads', zh: '广告', en: 'Ads' },
  { key: 'sport', zh: '运动', en: 'Sport' },
  { key: 'vfx', zh: '视觉特效', en: 'VFX' },
  { key: 'ugc', zh: 'UGC', en: 'UGC' },
  { key: 'unbox', zh: '产品开箱', en: 'Unboxing' },
  { key: 'home', zh: '家具', en: 'Home' },
];

const FINISHED_REELS = [
  {
    id: 'character',
    cat: 'people',
    catZh: '人物',
    catEn: 'People',
    titleZh: '人物故事',
    titleEn: 'Character Story',
    descZh: '用穿搭、动作和街景交代角色。',
    descEn: 'Establish character through styling, motion, and sunlit street framing.',
    img: '/assets/v3/reels/reel-character.jpg',
    dur: '0:15',
    templateZh: '街拍穿搭 · 节奏叙事模板',
    templateEn: 'Street Style · Narrative Cut',
    beatsZh: [
      ['00:00–00:03', '林荫街景跟拍开场，3 秒内用穿搭与阳光建立第一印象'],
      ['00:03–00:08', '中近景手提包与腰带细节切镜，自然带入品牌调性'],
      ['00:08–00:12', '转身回眸微慢动作，叠加英文字幕钩子强调生活方式'],
      ['00:12–00:15', '定格街景远景与主页引导，适配 TikTok / Reels 高完播闭环'],
    ],
    beatsEn: [
      ['00:00–00:03', 'Sunlit avenue tracking opener establishing persona in under 3s'],
      ['00:03–00:08', 'Mid-closeup accessory cuts highlighting styling & silhouette'],
      ['00:08–00:12', 'Subtle slow-motion turn paired with lifestyle hook caption'],
      ['00:12–00:15', 'Clean wide hold with bio CTA tuned for TikTok & Reels retention'],
    ],
  },
  {
    id: 'interior',
    cat: 'spaces',
    catZh: '空间',
    catEn: 'Spaces',
    titleZh: '室内漫游',
    titleEn: 'Interior Walkthrough',
    descZh: '让镜头带观众看清房间的采光与陈设。',
    descEn: 'Guide viewers smoothly through natural daylight, textiles, and room architecture.',
    img: '/assets/v3/reels/reel-interior.jpg',
    dur: '0:18',
    templateZh: 'DecorLife · 静奢空间漫游模板',
    templateEn: 'DecorLife · Quiet Luxury Tour',
    beatsZh: [
      ['00:00–00:04', '晨光纱帘微风推镜，营造“想住进去”的沉浸氛围'],
      ['00:04–00:09', '藤编床头与刺绣亚麻床品平滑横移，展示材质层次'],
      ['00:09–00:14', '墙面植物版画与阅读角转场，对比改造前后视觉差异'],
      ['00:14–00:18', '自然光全景定格 + App 风格一键同款引导'],
    ],
    beatsEn: [
      ['00:00–00:04', 'Golden sheer-curtain push-in creating immediate calm & warmth'],
      ['00:04–00:09', 'Smooth dolly across rattan headboard & embroidered linen details'],
      ['00:09–00:14', 'Corner reading nook reveal highlighting cohesive palette'],
      ['00:14–00:18', 'Sunlit wide hold with interior app download callout'],
    ],
  },
  {
    id: 'persona',
    cat: 'people',
    catZh: '人物',
    catEn: 'People',
    titleZh: '一致的人设',
    titleEn: 'Consistent Persona',
    descZh: '围绕同一人物，用道具和构图变化画面。',
    descEn: 'Keep one recognizable character while varying props, framing, and mood.',
    img: '/assets/v3/reels/reel-persona.jpg',
    dur: '0:14',
    templateZh: '固定人设 · 多道具分镜模板',
    templateEn: 'Consistent IP · Prop Framing',
    beatsZh: [
      ['00:00–00:03', '复古绿风扇前景遮挡构图，第一时间锁住视线停留'],
      ['00:03–00:07', '保持人物五官与发色高度一致，切换不同道具与景别'],
      ['00:07–00:11', '红针织与暖调背景高对比切镜，强化账号视觉记忆点'],
      ['00:11–00:14', '系列化口播/字幕收尾，适合持续日更打造垂类人设号'],
    ],
    beatsEn: [
      ['00:00–00:03', 'Foreground vintage fan framing locks thumb-stop attention'],
      ['00:03–00:07', 'Consistent facial identity maintained across prop & angle swaps'],
      ['00:07–00:11', 'High-contrast knit & studio lighting reinforces brand recall'],
      ['00:11–00:14', 'Repeatable series outro tailored for daily IP matrix accounts'],
    ],
  },
  {
    id: 'garden',
    cat: 'spaces',
    catZh: '空间',
    catEn: 'Spaces',
    titleZh: '花园场景',
    titleEn: 'Garden Scene',
    descZh: '沿花径推进，让静态景观有游览的节奏。',
    descEn: 'Glide along a sunlit garden path to give still landscapes cinematic cadence.',
    img: '/assets/v3/reels/reel-garden.jpg',
    dur: '0:16',
    templateZh: '庭院花房 · 景观推轨模板',
    templateEn: 'Courtyard · Landscape Glide',
    beatsZh: [
      ['00:00–00:04', '石砌拱门作为天然画框，低速推进引出花径纵深'],
      ['00:04–00:09', '薰衣草与绣球花丛两侧划过，激活静态景观的游览动感'],
      ['00:09–00:13', '阳光折射玻璃花房特写，强化慢生活治愈情绪'],
      ['00:13–00:16', '适配家居园艺、民宿文旅与海外户外生活矩阵号'],
    ],
    beatsEn: [
      ['00:00–00:04', 'Limestone archway acts as natural frame opening the path'],
      ['00:04–00:09', 'Steady forward glide past lavender & hydrangea borders'],
      ['00:09–00:13', 'Golden-hour greenhouse reflections elevate calm pacing'],
      ['00:13–00:16', 'Ideal for garden, hospitality & outdoor lifestyle personas'],
    ],
  },
  {
    id: 'kinetic',
    cat: 'creative',
    catZh: '创意',
    catEn: 'Creative',
    titleZh: '一份素材，多种表达',
    titleEn: 'One Asset, Multiple Cuts',
    descZh: '用文字、镜头和剪辑节奏重组素材。',
    descEn: 'Recombine typography, camera rhythm, and pacing from a single source clip.',
    img: '/assets/v3/reels/reel-kinetic.jpg',
    dur: '0:12',
    templateZh: '动态排版 · 一材多剪模板',
    templateEn: 'Kinetic Type · Multi-Cut',
    beatsZh: [
      ['00:00–00:03', '仰拍蓝天枝叶搭配高对比动态大字，瞬间点明行业主题'],
      ['00:03–00:06', '同一套空镜素材按不同音乐鼓点拆分出 3 组节奏版本'],
      ['00:06–00:09', '按目标账号人设自动替换标题文案与语言本地化排版'],
      ['00:09–00:12', '一套原始实拍素材安全分发至多平台多账号而不重复'],
    ],
    beatsEn: [
      ['00:00–00:03', 'Low-angle sky canopy paired with crisp kinetic typography hook'],
      ['00:03–00:06', 'Same source footage re-edited into 3 distinct musical cadences'],
      ['00:06–00:09', 'Localized headlines & typographic styles per matrix account'],
      ['00:09–00:12', 'Zero-duplicate multi-account publishing from one shoot'],
    ],
  },
];

export function initWorkflowReelShowcase(consultModal) {
  const root = document.getElementById('contentWorkflowStage');
  if (!root) return;

  const reelModal = document.getElementById('reelPreviewModal');
  const rmTitle = document.getElementById('rmTitle');
  const rmBody = document.getElementById('rmBody');
  const rmClose = document.getElementById('rmClose');

  const state = {
    workflowTab: 'template',
    tplCat: 'all',
    reelFilter: 'all',
  };

  let playTimer = null;

  function stopPlayback() {
    if (playTimer) {
      window.clearInterval(playTimer);
      playTimer = null;
    }
  }

  function openReelModal(reel) {
    if (!reelModal || !rmBody) return;
    stopPlayback();
    rmTitle.textContent = `${bi(reel.titleZh, reel.titleEn)} · ${reel.dur}`;
    rmBody.innerHTML = '';

    let playing = true;
    let progress = 0;

    const img = el('img', {
      src: reel.img,
      alt: bi(reel.titleZh, reel.titleEn),
      class: 'rm-frame-img is-playing',
    });
    const fill = el('span', { class: 'rm-scrubber-fill', style: 'width:0%' });
    const timeReadout = el('span', { class: 'num rm-time', text: `0:00 / ${reel.dur}` });
    const playBtn = el('button', {
      type: 'button',
      class: 'seg-btn',
      text: bi('暂停预览', 'Pause Preview'),
    });

    const totalSec = parseInt(reel.dur.split(':')[1], 10) || 15;
    const startTimer = () => {
      stopPlayback();
      playTimer = window.setInterval(() => {
        progress = (progress + 1) % 101;
        fill.style.width = `${progress}%`;
        const curSec = Math.floor((progress / 100) * totalSec);
        timeReadout.textContent = `0:${String(curSec).padStart(2, '0')} / ${reel.dur}`;
        const beatIdx = Math.min(3, Math.floor((progress / 100) * 4));
        beatRows.forEach((r, idx) => r.classList.toggle('is-active', idx === beatIdx));
      }, 140);
    };

    playBtn.addEventListener('click', () => {
      playing = !playing;
      img.classList.toggle('is-playing', playing);
      playBtn.textContent = playing ? bi('暂停预览', 'Pause Preview') : bi('继续播放', 'Resume Preview');
      if (playing) startTimer();
      else stopPlayback();
    });

    const beats = getLang() === 'en' ? reel.beatsEn : reel.beatsZh;
    const beatRows = beats.map(([tc, txt], idx) => el('li', { class: `rm-beat${idx === 0 ? ' is-active' : ''}` }, [
      el('span', { class: 'num rm-beat-tc', text: tc }),
      el('span', { text: txt }),
    ]));

    rmBody.appendChild(el('div', { class: 'rm-grid' }, [
      el('div', { class: 'rm-stage-col' }, [
        el('div', { class: 'rm-viewport' }, [
          img,
          el('span', { class: 'rm-tpl-pill', text: bi(reel.templateZh, reel.templateEn) }),
        ]),
        el('div', { class: 'rm-controls' }, [
          playBtn,
          el('div', { class: 'rm-scrubber' }, [fill]),
          timeReadout,
        ]),
      ]),
      el('div', { class: 'rm-info-col' }, [
        el('span', { class: 'micro-upper', style: 'color:var(--violet-ink);', text: bi('镜头节奏与模板拆解', 'Shot Cadence & Template Breakdown') }),
        el('p', { class: 'rm-desc', text: bi(reel.descZh, reel.descEn) }),
        el('ol', { class: 'rm-beats' }, beatRows),
        el('button', {
          type: 'button',
          class: 'cta-primary',
          style: 'margin-top:var(--s-4);width:100%;justify-content:center;',
          text: bi('用同款模板部署矩阵 →', 'Build Matrix with This Template →'),
          onClick: () => {
            stopPlayback();
            reelModal.close();
            consultModal.open('team', `${bi('意向视频模板：', 'Target video template: ')}${bi(reel.titleZh, reel.titleEn)} (${bi(reel.templateZh, reel.templateEn)})`);
          },
        }),
      ]),
    ]));

    if (!reelModal.open) reelModal.showModal();
    startTimer();
  }

  if (rmClose) rmClose.addEventListener('click', () => { stopPlayback(); reelModal.close(); });
  if (reelModal) {
    reelModal.addEventListener('close', stopPlayback);
    reelModal.addEventListener('click', (e) => { if (e.target === reelModal) { stopPlayback(); reelModal.close(); } });
  }

  function renderWorkflowVisual(tabId) {
    if (tabId === 'template') {
      return el('div', { class: 'wf-browser-card' }, [
        el('div', { class: 'wf-browser-head' }, [
          el('span', { class: 'wf-back-link', text: bi('← 返回营销助手', '← Back to Campaigns Agent') }),
          el('div', { class: 'wf-browser-title-row' }, [
            el('strong', { text: bi('视频模板', 'Video Templates') }),
            el('span', { class: 'mono-meta num', text: bi('300+ 可换品样片', '300+ Swappable Clips') }),
          ]),
          el('div', { class: 'wf-cat-row' }, TEMPLATE_CATS.map((c) => (
            el('button', {
              type: 'button',
              class: `wf-cat-btn${state.tplCat === c.key ? ' is-active' : ''}`,
              text: bi(c.zh, c.en),
              onClick: () => { state.tplCat = c.key; render(); },
            })
          ))),
        ]),
        el('div', { class: 'wf-mosaic-wrap' }, [
          el('img', {
            src: '/assets/v3/reels/workflow-templates.jpg',
            alt: bi('300+ 视频模板样片墙展示', '300+ video template studio showcase wall'),
            class: 'wf-mosaic-img',
            loading: 'lazy',
          }),
          el('div', { class: 'wf-mosaic-bar' }, [
            el('span', { text: state.tplCat === 'all'
              ? bi('已展示全部 12 类高完播商业视频模板', 'Showing all 12 high-retention commercial template families')
              : bi(`当前筛选：${TEMPLATE_CATS.find((c) => c.key === state.tplCat)?.zh} · 保留镜头节奏一键替换商品`, `Filtered: ${TEMPLATE_CATS.find((c) => c.key === state.tplCat)?.en} · Keep rhythm, swap your product`) }),
            el('button', {
              type: 'button',
              class: 'wf-expand-btn',
              text: bi('预览样片 ↗', 'Preview Cut ↗'),
              onClick: () => openReelModal(FINISHED_REELS[0]),
            }),
          ]),
        ]),
      ]);
    }

    if (tabId === 'chat') {
      return el('div', { class: 'wf-stage-panel' }, [
        el('div', { class: 'wf-stage-head' }, [
          el('strong', { text: bi('营销助手 · 对话拆解爆款结构', 'Campaigns Agent · Conversational Production') }),
          el('span', { class: 'sc-status-tag is-ok', text: bi('5 选 3 自动生成', '3 of 5 Auto-Generated') }),
        ]),
        el('div', { class: 'wf-chat-bubble is-user' }, [
          el('span', { class: 'micro-upper', text: bi('运营指令', 'OPERATOR BRIEF') }),
          el('p', { text: bi('参考对标账号近 7 天高互动结构，跳过纯真人露脸贴，为我们的瓶装茶生成 3 条 15 秒英文种草成片。', 'Analyze the top benchmark structures from the past 7 days, skip talking-head vlogs, and generate 3 fresh 15s product videos for our botanical tea.') }),
        ]),
        el('div', { class: 'wf-chat-bubble is-ai' }, [
          el('span', { class: 'micro-upper', style: 'color:var(--violet-ink);', text: bi('MATRIX 营销助手执行结果', 'MATRIX AGENT OUTPUT') }),
          el('div', { class: 'wf-ai-chips' }, [
            el('div', { class: 'wf-ai-row' }, [el('span', { text: '#1135 Chroma Montage' }), el('strong', { class: 'sc-status-tag is-ok', text: bi('通过 · 生成 45s', 'PASS · 45s') })]),
            el('div', { class: 'wf-ai-row' }, [el('span', { text: '#1139 Loop Trend Cut' }), el('strong', { class: 'sc-status-tag is-ok', text: bi('通过 · 生成 15s', 'PASS · 15s') })]),
            el('div', { class: 'wf-ai-row' }, [el('span', { text: '#1134 Morning Vlog' }), el('strong', { class: 'sc-status-tag is-skip', text: bi('跳过 · 真人出镜', 'SKIP · VLOG') })]),
          ]),
        ]),
      ]);
    }

    if (tabId === 'schedule') {
      return el('div', { class: 'wf-stage-panel' }, [
        el('div', { class: 'wf-stage-head' }, [
          el('strong', { text: bi('按账号隔离入库 · 发布日历队列', 'Isolated Media Queue · Weekly Calendar') }),
          el('span', { class: 'sc-status-tag is-ok', text: bi('零混发校验通过', 'Zero Mix-up Verified') }),
        ]),
        el('div', { class: 'sc-list-stack' }, CONSOLE_UP_NEXT.slice(0, 4).map((slot) => (
          el('div', { class: 'sc-list-row' }, [
            el('div', { class: 'sc-list-main' }, [
              el('span', { class: 'num sc-code-id', text: `${slot.date} · ${slot.time} · ${slot.platform}` }),
              el('strong', { class: 'sc-list-title', text: bi(slot.titleZh, slot.titleEn) }),
              el('span', { class: 'sc-list-sub', text: slot.handle }),
            ]),
            el('span', { class: 'sc-status-tag is-ok', text: bi('定时直发', 'AUTO-POST') }),
          ])
        ))),
      ]);
    }

    // review tab
    const metrics = [
      { acct: '@diy.BraceletCrafts', views: '1.48M+', pct: 96, eng: '5.1%' },
      { acct: '@staysomewherebeautiful', views: '426K', pct: 74, eng: '5.3%' },
      { acct: '@dr.ethanpcoshormonehelp', views: '314K', pct: 62, eng: '4.8%' },
      { acct: '@daniel_techdaily', views: '149K', pct: 46, eng: '4.9%' },
    ];
    return el('div', { class: 'wf-stage-panel' }, [
      el('div', { class: 'wf-stage-head' }, [
        el('strong', { text: bi('分账号效果复盘与爆款模型识别', 'Per-Account Performance & Scale Signals') }),
        el('span', { class: 'sc-status-tag is-ok', text: bi('7 平台实时汇总', '7-Network Sync') }),
      ]),
      el('div', { class: 'wf-bars-stack' }, metrics.map((m) => (
        el('div', { class: 'wf-bar-item' }, [
          el('div', { class: 'wf-bar-meta' }, [
            el('strong', { text: m.acct }),
            el('span', { class: 'num', text: `${m.views} · ${m.eng}` }),
          ]),
          el('div', { class: 'wf-bar-track' }, [
            el('span', { class: 'wf-bar-fill', style: `width:${m.pct}%` }),
          ]),
        ])
      ))),
    ]);
  }

  function render() {
    root.innerHTML = '';
    const activeTab = WORKFLOW_TABS.find((t) => t.id === state.workflowTab) || WORKFLOW_TABS[0];

    // Part A: 4-Step Content Workflow Showcase
    const wfSection = el('div', { class: 'wf-block' }, [
      el('div', { class: 'wf-header' }, [
        el('p', { class: 'kicker', style: 'margin-bottom:var(--s-2);', text: bi('内容工作流 · CONTENT WORKFLOW', 'CONTENT WORKFLOW') }),
        el('h3', { class: 'wf-display-title', text: bi('从选模板、做视频，到发布和复盘', 'From Templates & Creation to Publishing & Review') }),
      ]),
      el('div', { class: 'wf-tabs', role: 'tablist' }, WORKFLOW_TABS.map((tab) => (
        el('button', {
          type: 'button',
          role: 'tab',
          'aria-selected': String(tab.id === state.workflowTab),
          class: `wf-tab${tab.id === state.workflowTab ? ' is-active' : ''}`,
          onClick: () => { state.workflowTab = tab.id; render(); },
        }, [
          el('span', { class: 'num wf-tab-num', text: tab.num }),
          el('span', { text: bi(tab.labelZh, tab.labelEn) }),
        ])
      ))),
      el('div', { class: 'wf-card' }, [
        el('div', { class: 'wf-card-copy' }, [
          el('h4', { class: 'wf-card-title', text: bi(activeTab.titleZh, activeTab.titleEn) }),
          el('p', { class: 'wf-card-desc', text: bi(activeTab.descZh, activeTab.descEn) }),
          el('button', {
            type: 'button',
            class: 'cta-primary',
            style: 'align-self:flex-start;',
            text: `${bi(activeTab.ctaZh, activeTab.ctaEn)} →`,
            onClick: () => {
              if (activeTab.id === 'template') {
                openReelModal(FINISHED_REELS[0]);
              } else {
                consultModal.open('team', `${bi('工作流演示需求：', 'Workflow walkthrough: ')}${bi(activeTab.labelZh, activeTab.labelEn)}`);
              }
            },
          }),
        ]),
        el('div', { class: 'wf-card-visual' }, [renderWorkflowVisual(activeTab.id)]),
      ]),
    ]);
    root.appendChild(wfSection);

    // Part B: Finished Video Showcase ("看看这套流程做出的成片")
    const reelFilters = [
      ['all', bi('全部', 'All')],
      ['people', bi('人物', 'People')],
      ['spaces', bi('空间', 'Spaces')],
      ['creative', bi('创意', 'Creative')],
    ];
    const visibleReels = state.reelFilter === 'all'
      ? FINISHED_REELS
      : FINISHED_REELS.filter((r) => r.cat === state.reelFilter);

    const reelsSection = el('div', { class: 'reel-block' }, [
      el('div', { class: 'reel-header' }, [
        el('h3', { class: 'wf-display-title', text: bi('看看这套流程做出的成片', 'Watch Finished Cuts Built with This Workflow') }),
        el('p', { class: 'reel-sub', text: bi('从人物故事到空间漫游，选一条看看模板如何变成具体的镜头。', 'From character stories to sunlit room tours—pick a cut to inspect how templates become real shots.') }),
        el('button', {
          type: 'button',
          class: 'reel-demo-link',
          text: bi('▷ 观看制作演示', '▷ Watch Production Walkthrough'),
          onClick: () => openReelModal(visibleReels[0] || FINISHED_REELS[0]),
        }),
        el('div', { class: 'seg-group reel-filter-row', role: 'group', 'aria-label': bi('成片分类筛选', 'Filter finished cuts') }, reelFilters.map(([key, lbl]) => (
          el('button', {
            type: 'button',
            class: 'seg-btn',
            'aria-pressed': String(state.reelFilter === key),
            text: lbl,
            onClick: () => { state.reelFilter = key; render(); },
          })
        ))),
      ]),
      el('div', { class: 'reel-grid' }, visibleReels.map((reel) => (
        el('article', {
          class: 'reel-card',
          tabindex: '0',
          role: 'button',
          'aria-label': `${bi(reel.titleZh, reel.titleEn)} — ${bi(reel.descZh, reel.descEn)}`,
          onClick: () => openReelModal(reel),
          onKeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openReelModal(reel); } },
        }, [
          el('div', { class: 'reel-thumb' }, [
            el('img', { src: reel.img, alt: bi(reel.titleZh, reel.titleEn), loading: 'lazy' }),
            el('span', { class: 'reel-dur num', text: reel.dur }),
            el('span', { class: 'reel-play-btn', 'aria-hidden': 'true', text: '▶' }),
          ]),
          el('div', { class: 'reel-body' }, [
            el('span', { class: 'micro-upper reel-cat', text: bi(reel.catZh, reel.catEn) }),
            el('h4', { class: 'reel-title', text: bi(reel.titleZh, reel.titleEn) }),
            el('p', { class: 'reel-desc', text: bi(reel.descZh, reel.descEn) }),
          ]),
        ])
      ))),
    ]);
    root.appendChild(reelsSection);
  }

  render();
  onLangChange(render);
}
