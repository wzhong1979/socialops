import { getData } from './data.js';
import { getLang, onLangChange, setLang, t } from './i18n.js';

export const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const fmt = (val, dec = 0) => new Intl.NumberFormat(getLang() === 'en' ? 'en-US' : 'zh-CN', {
  minimumFractionDigits: dec,
  maximumFractionDigits: dec
}).format(val);

export function scaleLinear(d0, d1, r0, r1) {
  const span = d1 - d0 || 1;
  return (v) => r0 + ((v - d0) / span) * (r1 - r0);
}

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined) continue;
    if (k === 'text') node.textContent = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'class') node.className = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, String(v));
  }
  for (const child of [].concat(children)) {
    if (child !== null && child !== undefined) {
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
  }
  return node;
}

export function svg(tag, attrs = {}, children = []) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined) continue;
    if (k === 'text') node.textContent = v;
    else node.setAttribute(k, String(v));
  }
  for (const child of [].concat(children)) {
    if (child !== null && child !== undefined) node.appendChild(child);
  }
  return node;
}

export function renderFigureCaption(targetId, getOpts) {
  const host = document.getElementById(targetId);
  if (!host) return { refreshTable: () => {}, refreshLang: () => {} };
  const tblId = `${targetId}-tbl`;
  let isOpen = false;

  const btn = el('button', {
    type: 'button',
    class: 'fig-table-btn',
    'aria-expanded': 'false',
    'aria-controls': tblId
  });
  const wrap = el('div', { class: 'fig-table-wrap', id: tblId, hidden: '' });
  const figSpan = el('span', { class: 'micro-upper' });
  const capSpan = el('span', { class: 'fig-text' });
  const srcSpan = el('span', { class: 'mono-meta' });

  function resolveOpts() {
    return typeof getOpts === 'function' ? getOpts() : getOpts;
  }

  function buildTable() {
    wrap.innerHTML = '';
    const opts = resolveOpts();
    const rows = typeof opts.getRows === 'function' ? opts.getRows() : opts.rows;
    const thead = el('thead', {}, el('tr', {}, opts.cols.map((c) =>
      el('th', { class: c.num ? 'is-num' : '', scope: 'col', text: c.label })
    )));
    const tbody = el('tbody', {}, rows.map((r) =>
      el('tr', {}, r.map((cell, idx) =>
        el('td', { class: opts.cols[idx] && opts.cols[idx].num ? 'is-num' : '', text: String(cell) })
      ))
    ));
    wrap.appendChild(el('table', { class: 'data-table' }, [thead, tbody]));
  }

  function syncText() {
    const opts = resolveOpts();
    figSpan.textContent = opts.fig;
    capSpan.textContent = opts.caption;
    srcSpan.textContent = opts.source || t('defaultSource');
    btn.textContent = isOpen ? t('hideTable') : t('viewTable');
    if (isOpen) buildTable();
  }

  btn.addEventListener('click', () => {
    isOpen = !isOpen;
    if (isOpen) buildTable();
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.textContent = isOpen ? t('hideTable') : t('viewTable');
    wrap.hidden = !isOpen;
  });

  const cap = el('div', { class: 'fig-caption' }, [
    el('div', { class: 'fig-meta' }, [figSpan, capSpan, srcSpan]),
    btn
  ]);
  host.innerHTML = '';
  host.appendChild(cap);
  host.appendChild(wrap);
  syncText();

  return {
    refreshTable: () => { if (isOpen) buildTable(); },
    refreshLang: syncText
  };
}

