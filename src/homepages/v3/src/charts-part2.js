import { getData } from './data.js';
import { getLang, onLangChange, t } from './i18n.js';
import { REDUCED_MOTION, el, fmt, renderFigureCaption, scaleLinear, svg } from './ui.js';
import { renderRotatedBars } from './charts-part1.js';

function formatReach(wanVal, compact = false) {
  if (getLang() === 'en') {
    if (wanVal === 0) return '0';
    if (wanVal >= 100) {
      const m = wanVal / 100;
      const dec = m >= 10 ? (Number.isInteger(m) ? 0 : 1) : (Number.isInteger(m) ? 0 : 2);
      return `${fmt(m, compact ? Math.min(dec, 1) : dec)}M`;
    }
    return `${fmt(wanVal * 10)}K`;
  }
  return compact ? `${fmt(wanVal)}` : `${fmt(wanVal)}万`;
}

/* §06 Sticky Scrollytelling Stacked Columns (8-Week Growth) */
export function renderColumns(tt) {
  const host = document.getElementById('chart06');
  const legendHost = document.getElementById('volumeLegend');
  const weeks = getData().growthVolume.weeks;

  const activeKeys = new Set(getData().growthVolume.series.map((s) => s.key));
  let mode = 'abs';
  let stepHighlight = 0;
  let revealed = REDUCED_MOTION;

  function buildLegend() {
    legendHost.innerHTML = '';
    getData().growthVolume.series.forEach((s) => {
      const chip = el('button', {
        type: 'button',
        class: 'legend-chip',
        'aria-pressed': String(activeKeys.has(s.key)),
        'data-series': s.key
      }, [
        el('span', { class: 'legend-swatch', style: `background:${s.color};` }),
        el('span', { text: s.label })
      ]);
      chip.addEventListener('click', () => {
        if (activeKeys.has(s.key) && activeKeys.size === 1) return;
        if (activeKeys.has(s.key)) activeKeys.delete(s.key);
        else activeKeys.add(s.key);
        chip.setAttribute('aria-pressed', String(activeKeys.has(s.key)));
        layout();
        capApi.refreshTable();
      });
      legendHost.appendChild(chip);
    });
  }

  const svgEl = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'volTitle volDesc'
  });
  const titleEl = svg('title', { id: 'volTitle' });
  const descEl = svg('desc', { id: 'volDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const defs = svg('defs');
  getData().growthVolume.series.forEach((s) => {
    const pat = svg('pattern', {
      id: `hatch-vol-${s.key}`, width: 6, height: 6,
      patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)'
    });
    pat.appendChild(svg('rect', { width: 6, height: 6, fill: 'var(--paper)' }));
    pat.appendChild(svg('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: s.color, 'stroke-width': 2 }));
    defs.appendChild(pat);
  });
  const patNeut = svg('pattern', {
    id: 'hatch-vol-neutral', width: 6, height: 6,
    patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)'
  });
  patNeut.appendChild(svg('rect', { width: 6, height: 6, fill: 'var(--paper)' }));
  patNeut.appendChild(svg('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: 'var(--neutral-data)', 'stroke-width': 2 }));
  defs.appendChild(patNeut);
  svgEl.appendChild(defs);

  const gridG = svg('g');
  const colsG = svg('g');
  const crosshair = svg('line', {
    y1: 24, y2: 316, stroke: 'var(--ink)', 'stroke-width': 1, 'stroke-dasharray': '3 3',
    style: 'opacity:0;pointer-events:none;'
  });
  svgEl.appendChild(gridG);
  svgEl.appendChild(colsG);
  svgEl.appendChild(crosshair);
  host.innerHTML = '';
  host.appendChild(svgEl);

  const capApi = renderFigureCaption('cap06', () => {
    const en = getLang() === 'en';
    const series = getData().growthVolume.series;
    return {
      fig: 'FIG. 06',
      caption: en
        ? 'Eight-week multi-platform organic reach ramp (stacked columns); toggle channels or switch between absolute reach and channel share. Hatched W8e marks forecast.'
        : '八周多平台自然曝光放量堆叠柱状图（单位：万次）；支持切换渠道图例、绝对值/占比视图，斜线标注 W8 预测区间。',
      cols: en
        ? [
            { label: 'Week', num: false },
            ...series.map((s) => ({ label: s.label, num: true })),
            { label: 'Total', num: true }
          ]
        : [
            { label: '周期', num: false },
            ...series.map((s) => ({ label: `${s.label} (万)`, num: true })),
            { label: '合计 (万)', num: true }
          ],
      getRows: () => weeks.map((wk) => {
        const sum = series.filter((s) => activeKeys.has(s.key)).reduce((a, s) => a + wk[s.key], 0);
        return [
          wk.week,
          ...series.map((s) => (activeKeys.has(s.key) ? (en ? formatReach(wk[s.key]) : fmt(wk[s.key])) : '—')),
          en ? formatReach(sum) : fmt(sum)
        ];
      })
    };
  });

  function isSeriesHighlighted(key) {
    if (stepHighlight === 0) return key === 'x' || key === 'community';
    if (stepHighlight === 1) return key === 'tiktok';
    return true;
  }

  let colHits = [];

  function layout() {
    const en = getLang() === 'en';
    const series = getData().growthVolume.series;
    titleEl.textContent = en ? 'Eight-week Compounding Organic Reach Columns' : '矩阵八周复合自然曝光放量堆叠柱状图';
    descEl.textContent = en
      ? 'Scrollytelling stacked columns tracking organic reach from 920K in Week 1 to a projected 23.9M in Week 8.'
      : '随滚动叙事切换高亮的堆叠柱状图，展示自然曝光从 W1 的 92 万爬升至 W8e 预计 2,390 万。';

    const w = Math.max(280, host.clientWidth || 540);
    const h = 420;
    const padL = 54;
    const padR = w < 400 ? 18 : 12;
    const padT = 34;
    const padB = 44;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    gridG.innerHTML = '';
    colsG.innerHTML = '';
    colHits = [];
    crosshair.setAttribute('y1', padT);
    crosshair.setAttribute('y2', padT + plotH);

    const maxVal = mode === 'share' ? 100 : Math.max(200, ...weeks.map((wk) =>
      series.filter((s) => activeKeys.has(s.key)).reduce((a, s) => a + wk[s.key], 0)
    ));
    const yMax = mode === 'share' ? 100 : Math.ceil(maxVal / 500) * 500 || 500;
    const yScale = scaleLinear(0, yMax, padT + plotH, padT);

    const ticks = mode === 'share' ? [0, 25, 50, 75, 100] : [0, 500, 1000, 1500, 2000, 2500].filter((tk) => tk <= yMax + 100);
    ticks.forEach((tk) => {
      const y = yScale(tk);
      gridG.appendChild(svg('line', {
        x1: padL, y1: y, x2: w - padR, y2: y,
        stroke: tk === 0 ? 'var(--ink)' : 'var(--rule)',
        'stroke-width': tk === 0 ? 1.5 : 1
      }));
      gridG.appendChild(svg('text', {
        x: padL - 8, y: y + 4, 'text-anchor': 'end', class: 'svg-micro',
        text: mode === 'share' ? `${tk}%` : formatReach(tk)
      }));
    });

    const slotW = plotW / weeks.length;
    const barW = Math.max(18, Math.min(46, slotW * 0.68));
    const compact = slotW < 42;

    weeks.forEach((wk, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const x = cx - barW / 2;
      const activeSum = series.filter((s) => activeKeys.has(s.key)).reduce((a, s) => a + wk[s.key], 0);
      const colGroup = svg('g', {
        style: `transform-origin:${cx}px ${padT + plotH}px;transform:scaleY(${revealed ? 1 : 0});transition:transform var(--d-3) var(--ease-out);transition-delay:${REDUCED_MOTION ? 0 : idx * 45}ms;`
      });

      let acc = 0;
      series.forEach((s) => {
        if (!activeKeys.has(s.key)) return;
        const raw = wk[s.key];
        if (raw <= 0) return;
        const val = mode === 'share' ? (activeSum > 0 ? (raw / activeSum) * 100 : 0) : raw;
        const yTop = yScale(acc + val);
        const yBot = yScale(acc);
        const segH = Math.max(0, yBot - yTop);
        const hi = isSeriesHighlighted(s.key);
        const fill = wk.est
          ? (hi ? `url(#hatch-vol-${s.key})` : 'url(#hatch-vol-neutral)')
          : (hi ? s.color : 'var(--neutral-data)');
        colGroup.appendChild(svg('rect', {
          x, y: yTop, width: barW, height: segH,
          fill,
          stroke: wk.est ? (hi ? s.color : 'var(--neutral-data)') : 'none',
          'stroke-width': wk.est ? 1 : 0
        }));
        acc += val;
      });
      colsG.appendChild(colGroup);

      const topY = yScale(mode === 'share' ? 100 : activeSum);
      colsG.appendChild(svg('text', {
        x: cx, y: topY - 7, 'text-anchor': 'middle', class: 'svg-label',
        style: `font-size:${compact ? 10 : 11}px;`,
        text: mode === 'share' ? '100%' : formatReach(activeSum, true)
      }));

      colsG.appendChild(svg('text', {
        x: cx, y: padT + plotH + 18, 'text-anchor': 'middle', class: 'svg-micro',
        text: wk.week
      }));
      if (wk.est) {
        colsG.appendChild(svg('text', {
          x: cx, y: padT + plotH + 32, 'text-anchor': 'middle', class: 'svg-micro',
          style: 'fill:var(--violet-ink);', text: t('forecastLabel')
        }));
      }

      const prevWk = idx > 0 ? weeks[idx - 1] : null;
      const prevSum = prevWk ? series.filter((s) => activeKeys.has(s.key)).reduce((a, s) => a + prevWk[s.key], 0) : 0;
      const wow = prevSum > 0 ? ((activeSum - prevSum) / prevSum) * 100 : null;
      const hit = svg('rect', {
        x: padL + slotW * idx, y: padT, width: slotW, height: plotH,
        fill: 'transparent', tabindex: 0, role: 'img',
        'aria-label': en ? `${wk.week}: ${formatReach(activeSum)} organic views` : `${wk.week}：累计自然曝光 ${fmt(activeSum)} 万次`,
        style: 'cursor:pointer;'
      });
      const info = en
        ? {
            cat: `${wk.week}${wk.est ? ' (Forecast)' : ''}${wow !== null ? ` · WoW +${fmt(wow, 1)}%` : ''}`,
            val: `${formatReach(activeSum)} views`,
            sub: series.filter((s) => activeKeys.has(s.key)).map((s) => `${s.label} ${formatReach(wk[s.key])}`).join(' | ')
          }
        : {
            cat: `${wk.week}${wk.est ? '（放量预测）' : ''}${wow !== null ? ` · 环比 +${fmt(wow, 1)}%` : ''}`,
            val: `${fmt(activeSum)} 万次曝光`,
            sub: series.filter((s) => activeKeys.has(s.key)).map((s) => `${s.label} ${wk[s.key]}万`).join(' | ')
          };
      hit.addEventListener('pointerenter', (e) => { crosshair.setAttribute('x1', cx); crosshair.setAttribute('x2', cx); crosshair.style.opacity = '1'; tt.show(hit, info, e); });
      hit.addEventListener('pointermove', (e) => tt.show(hit, info, e));
      hit.addEventListener('pointerleave', () => { crosshair.style.opacity = '0'; tt.hide(); });
      hit.addEventListener('focus', () => { crosshair.setAttribute('x1', cx); crosshair.setAttribute('x2', cx); crosshair.style.opacity = '1'; tt.show(hit, info); });
      hit.addEventListener('blur', () => { crosshair.style.opacity = '0'; tt.hide(); });
      hit.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); colHits[(idx + 1) % colHits.length].focus(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); colHits[(idx - 1 + colHits.length) % colHits.length].focus(); }
      });
      colsG.appendChild(hit);
      colHits.push(hit);
    });
  }

  document.querySelectorAll('[data-vol-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.getAttribute('data-vol-mode');
      document.querySelectorAll('[data-vol-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      layout();
    });
  });

  const stepBtns = Array.from(document.querySelectorAll('.scrolly-step'));
  const mobileTabs = Array.from(document.querySelectorAll('[data-step-tab]'));
  const phaseStrip = document.getElementById('volPhaseStrip');

  function renderPhaseStrip() {
    if (!phaseStrip) return;
    const en = getLang() === 'en';
    const phases = en
      ? [
          {
            k1: 'W1–W2 Reach', v1: '920K → 1.81M', c1: 'Initial warm-up baseline',
            k2: 'Lead Channel', v2: 'X + Community', c2: 'Browse / search / follow trust',
            k3: 'Scale Factor', v3: '1.97×', c3: 'Week-over-week validation lift'
          },
          {
            k1: 'W3–W5 Reach', v1: '3.48M → 9.28M', c1: 'Vertical persona breakout',
            k2: 'Lead Channel', v2: 'TikTok Matrix', c2: 'Structured viral hooks replicated',
            k3: 'Scale Factor', v3: '10.1×', c3: 'Compounding vs. Week 1'
          },
          {
            k1: 'W6–W8e Reach', v1: '13.3M → 23.9M', c1: 'Full-network expansion forecast',
            k2: 'Lead Channel', v2: 'All 7 Networks', c2: 'TK + IG + YT + X + Community',
            k3: 'Scale Factor', v3: '26.0×', c3: '8-week compounding multiplier'
          }
        ]
      : [
          {
            k1: 'W1–W2 区间曝光', v1: '92万 → 181万', c1: '新号冷启与权重沉淀基线',
            k2: '核心发力渠道', v2: 'X + 社区暖号', c2: '浏览 / 搜索 / 关注自然养权',
            k3: '放量倍数', v3: '1.97×', c3: '冷启期首周验证增速'
          },
          {
            k1: 'W3–W5 区间曝光', v1: '348万 → 928万', c1: '垂直人设号批量接管主增长',
            k2: '核心发力渠道', v2: 'TikTok 短视频', c2: '爆款结构复刻与数字人口播',
            k3: '放量倍数', v3: '10.1×', c3: '较首周自然曝光跃升倍数'
          },
          {
            k1: 'W6–W8e 区间曝光', v1: '1,330万 → 2,390万', c1: '七平台复利协同与扩号预测',
            k2: '核心发力渠道', v2: '全渠道协同', c2: 'TK + IG + YT + X + 社区联动',
            k3: '放量倍数', v3: '26.0×', c3: '八周复合自然流量放大倍数'
          }
        ];
    const p = phases[stepHighlight] || phases[0];
    phaseStrip.innerHTML = '';
    [
      [p.k1, p.v1, p.c1, true],
      [p.k2, p.v2, p.c2, false],
      [p.k3, p.v3, p.c3, true]
    ].forEach(([k, v, c, accent]) => {
      phaseStrip.appendChild(el('div', { class: 'scrolly-phase-cell' }, [
        el('span', { class: 'micro-upper', text: k }),
        el('strong', { class: `scrolly-phase-val num${accent ? ' scrolly-phase-val--accent' : ''}`, text: v }),
        el('span', { class: 'scrolly-phase-cap', text: c })
      ]));
    });
  }

  let manualLockedUntil = 0;

  function setStep(idx, fromUser = false) {
    if (fromUser) manualLockedUntil = Date.now() + 2500;
    stepHighlight = idx;
    stepBtns.forEach((b, i) => { b.classList.toggle('is-active', i === idx); b.setAttribute('aria-pressed', String(i === idx)); });
    mobileTabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
    renderPhaseStrip();
    layout();
  }

  stepBtns.forEach((b, i) => {
    b.addEventListener('click', () => setStep(i, true));
  });
  mobileTabs.forEach((b, i) => b.addEventListener('click', () => setStep(i, true)));

  const sec06 = document.getElementById('s06');
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!sec06 || window.innerWidth < 768 || Date.now() < manualLockedUntil || scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      const rect = sec06.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top < vh * 0.65 && rect.bottom > vh * 0.25) {
        const progress = Math.max(0, Math.min(1, (vh * 0.45 - rect.top) / Math.max(1, rect.height * 0.55)));
        const nextIdx = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
        if (nextIdx !== stepHighlight) setStep(nextIdx, false);
      }
    });
  }, { passive: true });

  buildLegend();
  renderPhaseStrip();
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(host);
  onLangChange(() => {
    buildLegend();
    renderPhaseStrip();
    layout();
    capApi.refreshLang();
  });
  layout();

  return { reveal: () => { revealed = true; layout(); } };
}

