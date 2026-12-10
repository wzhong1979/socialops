import { getData } from './data.js';
import { getLang, onLangChange, t } from './i18n.js';
import { REDUCED_MOTION, el, fmt, renderFigureCaption, scaleLinear, svg } from './ui.js';

/* §01 Hero Unit Matrix Chart (290 real client accounts) */
export function renderMatrix(tt) {
  const host = document.getElementById('chart01');
  let mode = 'all';
  let highlightIndustryKey = null;
  const total = getData().heroMatrix.total;

  const svgEl = svg('svg', {
    class: 'matrix-svg',
    role: 'group',
    'aria-labelledby': 'matrixTitle matrixDesc'
  });
  const titleEl = svg('title', { id: 'matrixTitle' });
  const descEl = svg('desc', { id: 'matrixDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const labelsLayer = svg('g', { class: 'matrix-labels' });
  const squaresLayer = svg('g', { class: 'matrix-squares' });
  const hitLayer = svg('g', { class: 'matrix-hits' });
  svgEl.appendChild(labelsLayer);
  svgEl.appendChild(squaresLayer);
  svgEl.appendChild(hitLayer);
  host.innerHTML = '';
  host.appendChild(svgEl);

  const rects = [];
  for (let i = 0; i < total; i++) {
    const r = svg('rect', { class: 'matrix-sq', width: 9, height: 9, 'aria-hidden': 'true' });
    squaresLayer.appendChild(r);
    rects.push(r);
  }

  const capApi = renderFigureCaption('cap01', () => {
    const en = getLang() === 'en';
    const data = getData();
    return {
      fig: 'FIG. 01',
      caption: en
        ? 'Unit dot-matrix of 290 verified client accounts across 10 real deployments; switch grouping above by platform, vertical, or fleet size.'
        : '10 组真实客户共 290 个实测矩阵账号单位点阵图；点击上方切换按钮按平台、行业或规模动态拆解。',
      cols: en
        ? [{ label: 'Group', num: false }, { label: 'Accounts', num: true }, { label: 'Share (%)', num: true }]
        : [{ label: '分组维度', num: false }, { label: '在管账号数', num: true }, { label: '占比 (%)', num: true }],
      getRows: () => {
        if (mode === 'all') return [[en ? 'All verified accounts' : '全部实测账号', String(total), '100.0 %']];
        return data.heroMatrix[mode].map((g) => [
          g.name,
          String(g.count),
          `${fmt((g.count / total) * 100, 1)} %`
        ]);
      }
    };
  });

  function layout() {
    const en = getLang() === 'en';
    const data = getData();
    titleEl.textContent = en
      ? '290 verified matrix accounts dot-plot — each square represents 1 account'
      : '290 个实测矩阵账号点阵图，每个方块代表 1 个在管账号';
    descEl.textContent = en
      ? 'Interactive unit matrix that re-groups smoothly by network, business vertical, or fleet scale.'
      : '交互式单位点阵图，可按平台、行业和矩阵规模切换分组动画。';

    const w = Math.max(260, host.clientWidth || 500);
    const gap = w < 440 ? 3 : 4;
    const allCols = w >= 520 ? 29 : w >= 380 ? 24 : 20;
    const sq = (w - (allCols - 1) * gap) / allCols;
    const step = sq + gap;

    labelsLayer.innerHTML = '';
    hitLayer.innerHTML = '';

    if (mode === 'all') {
      const cols = allCols;
      const rows = Math.ceil(total / cols);
      const h = rows * step - gap;
      svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const maxDiag = cols + rows - 2 || 1;
      for (let i = 0; i < total; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const node = rects[i];
        node.setAttribute('width', sq.toFixed(2));
        node.setAttribute('height', sq.toFixed(2));
        node.setAttribute('fill', 'var(--ink-3)');
        node.style.transform = `translate3d(${(c * step).toFixed(2)}px, ${(r * step).toFixed(2)}px, 0)`;
        node.style.transitionDelay = REDUCED_MOTION ? '0ms' : `${Math.round(((c + r) / maxDiag) * 850)}ms`;
      }
      const hit = svg('rect', {
        x: 0, y: 0, width: w, height: h, fill: 'transparent',
        tabindex: 0, role: 'img', class: 'matrix-group-hit',
        'aria-label': en
          ? `All verified matrix accounts: ${total} accounts across 7 global networks and 10 clients`
          : `全部实测矩阵账号：共 ${total} 个账号，覆盖 7 大海外社媒与 10 组标杆客户`
      });
      const info = en
        ? { cat: 'Verified Sample', val: `${total} Active Accounts`, sub: 'Spanning TikTok / X / IG / YT / FB / Reddit / Threads' }
        : { cat: '客户实测样本', val: `${total} 个活跃账号`, sub: '覆盖 TikTok / X / IG / YT / FB / Reddit / Threads' };
      hit.addEventListener('pointerenter', (e) => tt.show(hit, info, e));
      hit.addEventListener('pointermove', (e) => tt.show(hit, info, e));
      hit.addEventListener('pointerleave', tt.hide);
      hit.addEventListener('focus', () => tt.show(hit, info));
      hit.addEventListener('blur', tt.hide);
      hitLayer.appendChild(hit);
      return;
    }

    const groups = data.heroMatrix[mode];
    const twoCol = w >= 500;
    const colGap = 24;
    const blockW = twoCol ? (w - colGap) / 2 : w;
    const blockCols = Math.max(10, Math.floor((blockW + gap) / step));
    const bSq = (blockW - (blockCols - 1) * gap) / blockCols;
    const bStep = bSq + gap;

    let idxCursor = 0;
    let rowY = 0;
    const rowStride = twoCol ? 2 : 1;

    for (let rowIdx = 0; rowIdx < groups.length; rowIdx += rowStride) {
      const rowGroups = groups.slice(rowIdx, rowIdx + rowStride);
      let maxRowH = 0;

      rowGroups.forEach((grp, colPos) => {
        const gIdx = rowIdx + colPos;
        const color = data.palette[gIdx % data.palette.length];
        const baseX = twoCol ? colPos * (blockW + colGap) : 0;
        const share = fmt((grp.count / total) * 100, 1);

        labelsLayer.appendChild(svg('text', {
          x: baseX, y: rowY + 13, class: 'svg-label',
          text: `${grp.name} · ${grp.count} (${share}%)`
        }));

        const gridTop = rowY + 22;
        const rows = Math.ceil(grp.count / blockCols);
        const blockH = Math.max(bSq, rows * bStep - gap);
        if (blockH > maxRowH) maxRowH = blockH;
        const isDim = highlightIndustryKey && mode === 'industry' && highlightIndustryKey !== grp.key;

        for (let j = 0; j < grp.count; j++) {
          const node = rects[idxCursor + j];
          if (!node) continue;
          const c = j % blockCols;
          const r = Math.floor(j / blockCols);
          node.setAttribute('width', bSq.toFixed(2));
          node.setAttribute('height', bSq.toFixed(2));
          node.setAttribute('fill', isDim ? 'var(--neutral-data)' : color);
          node.style.transform = `translate3d(${(baseX + c * bStep).toFixed(2)}px, ${(gridTop + r * bStep).toFixed(2)}px, 0)`;
          const delay = REDUCED_MOTION ? 0 : Math.min(540, Math.round(((idxCursor + j) / total) * 500));
          node.style.transitionDelay = `${delay}ms`;
        }

        const hit = svg('rect', {
          x: baseX, y: gridTop, width: blockW, height: blockH,
          fill: 'transparent', tabindex: 0, role: 'img', class: 'matrix-group-hit',
          'aria-label': en ? `${grp.name}: ${grp.count} accounts (${share}%)` : `${grp.name}：${grp.count} 个账号，占比 ${share}%`
        });
        const modeLabel = en
          ? (mode === 'platform' ? 'Network' : mode === 'industry' ? 'Vertical' : 'Fleet Size')
          : (mode === 'platform' ? '社媒平台' : mode === 'industry' ? '行业赛道' : '矩阵规模');
        const info = en
          ? { cat: modeLabel, val: `${grp.name}: ${grp.count}`, sub: `${share}% of ${total} verified accounts` }
          : { cat: modeLabel, val: `${grp.name}：${grp.count} 个`, sub: `占全部 ${total} 个实测账号的 ${share} %` };
        hit.addEventListener('pointerenter', (e) => tt.show(hit, info, e));
        hit.addEventListener('pointermove', (e) => tt.show(hit, info, e));
        hit.addEventListener('pointerleave', tt.hide);
        hit.addEventListener('focus', () => tt.show(hit, info));
        hit.addEventListener('blur', tt.hide);
        hitLayer.appendChild(hit);

        idxCursor += grp.count;
      });

      rowY += 22 + maxRowH + 22;
    }

    svgEl.setAttribute('viewBox', `0 0 ${w} ${Math.max(110, rowY - 14)}`);
  }

  document.querySelectorAll('[data-matrix-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.getAttribute('data-matrix-mode');
      document.querySelectorAll('[data-matrix-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      layout();
      capApi.refreshTable();
    });
  });

  new ResizeObserver(() => requestAnimationFrame(layout)).observe(host);
  onLangChange(() => {
    layout();
    capApi.refreshLang();
  });
  layout();

  return {
    reveal: () => svgEl.classList.add('is-revealed'),
    highlightIndustry: (indKey) => {
      highlightIndustryKey = indKey;
      if (mode === 'industry') layout();
    }
  };
}