export function initTooltip() {
  const tt = document.getElementById('tt');
  const ttCat = document.getElementById('ttCat');
  const ttVal = document.getElementById('ttVal');
  const ttSub = document.getElementById('ttSub');
  const live = document.getElementById('liveRegion');
  let activeOwner = null;

  function clampPosition(x, y) {
    const pad = 12;
    const rect = tt.getBoundingClientRect();
    const maxX = window.innerWidth - rect.width - pad;
    const maxY = window.innerHeight - rect.height - pad;
    return {
      x: Math.max(pad, Math.min(x, maxX)),
      y: Math.max(48, Math.min(y, maxY))
    };
  }

  function show(owner, data, pointerEvent) {
    if (activeOwner && activeOwner !== owner) activeOwner.removeAttribute('aria-describedby');
    activeOwner = owner;
    ttCat.textContent = data.cat || '';
    ttVal.textContent = data.val || '';
    ttSub.textContent = data.sub || '';
    tt.hidden = false;
    tt.classList.add('is-visible');
    if (owner) owner.setAttribute('aria-describedby', 'tt');
    live.textContent = [data.cat, data.val, data.sub].filter(Boolean).join(getLang() === 'en' ? ', ' : '，');

    let x;
    let y;
    if (pointerEvent && typeof pointerEvent.clientX === 'number') {
      x = pointerEvent.clientX + 16;
      y = pointerEvent.clientY + 16;
      const rect = tt.getBoundingClientRect();
      if (x + rect.width > window.innerWidth - 12) x = pointerEvent.clientX - rect.width - 16;
      if (y + rect.height > window.innerHeight - 12) y = pointerEvent.clientY - rect.height - 16;
    } else if (owner) {
      const or = owner.getBoundingClientRect();
      const tr = tt.getBoundingClientRect();
      x = or.left + or.width / 2 - tr.width / 2;
      y = or.top - tr.height - 10;
      if (y < 48) y = or.bottom + 10;
    } else {
      x = 16;
      y = 56;
    }
    const pos = clampPosition(x, y);
    tt.style.transform = `translate3d(${Math.round(pos.x)}px, ${Math.round(pos.y)}px, 0)`;
  }

  function hide() {
    if (activeOwner) {
      activeOwner.removeAttribute('aria-describedby');
      activeOwner = null;
    }
    tt.classList.remove('is-visible');
    tt.hidden = true;
  }

  window.addEventListener('scroll', hide, { passive: true });
  document.addEventListener('pointerdown', (e) => {
    if (activeOwner && !activeOwner.contains(e.target) && !tt.contains(e.target)) hide();
  });

  return { show, hide };
}

export function countUp(node) {
  const target = parseFloat(node.getAttribute('data-countup'));
  const decimals = parseInt(node.getAttribute('data-decimals') || '0', 10);
  if (Number.isNaN(target)) return;
  if (REDUCED_MOTION) {
    node.textContent = fmt(target, decimals);
    return;
  }
  const dur = 1200;
  const start = performance.now();
  function tick(now) {
    const tNorm = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - tNorm, 3);
    node.textContent = fmt(target * eased, decimals);
    if (tNorm < 1) requestAnimationFrame(tick);
    else node.textContent = fmt(target, decimals);
  }
  requestAnimationFrame(tick);
}

export function initLangToggle(tooltipController) {
  const btn = document.getElementById('langToggleBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    tooltipController.hide();
    setLang(getLang() === 'zh' ? 'en' : 'zh');
  });
}

