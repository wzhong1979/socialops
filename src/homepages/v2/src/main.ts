import {
  NAV_ITEMS,
  TOKENS,
  TRACK_COLORS,
  tBi,
  type Lang,
} from "./data";
import { renderHome, type AppContext } from "./homeView";
import {
  esc,
  initPixelTrail,
  playPixelWipe,
  svgBitmapText,
  tooltip,
} from "./pixelEngine";
import {
  renderBadgeMaker,
  renderCaseDetail,
  renderCasesIndex,
  renderConsole,
  renderPlatforms,
  renderPricing,
} from "./subViews";
import { renderRefurbishedPage } from "./refurbishedPage";
import { REF_CONTACT_URL } from "./refurbishedData";
import { LOGIN_URL, WORKSPACE_URL } from "../../../shared/links";

type ConsoleTab = "agent" | "calendar" | "automation" | "devices";

const STORAGE_LANG_KEY = "matrix_lang_v1";
const STORAGE_MOTION_KEY = "matrix_motion_v1";

function loadInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // Ignore storage errors inside restricted frames.
  }
  return "zh";
}

function loadInitialMotion(): boolean {
  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const saved = window.localStorage.getItem(STORAGE_MOTION_KEY);
    if (saved === "0") return false;
    if (saved === "1") return !prefersReduced;
  } catch {
    // Ignore storage errors.
  }
  return !prefersReduced;
}

const state = {
  lang: loadInitialLang(),
  motionOn: loadInitialMotion(),
  consoleTab: "agent" as ConsoleTab,
  preselectedPlan: null as string | null,
  preselectedPlatform: null as string | null,
  scrollAfterRoute: null as string | null,
  menuOpen: false,
  hasRenderedInitial: false,
  routeCleanup: [] as (() => void)[],
  observerCleanup: [] as (() => void)[],
};

function syncDocumentClasses() {
  document.documentElement.classList.toggle("motion-on", state.motionOn);
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll<HTMLAnchorElement>('[data-so-workbench]').forEach(link => {
    link.href = WORKSPACE_URL;
    link.textContent = state.lang === 'zh' ? '进入工作台 →' : 'Enter workbench →';
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-so-login]').forEach(link => {
    link.href = LOGIN_URL;
    link.textContent = state.lang === 'zh' ? '登录工作台' : 'Log in to workbench';
  });
}

function setMotion(on: boolean) {
  state.motionOn = on;
  try {
    window.localStorage.setItem(STORAGE_MOTION_KEY, on ? "1" : "0");
  } catch {
    // Ignore storage errors.
  }
  syncDocumentClasses();
  renderChrome();
  if (!on) {
    document.querySelectorAll(".reveal-text, .reveal-block").forEach((el) => {
      el.classList.add("is-shown");
    });
  }
  window.dispatchEvent(
    new CustomEvent("matrix:motionchange", { detail: { on } })
  );
}

function setLang(lang: Lang) {
  if (state.lang === lang) return;
  state.lang = lang;
  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage errors.
  }
  syncDocumentClasses();
  renderChrome();
  renderCurrentRoute(false);
}