/* §02A 100% Horizontal Stacked Bar (Platform Share) */
export function renderStackBar(tt) {
  const host = document.getElementById('chart02a');
  const svgEl = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'stackTitle stackDesc'
  });
  const titleEl = svg('title', { id: 'stackTitle' });
  const descEl = svg('desc', { id: 'stackDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const gBars = svg('g');
  svgEl.appendChild(gBars);
  const legendDiv = el('div', { class: 'hm-ramp', style: 'margin-top:var(--s-3);', hidden: '' });
  host.innerHTML = '';
  host.appendChild(svgEl);
  host.appendChild(legendDiv);

  const capApi = renderFigureCaption('cap02a', () => {
    const en = getLang() === 'en';
    const items = getData().platformShare;
    return {
      fig: 'FIG. 02A',
      caption: en
        ? 'Account share across 7 global networks based on 290 verified client deployments (100% stacked bar).'
        : '基于 290 个实测客户账号的七大海外社媒平台接入构成（100% 堆叠分布）。',
      cols: en
        ? [{ label: 'Network', num: false }, { label: 'Account Share (%)', num: true }]
        : [{ label: '社媒平台', num: false }, { label: '账号占比 (%)', num: true }],
      rows: items.map((i) => [i.name, `${i.value} %`])
    };
  });

  let revealed = REDUCED_MOTION;

  function layout() {
    const en = getLang() === 'en';
    const items = getData().platformShare;
    titleEl.textContent = en ? '7 Global Social Networks Account Share' : '7 大海外社媒平台接入占比';
    descEl.textContent = en
      ? '100% stacked bar: X 39%, TikTok 38%, Instagram 8%, YouTube 6%, FB and communities 9%.'
      : '100% 堆叠条形图：X 39%、TikTok 38%、Instagram 8%、YouTube 6%、FB 与社区 9%。';

    const w = Math.max(260, host.clientWidth || 500);
    const compact = w < 440;
    const h = compact ? 48 : 112;
    const barTop = compact ? 0 : 52;
    const barH = 48;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    gBars.innerHTML = '';

    const innerG = svg('g', {
      style: `transform-origin:0 ${barTop + barH / 2}px;transform:scaleX(${revealed ? 1 : 0});transition:transform var(--d-3) var(--ease-out);`
    });

    let x = 0;
    items.forEach((seg, idx) => {
      const segW = (seg.value / 100) * w;
      const r = svg('rect', {
        x, y: barTop, width: segW, height: barH,
        fill: seg.color, tabindex: 0, role: 'img',
        'aria-label': en ? `${seg.name}: ${seg.value}% of verified accounts` : `${seg.name}：占全部实测账号 ${seg.value}%`,
        style: 'cursor:pointer;'
      });
      const info = {
        cat: en ? 'Network Mix' : '平台接入构成',
        val: `${seg.value} %`,
        sub: seg.name
      };
      r.addEventListener('pointerenter', (e) => tt.show(r, info, e));
      r.addEventListener('pointermove', (e) => tt.show(r, info, e));
      r.addEventListener('pointerleave', tt.hide);
      r.addEventListener('focus', () => tt.show(r, info));
      r.addEventListener('blur', tt.hide);
      innerG.appendChild(r);

      if (segW >= (compact ? 32 : 46)) {
        innerG.appendChild(svg('text', {
          x: x + (compact ? 5 : 8), y: barTop + 30,
          style: `fill:${seg.text};font-size:${compact ? 11.5 : 13}px;font-weight:500;pointer-events:none;`,
          text: compact ? `${seg.value}%` : `${seg.value} %`
        }));
      }

      if (!compact) {
        const cx = x + segW / 2;
        const stagger = idx === 4 ? 14 : idx === 3 ? 30 : idx === 2 ? 14 : 26;
        const anchor = idx >= 3 ? 'end' : idx === 0 ? 'start' : 'middle';
        const lx = idx === 0 ? x : idx >= 3 ? Math.min(w, x + segW) : cx;
        innerG.appendChild(svg('line', {
          x1: cx, y1: barTop, x2: cx, y2: stagger + 4,
          stroke: 'var(--ink-3)', 'stroke-width': 1
        }));
        innerG.appendChild(svg('text', {
          x: lx, y: stagger, 'text-anchor': anchor, class: 'svg-micro',
          text: segW >= 48 ? seg.name : `${seg.name} ${seg.value}%`
        }));
      }

      x += segW;
    });

    gBars.appendChild(innerG);

    if (compact) {
      legendDiv.hidden = false;
      legendDiv.innerHTML = '';
      items.forEach((seg) => {
        legendDiv.appendChild(el('span', { class: 'hm-ramp-item' }, [
          el('span', { class: 'hm-ramp-box', style: `background:${seg.color};width:10px;height:10px;` }),
          document.createTextNode(`${seg.name} ${seg.value}%`)
        ]));
      });
    } else {
      legendDiv.hidden = true;
      legendDiv.innerHTML = '';
    }
  }

  new ResizeObserver(() => requestAnimationFrame(layout)).observe(host);
  onLangChange(() => {
    layout();
    capApi.refreshLang();
  });
  layout();

  return {
    reveal: () => {
      revealed = true;
      const g = gBars.firstChild;
      if (g) g.style.transform = 'scaleX(1)';
    }
  };
}

/* §02B Sortable Industry Breakdown Table */
export function renderIndustryTable(onRowHover) {
  const host = document.getElementById('chart02b');
  const capHost = document.getElementById('cap02b');
  let sortCol = 'n';
  let sortDir = 'desc';

  function draw() {
    const en = getLang() === 'en';
    const cols = en
      ? [
          { key: 'industry', label: 'Business Vertical', num: false },
          { key: 'n', label: 'Accounts', num: true },
          { key: 'share', label: 'Share (%)', num: true },
          { key: 'monthlyOutput', label: 'Monthly Posts / Tasks', num: true }
        ]
      : [
          { key: 'industry', label: '行业赛道', num: false },
          { key: 'n', label: '在管账号', num: true },
          { key: 'share', label: '占比 (%)', num: true },
          { key: 'monthlyOutput', label: '月均内容 / 任务', num: true }
        ];

    const sorted = [...getData().industryBreakdown].sort((a, b) => {
      const av = a[sortCol];
      const bv = b[sortCol];
      const cmp = typeof av === 'string' ? av.localeCompare(bv, en ? 'en' : 'zh-CN') : av - bv;
      return sortDir === 'asc' ? cmp : -cmp;
    });

    const thead = el('thead', {}, el('tr', {}, cols.map((c) => {
      const isSorted = sortCol === c.key;
      const ariaSort = isSorted ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none';
      const btn = el('button', {
        type: 'button',
        class: 'sort-btn',
        html: `${c.label} <span aria-hidden="true">${isSorted ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>`
      });
      btn.addEventListener('click', () => {
        if (sortCol === c.key) sortDir = sortDir === 'desc' ? 'asc' : 'desc';
        else { sortCol = c.key; sortDir = c.key === 'industry' ? 'asc' : 'desc'; }
        draw();
      });
      return el('th', { class: c.num ? 'is-num' : '', scope: 'col', 'aria-sort': ariaSort }, btn);
    })));

    const tbody = el('tbody', {}, sorted.map((r) => {
      const tr = el('tr', { tabindex: 0 }, [
        el('td', { style: 'font-weight:500;', text: r.industry }),
        el('td', { class: 'is-num', text: fmt(r.n) }),
        el('td', { class: 'is-num' }, el('span', { class: 'inline-bar-cell' }, [
          el('span', { class: 'inline-bar-track', 'aria-hidden': 'true' },
            el('span', { class: 'inline-bar-fill', style: `width:${(r.share / 65) * 100}%` })
          ),
          el('span', { text: `${fmt(r.share, 1)} %` })
        ])),
        el('td', { class: 'is-num', text: en ? fmt(r.monthlyOutput) : `${fmt(r.monthlyOutput)} 条` })
      ]);
      if (onRowHover) {
        tr.addEventListener('pointerenter', () => onRowHover(r.key));
        tr.addEventListener('pointerleave', () => onRowHover(null));
        tr.addEventListener('focus', () => onRowHover(r.key));
        tr.addEventListener('blur', () => onRowHover(null));
      }
      return tr;
    }));

    const tfoot = el('tfoot', {}, el('tr', {}, [
      el('td', { text: t('totalLabel') }),
      el('td', { class: 'is-num', text: '290' }),
      el('td', { class: 'is-num', text: '100.0 %' }),
      el('td', { class: 'is-num', text: en ? '2,362' : '2,362 条' })
    ]));

    host.innerHTML = '';
    host.appendChild(el('div', { class: 'table-scroll' }, el('table', { class: 'data-table' }, [thead, tbody, tfoot])));

    capHost.innerHTML = '';
    capHost.appendChild(el('div', { class: 'fig-caption' }, el('div', { class: 'fig-meta' }, [
      el('span', { class: 'micro-upper', text: 'FIG. 02B' }),
      el('span', {
        class: 'fig-text',
        text: en
          ? 'Account share and monthly output across 4 verticals; switch Spread 01 to “Industry” and hover any row to cross-highlight.'
          : '四大行业赛道账号分布与月均内容产出；在总览图切至「按行业」后悬停本表行可联动高亮。'
      }),
      el('span', { class: 'mono-meta', text: t('defaultSource') })
    ])));
  }

  draw();
  onLangChange(draw);
}

/* §03 Animated Dumbbell Comparison (Manual vs Matrix) */
export function renderDumbbell(tt) {
  const host = document.getElementById('chart03');
  let sortBy = 'matrix';
  let revealed = REDUCED_MOTION;

  const svgEl = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'dumbTitle dumbDesc'
  });
  const titleEl = svg('title', { id: 'dumbTitle' });
  const descEl = svg('desc', { id: 'dumbDesc' });
  svgEl.appendChild(titleEl);
  svgEl.appendChild(descEl);

  const gridG = svg('g');
  const rowsG = svg('g');
  svgEl.appendChild(gridG);
  svgEl.appendChild(rowsG);
  host.innerHTML = '';
  host.appendChild(svgEl);

  function getSorted() {
    return [...getData().efficiencyComparison].sort((a, b) => {
      if (sortBy === 'matrix') return b.matrix - a.matrix;
      if (sortBy === 'manual') return b.manual - a.manual;
      return (b.matrix - b.manual) - (a.matrix - a.manual);
    });
  }

  const capApi = renderFigureCaption('cap03', () => {
    const en = getLang() === 'en';
    return {
      fig: 'FIG. 03',
      caption: en
        ? 'Measured comparison across 8 core social operations metrics: Manual Ops (hollow) vs. Matrix Social Studio (solid).'
        : '传统手工运营（空心圆）与 Matrix 自动化矩阵（实心点）在 8 项核心指标上的实测对比。',
      cols: en
        ? [
            { label: 'Operational Metric', num: false },
            { label: 'Manual (%)', num: true },
            { label: 'Matrix (%)', num: true },
            { label: 'Delta (pp)', num: true }
          ]
        : [
            { label: '运营效能指标', num: false },
            { label: '传统手工 (%)', num: true },
            { label: 'Matrix 矩阵 (%)', num: true },
            { label: '净变化 (pp)', num: true }
          ],
      getRows: () => getSorted().map((d) => {
        const diff = d.matrix - d.manual;
        return [d.item, `${d.manual} %`, `${d.matrix} %`, `${diff > 0 ? '+' : '−'}${Math.abs(diff)} pp`];
      })
    };
  });

  const rowEls = new Map();
  const rowH = 44;
  const topPad = 30;

  function buildRows() {
    const en = getLang() === 'en';
    titleEl.textContent = en ? 'Manual Ops vs. Matrix Efficiency Dumbbell Chart' : '传统手工运营与 Matrix 矩阵效能对比哑铃图';
    descEl.textContent = en
      ? 'Compares 8 operational metrics moving from traditional manual workflows to Matrix automation.'
      : '展示 8 项核心运营指标从传统手工基线跃升至 Matrix 自动化后的对比变化。';

    rowsG.innerHTML = '';
    rowEls.clear();
    getData().efficiencyComparison.forEach((d, idx) => {
      const diff = d.matrix - d.manual;
      const g = svg('g', {
        tabindex: 0, role: 'img',
        'aria-label': en
          ? `${d.item}: manual ${d.manual}%, Matrix ${d.matrix}%, change ${diff >= 0 ? '+' : '−'}${Math.abs(diff)} percentage points`
          : `${d.item}：传统手工 ${d.manual}%，Matrix ${d.matrix}%，变化 ${diff >= 0 ? '+' : '−'}${Math.abs(diff)} 个百分点`,
        style: 'cursor:pointer;transition:transform var(--d-3) var(--ease-in-out);'
      });
      const hit = svg('rect', { x: 0, y: 0, height: rowH, fill: 'transparent' });
      const label = svg('text', { x: 0, y: 26, class: 'svg-label', style: 'font-size:12px;', text: d.item });
      const line = svg('line', {
        y1: 22, y2: 22,
        stroke: diff >= 0 ? 'var(--violet)' : 'var(--vermilion)',
        'stroke-width': 2,
        style: `transition:transform var(--d-3) var(--ease-out);transition-delay:${REDUCED_MOTION ? 0 : idx * 55 + 100}ms;`
      });
      const dotMan = svg('circle', {
        cy: 22, r: 5, fill: 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': 2,
        style: `transition:opacity var(--d-2) var(--ease-out);transition-delay:${REDUCED_MOTION ? 0 : idx * 55}ms;`
      });
      const dotMat = svg('circle', {
        cy: 22, r: 6, fill: diff >= 0 ? 'var(--violet)' : 'var(--vermilion)',
        style: `transition:opacity var(--d-2) var(--ease-out);transition-delay:${REDUCED_MOTION ? 0 : idx * 55 + 320}ms;`
      });
      const deltaTxt = svg('text', {
        y: 26, 'text-anchor': 'end',
        style: `font-size:12.5px;font-weight:600;fill:${diff >= 0 ? 'var(--violet-ink)' : 'var(--vermilion-ink)'};`,
        text: `${diff >= 0 ? '+' : '−'}${Math.abs(diff)} pp`
      });

      const info = {
        cat: d.item,
        val: `${d.manual}% → ${d.matrix}%`,
        sub: en
          ? `Change vs. manual baseline: ${diff >= 0 ? '+' : '−'}${Math.abs(diff)} pp`
          : `较传统手工变化：${diff >= 0 ? '+' : '−'}${Math.abs(diff)} pp`
      };
      g.addEventListener('pointerenter', (e) => tt.show(g, info, e));
      g.addEventListener('pointermove', (e) => tt.show(g, info, e));
      g.addEventListener('pointerleave', tt.hide);
      g.addEventListener('focus', () => tt.show(g, info));
      g.addEventListener('blur', tt.hide);

      g.appendChild(hit);
      g.appendChild(label);
      g.appendChild(line);
      g.appendChild(dotMan);
      g.appendChild(dotMat);
      g.appendChild(deltaTxt);
      rowsG.appendChild(g);
      rowEls.set(d.id, { g, hit, label, line, dotMan, dotMat, deltaTxt, d });
    });
  }

  function layout() {
    const en = getLang() === 'en';
    const w = Math.max(280, host.clientWidth || 540);
    const stacked = w < (en ? 500 : 460);
    const rH = stacked ? 56 : rowH;
    const tPad = stacked ? 28 : topPad;
    const labelW = stacked ? 0 : (en ? 196 : 168);
    const deltaW = stacked ? 0 : 56;
    const plotL = stacked ? 8 : labelW;
    const plotR = stacked ? w - 12 : w - deltaW;
    const xScale = scaleLinear(0, 100, plotL, plotR);
    const sorted = getSorted();
    const h = tPad + sorted.length * rH + 34;
    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);

    gridG.innerHTML = '';
    gridG.appendChild(svg('circle', { cx: plotL + 5, cy: 10, r: 4.5, fill: 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': 2 }));
    gridG.appendChild(svg('text', { x: plotL + 14, y: 14, class: 'svg-micro', text: t('manualLegend') }));
    const matX = plotL + (en ? 98 : 82);
    gridG.appendChild(svg('circle', { cx: matX, cy: 10, r: 5, fill: 'var(--violet)' }));
    gridG.appendChild(svg('text', { x: matX + 10, y: 14, class: 'svg-micro', text: t('matrixLegend') }));

    for (let tick = 0; tick <= 100; tick += 20) {
      const x = xScale(tick);
      gridG.appendChild(svg('line', {
        x1: x, y1: tPad, x2: x, y2: h - 24,
        stroke: tick === 0 ? 'var(--ink)' : 'var(--rule)',
        'stroke-width': tick === 0 ? 1.5 : 1
      }));
      gridG.appendChild(svg('text', {
        x, y: h - 6, 'text-anchor': 'middle', class: 'svg-micro', text: `${tick}%`
      }));
    }

    sorted.forEach((d, rank) => {
      const refs = rowEls.get(d.id);
      if (!refs) return;
      const y = tPad + rank * rH;
      const trackY = stacked ? 36 : 22;
      const textY = stacked ? 15 : 26;
      refs.g.style.transform = `translate3d(0, ${y}px, 0)`;
      refs.hit.setAttribute('width', w);
      refs.hit.setAttribute('height', rH);
      refs.label.setAttribute('y', textY);

      const x1 = xScale(d.manual);
      const x2 = xScale(d.matrix);
      refs.line.setAttribute('x1', x1);
      refs.line.setAttribute('x2', x2);
      refs.line.setAttribute('y1', trackY);
      refs.line.setAttribute('y2', trackY);
      refs.line.style.transformOrigin = `${x1}px ${trackY}px`;
      refs.line.style.transform = revealed ? 'scaleX(1)' : 'scaleX(0)';
      refs.dotMan.setAttribute('cx', x1);
      refs.dotMan.setAttribute('cy', trackY);
      refs.dotMan.style.opacity = revealed ? '1' : '0';
      refs.dotMat.setAttribute('cx', x2);
      refs.dotMat.setAttribute('cy', trackY);
      refs.dotMat.style.opacity = revealed ? '1' : '0';
      refs.deltaTxt.setAttribute('x', w);
      refs.deltaTxt.setAttribute('y', textY);
    });
  }

  buildRows();
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(host);
  onLangChange(() => {
    buildRows();
    layout();
    capApi.refreshLang();
  });
  layout();

  document.querySelectorAll('[data-dumb-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sortBy = btn.getAttribute('data-dumb-sort');
      document.querySelectorAll('[data-dumb-sort]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      layout();
      capApi.refreshTable();
    });
  });

  return {
    reveal: () => {
      revealed = true;
      layout();
    }
  };
}