export function initPager() {
  const links = Array.from(document.querySelectorAll('.pager-link'));
  const circle = document.getElementById('pagerCircle');
  const folioL = document.getElementById('bandFolioLeft');
  const folioR = document.getElementById('bandFolioRight');
  const bandTitle = document.getElementById('bandTitle');
  const mobileNum = document.getElementById('pagerMobileNum');
  const toggleBtn = document.getElementById('pagerToggle');
  const dropdown = document.getElementById('pagerMenu');
  const dropdownList = document.getElementById('pagerDropdownList');
  const prevBtn = document.getElementById('pagerPrev');
  const nextBtn = document.getElementById('pagerNext');
  const sectionIds = getData().sections.map((s) => s.id);
  const sections = sectionIds.map((id) => document.getElementById(id));
  let activeIdx = 0;

  function buildDropdown() {
    const dataSecs = getData().sections;
    dropdownList.innerHTML = '';
    dataSecs.forEach((s, idx) => {
      const a = el('a', { href: `#${s.id}`, 'data-msec': idx }, [
        el('span', { class: 'num', text: s.num }),
        el('span', { text: s.short })
      ]);
      if (idx === activeIdx) a.setAttribute('aria-current', 'true');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        closeDropdown();
        jumpTo(idx);
      });
      dropdownList.appendChild(el('li', {}, a));
    });
    links.forEach((a, idx) => {
      const s = dataSecs[idx];
      if (!s) return;
      a.setAttribute('aria-label', getLang() === 'en' ? `Section ${idx + 1}: ${s.short}` : `第 ${idx + 1} 章：${s.short}`);
    });
    bandTitle.textContent = dataSecs[activeIdx].short;
  }

  function updateCircle(idx) {
    if (!links[idx] || !circle) return;
    circle.style.transform = `translate3d(${idx * 24 + 2}px, 0, 0)`;
  }

  function setActive(idx, updateHash = true) {
    const dataSecs = getData().sections;
    if (idx < 0 || idx >= dataSecs.length) return;
    const changed = idx !== activeIdx;
    activeIdx = idx;
    const sec = dataSecs[idx];
    links.forEach((a, i) => {
      if (i === idx) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    dropdownList.querySelectorAll('a').forEach((a, i) => {
      if (i === idx) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    updateCircle(idx);
    folioL.textContent = sec.folioL;
    folioR.textContent = sec.folioR;
    mobileNum.textContent = sec.num;
    if (changed) {
      if (REDUCED_MOTION) {
        bandTitle.textContent = sec.short;
      } else {
        bandTitle.classList.add('is-fading');
        window.setTimeout(() => {
          bandTitle.textContent = getData().sections[activeIdx].short;
          bandTitle.classList.remove('is-fading');
        }, 90);
      }
    }
    if (updateHash && window.location.hash !== `#${sec.id}`) {
      try { history.replaceState(null, '', `#${sec.id}`); } catch (_) {}
    }
  }

  function jumpTo(idx) {
    if (idx < 0 || idx >= sections.length) return;
    const secEl = sections[idx];
    const heading = secEl.querySelector('h1, h2');
    secEl.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
    if (heading) {
      window.setTimeout(() => heading.focus({ preventScroll: true }), REDUCED_MOTION ? 0 : 350);
    }
  }

  function openDropdown() {
    dropdown.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
  }
  function closeDropdown(returnFocus = false) {
    if (dropdown.hidden) return;
    dropdown.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggleBtn.focus();
  }

  links.forEach((a, idx) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      jumpTo(idx);
    });
  });

  toggleBtn.addEventListener('click', () => {
    if (toggleBtn.getAttribute('aria-expanded') === 'true') closeDropdown();
    else openDropdown();
  });
  prevBtn.addEventListener('click', () => jumpTo(Math.max(0, activeIdx - 1)));
  nextBtn.addEventListener('click', () => jumpTo(Math.min(sections.length - 1, activeIdx + 1)));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.getAttribute('data-sec-index'), 10);
        if (!Number.isNaN(idx)) setActive(idx, true);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach((s) => io.observe(s));

  buildDropdown();
  setActive(0, false);
  onLangChange(buildDropdown);

  return {
    getActive: () => activeIdx,
    jumpTo,
    closeDropdown,
    isDropdownOpen: () => !dropdown.hidden
  };
}