function attachLogoHoverJitter(linkEl: HTMLElement | null) {
  if (!linkEl) return;
  let timer: number | null = null;
  let stepIdx = 0;

  const clearJitter = () => {
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
    }
    linkEl.querySelectorAll<SVGRectElement>("rect[data-gx]").forEach((r) => {
      r.removeAttribute("transform");
    });
  };

  linkEl.addEventListener("pointerenter", () => {
    if (!state.motionOn) return;
    clearJitter();
    const rects = Array.from(
      linkEl.querySelectorAll<SVGRectElement>("rect[data-gx]")
    );
    const totalSteps = 3;
    stepIdx = 0;

    const tick = () => {
      stepIdx += 1;
      if (stepIdx > totalSteps) {
        clearJitter();
        return;
      }
      const amp = stepIdx === 2 ? 2 : 1;
      rects.forEach((r, idx) => {
        const gx = parseInt(r.getAttribute("data-gx") || "0", 10);
        const gy = parseInt(r.getAttribute("data-gy") || "0", 10);
        const seed = (gx * 5 + gy * 4 + stepIdx * 13 + idx) % 7;
        const dx = seed === 0 ? -amp : seed === 1 ? amp : 0;
        const dy = seed === 2 ? -amp : seed === 3 ? amp : 0;
        if (dx !== 0 || dy !== 0) {
          r.setAttribute("transform", `translate(${dx} ${dy})`);
        } else {
          r.removeAttribute("transform");
        }
      });
      timer = window.setTimeout(tick, 60);
    };
    tick();
  });

  linkEl.addEventListener("pointerleave", clearJitter);
  linkEl.addEventListener("blur", clearJitter);
}