/* §07 Interactive 10×5 Scenario × Platform Fit Heatmap */
export function renderHeatmap(tt) {
  const host = document.getElementById('chart07');
  const slider = document.getElementById('hmThreshold');
  const threshValEl = document.getElementById('hmThresholdVal');
  const liveCount = document.getElementById('hmLiveCount');

  let sortCol = null;
  let sortDir = 'desc';
  let threshold = 0;

  function binStyle(v) {
    if (v >= 90) return { bg: 'var(--violet-600)', fg: 'var(--white)' };
    if (v >= 80) return { bg: 'var(--violet-500)', fg: 'var(--white)' };
    if (v >= 70) return { bg: 'var(--violet-400)', fg: 'var(--ink)' };
    if (v >= 55) return { bg: 'var(--violet-300)', fg: 'var(--ink)' };
    if (v >= 40) return { bg: 'var(--violet-200)', fg: 'var(--ink)' };
    return { bg: 'var(--violet-100)', fg: 'var(--ink)' };
  }

  function getRows() {
    const rows = [...getData().scenarioHeatmap.rows];
    if (sortCol !== null) {
      rows.sort((a, b) => (sortDir === 'desc' ? b.vals[sortCol] - a.vals[sortCol] : a.vals[sortCol] - b.vals[sortCol]));
    }
    return rows;
  }

  const capApi = renderFigureCaption('cap07', () => {
    const en = getLang() === 'en';
    const hm = getData().scenarioHeatmap;
    return {
      fig: 'FIG. 07',
      caption: en
        ? '10×5 playbook-to-platform fit heatmap (0–100 scale); click any column header to sort or drag the threshold slider.'
        : '10 类典型社媒矩阵业务在各大海外平台的实战适配度热力图（满分 100）；点击表头排序或拖动阈值滑块过滤。',
      cols: [{ label: en ? 'Playbook / Matrix Capability' : '业务场景与自动化能力', num: false }, ...hm.cols.map((c) => ({ label: c, num: true }))],
      getRows: () => getRows().map((r) => [r.sector, ...r.vals.map((v) => `${v} ${t('ptsUnit')}`)])
    };
  });

  function draw() {
    const en = getLang() === 'en';
    const rows = getRows();
    const cols = getData().scenarioHeatmap.cols;
    const scrollWrap = el('div', { class: 'heatmap-scroll' });
    const table = el('table', { class: 'heatmap-table', role: 'grid', 'aria-label': en ? 'Scenario and platform fit heatmap' : '行业场景与平台适配热力矩阵' });

    const thead = el('thead', {}, el('tr', {}, [
      el('th', { class: 'hm-sector-col', scope: 'col', text: en ? 'Playbook / Matrix Capability' : '典型业务场景 / Matrix 能力' }),
      ...cols.map((c, cIdx) => {
        const sorted = sortCol === cIdx;
        const ariaSort = sorted ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none';
        const btn = el('button', {
          type: 'button', class: 'sort-btn',
          html: `${c} <span aria-hidden="true">${sorted ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>`
        });
        btn.addEventListener('click', () => {
          if (sortCol === cIdx) sortDir = sortDir === 'desc' ? 'asc' : 'desc';
          else { sortCol = cIdx; sortDir = 'desc'; }
          draw();
          capApi.refreshTable();
        });
        return el('th', { scope: 'col', 'aria-sort': ariaSort, class: cIdx === 4 ? 'hm-global-col' : '' }, btn);
      })
    ]));

    const cellMatrix = [];
    const tbody = el('tbody', {}, rows.map((r, rIdx) => {
      const rowBtns = [];
      const tr = el('tr', {}, [
        el('th', { scope: 'row', class: 'hm-row-label', text: r.sector }),
        ...r.vals.map((v, cIdx) => {
          const st = binStyle(v);
          const diff = v - r.vals[4];
          const isAvg = cIdx === 4;
          const btn = el('button', {
            type: 'button',
            class: `hm-cell-btn${v < threshold ? ' is-below' : ''}`,
            style: `background:${st.bg};color:${st.fg};`,
            tabindex: rIdx === 0 && cIdx === 0 ? '0' : '-1',
            'aria-label': en ? `${r.sector}, ${cols[cIdx]} fit score ${v}` : `${r.sector}，${cols[cIdx]} 适配度 ${v} 分`,
            text: `${v}`
          });
          const info = en
            ? {
                cat: `${cols[cIdx]} · ${r.sector}`,
                val: `${v} pts`,
                sub: isAvg ? 'Weighted multi-network composite score' : `${diff >= 0 ? '+' : '−'}${Math.abs(diff)} pts vs. composite`
              }
            : {
                cat: `${cols[cIdx]} · ${r.sector}`,
                val: `${v} 分`,
                sub: isAvg ? '多平台加权综合推荐指数' : `较综合推荐 ${diff >= 0 ? '+' : '−'}${Math.abs(diff)} 分`
              };
          btn.addEventListener('pointerenter', (e) => { highlightCrosshair(rIdx, cIdx); tt.show(btn, info, e); });
          btn.addEventListener('pointermove', (e) => tt.show(btn, info, e));
          btn.addEventListener('pointerleave', () => { clearCrosshair(); tt.hide(); });
          btn.addEventListener('focus', () => { highlightCrosshair(rIdx, cIdx); tt.show(btn, info); });
          btn.addEventListener('blur', () => { clearCrosshair(); tt.hide(); });
          btn.addEventListener('keydown', (e) => {
            let nr = rIdx;
            let nc = cIdx;
            if (e.key === 'ArrowRight') nc = Math.min(cols.length - 1, cIdx + 1);
            else if (e.key === 'ArrowLeft') nc = Math.max(0, cIdx - 1);
            else if (e.key === 'ArrowDown') nr = Math.min(rows.length - 1, rIdx + 1);
            else if (e.key === 'ArrowUp') nr = Math.max(0, rIdx - 1);
            else return;
            e.preventDefault();
            btn.setAttribute('tabindex', '-1');
            const nextBtn = cellMatrix[nr][nc];
            nextBtn.setAttribute('tabindex', '0');
            nextBtn.focus();
          });
          rowBtns.push(btn);
          return el('td', { class: isAvg ? 'hm-global-col' : '' }, btn);
        })
      ]);
      cellMatrix.push(rowBtns);
      return tr;
    }));

    function highlightCrosshair(tr, tc) {
      cellMatrix.forEach((row, rIdx) => row.forEach((b, cIdx) => b.classList.toggle('is-dim', rIdx !== tr && cIdx !== tc)));
    }
    function clearCrosshair() {
      cellMatrix.forEach((row) => row.forEach((b) => b.classList.remove('is-dim')));
    }

    table.appendChild(thead);
    table.appendChild(tbody);
    scrollWrap.appendChild(table);
    host.innerHTML = '';
    host.appendChild(scrollWrap);
    host.appendChild(el('p', { class: 'mono-meta hm-mobile-cue', text: t('hmMobileCue') }));
    updateThresholdCount();
  }

  function updateThresholdCount() {
    let count = 0;
    const btns = host.querySelectorAll('.hm-cell-btn');
    btns.forEach((b) => {
      const pass = parseInt(b.textContent, 10) >= threshold;
      b.classList.toggle('is-below', !pass);
      if (pass) count++;
    });
    const fn = t('hmHighlighted');
    liveCount.textContent = typeof fn === 'function' ? fn(count, btns.length) : `${count} / ${btns.length}`;
  }

  slider.addEventListener('input', () => {
    threshold = parseInt(slider.value, 10);
    threshValEl.textContent = String(threshold);
    updateThresholdCount();
  });

  draw();
  onLangChange(() => {
    draw();
    capApi.refreshLang();
  });
}