export function initThemePanel(pager, tooltipController) {
  const STORAGE_KEY = 'matrix.folio.theme.v1';
  const DEFAULT_THEME = 'lavender-press';
  const panel = document.getElementById('themePanel');
  const inner = document.getElementById('themePanelInner');
  const btn = document.getElementById('themePanelBtn');
  const closeBtn = document.getElementById('themePanelClose');
  const list = document.getElementById('themeList');
  const resetBtn = document.getElementById('themeReset');
  const storageNote = document.getElementById('themeStorageNote');
  const statusEl = document.getElementById('themeStatus');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let storageOk = true;
  try {
    localStorage.setItem('matrix.folio.test', '1');
    localStorage.removeItem('matrix.folio.test');
  } catch (_) {
    storageOk = false;
  }

  let radios = [];
  let persistTimer = null;
  let fadeTimer = null;
  let lastFocus = null;
  let closing = false;

  function buildThemeList() {
    const activeId = document.documentElement.dataset.theme || DEFAULT_THEME;
    const legend = list.querySelector('legend');
    list.innerHTML = '';
    if (legend) list.appendChild(legend);

    getData().themes.forEach((th) => {
      const radio = el('input', { type: 'radio', name: 'theme', value: th.id, class: 'theme-radio' });
      radio.checked = (th.id === activeId);
      radio.addEventListener('change', () => {
        if (radio.checked) switchTheme(radio.value, { persist: true, announce: true });
      });
      const swatch = el('span', { class: 'theme-swatch', 'data-swatch': th.id, 'aria-hidden': 'true' }, [
        el('span', { class: 'sw-band' }),
        el('span', { class: 'sw-mid' }, [
          el('span', { class: 'sw-line' }),
          el('span', { class: 'sw-bars' }, [el('i'), el('i'), el('i')])
        ]),
        el('span', { class: 'sw-ramp' }, [el('i'), el('i'), el('i'), el('i'), el('i'), el('i')])
      ]);
      const body = el('span', { class: 'theme-opt-body' }, [
        swatch,
        el('span', { class: 'theme-opt-text' }, [
          el('span', { class: 'theme-opt-name', text: th.name }),
          el('span', { class: 'theme-opt-desc', text: th.desc })
        ]),
        el('span', { class: 'theme-opt-mark', 'aria-hidden': 'true' })
      ]);
      list.appendChild(el('label', { class: 'theme-opt' }, [radio, body]));
    });
    radios = Array.from(list.querySelectorAll('.theme-radio'));
    if (storageNote) storageNote.textContent = storageOk ? t('themeSaved') : t('themeStorageDisabled');
  }

  function syncThemeColorMeta() {
    if (!themeMeta) return;
    const bandColor = getComputedStyle(document.documentElement).getPropertyValue('--band').trim();
    if (bandColor) themeMeta.setAttribute('content', bandColor);
  }

  function applyTheme(id, opts = {}) {
    const themes = getData().themes;
    const themeObj = themes.find((th) => th.id === id) || themes[0];
    const safeId = themeObj.id;
    document.documentElement.dataset.theme = safeId;
    radios.forEach((r) => { r.checked = (r.value === safeId); });
    const isDefault = safeId === DEFAULT_THEME;
    resetBtn.disabled = isDefault;
    resetBtn.setAttribute('aria-disabled', String(isDefault));
    syncThemeColorMeta();

    if (opts.announce !== false) statusEl.textContent = `${t('themeAnnouncePre')}${themeObj.name}`;
    if (opts.persist !== false && storageOk) {
      clearTimeout(persistTimer);
      persistTimer = window.setTimeout(() => {
        try {
          if (opts.remove) localStorage.removeItem(STORAGE_KEY);
          else localStorage.setItem(STORAGE_KEY, safeId);
        } catch (_) {
          storageOk = false;
        }
      }, opts.immediate ? 0 : 150);
    }
  }

  function switchTheme(id, opts = {}) {
    const current = document.documentElement.dataset.theme || DEFAULT_THEME;
    if (current === id && !opts.force) return;
    if (REDUCED_MOTION) {
      applyTheme(id, opts);
      return;
    }
    if (typeof document.startViewTransition === 'function') {
      try {
        document.startViewTransition(() => applyTheme(id, opts));
        return;
      } catch (_) {}
    }
    clearTimeout(fadeTimer);
    document.documentElement.classList.add('theme-fading');
    applyTheme(id, opts);
    fadeTimer = window.setTimeout(() => document.documentElement.classList.remove('theme-fading'), 450);
  }

  resetBtn.addEventListener('click', () => {
    switchTheme(DEFAULT_THEME, { persist: true, remove: true, immediate: true, announce: true });
  });

  function openPanel() {
    if (panel.open) return;
    closing = false;
    if (pager && pager.isDropdownOpen()) pager.closeDropdown(false);
    tooltipController.hide();
    const ae = document.activeElement;
    lastFocus = (ae && ae !== document.body && ae instanceof HTMLElement) ? ae : btn;
    document.documentElement.classList.add('panel-open');
    panel.showModal();
    btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      panel.classList.add('is-open');
      const checked = panel.querySelector('.theme-radio:checked') || radios[0];
      if (checked) checked.focus({ preventScroll: true });
    });
  }

  function finishClose() {
    if (!panel.open) return;
    panel.close();
    btn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('panel-open');
    closing = false;
    const target = (lastFocus && document.contains(lastFocus)) ? lastFocus : btn;
    if (target && typeof target.focus === 'function') target.focus();
  }

  function closePanel() {
    if (!panel.open || closing) return;
    closing = true;
    panel.classList.remove('is-open');
    let done = false;
    const onDone = (e) => {
      if (e && e.target !== panel) return;
      if (done) return;
      done = true;
      panel.removeEventListener('transitionend', onDone);
      finishClose();
    };
    panel.addEventListener('transitionend', onDone);
    window.setTimeout(() => {
      if (!done) {
        done = true;
        panel.removeEventListener('transitionend', onDone);
        finishClose();
      }
    }, REDUCED_MOTION ? 140 : 300);
  }

  btn.addEventListener('click', () => (panel.open ? closePanel() : openPanel()));
  closeBtn.addEventListener('click', closePanel);
  panel.addEventListener('cancel', (e) => { e.preventDefault(); closePanel(); });
  panel.addEventListener('click', (e) => {
    if (e.target !== panel) return;
    const rect = inner.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closePanel();
  });

  const bandEl = document.querySelector('.band');
  const bandInner = document.querySelector('.band-inner');
  function fitBand() {
    if (!bandEl || !bandInner) return;
    bandEl.classList.remove('band--hide-label', 'band--hide-folio');
    const vw = window.innerWidth;
    if (vw >= 768 && vw <= 1023) {
      if (bandInner.scrollWidth > bandInner.clientWidth) bandEl.classList.add('band--hide-label');
      if (bandInner.scrollWidth > bandInner.clientWidth) bandEl.classList.add('band--hide-folio');
    }
  }
  if (bandInner) {
    new ResizeObserver(() => requestAnimationFrame(fitBand)).observe(bandInner);
    window.addEventListener('resize', () => requestAnimationFrame(fitBand), { passive: true });
    fitBand();
  }

  buildThemeList();
  const initial = document.documentElement.getAttribute('data-theme') || DEFAULT_THEME;
  applyTheme(initial, { persist: false, announce: false });
  onLangChange(() => {
    buildThemeList();
    fitBand();
  });

  return { isOpen: () => panel.open, open: openPanel, close: closePanel };
}