/* Reusable Signature Rotated-Numeral Bars (§04 & §10) */
export function renderRotatedBars(container, data, opts = {}, tt) {
  const maxVal = opts.maxVal || Math.max(...data.values);
  let currentVals = [...data.values];
  let currentLabels = [...data.labels];
  let revealed = REDUCED_MOTION;

  const wrap = el('div', { class: 'rot-bars-wrap' });
  const stage = el('div', {
    class: `rot-bars-stage ${opts.compact ? 'rot-bars-stage--outlook' : ''}`,
    role: 'group',
    'aria-label': opts.ariaLabel || 'Rotated percentage bar chart'
  });
  const labelsRow = el('div', { class: 'rot-bars-labels' });

  const barRefs = currentLabels.map((label, idx) => {
    const val = currentVals[idx];
    const delayMs = REDUCED_MOTION ? 0 : idx * 60;
    const fill = el('div', {
      class: 'rot-bar-fill',
      style: `background:${data.colors[idx]};transition-delay:${delayMs}ms;`
    });
    const anchor = el('div', {
      class: 'rot-num-anchor',
      style: `transition-delay:${REDUCED_MOTION ? 0 : idx * 60 + 280}ms;`
    });
    const numText = el('span', { class: 'rot-num-text is-active', text: `${val}%` });
    anchor.appendChild(numText);

    const onColor = (data.onColors && data.onColors[idx]) || 'var(--ink)';
    const anchorIn = el('div', {
      class: 'rot-num-anchor',
      style: `transition-delay:${REDUCED_MOTION ? 0 : idx * 60 + 280}ms;`
    });
    const numTextIn = el('span', {
      class: 'rot-num-text is-active',
      style: `color:${onColor};`,
      text: `${val}%`
    });
    anchorIn.appendChild(numTextIn);
    const clipLayer = el('div', {
      class: 'rot-bar-clip',
      'aria-hidden': 'true',
      style: `transition-delay:${delayMs}ms;`
    }, anchorIn);

    const btn = el('button', {
      type: 'button',
      class: 'rot-bar-btn',
      'aria-label': `${label}: ${val}%`
    }, [fill, anchor, clipLayer]);

    const showTip = (e) => {
      const info = opts.getTooltip ? opts.getTooltip(idx, currentVals[idx]) : {
        cat: currentLabels[idx], val: `${currentVals[idx]} %`, sub: ''
      };
      tt.show(btn, info, e);
    };
    btn.addEventListener('pointerenter', showTip);
    btn.addEventListener('pointermove', showTip);
    btn.addEventListener('pointerleave', tt.hide);
    btn.addEventListener('focus', () => showTip());
    btn.addEventListener('blur', tt.hide);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); barRefs[(idx + 1) % barRefs.length].btn.focus(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); barRefs[(idx - 1 + barRefs.length) % barRefs.length].btn.focus(); }
    });

    const lblNode = el('span', { class: 'rot-bar-label', text: label });
    stage.appendChild(btn);
    labelsRow.appendChild(lblNode);
    return { btn, fill, anchor, numText, anchorIn, numTextIn, onColor, lblNode };
  });

  wrap.appendChild(stage);
  wrap.appendChild(labelsRow);
  container.innerHTML = '';
  container.appendChild(wrap);

  function applyHeights() {
    barRefs.forEach((ref, idx) => {
      const ratio = revealed ? (currentVals[idx] / maxVal) : 0;
      const rStr = ratio.toFixed(4);
      ref.fill.style.transform = `scaleY(${rStr})`;
      ref.btn.style.setProperty('--bar-ratio', rStr);
    });
  }

  function swapNum(anchor, curEl, newStr, extraStyle) {
    if (REDUCED_MOTION) { curEl.textContent = newStr; return curEl; }
    curEl.classList.remove('is-active');
    curEl.classList.add('is-exiting');
    const fresh = el('span', { class: 'rot-num-text is-entering', style: extraStyle || null, text: newStr });
    anchor.appendChild(fresh);
    void fresh.offsetWidth;
    fresh.classList.remove('is-entering');
    fresh.classList.add('is-active');
    window.setTimeout(() => { if (curEl.parentNode === anchor) curEl.remove(); }, 620);
    return fresh;
  }

  function update(newVals) {
    currentVals = [...newVals];
    applyHeights();
    barRefs.forEach((ref, idx) => {
      const newStr = `${currentVals[idx]}%`;
      ref.btn.setAttribute('aria-label', `${currentLabels[idx]}: ${currentVals[idx]}%`);
      if (ref.numText.textContent === newStr) return;
      ref.numText = swapNum(ref.anchor, ref.numText, newStr, '');
      ref.numTextIn = swapNum(ref.anchorIn, ref.numTextIn, newStr, `color:${ref.onColor};`);
    });
  }

  function setLabels(newLabels) {
    currentLabels = [...newLabels];
    barRefs.forEach((ref, idx) => {
      ref.lblNode.textContent = currentLabels[idx];
      ref.btn.setAttribute('aria-label', `${currentLabels[idx]}: ${currentVals[idx]}%`);
    });
  }

  applyHeights();
  return { reveal: () => { revealed = true; applyHeights(); }, update, setLabels };
}