function getNormalizedPath(): string {
  const raw = window.location.hash || "#/";
  const cleaned = raw.replace(/^#/, "");
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

function updateActiveNav() {
  const path = getNormalizedPath();
  document
    .querySelectorAll<HTMLAnchorElement>("#header-nav a, #menu-nav a")
    .forEach((a) => {
      const target = (a.getAttribute("href") || "").replace(/^#/, "");
      const isActive =
        path === target || (target === "/cases" && path.startsWith("/cases/"));
      if (isActive) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
}

function closeMenu(immediate = false) {
  const menuEl = document.getElementById("menu");
  const openBtn = document.getElementById("menu-open-btn");
  if (!menuEl || !state.menuOpen) return;

  const finalize = () => {
    state.menuOpen = false;
    menuEl.classList.remove("is-open");
    menuEl.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("menu-open");
    openBtn?.setAttribute("aria-expanded", "false");
    openBtn?.focus();
  };

  if (immediate || !state.motionOn) {
    finalize();
  } else {
    playPixelWipe(state.motionOn, finalize);
  }
}

function openMenu() {
  const menuEl = document.getElementById("menu");
  const openBtn = document.getElementById("menu-open-btn");
  const closeBtn = document.getElementById("menu-close-btn");
  if (!menuEl || state.menuOpen) return;

  const activate = () => {
    state.menuOpen = true;
    menuEl.classList.add("is-open");
    menuEl.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("menu-open");
    openBtn?.setAttribute("aria-expanded", "true");
    closeBtn?.focus();
  };

  if (state.motionOn) {
    playPixelWipe(state.motionOn, activate);
  } else {
    activate();
  }
}

function buildFooterStaircase(): string {
  const count = 96;
  const cells: string[] = [];
  for (let i = 0; i < count; i++) {
    const color = TRACK_COLORS[i % TRACK_COLORS.length];
    cells.push(`<rect x="${i * 10}" y="0" width="10" height="8" fill="${color}"/>`);
  }
  return `<svg class="footer-staircase" viewBox="0 0 ${count * 10} 8" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">${cells.join("")}</svg>`;
}

function renderChrome() {
  const lang = state.lang;

  // Skip link
  const skipLink = document.getElementById("skip-link");
  if (skipLink) {
    skipLink.textContent =
      lang === "zh" ? "跳至主内容" : "Skip to main content";
  }

  // Header Logo (only build once to keep hover jitter listener clean)
  const logoLink = document.getElementById("header-logo-link");
  if (logoLink) {
    logoLink.setAttribute(
      "aria-label",
      lang === "zh"
        ? "Matrix Social Studio — 返回首页"
        : "Matrix Social Studio — Home"
    );
    if (!logoLink.dataset.logoBuilt) {
      logoLink.innerHTML = svgBitmapText("MATRIX/OS", 3, "currentColor", {
        perCell: true,
        className: "logo-svg",
        ariaHidden: true,
      });
      logoLink.dataset.logoBuilt = "1";
      attachLogoHoverJitter(logoLink);
    }
  }

  // Menu Logo
  const menuLogo = document.getElementById("menu-logo-link");
  if (menuLogo && !menuLogo.dataset.logoBuilt) {
    menuLogo.innerHTML = svgBitmapText("MATRIX/OS", 3, "currentColor", {
      perCell: false,
      className: "logo-svg",
      ariaHidden: true,
    });
    menuLogo.dataset.logoBuilt = "1";
  }

  const path = getNormalizedPath();
  const isV2 = path === "/v2";

  const v2NavItems = [
    { scrollId: "v2-platforms", label: lang === "zh" ? "平台覆盖" : "Platforms" },
    { scrollId: "v2-workflow", label: lang === "zh" ? "内容工作流" : "Workflow" },
    { scrollId: "v2-dashboard", label: lang === "zh" ? "系统界面" : "Console" },
    { scrollId: "v2-mcp", label: "MCP" },
    { scrollId: "v2-cases", label: lang === "zh" ? "客户案例" : "Cases" },
    { scrollId: "v2-pricing", label: lang === "zh" ? "套餐方案" : "Pricing" },
    { scrollId: "v2-faq", label: lang === "zh" ? "常见问题" : "FAQ" },
  ];

  // Desktop nav
  const headerNav = document.getElementById("header-nav");
  if (headerNav) {
    headerNav.setAttribute(
      "aria-label",
      lang === "zh" ? "主导航" : "Primary navigation"
    );
    if (isV2) {
      headerNav.innerHTML = [
        `<a class="nav-link u-anim t-small" href="#/">${esc(lang === "zh" ? "← 首页一" : "← Home V1")}</a>`,
        ...v2NavItems.map(
          (item) =>
            `<a class="nav-link u-anim t-small" href="#/v2" data-v2-scroll="${item.scrollId}">${esc(item.label)}</a>`
        ),
        `<a class="nav-link u-anim t-small v2-nav-login-btn" href="${LOGIN_URL}" target="_top" data-so-login>${esc(lang === "zh" ? "登录工作台" : "Log in")}</a>`,
      ].join("");
    } else {
      headerNav.innerHTML = NAV_ITEMS.map(
        (item) =>
          `<a class="nav-link u-anim t-small" href="${esc(item.href)}">${esc(
            tBi(item.label, lang)
          )}</a>`
      ).join("");
    }
  }

  // Mobile nav
  const menuNav = document.getElementById("menu-nav");
  if (menuNav) {
    menuNav.setAttribute(
      "aria-label",
      lang === "zh" ? "移动端主导航" : "Mobile navigation"
    );
    if (isV2) {
      menuNav.innerHTML = [
        `<a class="t-h1" href="#/">${esc(lang === "zh" ? "← 首页一" : "← Home V1")}</a>`,
        ...v2NavItems.map(
          (item) =>
            `<a class="t-h1" href="#/v2" data-v2-scroll="${item.scrollId}">${esc(item.label)}</a>`
        ),
        `<a class="t-h1 v2-menu-login-btn" href="${LOGIN_URL}" target="_top" data-so-login>${esc(lang === "zh" ? "登录工作台" : "Log in")}</a>`,
      ].join("");
    } else {
      menuNav.innerHTML = [
        `<a class="t-h1" href="#/">${esc(lang === "zh" ? "首页" : "Home")}</a>`,
        ...NAV_ITEMS.map(
          (item) =>
            `<a class="t-h1" href="${esc(item.href)}">${esc(
              tBi(item.label, lang)
            )}</a>`
        ),
      ].join("");
    }
  }

  // Language & Motion toggles + CTA
  const langLabel = lang === "zh" ? "(EN)" : "(中文)";
  const motionLabel =
    lang === "zh"
      ? state.motionOn
        ? "(动效: 开)"
        : "(动效: 关)"
      : state.motionOn
      ? "(Motion: on)"
      : "(Motion: off)";

  const langDesk = document.getElementById("lang-toggle-desktop");
  const langMob = document.getElementById("lang-toggle-mobile");
  [langDesk, langMob].forEach((btn) => {
    if (!btn) return;
    btn.textContent = langLabel;
    btn.setAttribute(
      "aria-label",
      lang === "zh" ? "Switch interface to English" : "切换界面为中文"
    );
  });

  const motDesk = document.getElementById("motion-toggle-desktop");
  const motMob = document.getElementById("motion-toggle-mobile");
  [motDesk, motMob].forEach((btn) => {
    if (!btn) return;
    btn.textContent = motionLabel;
    btn.setAttribute("aria-pressed", String(state.motionOn));
  });

  const headerCta = document.getElementById("header-cta") as HTMLAnchorElement | null;
  if (headerCta) {
    headerCta.innerHTML = `<span>${esc(
      lang === "zh" ? "预约演示" : "Book Demo"
    )}</span>`;
    if (isV2) {
      headerCta.href = REF_CONTACT_URL;
      headerCta.target = "_blank";
      headerCta.rel = "noopener noreferrer";
    } else {
      headerCta.href = "#/pricing";
      headerCta.removeAttribute("target");
      headerCta.removeAttribute("rel");
    }
  }

  const menuCta = document.getElementById("menu-cta") as HTMLAnchorElement | null;
  if (menuCta) {
    menuCta.innerHTML = `<span>${esc(
      lang === "zh" ? "预约演示" : "Book Demo"
    )}</span>`;
    if (isV2) {
      menuCta.href = REF_CONTACT_URL;
      menuCta.target = "_blank";
      menuCta.rel = "noopener noreferrer";
    } else {
      menuCta.href = "#/pricing";
      menuCta.removeAttribute("target");
      menuCta.removeAttribute("rel");
    }
  }

  const menuOpenBtn = document.getElementById("menu-open-btn");
  if (menuOpenBtn) {
    menuOpenBtn.textContent = lang === "zh" ? "(菜单)" : "(Menu)";
  }

  const menuCloseBtn = document.getElementById("menu-close-btn");
  if (menuCloseBtn) {
    menuCloseBtn.textContent = lang === "zh" ? "(关闭)" : "(Close)";
  }

  const topBtn = document.getElementById("top-btn");
  if (topBtn) {
    topBtn.textContent = lang === "zh" ? "(顶部)" : "(Top)";
    topBtn.setAttribute(
      "aria-label",
      lang === "zh" ? "返回页面顶部" : "Back to top"
    );
  }

  // Footer
  const footer = document.getElementById("site-footer");
  if (footer) {
    if (isV2) {
      const v2FooterLinks = [
        { scrollId: "v2-platforms", label: lang === "zh" ? "平台覆盖" : "Platforms" },
        { scrollId: "v2-workflow", label: lang === "zh" ? "运转流程" : "Workflow" },
        { scrollId: "v2-dashboard", label: lang === "zh" ? "系统界面" : "Console" },
        { scrollId: "v2-mcp", label: "MCP" },
        { scrollId: "v2-cases", label: lang === "zh" ? "客户案例" : "Cases" },
        { scrollId: "v2-pricing", label: lang === "zh" ? "套餐方案" : "Pricing" },
      ];
      footer.innerHTML = `
        <div class="grid">
          <div class="col-full v2-footer-bar">
            <div class="v2-footer-left t-micro">
              <span class="v2-footer-logo-sq t-mono">M</span>
              <strong class="t-paper">${esc(lang === "zh" ? "Matrix 社媒矩阵运营平台" : "Matrix Social Matrix OS")}</strong>
              <span aria-hidden="true">·</span>
              <span class="t-mono tnum">5,000+ ${esc(lang === "zh" ? "账号" : "Accts")} · 100M+ ${esc(lang === "zh" ? "关注" : "Reach")} · 7 ${esc(lang === "zh" ? "大平台" : "Platforms")}</span>
            </div>
            <div class="v2-footer-links t-micro">
              ${v2FooterLinks
                .map(
                  (item) =>
                    `<a class="u-anim" href="#/v2" data-v2-scroll="${item.scrollId}">${esc(item.label)}</a>`
                )
                .join("")}
              <a class="u-anim" href="${REF_CONTACT_URL}" target="_blank" rel="noopener noreferrer">${esc(lang === "zh" ? "预约演示" : "Book Demo")}</a>
            </div>
          </div>
        </div>
        ${buildFooterStaircase()}
      `;
    } else {
      footer.innerHTML = `
        <div class="grid">
          <div class="col-full">
            ${svgBitmapText("MATRIX/OS", 10, TOKENS.sodium, {
              fluid: true,
              className: "footer-logo-svg",
              ariaHidden: true,
            })}
          </div>
        </div>

        <div class="grid footer-cols">
          <div class="footer-block">
            <p class="footer-block-head t-micro t-paper">${esc(
              lang === "zh" ? "(平台覆盖)" : "(Platform Coverage)"
            )}</p>
            <p class="t-small">${esc(
              lang === "zh"
                ? "TikTok · Instagram · YouTube · Facebook · X · Reddit · Threads — 7 大海外社媒单一台账统一运营。"
                : "TikTok · Instagram · YouTube · Facebook · X · Reddit · Threads — 7 global networks in one ledger."
            )}</p>
          </div>

          <div class="footer-block">
            <p class="footer-block-head t-micro t-paper">${esc(
              lang === "zh" ? "(实测数据)" : "(Verified Proof)"
            )}</p>
            <p class="t-small tnum">${esc(
              lang === "zh"
                ? "累计自然播放 15B+ · 托管 5,000+ 矩阵账号 · 99+ 单集群并发 · 10 组真实落地客户复盘。"
                : "~15B+ organic views · 5,000+ managed accounts · 99+ cluster concurrency · 10 verified deployments."
            )}</p>
          </div>

          <div class="footer-block">
            <p class="footer-block-head t-micro t-paper">${esc(
              lang === "zh" ? "(站点导航)" : "(Pages)"
            )}</p>
            <ul class="footer-nav-list t-small">
              <li><a class="u-anim" href="#/">${esc(lang === "zh" ? "首页" : "Home")}</a></li>
              ${NAV_ITEMS.map(
                (item) =>
                  `<li><a class="u-anim" href="${esc(item.href)}">${esc(
                    tBi(item.label, lang)
                  )}</a></li>`
              ).join("")}
            </ul>
          </div>

          <div class="footer-block">
            <p class="footer-block-head t-micro t-paper">${esc(
              lang === "zh" ? "(部署架构)" : "(Architecture)"
            )}</p>
            <p class="t-small">${esc(
              lang === "zh"
                ? "团队凭据隔离 · 项目-账号-日期素材归档 · 异常风控自动暂停 · 可选一机一号实体 iPhone 托管。"
                : "Team-private credentials · Project-Account-Date vault · Anomaly auto-pause · Optional 1-to-1 physical iPhone racks."
            )}</p>
          </div>
        </div>

        <div class="grid footer-bottom t-micro">
          <p class="footer-honesty">${esc(
            lang === "zh"
              ? "MATRIX SOCIAL STUDIO — 多平台出海社媒矩阵运营平台 · 用一套系统统一 AI 创作、日历排期、自然语言暖号与实体设备诊断。"
              : "MATRIX SOCIAL STUDIO — Multi-Platform Social Matrix OS · AI creation, isolated calendar scheduling, natural-language warmup & physical device diagnostics."
          )}</p>
          <p class="footer-ver t-mono">BUILD // MATRIX-OS v2.7 · 07 NETS</p>
        </div>

        ${buildFooterStaircase()}
      `;
    }
  }

  // Bind V2 smooth section scroll & login triggers in chrome
  document.querySelectorAll<HTMLElement>("[data-v2-scroll]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const targetId = el.dataset.v2Scroll;
      if (!targetId) return;
      e.preventDefault();
      closeMenu(true);
      document.getElementById(targetId)?.scrollIntoView({
        behavior: state.motionOn ? "smooth" : "auto",
      });
    });
  });

  document.querySelectorAll<HTMLElement>("[data-v2-login]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      closeMenu(true);
      window.dispatchEvent(new CustomEvent("matrix:v2-open-login"));
    });
  });

  updateActiveNav();
}