export function initConsultModal(tooltipController) {
  const modal = document.getElementById('consultModal');
  const inner = document.getElementById('consultModalInner');
  const closeBtn = document.getElementById('consultModalClose');
  const form = document.getElementById('consultForm');
  const successBox = document.getElementById('consultSuccess');
  const resetFormBtn = document.getElementById('consultResetBtn');
  const planSelect = document.getElementById('consultPlan');
  const scaleSelect = document.getElementById('consultScale');
  const errEl = document.getElementById('consultError');
  const selectedPlatforms = new Set(['TikTok', 'Instagram']);
  let lastFocus = null;
  let closing = false;

  document.querySelectorAll('[data-platform-toggle]').forEach((btn) => {
    const plat = btn.getAttribute('data-platform-toggle');
    btn.setAttribute('aria-pressed', String(selectedPlatforms.has(plat)));
    btn.addEventListener('click', () => {
      if (selectedPlatforms.has(plat) && selectedPlatforms.size === 1) return;
      if (selectedPlatforms.has(plat)) selectedPlatforms.delete(plat);
      else selectedPlatforms.add(plat);
      btn.setAttribute('aria-pressed', String(selectedPlatforms.has(plat)));
    });
  });

  function openModal(planKey, prefillNote) {
    if (modal.open) return;
    closing = false;
    tooltipController.hide();
    if (planKey && planSelect) planSelect.value = planKey;
    const noteEl = document.getElementById('consultNote');
    if (noteEl && typeof prefillNote === 'string' && prefillNote.trim()) {
      noteEl.value = prefillNote.trim();
    }
    errEl.textContent = '';
    form.hidden = false;
    successBox.hidden = true;
    const ae = document.activeElement;
    lastFocus = (ae && ae !== document.body && ae instanceof HTMLElement) ? ae : null;
    document.documentElement.classList.add('panel-open');
    modal.showModal();
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      const firstInput = document.getElementById('consultName');
      if (firstInput) firstInput.focus({ preventScroll: true });
    });
  }

  function finishClose() {
    if (!modal.open) return;
    modal.close();
    document.documentElement.classList.remove('panel-open');
    closing = false;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function closeModal() {
    if (!modal.open || closing) return;
    closing = true;
    modal.classList.remove('is-open');
    window.setTimeout(finishClose, REDUCED_MOTION ? 120 : 260);
  }

  document.querySelectorAll('[data-open-consult]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.getAttribute('data-open-consult') || 'team');
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); });
  modal.addEventListener('click', (e) => {
    if (e.target !== modal) return;
    const rect = inner.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('consultName').value.trim();
    const contact = document.getElementById('consultContact').value.trim();
    const scaleText = scaleSelect.options[scaleSelect.selectedIndex]?.textContent || scaleSelect.value;
    const planText = planSelect.options[planSelect.selectedIndex]?.textContent || planSelect.value;
    if (!name || !contact) {
      errEl.textContent = t('consultErr');
      return;
    }
    errEl.textContent = '';
    const tpl = t('consultSummaryTpl');
    document.getElementById('consultSummaryText').textContent =
      typeof tpl === 'function' ? tpl(name, planText, scaleText, Array.from(selectedPlatforms).join(' / ')) : name;
    form.hidden = true;
    successBox.hidden = false;
  });

  resetFormBtn.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    successBox.hidden = true;
    document.getElementById('consultName').focus();
  });

  return { isOpen: () => modal.open, open: openModal, close: closeModal };
}