/* §04 Client Case Rotated KPI Bars */
export function initCaseBars(tt) {
  const host = document.getElementById('chart04');
  const live = document.getElementById('limitsLive');
  const leadKicker = document.getElementById('limitsLeadKicker');
  const leadNum = document.getElementById('limitsLeadNum');
  const leadCap = document.getElementById('limitsLeadCap');
  let activeKey = 'all';

  const initialCp = getData().casePerformance;
  const bars = renderRotatedBars(host, {
    labels: initialCp.labels,
    colors: initialCp.colors,
    onColors: ['var(--on-violet)', 'var(--on-vermilion)', 'var(--on-magenta)'],
    values: initialCp.clients[activeKey].values
  }, {
    maxVal: initialCp.maxAll,
    ariaLabel: 'Client benchmark rotated KPI bars',
    getTooltip: (idx, val) => {
      const en = getLang() === 'en';
      const cp = getData().casePerformance;
      const obj = cp.clients[activeKey];
      const baseVal = cp.clients.all.values[idx];
      const diff = val - baseVal;
      const diffTxt = activeKey === 'all'
        ? (en ? 'Full-sample verified average' : '全样本实测均值')
        : (en ? `${diff >= 0 ? '+' : '−'}${Math.abs(diff)} pp vs. all-case avg` : `较全样本均值 ${diff >= 0 ? '+' : '−'}${Math.abs(diff)} pp`);
      return {
        cat: `${obj.name} · ${cp.labels[idx]}`,
        val: `${val} %`,
        sub: en ? `Fleet n = ${obj.n} (${diffTxt})` : `账号规模 n = ${obj.n}（${diffTxt}）`
      };
    }
  }, tt);

  const capApi = renderFigureCaption('cap04', () => {
    const en = getLang() === 'en';
    const cp = getData().casePerformance;
    return {
      fig: 'FIG. 04',
      caption: en
        ? 'Switch flagship client benchmarks to audit scheduled delivery, organic hit rate, and anomaly pause share (Left/Right arrow keys supported).'
        : '按标杆客户切换实时检视排期执行、自然达标与异常拦截结构（支持左右方向键切换柱条）。',
      cols: en
        ? [
            { label: 'Benchmark', num: false },
            { label: 'Delivery (%)', num: true },
            { label: 'Hit Rate (%)', num: true },
            { label: 'Pause (%)', num: true },
            { label: 'Accounts', num: true }
          ]
        : [
            { label: '标杆项目', num: false },
            { label: '执行率 (%)', num: true },
            { label: '达标率 (%)', num: true },
            { label: '拦截率 (%)', num: true },
            { label: '账号数', num: true }
          ],
      getRows: () => Object.values(cp.clients).map((obj) => [
        obj.name, `${obj.values[0]} %`, `${obj.values[1]} %`, `${obj.values[2]} %`, String(obj.n)
      ])
    };
  });

  function syncLead() {
    const en = getLang() === 'en';
    const cp = getData().casePerformance;
    const obj = cp.clients[activeKey];
    bars.setLabels(cp.labels);
    live.textContent = en
      ? `${obj.name}: Delivery ${obj.values[0]}%, Target hit ${obj.values[1]}%, Anomaly pause ${obj.values[2]}%.`
      : `${obj.name}：排期执行 ${obj.values[0]}%，自然达标 ${obj.values[1]}%，风控拦截 ${obj.values[2]}%。`;
    if (leadKicker && leadNum && leadCap) {
      leadKicker.textContent = en
        ? `Verified Sample · ${obj.name} (n = ${obj.n} accounts)`
        : `实证样本 · ${obj.name}（n = ${obj.n} 账号）`;
      leadNum.textContent = obj.leadNum;
      leadCap.textContent = obj.leadCap;
    }
  }

  document.querySelectorAll('[data-limit-client]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeKey = btn.getAttribute('data-limit-client');
      document.querySelectorAll('[data-limit-client]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const obj = getData().casePerformance.clients[activeKey];
      bars.update(obj.values);
      syncLead();
      capApi.refreshTable();
    });
  });

  syncLead();
  onLangChange(() => {
    syncLead();
    capApi.refreshLang();
  });

  return bars;
}