function clearObserverCleanup() {
  while (state.observerCleanup.length > 0) {
    const fn = state.observerCleanup.pop();
    try {
      fn?.();
    } catch {
      // Ignore cleanup errors.
    }
  }
}

function setupObservers() {
  clearObserverCleanup();

  const header = document.getElementById("site-header");
  const topBtn = document.getElementById("top-btn");
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main [data-surface], footer[data-surface]")
  );

  const syncSurfaceAtViewport = () => {
    const headerH = header ? header.offsetHeight : 64;
    const probeTop = headerH + 4;
    const probeBottom = window.innerHeight - 28;

    let topSurface = "sodium";
    let bottomSurface = "sodium";

    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      const surf = sec.getAttribute("data-surface") || "sodium";
      if (r.top <= probeTop && r.bottom >= probeTop) {
        topSurface = surf;
      }
      if (r.top <= probeBottom && r.bottom >= probeBottom) {
        bottomSurface = surf;
      }
    }

    if (header && header.getAttribute("data-surface") !== topSurface) {
      header.setAttribute("data-surface", topSurface);
    }
    if (topBtn) {
      if (topBtn.getAttribute("data-surface") !== bottomSurface) {
        topBtn.setAttribute("data-surface", bottomSurface);
      }
      topBtn.classList.toggle("is-visible", window.scrollY >= window.innerHeight);
    }
  };

  let rafPending = false;
  const onScrollOrResize = () => {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(() => {
      rafPending = false;
      syncSurfaceAtViewport();
    });
  };

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });
  state.observerCleanup.push(() => {
    window.removeEventListener("scroll", onScrollOrResize);
    window.removeEventListener("resize", onScrollOrResize);
  });

  if (typeof IntersectionObserver !== "undefined" && sections.length > 0) {
    const surfIO = new IntersectionObserver(
      () => {
        syncSurfaceAtViewport();
      },
      { threshold: [0, 0.05, 0.2, 0.5, 0.85, 1] }
    );
    sections.forEach((sec) => surfIO.observe(sec));
    state.observerCleanup.push(() => surfIO.disconnect());
  }

  syncSurfaceAtViewport();

  // Stepped reveal observer for .reveal-text and .reveal-block
  const revealEls = Array.from(
    document.querySelectorAll<HTMLElement>(".reveal-text, .reveal-block")
  );
  if (!state.motionOn || typeof IntersectionObserver === "undefined") {
    revealEls.forEach((el) => el.classList.add("is-shown"));
  } else if (revealEls.length > 0) {
    const revIO = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const delay = stagger * 40;
            stagger += 1;
            window.setTimeout(() => {
              target.classList.add("is-shown");
            }, delay);
            revIO.unobserve(target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => revIO.observe(el));
    state.observerCleanup.push(() => revIO.disconnect());
  }
}