export function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const icon = btn.querySelector('.faq-icon');
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  });
}

export function initReveal(callbacks) {
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  const countEls = Array.from(document.querySelectorAll('[data-countup]'));

  if (REDUCED_MOTION) {
    revealEls.forEach((sec) => sec.classList.add('is-in'));
    Object.values(callbacks).forEach((fn) => { if (typeof fn === 'function') fn(); });
    countEls.forEach(countUp);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const sec = entry.target;
      sec.classList.add('is-in');
      io.unobserve(sec);
      if (callbacks[sec.id]) callbacks[sec.id]();
      sec.querySelectorAll('[data-countup]').forEach(countUp);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });

  revealEls.forEach((s) => io.observe(s));
}

export function initScrollLoop(onRegScroll) {
  const progressBar = document.getElementById('scrollProgress');
  const sec05 = document.getElementById('s05');
  let ticking = false;

  function frame() {
    ticking = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
    if (onRegScroll && sec05) onRegScroll(sec05);
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(frame);
    }
  }, { passive: true });
  frame();
}

export function initShortcuts(pager, themePanel, consultModal, tooltipController) {
  const gridOverlay = document.getElementById('gridOverlay');

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      tooltipController.hide();
      if (pager.isDropdownOpen()) pager.closeDropdown(true);
      return;
    }
    if ((themePanel && themePanel.isOpen()) || (consultModal && consultModal.isOpen())) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const key = e.key.toLowerCase();
    if (key === 'j') {
      e.preventDefault();
      pager.jumpTo(Math.min(getData().sections.length - 1, pager.getActive() + 1));
    } else if (key === 'k') {
      e.preventDefault();
      pager.jumpTo(Math.max(0, pager.getActive() - 1));
    } else if (key === 'g') {
      e.preventDefault();
      gridOverlay.classList.toggle('is-on');
    } else if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      const idx = e.key === '0' ? 9 : parseInt(e.key, 10) - 1;
      pager.jumpTo(idx);
    }
  });
}