/* §05 Scroll-Drawn Trajectory + 6-Step Workflow Milestone Explorer */
export function renderWorkflowTimeline(tt) {
  const lineHost = document.getElementById('chart05a');
  const tlHost = document.getElementById('chart05b');
  const detailBox = document.getElementById('timelineDetail');
  let activeIdx = 2;

  const lineSvg = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-labelledby': 'regTitle regDesc'
  });
  const titleEl = svg('title', { id: 'regTitle' });
  const descEl = svg('desc', { id: 'regDesc' });
  lineSvg.appendChild(titleEl);
  lineSvg.appendChild(descEl);

  const gridG = svg('g');
  const pathG = svg('g');
  const marksG = svg('g');
  lineSvg.appendChild(gridG);
  lineSvg.appendChild(pathG);
  lineSvg.appendChild(marksG);
  lineHost.innerHTML = '';
  lineHost.appendChild(lineSvg);

  const tlSvg = svg('svg', {
    style: 'width:100%;height:auto;display:block;overflow:visible;',
    role: 'group',
    'aria-label': 'Six-step social matrix workflow rail'
  });
  const tlMobileList = el('div', { class: 'tl-mobile-list', role: 'group', 'aria-label': 'Six-step workflow list', hidden: '' });
  tlHost.innerHTML = '';
  tlHost.appendChild(tlSvg);
  tlHost.appendChild(tlMobileList);

  let pathEl = null;
  let pathLen = 1;
  let markerEls = [];
  let tlButtons = [];
  let tlMobileButtons = [];
  let scrollProgress = REDUCED_MOTION ? 1 : 0;

  function updateDraw() {
    if (!pathEl) return;
    const p = REDUCED_MOTION ? 1 : scrollProgress;
    pathEl.style.strokeDashoffset = String(pathLen * (1 - p));
    markerEls.forEach(({ sq, lbl, frac }) => {
      const vis = p >= frac - 0.04 ? '1' : '0';
      sq.style.opacity = vis;
      if (lbl) lbl.style.opacity = vis;
    });
  }

  function renderDetail(idx) {
    activeIdx = idx;
    const ev = getData().workflowSteps[idx];
    detailBox.innerHTML = '';
    detailBox.appendChild(el('div', { class: 'timeline-detail-date', text: `${ev.stepLabel} · ${ev.module}` }));
    detailBox.appendChild(el('h3', { class: 'timeline-detail-title', text: ev.title }));
    detailBox.appendChild(el('p', { class: 'timeline-detail-body', text: ev.summary }));
    detailBox.appendChild(el('p', { class: 'timeline-detail-why' }, [
      el('strong', { text: t('whyPrefix') }),
      document.createTextNode(ev.why)
    ]));

    tlButtons.forEach((btn, i) => {
      const isAct = i === idx;
      btn.setAttribute('tabindex', isAct ? '0' : '-1');
      btn.setAttribute('aria-pressed', String(isAct));
      const r = btn.querySelector('rect[fill]:not([fill="transparent"])');
      if (r) r.setAttribute('fill', isAct ? 'var(--vermilion)' : 'var(--ink)');
    });
    tlMobileButtons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === idx)));
  }

  function layout() {
    const en = getLang() === 'en';
    const data = getData();
    titleEl.textContent = en ? 'Six-step Matrix Maturity Growth Curve' : '矩阵六步增长闭环爬坡曲线';
    descEl.textContent = en
      ? 'Scroll-drawn SVG line tracing organic maturity index from Step 01 Strategy to Step 06 Analytics.'
      : '随滚动绘制的 SVG 折线，展示从步骤 01 定方向到步骤 06 看结果的自然流量触达指数爬升。';

    const w = Math.max(280, lineHost.clientWidth || 540);
    const h = 250;
    const padL = 38;
    const padR = w < 420 ? 54 : 58;
    const padT = 24;
    const padB = 30;
    const xScale = scaleLinear(1, 6.2, padL, w - padR);
    const yScale = scaleLinear(0, 100, h - padB, padT);

    lineSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    gridG.innerHTML = '';
    pathG.innerHTML = '';
    marksG.innerHTML = '';
    markerEls = [];

    for (let tick = 0; tick <= 100; tick += 25) {
      const y = yScale(tick);
      gridG.appendChild(svg('line', {
        x1: padL, y1: y, x2: w - padR, y2: y,
        stroke: tick === 0 ? 'var(--ink)' : 'var(--rule)',
        'stroke-width': tick === 0 ? 1.5 : 1
      }));
      gridG.appendChild(svg('text', { x: padL - 8, y: y + 4, 'text-anchor': 'end', class: 'svg-micro', text: `${tick}` }));
    }

    const pts = data.workflowLine.map((d) => ({ x: xScale(d.step), y: yScale(d.value), d }));
    const dStr = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    pathEl = svg('path', { d: dStr, fill: 'none', stroke: 'var(--violet)', 'stroke-width': 2.2 });
    pathG.appendChild(pathEl);
    pathLen = pathEl.getTotalLength() || 1;
    pathEl.style.strokeDasharray = String(pathLen);

    pts.forEach((p, idx) => {
      gridG.appendChild(svg('text', { x: p.x, y: h - 8, 'text-anchor': 'middle', class: 'svg-micro', text: `0${p.d.step}` }));
      const sq = svg('rect', {
        x: p.x - 3.5, y: p.y - 3.5, width: 7, height: 7,
        fill: 'var(--violet)', tabindex: 0, role: 'img',
        'aria-label': en ? `${p.d.label}: maturity index ${p.d.value}` : `${p.d.label}：增长成熟度指数 ${p.d.value}`,
        style: 'cursor:pointer;transition:opacity 180ms var(--ease-out);'
      });
      const info = en
        ? { cat: p.d.label, val: `Index ${p.d.value} / 100`, sub: 'Click milestone below for module details' }
        : { cat: p.d.label, val: `指数 ${p.d.value} / 100`, sub: '点击下方对应节点查看模块说明' };
      sq.addEventListener('pointerenter', (e) => tt.show(sq, info, e));
      sq.addEventListener('pointermove', (e) => tt.show(sq, info, e));
      sq.addEventListener('pointerleave', tt.hide);
      sq.addEventListener('click', () => renderDetail(idx));
      marksG.appendChild(sq);

      let lbl = null;
      if (idx === pts.length - 1) {
        lbl = svg('text', {
          x: p.x + 10, y: p.y + 6,
          style: `font-size:${w < 400 ? 18 : 22}px;font-weight:600;fill:var(--ink);transition:opacity 200ms;`,
          text: `${p.d.value}%`
        });
        marksG.appendChild(lbl);
      }
      markerEls.push({ sq, lbl, frac: idx / (pts.length - 1) });
    });

    const compactTl = w < 520;
    tlSvg.innerHTML = '';
    tlButtons = [];
    tlMobileList.innerHTML = '';
    tlMobileButtons = [];

    if (compactTl) {
      tlSvg.setAttribute('viewBox', `0 0 ${w} 34`);
      tlSvg.appendChild(svg('line', { x1: padL, y1: 16, x2: w - padR, y2: 16, stroke: 'var(--ink)', 'stroke-width': 1.5 }));
      data.workflowSteps.forEach((ev, idx) => {
        const x = xScale(ev.pos);
        const gBtn = svg('g', {
          role: 'button', tabindex: idx === activeIdx ? 0 : -1,
          'aria-pressed': String(idx === activeIdx),
          'aria-label': `${ev.stepLabel} ${ev.short}`,
          style: 'cursor:pointer;'
        });
        gBtn.appendChild(svg('rect', { x: x - 10, y: 4, width: 20, height: 24, fill: 'transparent' }));
        gBtn.appendChild(svg('rect', { x: x - 5, y: 11, width: 10, height: 10, fill: idx === activeIdx ? 'var(--vermilion)' : 'var(--ink)' }));
        gBtn.addEventListener('click', () => renderDetail(idx));
        tlSvg.appendChild(gBtn);
        tlButtons.push(gBtn);

        const mBtn = el('button', { type: 'button', class: 'tl-mobile-btn', 'aria-pressed': String(idx === activeIdx) }, [
          el('span', { class: 'tl-mobile-sq', 'aria-hidden': 'true' }),
          el('span', { class: 'tl-mobile-date', text: ev.stepLabel }),
          el('span', { class: 'tl-mobile-title', text: `${ev.short} · ${ev.module}` })
        ]);
        mBtn.addEventListener('click', () => renderDetail(idx));
        tlMobileList.appendChild(mBtn);
        tlMobileButtons.push(mBtn);
      });
      tlMobileList.hidden = false;
    } else {
      tlMobileList.hidden = true;
      tlSvg.setAttribute('viewBox', `0 0 ${w} 134`);
      tlSvg.appendChild(svg('line', { x1: padL, y1: 18, x2: w - padR, y2: 18, stroke: 'var(--ink)', 'stroke-width': 1.5 }));
      const tierMap = [0, 1, 0, 1, 0, 1];
      data.workflowSteps.forEach((ev, idx) => {
        const x = xScale(ev.pos);
        const stack = tierMap[idx] || 0;
        const tickY = 18 + stack * 54;
        if (stack > 0) tlSvg.appendChild(svg('line', { x1: x, y1: 18, x2: x, y2: tickY, stroke: 'var(--rule)', 'stroke-width': 1 }));

        const gBtn = svg('g', {
          role: 'button', tabindex: idx === activeIdx ? 0 : -1,
          'aria-pressed': String(idx === activeIdx),
          'aria-label': `${ev.stepLabel} ${ev.short}: ${ev.title}`,
          style: 'cursor:pointer;'
        });
        gBtn.appendChild(svg('rect', { x: x - 14, y: tickY - 12, width: 28, height: 24, fill: 'transparent' }));
        gBtn.appendChild(svg('rect', { x: x - 6, y: tickY - 6, width: 12, height: 12, fill: idx === activeIdx ? 'var(--vermilion)' : 'var(--ink)' }));

        const anchor = idx === 0 ? 'start' : idx === 5 ? 'end' : 'middle';
        const tx = anchor === 'start' ? x - 6 : anchor === 'end' ? x + 6 : x;
        gBtn.appendChild(svg('text', { x: tx, y: tickY + 21, 'text-anchor': anchor, class: 'svg-micro', text: ev.stepLabel }));
        gBtn.appendChild(svg('text', { x: tx, y: tickY + 36, 'text-anchor': anchor, style: 'font-size:12px;font-weight:600;fill:var(--ink);', text: ev.short }));

        gBtn.addEventListener('click', () => renderDetail(idx));
        gBtn.addEventListener('focus', () => renderDetail(idx));
        gBtn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); const n = (idx + 1) % tlButtons.length; renderDetail(n); tlButtons[n].focus(); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); const p = (idx - 1 + tlButtons.length) % tlButtons.length; renderDetail(p); tlButtons[p].focus(); }
        });

        tlSvg.appendChild(gBtn);
        tlButtons.push(gBtn);
      });
    }

    updateDraw();
  }

  const capApi = renderFigureCaption('cap05', () => {
    const en = getLang() === 'en';
    const data = getData();
    return {
      fig: 'FIG. 05',
      caption: en
        ? 'Scroll-drawn cold-start maturity curve aligned directly to the six-step milestone rail below (Left/Right arrow keys supported).'
        : '随滚动实时描绘的矩阵冷启动增长曲线，与下方六步闭环节点严格对齐（支持左右方向键切换步骤）。',
      cols: en
        ? [
            { label: 'Stage', num: false },
            { label: 'Console Module', num: false },
            { label: 'Maturity Index', num: true }
          ]
        : [
            { label: '运营阶段', num: false },
            { label: '对应功能模块', num: false },
            { label: '增长成熟度指数', num: true }
          ],
      rows: data.workflowLine.map((d, i) => [d.label, data.workflowSteps[i].module, `${d.value} %`])
    };
  });

  new ResizeObserver(() => requestAnimationFrame(layout)).observe(lineHost);
  onLangChange(() => {
    layout();
    renderDetail(activeIdx);
    capApi.refreshLang();
  });
  layout();
  renderDetail(activeIdx);

  return {
    onScroll: (secEl) => {
      if (REDUCED_MOTION) return;
      const r = secEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.82;
      const end = vh * 0.36;
      const next = Math.max(0, Math.min(1, (start - r.top) / (start - end)));
      if (Math.abs(next - scrollProgress) > 0.004) {
        scrollProgress = next;
        updateDraw();
      }
    }
  };
}