/* §08A 10×10 Safety Isolation Waffle + Rotated Giant Stat */
export function renderWaffle(tt) {
  const host = document.getElementById('chart08a');
  const statHost = document.getElementById('waffleRotStat');
  let segmentKey = 'all';
  let statControl = null;

  function renderStat(val) {
    const newStr = String(val);
    if (!statControl) {
      const anchor = el('div', { class: 'rot-num-anchor' });
      const numText = el('span', { class: 'rot-num-text is-active', text: newStr });
      anchor.appendChild(numText);
      statHost.innerHTML = '';
      statHost.appendChild(anchor);
      statControl = { anchor, numText };
    } else {
      if (statControl.numText.textContent === newStr) return;
      if (REDUCED_MOTION) { statControl.numText.textContent = newStr; return; }
      const oldEl = statControl.numText;
      oldEl.classList.remove('is-active');
      oldEl.classList.add('is-exiting');
      const fresh = el('span', { class: 'rot-num-text is-entering', text: newStr });
      statControl.anchor.appendChild(fresh);
      void fresh.offsetWidth;
      fresh.classList.remove('is-entering');
      fresh.classList.add('is-active');
      statControl.numText = fresh;
      window.setTimeout(() => { if (oldEl.parentNode === statControl.anchor) oldEl.remove(); }, 620);
    }
  }

  const svgEl = svg('svg', {
    style: 'width:100%;max-width:256px;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'waffleTitle waffleDesc'
  });
  const titleEl = svg('title', { id: 'waffleTitle' });
  const descEl = svg('desc', { id: 'waffleDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const defs = svg('defs');
  const pat = svg('pattern', { id: 'waffle-hatch', width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
  pat.appendChild(svg('rect', { width: 5, height: 5, fill: 'var(--paper)' }));
  pat.appendChild(svg('line', { x1: 0, y1: 0, x2: 0, y2: 5, stroke: 'var(--violet)', 'stroke-width': 2 }));
  defs.appendChild(pat);
  svgEl.appendChild(defs);

  const cellsG = svg('g');
  const hitG = svg('g');
  svgEl.appendChild(cellsG);
  svgEl.appendChild(hitG);
  const legendDiv = el('div', { class: 'hm-ramp' });
  host.innerHTML = '';
  host.appendChild(svgEl);
  host.appendChild(legendDiv);

  const cellSize = 20;
  const gap = 4;
  const step = cellSize + gap;
  const gridSize = 10 * step - gap;
  svgEl.setAttribute('viewBox', `0 0 ${gridSize} ${gridSize}`);

  const cells = [];
  for (let c = 0; c < 10; c++) {
    for (let r = 0; r < 10; r++) {
      const rect = svg('rect', {
        x: c * step, y: (9 - r) * step, width: cellSize, height: cellSize,
        fill: 'none', stroke: 'var(--ink-3)', 'stroke-width': 1,
        style: 'transition:fill 120ms linear, stroke 120ms linear;'
      });
      cellsG.appendChild(rect);
      cells.push(rect);
    }
  }

  const capApi = renderFigureCaption('cap08a', () => {
    const en = getLang() === 'en';
    const sw = getData().safetyWaffle;
    return {
      fig: 'FIG. 08A',
      caption: en
        ? '10×10 account safety & isolation waffle: share per 100 managed accounts running in isolated hardware/fingerprint environments vs. guarded queues.'
        : '10×10 账号安全隔离华夫饼图：展示每 100 个矩阵账号的硬件/环境隔离与自动风控状态。',
      cols: en
        ? [
            { label: 'Fleet Tier', num: false },
            { label: 'Isolated (%)', num: true },
            { label: 'Risk-Guarded (%)', num: true },
            { label: 'Cold-Start (%)', num: true }
          ]
        : [
            { label: '矩阵方案规模', num: false },
            { label: '实体/独立隔离 (%)', num: true },
            { label: '风控巡检托管 (%)', num: true },
            { label: '待冷启队列 (%)', num: true }
          ],
      rows: Object.values(sw).map((v) => [v.name, `${v.isolated} %`, `${v.guarded} %`, `${v.queued} %`])
    };
  });

  function applySegment(animateSeq = false) {
    const en = getLang() === 'en';
    const d = getData().safetyWaffle[segmentKey];
    titleEl.textContent = en ? '10×10 Account Isolation Coverage Waffle' : '10×10 账号安全隔离覆盖华夫饼图';
    descEl.textContent = en
      ? 'Shows isolated hardware/fingerprint environments, risk-guarded queues, and cold-start seats per 100 accounts.'
      : '展示每 100 个托管账号中，实体/独立隔离、风控巡检保护与常规排期队列的占比。';

    renderStat(d.isolated);

    cells.forEach((rect, idx) => {
      const delay = animateSeq && !REDUCED_MOTION ? idx * 6 : 0;
      const run = () => {
        if (idx < d.isolated) {
          rect.setAttribute('fill', 'var(--violet)');
          rect.setAttribute('stroke', 'var(--violet)');
        } else if (idx < d.isolated + d.guarded) {
          rect.setAttribute('fill', 'url(#waffle-hatch)');
          rect.setAttribute('stroke', 'var(--violet)');
        } else {
          rect.setAttribute('fill', 'var(--paper)');
          rect.setAttribute('stroke', 'var(--ink-3)');
        }
      };
      if (delay > 0) window.setTimeout(run, delay);
      else run();
    });

    hitG.innerHTML = '';
    const summaryHit = svg('rect', {
      x: 0, y: 0, width: gridSize, height: gridSize, fill: 'transparent',
      tabindex: 0, role: 'img', style: 'cursor:pointer;',
      'aria-label': en
        ? `${d.name}: ${d.isolated} isolated, ${d.guarded} risk-guarded, ${d.queued} cold-start per 100 accounts`
        : `${d.name}：每百个账号中 ${d.isolated} 个独立隔离，${d.guarded} 个风控保护，${d.queued} 个队列待启`
    });
    const info = en
      ? { cat: `${d.name} · Isolation Mix`, val: `${d.isolated} / 100 Isolated`, sub: `${d.guarded} risk-guarded · ${d.queued} cold-start` }
      : { cat: `${d.name} · 安全隔离构成`, val: `${d.isolated} / 100 独立隔离`, sub: `${d.guarded} 实时风控巡检 · ${d.queued} 待冷启队列` };
    summaryHit.addEventListener('pointerenter', (e) => tt.show(summaryHit, info, e));
    summaryHit.addEventListener('pointermove', (e) => tt.show(summaryHit, info, e));
    summaryHit.addEventListener('pointerleave', tt.hide);
    summaryHit.addEventListener('focus', () => tt.show(summaryHit, info));
    summaryHit.addEventListener('blur', tt.hide);
    hitG.appendChild(summaryHit);

    const cats = [
      { label: t('waffleCatSolid'), val: d.isolated, type: 'solid' },
      { label: t('waffleCatHatch'), val: d.guarded, type: 'hatch' },
      { label: t('waffleCatHollow'), val: d.queued, type: 'hollow' }
    ];
    legendDiv.innerHTML = '';
    cats.forEach((c) => {
      let box;
      if (c.type === 'hatch') {
        box = svg('svg', { width: 12, height: 12, viewBox: '0 0 12 12', 'aria-hidden': 'true' }, [
          svg('rect', { x: 0.5, y: 0.5, width: 11, height: 11, fill: 'var(--paper)', stroke: 'var(--violet)', 'stroke-width': 1 }),
          svg('line', { x1: 0, y1: 6, x2: 6, y2: 0, stroke: 'var(--violet)', 'stroke-width': 1.5 }),
          svg('line', { x1: 0, y1: 12, x2: 12, y2: 0, stroke: 'var(--violet)', 'stroke-width': 1.5 }),
          svg('line', { x1: 6, y1: 12, x2: 12, y2: 6, stroke: 'var(--violet)', 'stroke-width': 1.5 })
        ]);
      } else {
        box = el('span', {
          class: 'hm-ramp-box',
          style: c.type === 'solid'
            ? 'background:var(--violet);border:1px solid var(--violet);width:12px;height:12px;'
            : 'background:var(--paper);border:1px solid var(--ink-3);width:12px;height:12px;'
        });
      }
      legendDiv.appendChild(el('span', { class: 'hm-ramp-item' }, [box, document.createTextNode(`${c.label} ${c.val}`)]));
    });
  }

  document.querySelectorAll('[data-waffle-seg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      segmentKey = btn.getAttribute('data-waffle-seg');
      document.querySelectorAll('[data-waffle-seg]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applySegment(true);
      capApi.refreshTable();
    });
  });

  applySegment(false);
  onLangChange(() => {
    applySegment(false);
    capApi.refreshLang();
  });
}

/* §08B Diverging 5-Point Likert Client Feedback */
export function renderLikert(tt) {
  const host = document.getElementById('chart08b');
  let sortMode = 'original';
  let revealed = REDUCED_MOTION;

  const colors = ['var(--vermilion)', 'var(--vermilion-tint)', 'var(--neutral-data)', 'var(--violet-tint)', 'var(--violet)'];

  const svgEl = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'likertTitle likertDesc'
  });
  const titleEl = svg('title', { id: 'likertTitle' });
  const descEl = svg('desc', { id: 'likertDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const rowsG = svg('g');
  svgEl.appendChild(rowsG);
  const legendDiv = el('div', { class: 'hm-ramp', style: 'margin-top:0;margin-bottom:var(--s-3);' });
  host.innerHTML = '';
  host.appendChild(legendDiv);
  host.appendChild(svgEl);

  function getCats() {
    const labels = t('likertCats');
    return colors.map((color, i) => ({ label: labels[i], color }));
  }

  function buildLegend() {
    legendDiv.innerHTML = '';
    getCats().forEach((c) => {
      legendDiv.appendChild(el('span', { class: 'hm-ramp-item' }, [
        el('span', { class: 'hm-ramp-box', style: `background:${c.color};` }),
        document.createTextNode(c.label)
      ]));
    });
  }

  function getSorted() {
    const list = [...getData().clientLikert];
    if (sortMode === 'agree') list.sort((a, b) => (b.vals[3] + b.vals[4]) - (a.vals[3] + a.vals[4]));
    return list;
  }

  const capApi = renderFigureCaption('cap08b', () => {
    const en = getLang() === 'en';
    const labels = t('likertCats');
    return {
      fig: 'FIG. 08B',
      caption: en
        ? 'Five-point Likert evaluation from deployed teams after 30 days (diverging around the neutral midpoint).'
        : '合作团队运行 30 天后的五点量表评估分布（围绕中立中轴发散对比）。',
      cols: [
        { label: en ? 'Statement' : '评估陈述', num: false },
        ...labels.map((l) => ({ label: l, num: true }))
      ],
      getRows: () => getSorted().map((d) => [d.text, ...d.vals.map((v) => `${v} %`)])
    };
  });

  function layout() {
    const en = getLang() === 'en';
    const cats = getCats();
    titleEl.textContent = en ? '30-Day Post-Launch Client Evaluation Likert Chart' : '客户上线 30 天体验评估李克特发散图';
    descEl.textContent = en
      ? 'Five-point diverging Likert bars centered on neutral measuring client confidence across original video creation, asset isolation, and live diagnostics.'
      : '以中立项中心对齐的五点李克特条形图，呈现客户对原创结构成片、素材隔离与实时巡检的认可度。';

    const w = Math.max(280, host.clientWidth || 540);
    const isCompact = w < 440;
    const topPad = 8;
    const sidePad = isCompact ? 34 : 40;
    const chartW = w - sidePad * 2;
    const cx = w * 0.34;
    const pxPerPct = chartW / 138;
    const rows = getSorted();
    const rH = 64;

    const totalH = topPad + rows.length * rH + 8;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${totalH}`);
    rowsG.innerHTML = '';

    rows.forEach((row, rIdx) => {
      const yTop = topPad + rIdx * rH;
      const barY = yTop + 26;
      const barH = 22;
      const [sd, d, n, a, sa] = row.vals;
      const disNet = sd + d;
      const agrNet = a + sa;
      const leftStart = cx - (disNet + n / 2) * pxPerPct;

      rowsG.appendChild(svg('text', {
        x: 0, y: yTop + 15, class: 'svg-label', style: `font-size:${isCompact ? 11.2 : 12.2}px;`,
        text: row.text
      }));

      const barGroup = svg('g', {
        style: `transform-origin:${cx}px ${barY + barH / 2}px;transform:scaleX(${revealed ? 1 : 0});transition:transform var(--d-3) var(--ease-out);transition-delay:${REDUCED_MOTION ? 0 : rIdx * 60}ms;`
      });

      let xCur = leftStart;
      row.vals.forEach((val, cIdx) => {
        const segW = val * pxPerPct;
        const rect = svg('rect', {
          x: xCur, y: barY, width: segW, height: barH,
          fill: cats[cIdx].color, tabindex: 0, role: 'img',
          'aria-label': `${row.text} · ${cats[cIdx].label} ${val}%`,
          style: 'cursor:pointer;'
        });
        const info = {
          cat: cats[cIdx].label,
          val: `${val} %`,
          sub: en
            ? `${row.text} (Agree ${agrNet}% · Disagree ${disNet}%)`
            : `${row.text}（总认同 ${agrNet}% · 不认同 ${disNet}%）`
        };
        rect.addEventListener('pointerenter', (e) => tt.show(rect, info, e));
        rect.addEventListener('pointermove', (e) => tt.show(rect, info, e));
        rect.addEventListener('pointerleave', tt.hide);
        rect.addEventListener('focus', () => tt.show(rect, info));
        rect.addEventListener('blur', tt.hide);
        barGroup.appendChild(rect);
        xCur += segW;
      });
      rowsG.appendChild(barGroup);
      rowsG.appendChild(svg('line', {
        x1: cx, x2: cx, y1: barY - 3, y2: barY + barH + 3,
        stroke: 'var(--ink)', 'stroke-width': 1.5, style: 'pointer-events:none;'
      }));
      rowsG.appendChild(svg('text', {
        x: leftStart - 6, y: barY + 15, 'text-anchor': 'end', class: 'svg-micro',
        style: 'fill:var(--vermilion-ink);font-weight:500;', text: `${disNet}%`
      }));
      rowsG.appendChild(svg('text', {
        x: xCur + 6, y: barY + 15, 'text-anchor': 'start', class: 'svg-micro',
        style: 'fill:var(--violet-ink);font-weight:600;', text: `${agrNet}%`
      }));
    });
  }

  document.querySelectorAll('[data-likert-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sortMode = btn.getAttribute('data-likert-sort');
      document.querySelectorAll('[data-likert-sort]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      layout();
      capApi.refreshTable();
    });
  });

  buildLegend();
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(host);
  onLangChange(() => {
    buildLegend();
    layout();
    capApi.refreshLang();
  });
  layout();

  return { reveal: () => { revealed = true; layout(); } };
}

/* §09 Multi-Shape Scatter Plot + Real-Time OLS Regression */
export function renderScatter(tt) {
  const host = document.getElementById('chart09');
  const chipsHost = document.getElementById('scatterSectors');
  const minSlider = document.getElementById('scatterMinScore');
  const minValEl = document.getElementById('scatterMinVal');
  const trendToggle = document.getElementById('scatterTrendToggle');
  const slopeReadout = document.getElementById('scatterSlopeReadout');
  const r2Readout = document.getElementById('scatterR2Readout');
  const dynamicSlopeSpan = document.querySelector('[data-slope]');

  const points = getData().scaleScatter.points;
  const activeSectors = new Set(getData().scaleScatter.sectors.map((s) => s.key));
  let minScore = 0;
  let showTrend = true;

  function buildChips() {
    chipsHost.innerHTML = '';
    getData().scaleScatter.sectors.forEach((s) => {
      const swatchCls = s.shape === 'hollow'
        ? 'legend-swatch legend-swatch--hollow'
        : s.key === 'health' ? 'legend-swatch legend-swatch--ink' : 'legend-swatch';
      const chip = el('button', { type: 'button', class: 'seg-btn', 'aria-pressed': String(activeSectors.has(s.key)) }, [
        el('span', {
          class: swatchCls,
          style: `background:${s.shape === 'hollow' ? 'transparent' : s.color};border:${s.shape === 'hollow' ? '2px solid var(--ink-3)' : 'none'};border-radius:${s.shape === 'circle' || s.shape === 'hollow' ? '50%' : '0'};`
        }),
        el('span', { text: s.name })
      ]);
      chip.addEventListener('click', () => {
        if (activeSectors.has(s.key) && activeSectors.size === 1) return;
        if (activeSectors.has(s.key)) activeSectors.delete(s.key);
        else activeSectors.add(s.key);
        chip.setAttribute('aria-pressed', String(activeSectors.has(s.key)));
        layout();
        capApi.refreshTable();
      });
      chipsHost.appendChild(chip);
    });
  }

  const svgEl = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'scatTitle scatDesc'
  });
  const titleEl = svg('title', { id: 'scatTitle' });
  const descEl = svg('desc', { id: 'scatDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const gridG = svg('g');
  const trendLine = svg('line', {
    stroke: 'var(--ink)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4',
    style: 'transition:opacity 180ms var(--ease-std);'
  });
  const ptsG = svg('g');
  svgEl.appendChild(gridG);
  svgEl.appendChild(trendLine);
  svgEl.appendChild(ptsG);
  host.innerHTML = '';
  host.appendChild(svgEl);

  const isVisible = (d) => activeSectors.has(d.sectorKey) && d.score >= minScore;

  const capApi = renderFigureCaption('cap09', () => {
    const en = getLang() === 'en';
    const sectorMap = Object.fromEntries(getData().scaleScatter.sectors.map((s) => [s.key, s]));
    return {
      fig: 'FIG. 09',
      caption: en
        ? '30 cross-industry fleet snapshots: real-time OLS linear regression of Effective CPM Index (y) against Matrix Maturity Score (x).'
        : '跨 5 大赛道的 30 组矩阵运行快照：有效曝光成本指数 (y) 与矩阵成熟度评分 (x) 的实时 OLS 回归。',
      cols: en
        ? [
            { label: 'Snapshot', num: false },
            { label: 'Vertical', num: false },
            { label: 'Maturity', num: true },
            { label: 'CPM Index', num: true }
          ]
        : [
            { label: '样本编号', num: false },
            { label: '所属赛道', num: false },
            { label: '矩阵成熟度', num: true },
            { label: '成本指数', num: true }
          ],
      getRows: () => points.filter(isVisible).map((d) => [
        en ? `Sample #${d.id}` : `样本 #${d.id}`,
        sectorMap[d.sectorKey].name,
        String(d.score),
        String(d.cpm)
      ])
    };
  });

  function computeOLS(pts) {
    const n = pts.length;
    if (n < 2) return null;
    let sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach((p) => { sx += p.score; sy += p.cpm; sxx += p.score * p.score; sxy += p.score * p.cpm; });
    const mx = sx / n;
    const my = sy / n;
    const den = sxx - n * mx * mx;
    if (Math.abs(den) < 1e-9) return null;
    const slope = (sxy - n * mx * my) / den;
    const intercept = my - slope * mx;
    let ssRes = 0, ssTot = 0;
    pts.forEach((p) => { ssRes += (p.cpm - (slope * p.score + intercept)) ** 2; ssTot += (p.cpm - my) ** 2; });
    return { slope, intercept, r2: ssTot > 0 ? 1 - ssRes / ssTot : 1 };
  }

  function shapeNode(shape, cx, cy, color, active) {
    const fill = shape === 'hollow' ? 'var(--paper)' : (active ? color : 'var(--neutral-data)');
    const stroke = shape === 'hollow' ? (active ? 'var(--ink-3)' : 'var(--neutral-data)') : 'none';
    if (shape === 'circle' || shape === 'hollow') {
      return svg('circle', { cx, cy, r: 5, fill, stroke, 'stroke-width': shape === 'hollow' ? 2 : 0 });
    }
    if (shape === 'square') return svg('rect', { x: cx - 5, y: cy - 5, width: 10, height: 10, fill });
    if (shape === 'triangle') return svg('polygon', { points: `${cx},${cy - 6} ${cx + 5.5},${cy + 4.5} ${cx - 5.5},${cy + 4.5}`, fill });
    return svg('polygon', { points: `${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`, fill });
  }

  function layout() {
    const en = getLang() === 'en';
    const sectorMap = Object.fromEntries(getData().scaleScatter.sectors.map((s) => [s.key, s]));
    titleEl.textContent = en ? 'Effective CPM Index vs. Matrix Maturity Scatter & OLS' : '矩阵规模成熟度与千次曝光成本指数散点回归图';
    descEl.textContent = en
      ? 'Interactive multi-shape scatter plot of 30 snapshots with live Ordinary Least Squares regression.'
      : '30 组跨行业投放快照的交互式散点图与实时普通最小二乘（OLS）线性回归趋势线。';

    const w = Math.max(280, host.clientWidth || 540);
    const h = 360;
    const padL = 48, padR = 18, padT = 20, padB = 40;
    const xScale = scaleLinear(0, 100, padL, w - padR);
    const yScale = scaleLinear(60, 210, h - padB, padT);

    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    gridG.innerHTML = '';
    ptsG.innerHTML = '';

    [60, 90, 120, 150, 180, 210].forEach((tick) => {
      const y = yScale(tick);
      gridG.appendChild(svg('line', {
        x1: padL, y1: y, x2: w - padR, y2: y,
        stroke: tick === 60 ? 'var(--ink)' : 'var(--rule)', 'stroke-width': tick === 60 ? 1.5 : 1
      }));
      gridG.appendChild(svg('text', { x: padL - 8, y: y + 4, 'text-anchor': 'end', class: 'svg-micro', text: String(tick) }));
    });

    [0, 20, 40, 60, 80, 100].forEach((tick) => {
      const x = xScale(tick);
      gridG.appendChild(svg('line', {
        x1: x, y1: padT, x2: x, y2: h - padB,
        stroke: tick === 0 ? 'var(--ink)' : 'var(--rule)', 'stroke-width': tick === 0 ? 1.5 : 1
      }));
      gridG.appendChild(svg('text', { x, y: h - 22, 'text-anchor': 'middle', class: 'svg-micro', text: String(tick) }));
    });
    gridG.appendChild(svg('text', { x: padL, y: 12, class: 'svg-micro', text: t('scatterAxisY') }));
    gridG.appendChild(svg('text', { x: w - padR, y: h - 4, 'text-anchor': 'end', class: 'svg-micro', text: t('scatterAxisX') }));

    const vis = points.filter(isVisible);
    const ols = computeOLS(vis);

    if (ols && showTrend) {
      const xs = vis.map((d) => d.score);
      const x0 = Math.min(...xs);
      const x1 = Math.max(...xs);
      trendLine.setAttribute('x1', xScale(x0));
      trendLine.setAttribute('y1', yScale(ols.slope * x0 + ols.intercept));
      trendLine.setAttribute('x2', xScale(x1));
      trendLine.setAttribute('y2', yScale(ols.slope * x1 + ols.intercept));
      trendLine.style.opacity = '1';
    } else {
      trendLine.style.opacity = '0';
    }

    if (ols) {
      const absSlope = Math.abs(ols.slope);
      const sign = ols.slope <= 0 ? '−' : '+';
      const slopeFn = t('scatterSlopeUnit');
      const inlineFn = t('scatterSlopeInline');
      slopeReadout.textContent = typeof slopeFn === 'function' ? slopeFn(sign, fmt(absSlope, 2)) : `${sign}${fmt(absSlope, 2)}`;
      r2Readout.textContent = `R² ${fmt(ols.r2, 2)}`;
      if (dynamicSlopeSpan) {
        dynamicSlopeSpan.textContent = typeof inlineFn === 'function' ? inlineFn(fmt(absSlope, 2)) : fmt(absSlope, 2);
      }
    } else {
      slopeReadout.textContent = t('scatterInsufficient');
      r2Readout.textContent = 'R² —';
    }

    const activeNodes = [];
    points.forEach((d) => {
      const cx = xScale(d.score);
      const cy = yScale(d.cpm);
      const active = isVisible(d);
      const spec = sectorMap[d.sectorKey];

      const g = svg('g', {
        style: `opacity:${active ? 1 : 0.35};cursor:pointer;`,
        tabindex: active ? 0 : -1, role: 'img',
        'aria-label': en
          ? `Sample ${d.id}, ${spec.name}: maturity ${d.score}, CPM index ${d.cpm}`
          : `样本 ${d.id}，${spec.name}：成熟度 ${d.score}，成本指数 ${d.cpm}`
      });
      g.appendChild(svg('circle', { cx, cy, r: 12, fill: 'transparent' }));
      g.appendChild(shapeNode(spec.shape, cx, cy, spec.color, active));

      const info = en
        ? {
            cat: `Sample #${d.id} · ${spec.name}`,
            val: `CPM Index ${d.cpm}`,
            sub: `Matrix maturity score: ${d.score}${active ? '' : ' (filtered out)'}`
          }
        : {
            cat: `样本 #${d.id} · ${spec.name}`,
            val: `成本指数 ${d.cpm}`,
            sub: `矩阵成熟度评分：${d.score}${active ? '' : '（当前已过滤）'}`
          };
      g.addEventListener('pointerenter', (e) => tt.show(g, info, e));
      g.addEventListener('pointermove', (e) => tt.show(g, info, e));
      g.addEventListener('pointerleave', tt.hide);
      g.addEventListener('focus', () => tt.show(g, info));
      g.addEventListener('blur', tt.hide);

      if (active) {
        const entry = { g, cx, cy };
        activeNodes.push(entry);
        g.addEventListener('keydown', (e) => {
          let dirX = 0, dirY = 0;
          if (e.key === 'ArrowRight') dirX = 1;
          else if (e.key === 'ArrowLeft') dirX = -1;
          else if (e.key === 'ArrowDown') dirY = 1;
          else if (e.key === 'ArrowUp') dirY = -1;
          else return;
          e.preventDefault();
          let best = null, bestScore = Infinity;
          activeNodes.forEach((cand) => {
            if (cand === entry) return;
            const dx = cand.cx - entry.cx;
            const dy = cand.cy - entry.cy;
            const proj = dx * dirX + dy * dirY;
            if (proj <= 1) return;
            const dist = proj + Math.abs(dx * dirY - dy * dirX) * 1.8;
            if (dist < bestScore) { bestScore = dist; best = cand; }
          });
          if (best) best.g.focus();
        });
      }
      ptsG.appendChild(g);
    });
  }

  minSlider.addEventListener('input', () => {
    minScore = parseInt(minSlider.value, 10);
    minValEl.textContent = String(minScore);
    layout();
    capApi.refreshTable();
  });
  trendToggle.addEventListener('change', () => { showTrend = trendToggle.checked; layout(); });

  buildChips();
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(host);
  onLangChange(() => {
    buildChips();
    layout();
    capApi.refreshLang();
  });
  layout();
}