function clearRouteCleanup() {
  while (state.routeCleanup.length > 0) {
    const fn = state.routeCleanup.pop();
    try {
      fn?.();
    } catch {
      // Ignore cleanup errors.
    }
  }
}

const appCtx: AppContext = {
  getLang: () => state.lang,
  isMotionOn: () => state.motionOn,
  addCleanup: (fn: () => void) => {
    state.routeCleanup.push(fn);
  },
  navigate: (hash: string) => {
    const normalized = hash.startsWith("#") ? hash : `#${hash}`;
    if (window.location.hash === normalized) {
      renderCurrentRoute(true);
    } else {
      window.location.hash = normalized;
    }
  },
  setConsoleTab: (tab) => {
    state.consoleTab = tab;
  },
  setPreselectedPlan: (planId) => {
    state.preselectedPlan = planId;
  },
  setPreselectedPlatform: (platformName) => {
    state.preselectedPlatform = platformName;
  },
  setScrollAfterRoute: (id) => {
    state.scrollAfterRoute = id;
  },
};

function mountRoute(main: HTMLElement) {
  tooltip.hide();
  clearRouteCleanup();

  const path = getNormalizedPath();
  if (path === "/" || path === "") {
    renderHome(main, appCtx);
  } else if (path === "/v2") {
    renderRefurbishedPage(main, appCtx);
  } else if (path === "/platforms") {
    renderPlatforms(main, appCtx);
  } else if (path === "/console") {
    renderConsole(main, appCtx, state.consoleTab);
  } else if (path === "/cases") {
    renderCasesIndex(main, appCtx);
  } else if (path.startsWith("/cases/")) {
    const id = decodeURIComponent(path.slice("/cases/".length));
    renderCaseDetail(main, appCtx, id);
  } else if (path === "/pricing") {
    renderPricing(
      main,
      appCtx,
      state.preselectedPlan,
      state.preselectedPlatform
    );
  } else if (path === "/badge") {
    renderBadgeMaker(main, appCtx);
  } else {
    renderHome(main, appCtx);
  }

  renderChrome();
  setupObservers();

  const scrollTargetId = state.scrollAfterRoute;
  state.scrollAfterRoute = null;

  if (scrollTargetId) {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        target.scrollIntoView({ behavior: state.motionOn ? "smooth" : "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (state.hasRenderedInitial) {
      const h1 = main.querySelector<HTMLElement>("h1[tabindex]");
      if (h1) {
        h1.focus({ preventScroll: true });
      }
    }
  }
  state.hasRenderedInitial = true;
}

function renderCurrentRoute(withWipe: boolean) {
  const main = document.getElementById("main");
  if (!main) return;
  if (state.menuOpen) {
    closeMenu(true);
  }

  if (withWipe && state.hasRenderedInitial && state.motionOn) {
    playPixelWipe(state.motionOn, () => mountRoute(main));
  } else {
    mountRoute(main);
  }
}

function bindGlobalEvents() {
  // Language toggles
  ["lang-toggle-desktop", "lang-toggle-mobile"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      setLang(state.lang === "zh" ? "en" : "zh");
    });
  });

  // Motion toggles
  ["motion-toggle-desktop", "motion-toggle-mobile"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      setMotion(!state.motionOn);
    });
  });

  // Mobile menu open/close
  document.getElementById("menu-open-btn")?.addEventListener("click", openMenu);
  document
    .getElementById("menu-close-btn")
    ?.addEventListener("click", () => closeMenu(false));

  // Mobile menu link clicks close menu cleanly
  document.getElementById("menu")?.addEventListener("click", (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a")) {
      closeMenu(true);
    }
  });

  // Focus trap inside mobile menu & global Escape handler
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      tooltip.hide();
      if (state.menuOpen) {
        e.preventDefault();
        closeMenu(false);
      }
      return;
    }

    if (e.key === "Tab" && state.menuOpen) {
      const menuEl = document.getElementById("menu");
      if (!menuEl) return;
      const focusables = Array.from(
        menuEl.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Top button
  document.getElementById("top-btn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: state.motionOn ? "smooth" : "auto" });
  });

  // Hash routing
  window.addEventListener("hashchange", () => {
    renderCurrentRoute(true);
  });
}

function bootstrap() {
  syncDocumentClasses();
  renderChrome();
  bindGlobalEvents();
  initPixelTrail(() => state.motionOn);
  renderCurrentRoute(false);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