/* §10A Compact Expansion Outlook Bars */
export function initExpansionBars(tt) {
  const host = document.getElementById('chart10a');
  const initialOb = getData().expansionBars;
  const bars = renderRotatedBars(host, {
    labels: initialOb.labels,
    colors: initialOb.colors,
    onColors: ['var(--on-vermilion)', 'var(--on-violet)', 'var(--on-magenta)'],
    values: initialOb.values
  }, {
    maxVal: initialOb.maxAll,
    compact: true,
    ariaLabel: '90-day post-pilot expansion distribution',
    getTooltip: (idx, val) => {
      const en = getLang() === 'en';
      const ob = getData().expansionBars;
      return {
        cat: en ? `90-Day Decision · ${ob.labels[idx]}` : `90 天复盘路线 · ${ob.labels[idx]}`,
        val: `${val} %`,
        sub: en ? 'Based on 90-day post-pilot client expansion cohort' : '基于 Matrix 小规模验证客户 90 天扩号跟踪样本'
      };
    }
  }, tt);

  const capApi = renderFigureCaption('cap10a', () => {
    const en = getLang() === 'en';
    const ob = getData().expansionBars;
    return {
      fig: 'FIG. 10A',
      caption: en
        ? 'Client fleet expansion choices 90 days after launching a 5–10 account validation pilot.'
        : '先用 5–10 个账号跑通闭环后，合作客户在 90 天内的扩号决策分布。',
      cols: en
        ? [{ label: '90-Day Path', num: false }, { label: 'Client Share (%)', num: true }]
        : [{ label: '90 天决策路径', num: false }, { label: '客户占比 (%)', num: true }],
      rows: ob.labels.map((l, i) => [l, `${ob.values[i]} %`])
    };
  });

  onLangChange(() => {
    bars.setLabels(getData().expansionBars.labels);
    capApi.refreshLang();
  });
  return bars;
}

/* §10B Searchable 10-Client Matrix Index Table + UTF-8 BOM CSV Export */
export function renderClientTable() {
  const host = document.getElementById('chart10b');
  const searchInput = document.getElementById('marketSearch');
  const countEl = document.getElementById('marketCount');
  const csvBtn = document.getElementById('downloadCsvBtn');

  let searchQuery = '';
  let catFilter = 'all';
  let sortCol = 'accounts';
  let sortDir = 'desc';
  let debounceTimer = null;

  function getFilteredSorted() {
    const en = getLang() === 'en';
    const q = searchQuery.trim().toLowerCase();
    return getData().clientIndex
      .filter((m) => (catFilter === 'all' || m.catKey === catFilter))
      .filter((m) => !q || m.client.toLowerCase().includes(q) || m.platforms.toLowerCase().includes(q) || m.capability.toLowerCase().includes(q) || m.result.toLowerCase().includes(q) || m.category.toLowerCase().includes(q))
      .sort((a, b) => {
        const av = a[sortCol];
        const bv = b[sortCol];
        const cmp = typeof av === 'string' ? av.localeCompare(bv, en ? 'en' : 'zh-CN') : av - bv;
        return sortDir === 'asc' ? cmp : -cmp;
      });
  }

  function makeSparkline(vals) {
    const w = 92, h = 24, pad = 3;
    const maxV = Math.max(...vals, 100);
    const xS = scaleLinear(0, vals.length - 1, pad, w - pad - 3);
    const yS = scaleLinear(0, maxV, h - pad, pad);
    const pts = vals.map((v, i) => `${xS(i).toFixed(1)},${yS(v).toFixed(1)}`).join(' ');
    const lx = xS(vals.length - 1);
    const ly = yS(vals[vals.length - 1]);
    return svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}`, 'aria-hidden': 'true', style: 'display:block;' }, [
      svg('polyline', { fill: 'none', stroke: 'var(--violet)', 'stroke-width': 1.5, points: pts }),
      svg('circle', { cx: lx, cy: ly, r: 2.5, fill: 'var(--violet)' })
    ]);
  }

  function draw() {
    const en = getLang() === 'en';
    const allRows = getData().clientIndex;
    const rows = getFilteredSorted();
    const totalAccts = rows.reduce((s, r) => s + r.accounts, 0);
    const countTpl = t('tableCountTpl');
    countEl.textContent = typeof countTpl === 'function' ? countTpl(rows.length, allRows.length, totalAccts) : `${rows.length}/${allRows.length}`;

    if (rows.length === 0) {
      const emptyTpl = t('emptySearchTpl');
      const empty = el('div', { class: 'empty-state' }, [
        el('span', { text: typeof emptyTpl === 'function' ? emptyTpl(searchQuery.trim() || catFilter) : 'No results' }),
        el('button', { type: 'button', class: 'fig-table-btn', text: t('clearFilters') })
      ]);
      empty.querySelector('button').addEventListener('click', () => {
        searchQuery = '';
        searchInput.value = '';
        catFilter = 'all';
        document.querySelectorAll('[data-mcat]').forEach((b) =>
          b.setAttribute('aria-pressed', String(b.getAttribute('data-mcat') === 'all'))
        );
        draw();
      });
      host.innerHTML = '';
      host.appendChild(empty);
      return;
    }

    const cols = en
      ? [
          { key: 'client', label: 'Client Deployment', num: false },
          { key: 'category', label: 'Category', num: false },
          { key: 'platforms', label: 'Networks', num: false },
          { key: 'accounts', label: 'Accounts', num: true },
          { key: 'maturity', label: 'Maturity', num: true },
          { key: 'result', label: 'Verified Outcome', num: false, nosort: true },
          { key: 'trend', label: '6-Wk Velocity', num: false, nosort: true }
        ]
      : [
          { key: 'client', label: '客户项目', num: false },
          { key: 'category', label: '行业分类', num: false },
          { key: 'platforms', label: '覆盖平台', num: false },
          { key: 'accounts', label: '在管账号', num: true },
          { key: 'maturity', label: '自动化成熟度', num: true },
          { key: 'result', label: '实测验证成果', num: false, nosort: true },
          { key: 'trend', label: '6周增长趋势', num: false, nosort: true }
        ];

    const scrollRegion = el('div', {
      class: 'market-table-scroll', tabindex: 0, role: 'region',
      'aria-label': en ? 'Verified 10-client matrix ledger' : '10 组真实客户实测矩阵索引表'
    });

    const thead = el('thead', {}, el('tr', {}, cols.map((c) => {
      if (c.nosort) return el('th', { scope: 'col', text: c.label });
      const sorted = sortCol === c.key;
      const ariaSort = sorted ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none';
      const btn = el('button', {
        type: 'button', class: 'sort-btn',
        html: `${c.label} <span aria-hidden="true">${sorted ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>`
      });
      btn.addEventListener('click', () => {
        if (sortCol === c.key) sortDir = sortDir === 'desc' ? 'asc' : 'desc';
        else { sortCol = c.key; sortDir = (c.key === 'client' || c.key === 'category' || c.key === 'platforms') ? 'asc' : 'desc'; }
        draw();
      });
      return el('th', { class: c.num ? 'is-num' : '', scope: 'col', 'aria-sort': ariaSort }, btn);
    })));

    const tbody = el('tbody', {}, rows.map((m) => el('tr', {}, [
      el('td', { style: 'font-weight:600;', text: m.client }),
      el('td', { style: 'color:var(--ink-2);white-space:nowrap;', text: m.category }),
      el('td', { style: 'font-family:var(--font-mono);font-size:12px;white-space:nowrap;', text: m.platforms }),
      el('td', { class: 'is-num', style: 'font-weight:600;', text: en ? String(m.accounts) : `${m.accounts} 个` }),
      el('td', { class: 'is-num' }, el('span', { class: 'inline-bar-cell' }, [
        el('span', { class: 'inline-bar-track', 'aria-hidden': 'true' },
          el('span', { class: 'inline-bar-fill', style: `width:${m.maturity}%` })
        ),
        el('span', { text: `${m.maturity}` })
      ])),
      el('td', { style: 'color:var(--ink);font-size:12.5px;min-width:240px;', text: m.result }),
      el('td', {}, makeSparkline(m.trend))
    ])));

    scrollRegion.appendChild(el('table', { class: 'data-table' }, [thead, tbody]));
    host.innerHTML = '';
    host.appendChild(scrollRegion);
  }

  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => { searchQuery = searchInput.value; draw(); }, 120);
  });

  document.querySelectorAll('[data-mcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      catFilter = btn.getAttribute('data-mcat');
      document.querySelectorAll('[data-mcat]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      draw();
    });
  });

  csvBtn.addEventListener('click', () => {
    const en = getLang() === 'en';
    const rows = getFilteredSorted();
    const header = en
      ? ['Client', 'Category', 'Networks', 'Accounts', 'Maturity', 'Capability', 'Verified Outcome']
      : ['客户项目', '行业分类', '覆盖平台', '在管账号数', '自动化成熟度', '核心能力', '实测验证成果'];
    const lines = [header.join(',')].concat(rows.map((m) => [
      `"${m.client}"`, `"${m.category}"`, `"${m.platforms}"`, m.accounts, m.maturity, `"${m.capability}"`, `"${m.result}"`
    ].join(',')));
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = en ? 'matrix-social-studio-cases-en.csv' : 'matrix-social-studio-cases-zh.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  draw();
  onLangChange(draw);
}
