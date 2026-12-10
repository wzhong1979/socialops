import {
  AUTOMATION_LOGS,
  BADGE_PALETTE,
  CALENDAR_ITEMS,
  CLIENT_CASES,
  CONSOLE_PRESET_PROMPTS,
  DIAGNOSTIC_DEVICES,
  FAQ_ITEMS,
  MEDIA_ASSETS,
  PLATFORMS,
  PRICING_TIERS,
  SCREENING_LOGS,
  TOKENS,
  TRACKS,
  tBi,
  type TrackId,
} from "./data";
import { buildCapacityGrid, type AppContext } from "./homeView";
import { esc, initEmblemCanvas, svgBitmapText, svgPixelIcon } from "./pixelEngine";

// Route 2: Platforms (#/platforms)
export function renderPlatforms(main: HTMLElement, ctx: AppContext) {
  const lang = ctx.getLang();
  document.title = lang === "zh" ? "7 大海外平台 — Matrix Social Studio" : "7 Global Platforms — Matrix Social Studio";

  let activeTrack: TrackId | "all" = "all";
  let focusedId = PLATFORMS[0].id;

  main.innerHTML = `
    <section class="sub-sec" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(7 大平台覆盖)" : "(7 Platforms)")}</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">${esc(lang === "zh" ? "7 大海外社媒，同一个矩阵台账。" : "Seven global networks, one ledger.")}</h1>
          <p class="t-body" style="margin-top:16px;">${esc(
            lang === "zh"
              ? "筛选引擎模块或点击任意平台节点，查看系统自动执行与人工调优的明确分工。"
              : "Filter by core engine or click any platform node to inspect Automated Execution vs. Human Tuning."
          )}</p>
        </div>
      </div>

      <div class="schedule-controls">
        <div class="grid">
          <div class="col-full schedule-controls-inner">
            <div class="track-toggles-wrap" id="plat-track-filters">
              <button type="button" class="chip-toggle t-small" data-tr="all" aria-pressed="true">${esc(lang === "zh" ? "(全部 7 端)" : "(All 7)")}</button>
              ${TRACKS.map(
                (tr) => `
                <button type="button" class="chip-toggle t-small" data-tr="${esc(tr.id)}" data-track="${esc(tr.id)}" aria-pressed="false">
                  <svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="10" height="10" fill="${TOKENS.ink}"/><rect x="1" y="1" width="8" height="8" fill="${tr.chipBg}"/></svg>
                  (${esc(tBi(tr.label, lang))})
                </button>`
              ).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="grid" style="margin-top:32px;">
        <div class="col-full" id="plat-table-wrap"></div>
        <div class="col-full" id="plat-detail-box" style="margin-top:32px;"></div>
      </div>
    </section>
  `;

  const tableWrap = document.getElementById("plat-table-wrap")!;
  const detailBox = document.getElementById("plat-detail-box")!;

  function draw() {
    const list =
      activeTrack === "all" ? PLATFORMS : PLATFORMS.filter((p) => p.track === activeTrack);
    if (!list.some((p) => p.id === focusedId) && list.length > 0) {
      focusedId = list[0].id;
    }

    tableWrap.innerHTML = `
      <table class="data-table responsive-table">
        <caption class="t-micro">${esc(
          lang === "zh" ? `显示 ${list.length} / 7 个平台节点 · 点击行切换下方节点详情` : `Showing ${list.length} of 7 platform nodes · Click any row to inspect`
        )}</caption>
        <thead>
          <tr>
            <th class="t-micro">${esc(lang === "zh" ? "平台" : "Platform")}</th>
            <th class="t-micro">${esc(lang === "zh" ? "核心角色" : "Role")}</th>
            <th class="t-micro">${esc(lang === "zh" ? "实测表现" : "Verified Stat")}</th>
            <th class="t-micro">${esc(lang === "zh" ? "自动执行" : "Auto Execution")}</th>
            <th class="t-micro">${esc(lang === "zh" ? "操作" : "Action")}</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((p) => {
              const selected = p.id === focusedId;
              const tr = TRACKS.find((t) => t.id === p.track)!;
              return `
              <tr class="talk-row" data-track="${esc(p.track)}" data-pid="${esc(p.id)}" style="cursor:pointer;${selected ? "background:rgba(243,172,240,0.28);" : ""}">
                <td data-label="${esc(lang === "zh" ? "平台" : "Platform")}" class="t-small fw-600">
                  ${esc(p.name)}
                  <div class="t-micro" style="margin-top:4px;"><span class="track-mark track-mark-${esc(p.track)}">${esc(tBi(tr.label, lang))}</span></div>
                </td>
                <td data-label="${esc(lang === "zh" ? "核心角色" : "Role")}" class="t-small">${esc(tBi(p.role, lang))}</td>
                <td data-label="${esc(lang === "zh" ? "实测表现" : "Verified Stat")}" class="t-small tnum fw-600">${esc(tBi(p.headlineStat, lang))}</td>
                <td data-label="${esc(lang === "zh" ? "自动执行" : "Auto Execution")}" class="t-small">${esc(tBi(p.autoAction, lang))}</td>
                <td data-label="${esc(lang === "zh" ? "操作" : "Action")}" class="t-small">
                  <button type="button" class="chip-toggle t-micro" data-deploy="${esc(p.name)}">${esc(lang === "zh" ? "(配置该端)" : "(Deploy)")}</button>
                </td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    `;

    const focused = PLATFORMS.find((p) => p.id === focusedId) || PLATFORMS[0];
    detailBox.innerHTML = `
      <div class="box-ruled">
        <div class="grid" style="padding-inline:0;row-gap:24px;">
          <div class="col-1-5">
            <p class="t-micro">${esc(lang === "zh" ? "(当前选中平台节点)" : "(Focused Platform Node)")}</p>
            <h2 class="t-h2" style="margin-top:8px;">${esc(focused.name)}</h2>
            <p class="t-small" style="margin-top:8px;">${esc(tBi(focused.summary, lang))}</p>
            <p class="t-micro t-mono" style="margin-top:16px;">${esc(focused.realHandle)}</p>
          </div>
          <div class="col-7-12">
            <p class="t-micro fw-600">${esc(lang === "zh" ? "自动执行链路" : "Automated Execution")}</p>
            <p class="t-body" style="margin-top:4px;">${esc(tBi(focused.autoAction, lang))}</p>
            <p class="t-micro fw-600" style="margin-top:16px;">${esc(lang === "zh" ? "人工策略调优" : "Human Strategy Tuning")}</p>
            <p class="t-body" style="margin-top:4px;">${esc(tBi(focused.humanAction, lang))}</p>
            <ul style="margin-top:20px;border-top:1px solid var(--ink);">
              ${focused.capabilities
                .map(
                  (cap) =>
                    `<li class="t-small" style="padding:10px 0;border-bottom:1px solid var(--ink);">${esc(tBi(cap, lang))}</li>`
                )
                .join("")}
            </ul>
            <div style="margin-top:24px;">
              <button type="button" class="btn-primary t-small" id="plat-deploy-cta"><span>${esc(
                lang === "zh" ? `预约配置 ${focused.name} 矩阵` : `Book ${focused.name} Pilot`
              )}</span></button>
            </div>
          </div>
        </div>
      </div>
    `;

    tableWrap.querySelectorAll<HTMLTableRowElement>("tr[data-pid]").forEach((row) => {
      row.addEventListener("click", (e) => {
        if ((e.target as Element).closest("[data-deploy]")) return;
        focusedId = row.dataset.pid!;
        draw();
      });
    });

    tableWrap.querySelectorAll<HTMLButtonElement>("[data-deploy]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        ctx.setPreselectedPlatform(btn.dataset.deploy!);
        ctx.setScrollAfterRoute("booking-form");
        ctx.navigate("#/pricing");
      });
    });

    document.getElementById("plat-deploy-cta")?.addEventListener("click", () => {
      ctx.setPreselectedPlatform(focused.name);
      ctx.setScrollAfterRoute("booking-form");
      ctx.navigate("#/pricing");
    });
  }

  document.querySelectorAll<HTMLButtonElement>("#plat-track-filters button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTrack = (btn.dataset.tr as TrackId | "all") || "all";
      document
        .querySelectorAll<HTMLButtonElement>("#plat-track-filters button")
        .forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      draw();
    });
  });

  draw();
}

// Route 3: Interactive Live Console (#/console)
export function renderConsole(
  main: HTMLElement,
  ctx: AppContext,
  initialTab: "agent" | "calendar" | "automation" | "devices"
) {
  const lang = ctx.getLang();
  document.title = lang === "zh" ? "实时交互控制台 — Matrix Social Studio" : "Live Console — Matrix Social Studio";

  let activeTab = initialTab;
  let activePromptIdx = 0;
  let generatedCount = 3;
  let selectedDeviceIdx = 0;

  const tabs: { id: typeof activeTab; label: string }[] = [
    { id: "agent", label: lang === "zh" ? "01 AI 营销助手与筛选" : "01 AI Agent & Screening" },
    { id: "calendar", label: lang === "zh" ? "02 发布日历与隔离素材库" : "02 Calendar & Media Vault" },
    { id: "devices", label: lang === "zh" ? "03 33 台 iPhone 诊断墙" : "03 iPhone Screen Wall" },
    { id: "automation", label: lang === "zh" ? "04 自动化暖号台账" : "04 Warmup Audit Log" },
  ];

  main.innerHTML = `
    <section class="sub-sec" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(交互系统界面)" : "(Live Console)")}</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">${esc(lang === "zh" ? "真实后台模块，在线点击体验。" : "Real workspace modules, live to inspect.")}</h1>
          <p class="t-body" style="margin-top:16px;">${esc(
            lang === "zh"
              ? "在下方四个真实业务标签间切换：试跑 AI 对标筛选指令、核对素材隔离日历、巡检实体 iPhone 屏幕或查看秒级暖号日志。"
              : "Switch across four real modules: trigger AI benchmark screening, inspect isolated calendar queues, audit iPhone screens, or review warmup logs."
          )}</p>
        </div>
      </div>

      <div class="schedule-controls">
        <div class="grid">
          <div class="col-full schedule-controls-inner">
            <div class="day-tabs" role="tablist" id="console-tabs">
              ${tabs
                .map(
                  (tb) => `
                <button type="button" class="day-tab t-small" role="tab" data-tab="${tb.id}" aria-selected="${tb.id === activeTab ? "true" : "false"}">${esc(tb.label)}</button>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="grid" style="margin-top:32px;">
        <div class="col-full" id="console-stage"></div>
      </div>
    </section>
  `;

  const stage = document.getElementById("console-stage")!;

  function renderStage() {
    if (activeTab === "agent") {
      const preset = CONSOLE_PRESET_PROMPTS[activePromptIdx];
      stage.innerHTML = `
        <div class="console-panel-grid">
          <div class="box-ruled">
            <p class="t-micro">${esc(lang === "zh" ? "(营销助手指令台)" : "(Marketing Agent Prompt)")}</p>
            <div class="track-toggles-wrap" style="margin-top:16px;">
              ${CONSOLE_PRESET_PROMPTS.map(
                (p, idx) => `
                <button type="button" class="chip-toggle t-micro" data-pidx="${idx}" aria-pressed="${idx === activePromptIdx ? "true" : "false"}">${esc(tBi(p.label, lang))}</button>
              `
              ).join("")}
            </div>
            <div style="margin-top:20px;padding:16px;border:1px solid var(--ink);background:var(--sodium);">
              <p class="t-micro">${esc(lang === "zh" ? "当前自然语言指令：" : "Active natural-language instruction:")}</p>
              <p class="t-small fw-600" style="margin-top:8px;">${esc(tBi(preset.prompt, lang))}</p>
            </div>
            <div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
              <button type="button" class="btn-primary btn-sm t-small" id="run-agent-btn"><span>${esc(
                lang === "zh" ? "模拟执行指令 (+1 新成片)" : "Run Prompt (+1 Fresh Cut)"
              )}</span></button>
              <span class="t-micro tnum" id="agent-run-status">${esc(
                lang === "zh" ? `当前队列已生成 ${generatedCount} 条原创成片` : `${generatedCount} fresh cuts queued`
              )}</span>
            </div>
          </div>

          <div class="box-ruled">
            <p class="t-micro">${esc(lang === "zh" ? "(AI 对标筛选日志 · 自动跳过真人日记)" : "(AI Benchmark Screening Log · Auto-Skips Personal Vlogs)")}</p>
            <table class="data-table responsive-table" style="margin-top:12px;">
              <thead>
                <tr>
                  <th class="t-micro">ID</th>
                  <th class="t-micro">${esc(lang === "zh" ? "对标参考标题" : "Reference Post")}</th>
                  <th class="t-micro">${esc(lang === "zh" ? "判定" : "Verdict")}</th>
                  <th class="t-micro">${esc(lang === "zh" ? "判定依据" : "Reasoning")}</th>
                </tr>
              </thead>
              <tbody>
                ${SCREENING_LOGS.map(
                  (row) => `
                  <tr>
                    <td data-label="ID" class="t-micro t-mono">${esc(row.id)}</td>
                    <td data-label="${esc(lang === "zh" ? "标题" : "Post")}" class="t-small fw-600">${esc(row.title)}</td>
                    <td data-label="${esc(lang === "zh" ? "判定" : "Verdict")}" class="t-micro">
                      <span class="${row.verdict === "pass" ? "status-mark-pass" : "status-mark-skip"}">
                        ${esc(row.verdict === "pass" ? (lang === "zh" ? "通过" : "PASS") : lang === "zh" ? "跳过" : "SKIP")}
                      </span>
                    </td>
                    <td data-label="${esc(lang === "zh" ? "依据" : "Reason")}" class="t-micro">${esc(tBi(row.reason, lang))}</td>
                  </tr>
                `
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      stage.querySelectorAll<HTMLButtonElement>("[data-pidx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePromptIdx = Number(btn.dataset.pidx);
          renderStage();
        });
      });

      document.getElementById("run-agent-btn")?.addEventListener("click", () => {
        generatedCount++;
        const st = document.getElementById("agent-run-status");
        if (st) {
          st.textContent =
            lang === "zh"
              ? `指令已闭环 · 已生成 ${generatedCount} 条原创成片并归档至隔离素材库`
              : `Executed · ${generatedCount} original cuts archived to isolated vault`;
        }
      });
    } else if (activeTab === "calendar") {
      stage.innerHTML = `
        <div class="box-ruled">
          <p class="t-micro">${esc(lang === "zh" ? "(周发布日历队列 · 多平台错峰直发)" : "(Weekly Publishing Calendar · Cross-Platform Auto-Publish)")}</p>
          <table class="data-table responsive-table">
            <thead>
              <tr>
                <th class="t-micro">${esc(lang === "zh" ? "日期 / 时间" : "Date / Time")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "账号" : "Account")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "平台" : "Platform")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "发布内容" : "Content")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "状态" : "State")}</th>
              </tr>
            </thead>
            <tbody>
              ${CALENDAR_ITEMS.map(
                (it) => `
                <tr>
                  <td data-label="${esc(lang === "zh" ? "时间" : "Time")}" class="t-micro tnum">${esc(tBi(it.day, lang))} · ${esc(it.time)}</td>
                  <td data-label="${esc(lang === "zh" ? "账号" : "Account")}" class="t-micro t-mono">${esc(it.account)}</td>
                  <td data-label="${esc(lang === "zh" ? "平台" : "Platform")}" class="t-small fw-600">${esc(it.platform)}</td>
                  <td data-label="${esc(lang === "zh" ? "内容" : "Content")}" class="t-small">${esc(tBi(it.title, lang))}</td>
                  <td data-label="${esc(lang === "zh" ? "状态" : "State")}" class="t-micro"><span class="${it.state === "pass" ? "status-mark-pass" : "status-mark-wait"}">${esc(tBi(it.stateLabel, lang))}</span></td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>

        <div class="box-ruled" style="margin-top:24px;">
          <p class="t-micro">${esc(lang === "zh" ? "(团队素材隔离库 · 按「项目 - 账号 - 日期」锁定防混发)" : "(Isolated Media Vault · Locked by Project - Account - Date)")}</p>
          <table class="data-table responsive-table">
            <thead>
              <tr>
                <th class="t-micro">${esc(lang === "zh" ? "归档文件名" : "Archived Filename")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "专属绑定账号" : "Locked Account")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "模板类别" : "Template")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "使用状态" : "Usage")}</th>
              </tr>
            </thead>
            <tbody>
              ${MEDIA_ASSETS.map(
                (m) => `
                <tr>
                  <td data-label="File" class="t-micro t-mono">${esc(m.file)}</td>
                  <td data-label="Account" class="t-micro t-mono">${esc(m.account)}</td>
                  <td data-label="Template" class="t-small">${esc(tBi(m.tag, lang))}</td>
                  <td data-label="Usage" class="t-micro fw-600">${esc(tBi(m.status, lang))}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === "devices") {
      const sel = DIAGNOSTIC_DEVICES[selectedDeviceIdx];
      stage.innerHTML = `
        <div class="box-ruled">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center;">
            <p class="t-micro">${esc(lang === "zh" ? "(谷音同款 · 一机一号物理 iPhone 实时屏幕诊断墙 · 点击设备巡检)" : "(1-to-1 Physical iPhone Diagnostic Wall · Click any device to inspect)")}</p>
            <span class="t-micro fw-600">${esc(lang === "zh" ? "在线率：33 / 33 台 · 零异常告警" : "Uptime: 33 / 33 iPhones · Zero Warnings")}</span>
          </div>

          <div class="device-grid">
            ${DIAGNOSTIC_DEVICES.map(
              (d, idx) => `
              <button type="button" class="device-card" data-didx="${idx}" aria-pressed="${idx === selectedDeviceIdx ? "true" : "false"}">
                <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
                  <span class="t-micro t-mono fw-600">${esc(d.slot)}</span>
                  <span class="t-micro" style="background:${d.color};color:#0A0A0A;padding:1px 5px;font-weight:600;">${esc(d.platform)}</span>
                </div>
                <div class="t-small fw-600 t-mono" style="overflow-wrap:anywhere;">${esc(d.handle)}</div>
                <div class="t-micro" style="opacity:0.85;">${esc(tBi(d.niche, lang))} · ${esc(tBi(d.status, lang))}</div>
                <div class="t-micro tnum" style="margin-top:auto;padding-top:8px;border-top:1px solid currentColor;width:100%;">
                  ${esc(lang === "zh" ? `播放 ${d.views} · 互动 ${d.likes}` : `Views ${d.views} · Eng ${d.likes}`)}
                </div>
              </button>
            `
            ).join("")}
          </div>

          <div style="margin-top:24px;padding:20px;background:var(--ink);color:var(--sodium);">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:center;">
              <div>
                <p class="t-micro">${esc(lang === "zh" ? "(当前实时巡检终端)" : "(Active Hardware Inspection)")}</p>
                <p class="t-lead t-paper" style="margin-top:6px;">${esc(sel.slot)} · ${esc(sel.handle)} (${esc(sel.platform)})</p>
                <p class="t-small" style="margin-top:6px;">${esc(
                  lang === "zh"
                    ? `垂直赛道：${sel.niche.zh} · 状态：${sel.status.zh} · 累计播放：${sel.views} · 互动：${sel.likes} · 登录凭据仅团队可见`
                    : `Niche: ${sel.niche.en} · State: ${sel.status.en} · Views: ${sel.views} · Eng: ${sel.likes} · Private Credentials`
                )}</p>
              </div>
              <a class="btn-primary btn-sm t-small" href="#/pricing"><span>${esc(
                lang === "zh" ? "定制实体手机集群" : "Request iPhone Cluster"
              )}</span></a>
            </div>
          </div>
        </div>
      `;

      stage.querySelectorAll<HTMLButtonElement>("[data-didx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedDeviceIdx = Number(btn.dataset.didx);
          renderStage();
        });
      });
    } else {
      stage.innerHTML = `
        <div class="box-ruled">
          <p class="t-micro">${esc(lang === "zh" ? "(自然语言暖号与自动化执行台账 · 精确至秒级耗时)" : "(Natural-Language Warmup & Automation Audit Trail)")}</p>
          <table class="data-table responsive-table">
            <thead>
              <tr>
                <th class="t-micro">${esc(lang === "zh" ? "自然语言任务内容" : "Task Description")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "执行账号" : "Account")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "时间" : "Time")}</th>
                <th class="t-micro num">${esc(lang === "zh" ? "耗时" : "Duration")}</th>
                <th class="t-micro">${esc(lang === "zh" ? "结果" : "Status")}</th>
              </tr>
            </thead>
            <tbody>
              ${AUTOMATION_LOGS.map(
                (log) => `
                <tr>
                  <td data-label="Task" class="t-small fw-600">${esc(tBi(log.task, lang))}</td>
                  <td data-label="Account" class="t-micro t-mono">${esc(log.account)}</td>
                  <td data-label="Time" class="t-micro tnum">${esc(log.time)}</td>
                  <td data-label="Duration" class="t-micro tnum num">${esc(log.duration)}</td>
                  <td data-label="Status" class="t-micro"><span class="status-mark-pass">${esc(tBi(log.status, lang))}</span></td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  document.querySelectorAll<HTMLButtonElement>("#console-tabs .day-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.tab as typeof activeTab;
      ctx.setConsoleTab(activeTab);
      document
        .querySelectorAll<HTMLButtonElement>("#console-tabs .day-tab")
        .forEach((b) => b.setAttribute("aria-selected", b === tab ? "true" : "false"));
      renderStage();
    });
  });

  renderStage();
}

// Route 4: Cases Index (#/cases)
export function renderCasesIndex(main: HTMLElement, ctx: AppContext) {
  const lang = ctx.getLang();
  document.title = lang === "zh" ? "10 组真实客户实证 — Matrix Social Studio" : "10 Verified Cases — Matrix Social Studio";

  let activeCat: string = "all";
  let query = "";
  let sortBy: "scale" | "az" = "scale";

  const categories = [
    { id: "all", label: { zh: "全部 10 组", en: "All 10" } },
    { id: "crossborder", label: { zh: "跨境电商", en: "Cross-border" } },
    { id: "ai-app", label: { zh: "AI / App", en: "AI / App" } },
    { id: "brand", label: { zh: "品牌出海", en: "Global Brand" } },
    { id: "multi", label: { zh: "多平台运营", en: "Multi-Platform" } },
  ];

  main.innerHTML = `
    <section class="sub-sec" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(10 组客户实证)" : "(Verified Cases)")}</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">${esc(lang === "zh" ? "10 组客户矩阵，全部可核验。" : "Ten live deployments, every workflow verified.")}</h1>
          <p class="t-body" style="margin-top:16px;">${esc(
            lang === "zh"
              ? "按行业筛选或搜索关键词，悬停任意 32×32 像素徽标触发对角线色波翻转，点击进入案例详情调节像素分辨率。"
              : "Filter by vertical or search keywords. Hover any 32×32 pixel emblem to sweep its palette, or click to inspect full execution details."
          )}</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;">
            <div class="field-group" style="min-width:220px;">
              <label class="t-micro" for="cases-search">${esc(lang === "zh" ? "检索客户 / 平台 / 指标" : "Search client or platform")}</label>
              <input class="text-input" type="search" id="cases-search" placeholder="${esc(lang === "zh" ? "如：iPhone / TikTok / 99" : "e.g. iPhone, TikTok, 99")}">
            </div>
            <div class="track-toggles-wrap" id="case-cat-filters">
              ${categories
                .map(
                  (cat) =>
                    `<button type="button" class="chip-toggle t-small" data-cat="${cat.id}" aria-pressed="${cat.id === "all" ? "true" : "false"}">(${esc(tBi(cat.label, lang))})</button>`
                )
                .join("")}
            </div>
            <div class="seg-group" role="group" aria-label="Sort">
              <button type="button" class="chip-toggle t-small" id="case-sort-scale" aria-pressed="true">${esc(lang === "zh" ? "(按账号规模)" : "(By Scale)")}</button>
              <button type="button" class="chip-toggle t-small" id="case-sort-az" aria-pressed="false">(A–Z)</button>
            </div>
          </div>
        </div>
        <div class="col-full" id="cases-grid-wrap"></div>
      </div>
    </section>
  `;

  const gridWrap = document.getElementById("cases-grid-wrap")!;
  const searchInput = document.getElementById("cases-search") as HTMLInputElement;
  const sortScaleBtn = document.getElementById("case-sort-scale")!;
  const sortAzBtn = document.getElementById("case-sort-az")!;

  function draw(skipFade: boolean) {
    const q = query.trim().toLowerCase();
    let list = CLIENT_CASES.filter((c) => {
      if (activeCat !== "all" && c.category !== activeCat) return false;
      if (!q) return true;
      const hay = `${c.client.zh} ${c.client.en} ${c.platforms} ${c.headline.zh} ${c.headline.en} ${c.primaryMetric.zh} ${c.primaryMetric.en}`.toLowerCase();
      return hay.includes(q);
    });

    list = list.slice().sort((a, b) =>
      sortBy === "scale"
        ? b.accountCount - a.accountCount
        : tBi(a.client, lang).localeCompare(tBi(b.client, lang))
    );

    if (list.length === 0) {
      gridWrap.innerHTML = `<p class="t-lead" style="margin-top:48px;">${esc(lang === "zh" ? "未找到匹配的客户案例。" : "No matching client cases found.")}</p>`;
      return;
    }

    gridWrap.innerHTML = `
      <div class="speakers-index-grid">
        ${list
          .map((c) => {
            const tr = TRACKS.find((t) => t.id === c.track)!;
            return `
            <figure class="speaker-card" data-ccard="${esc(c.id)}">
              <a class="speaker-card-link" href="#/cases/${esc(c.id)}">
                <canvas class="portrait-canvas" data-cid="${esc(c.id)}" role="img" aria-label="${esc(tBi(c.client, lang))}"></canvas>
              </a>
              <figcaption class="speaker-card-figcap">
                <h2 class="t-lead speaker-card-name"><a class="u-anim" href="#/cases/${esc(c.id)}">${esc(tBi(c.client, lang))}</a></h2>
                <p class="t-small fw-600 speaker-card-role">${esc(tBi(c.primaryMetric, lang))}</p>
                <p class="t-micro" style="margin-top:6px;">${esc(c.platforms)} · ${esc(tBi(c.accountCountLabel, lang))} · <span class="track-mark track-mark-${esc(c.track)}">${esc(tBi(tr.label, lang))}</span></p>
                <p class="t-micro" style="margin-top:6px;opacity:0.88;">${esc(tBi(c.headline, lang))}</p>
              </figcaption>
            </figure>
          `;
          })
          .join("")}
      </div>
    `;

    list.forEach((c) => {
      const canvas = gridWrap.querySelector(`canvas[data-cid="${c.id}"]`) as HTMLCanvasElement | null;
      if (canvas) initEmblemCanvas(canvas, c, ctx.isMotionOn, ctx.addCleanup, { skipAssemble: !skipFade });
    });
  }

  document.querySelectorAll<HTMLButtonElement>("#case-cat-filters button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat || "all";
      document
        .querySelectorAll<HTMLButtonElement>("#case-cat-filters button")
        .forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      draw(false);
    });
  });

  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    draw(false);
  });

  sortScaleBtn.addEventListener("click", () => {
    sortBy = "scale";
    sortScaleBtn.setAttribute("aria-pressed", "true");
    sortAzBtn.setAttribute("aria-pressed", "false");
    draw(false);
  });
  sortAzBtn.addEventListener("click", () => {
    sortBy = "az";
    sortScaleBtn.setAttribute("aria-pressed", "false");
    sortAzBtn.setAttribute("aria-pressed", "true");
    draw(false);
  });

  draw(true);
}

// Route 5: Case Detail with 4x4 - 32x32 Resolution Scrubber (#/cases/<id>)
export function renderCaseDetail(main: HTMLElement, ctx: AppContext, id: string) {
  const lang = ctx.getLang();
  const idx = CLIENT_CASES.findIndex((c) => c.id === id);
  const c = idx >= 0 ? CLIENT_CASES[idx] : CLIENT_CASES[0];
  const prevC = CLIENT_CASES[(idx - 1 + CLIENT_CASES.length) % CLIENT_CASES.length];
  const nextC = CLIENT_CASES[(idx + 1) % CLIENT_CASES.length];
  const tr = TRACKS.find((t) => t.id === c.track)!;

  const resLabels = ["4 × 4", "8 × 8", "16 × 16", "32 × 32"];
  const resSizes = [8, 4, 2, 1];

  document.title = `${tBi(c.client, lang)} — Matrix Social Studio`;

  main.innerHTML = `
    <section class="sub-sec" data-surface="paper">
      <div class="grid">
        <div class="col-1-5">
          <figure>
            <canvas class="portrait-canvas" id="detail-emblem" role="img" aria-label="${esc(tBi(c.client, lang))}"></canvas>
            <div class="scrubber-wrap">
              <div class="scrubber-head">
                <label class="t-micro" for="res-scrubber">${esc(lang === "zh" ? "像素分辨率滑块" : "Pixel Resolution")}</label>
                <output class="t-micro tnum" id="res-output" for="res-scrubber">32 × 32</output>
              </div>
              <input class="scrubber-input" type="range" id="res-scrubber" min="0" max="3" step="1" value="3" aria-valuetext="32 × 32">
            </div>
            <figcaption class="t-micro" style="margin-top:8px;">${esc(
              lang === "zh"
                ? "(拖动滑块以对角线波扫切换 4×4 至 32×32 像素精度；悬停翻转色板。)"
                : "(Drag slider to diagonally sweep resolution from 4×4 to 32×32; hover to invert palette.)"
            )}</figcaption>
          </figure>
        </div>

        <div class="col-7-12">
          <p class="t-micro">(${esc(lang === "zh" ? "实测案例" : "Case")} ${String((idx >= 0 ? idx : 0) + 1).padStart(2, "0")}/${String(CLIENT_CASES.length).padStart(2, "0")})</p>
          <h1 class="t-h1" tabindex="-1" style="margin-top:8px;">${esc(tBi(c.client, lang))}</h1>
          <p class="t-lead" style="margin-top:16px;">${esc(tBi(c.primaryMetric, lang))}</p>
          <p class="t-small" style="margin-top:8px;">
            ${esc(c.platforms)} · ${esc(tBi(c.accountCountLabel, lang))} · ${esc(tBi(c.categoryLabel, lang))} ·
            <span class="track-mark track-mark-${esc(c.track)}">${esc(tBi(tr.label, lang))}</span>
          </p>
          <p class="t-body" style="margin-top:24px;">${esc(tBi(c.summary, lang))}</p>

          <h2 class="t-micro" style="margin-top:40px;">${esc(lang === "zh" ? "(核心账号样本)" : "(Sample Matrix Accounts)")}</h2>
          <div class="speaker-sessions-list">
            ${c.handles
              .map(
                (h) => `
              <div class="speaker-session-item">
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
                  <span class="t-small fw-600 t-mono">${esc(h.handle)}</span>
                  <span class="t-micro fw-600">${esc(tBi(h.stat, lang))}</span>
                </div>
                <p class="t-micro">${esc(tBi(h.role, lang))}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <h2 class="t-micro" style="margin-top:40px;">${esc(lang === "zh" ? "(运转与落地拆解)" : "(Execution Breakdown)")}</h2>
          <div class="speaker-sessions-list">
            ${c.workflow
              .map(
                (w, wi) => `
              <div class="speaker-session-item">
                <p class="t-small"><strong class="tnum">0${wi + 1}.</strong> ${esc(tBi(w, lang))}</p>
              </div>
            `
              )
              .join("")}
          </div>

          <div style="margin-top:24px;padding:16px;background:var(--sodium);border:1px solid var(--ink);">
            <p class="t-micro fw-600">${esc(lang === "zh" ? "实证结论：" : "Diagnostic Highlight:")}</p>
            <p class="t-small" style="margin-top:4px;">${esc(tBi(c.diagnosticNote, lang))}</p>
          </div>

          <div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
            <button type="button" class="btn-primary t-small" id="case-copy-btn"><span>${esc(
              lang === "zh" ? "按此案例配置我的矩阵" : "Replicate This Blueprint"
            )}</span></button>
            <a class="btn-text t-small u-anim" href="#/cases">${esc(lang === "zh" ? "(返回全部 10 组案例)" : "(Back to all 10 cases)")}</a>
          </div>

          <div class="speaker-prev-next">
            <a class="btn-text t-small u-anim" href="#/cases/${esc(prevC.id)}">(${esc(lang === "zh" ? "上一个：" : "Prev: ")}${esc(tBi(prevC.client, lang))})</a>
            <a class="btn-text t-small u-anim" href="#/cases/${esc(nextC.id)}">(${esc(lang === "zh" ? "下一个：" : "Next: ")}${esc(tBi(nextC.client, lang))})</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const emblemCanvas = document.getElementById("detail-emblem") as HTMLCanvasElement;
  const ctrl = initEmblemCanvas(emblemCanvas, c, ctx.isMotionOn, ctx.addCleanup);
  const scrubber = document.getElementById("res-scrubber") as HTMLInputElement;
  const out = document.getElementById("res-output")!;
  scrubber.addEventListener("input", () => {
    const v = Number(scrubber.value);
    const label = resLabels[v] || "32 × 32";
    out.textContent = label;
    scrubber.setAttribute("aria-valuetext", label);
    ctrl.setBlockSize(resSizes[v] || 1);
  });

  document.getElementById("case-copy-btn")?.addEventListener("click", () => {
    ctx.setPreselectedPlan(c.accountCount >= 60 ? "enterprise-cluster" : c.accountCount >= 15 ? "growth-matrix" : "starter-matrix");
    ctx.setScrollAfterRoute("booking-form");
    ctx.navigate("#/pricing");
  });
}

// Route 6: Pricing, Interactive Cluster Allocation Grid, Booking Form & FAQ (#/pricing)
export function renderPricing(
  main: HTMLElement,
  ctx: AppContext,
  preselectedPlanId: string | null,
  preselectedPlatform: string | null
) {
  const lang = ctx.getLang();
  document.title = lang === "zh" ? "套餐方案与预约演示 — Matrix Social Studio" : "Plans & Book Demo — Matrix Social Studio";

  let selectedPlanId = preselectedPlanId || "growth-matrix";
  const selectedPlatforms = new Set<string>(preselectedPlatform ? [preselectedPlatform] : ["TikTok", "Instagram"]);

  main.innerHTML = `
    <section class="sub-sec" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(套餐与扩容)" : "(Plans & Capacity)")}</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">${esc(lang === "zh" ? "按账号规模，灵活开通矩阵方案。" : "Flexible plans built around account scale.")}</h1>
          <p class="t-body" style="margin-top:16px;">${esc(
            lang === "zh"
              ? "先用 5–10 个账号验证内容与转化模型，跑通后一键复制到 50–100+ 账号规模。点击下方任意套餐，上方容量网格实时点亮配额节点。"
              : "Validate with 5–10 accounts first, then scale smoothly to 50–100+. Select any plan below to light up its node allocation on the cluster grid."
          )}</p>
        </div>
        <div class="col-full" id="pricing-capacity-wrap"></div>
      </div>

      <div class="grid">
        <div class="col-full tier-list" id="tier-list">
          ${PRICING_TIERS.map(
            (tier) => `
            <div class="grid tier-row" style="padding-inline:0;">
              <div class="tier-name-col">
                <p class="t-micro">${tier.popular ? esc(lang === "zh" ? "(主力推荐)" : "(Most Popular)") : esc(lang === "zh" ? "(矩阵方案)" : "(Matrix Tier)")}</p>
                <h2 class="t-lead" style="margin-top:4px;">${esc(tBi(tier.name, lang))}</h2>
                <p class="t-small" style="margin-top:6px;">${esc(tBi(tier.tagline, lang))}</p>
              </div>
              <div class="tier-inc-col">
                <p class="t-micro fw-600">${esc(tBi(tier.limit, lang))}</p>
                <ul style="margin-top:8px;display:flex;flex-direction:column;gap:4px;">
                  ${tier.features.map((f) => `<li class="t-small">· ${esc(tBi(f, lang))}</li>`).join("")}
                </ul>
              </div>
              <div class="tier-price-col">
                <div class="t-h2 tnum">${esc(tBi(tier.price, lang))}</div>
                <div class="t-micro">${esc(tBi(tier.period, lang))}</div>
              </div>
              <div class="tier-step-col">
                <button type="button" class="chip-toggle t-small" data-plan="${esc(tier.id)}" aria-pressed="${tier.id === selectedPlanId ? "true" : "false"}">
                  ${tier.id === selectedPlanId ? esc(lang === "zh" ? "(已选定配额)" : "(Selected)") : esc(lang === "zh" ? "(预览配额)" : "(Select Plan)")}
                </button>
              </div>
            </div>
          `
          ).join("")}
        </div>
      </div>

      <div class="grid" id="booking-form" style="margin-top:72px;">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(预约演示与试运行)" : "(Book Live Demo)")}</p>
        <div class="col-5-12">
          <h2 class="t-h2">${esc(lang === "zh" ? "配置你的专属 Matrix 试运行工作区" : "Configure your Matrix pilot workspace")}</h2>
          <form id="demo-form" novalidate style="margin-top:24px;">
            <div>
              <p class="t-micro fw-600">${esc(lang === "zh" ? "1. 选择目标运营平台（可多选）" : "1. Target Platforms (multi-select)")}</p>
              <div class="track-toggles-wrap" style="margin-top:10px;" id="form-plat-chips">
                ${PLATFORMS.map(
                  (p) => `
                  <button type="button" class="chip-toggle t-micro" data-fplat="${esc(p.name)}" aria-pressed="${selectedPlatforms.has(p.name) ? "true" : "false"}">${esc(p.name)}</button>
                `
                ).join("")}
              </div>
            </div>

            <div class="booking-form-grid">
              <div class="field-group">
                <label class="t-micro fw-600" for="book-name">${esc(lang === "zh" ? "2. 姓名 / 团队名 *" : "2. Your Name / Team *")}</label>
                <input class="text-input" id="book-name" type="text" required placeholder="${esc(lang === "zh" ? "例如：张伟 / 跨境增长组" : "e.g. Alex Chen / Growth Team")}">
              </div>
              <div class="field-group">
                <label class="t-micro fw-600" for="book-contact">${esc(lang === "zh" ? "3. 微信 / 邮箱 / 电话 *" : "3. WeChat / Email / Phone *")}</label>
                <input class="text-input" id="book-contact" type="text" required placeholder="${esc(lang === "zh" ? "微信号或企业邮箱" : "WeChat ID or work email")}">
              </div>
            </div>

            <div class="field-group" style="margin-top:20px;">
              <label class="t-micro fw-600" for="book-note">${esc(lang === "zh" ? "4. 内容方向 / 对标号 / 是否需要实体 iPhone 托管（选填）" : "4. Content Direction / Benchmarks / Physical iPhone Needs (Optional)")}</label>
              <input class="text-input" id="book-note" type="text" placeholder="${esc(lang === "zh" ? "例如：家居 App 出海 / 穿戴甲品类矩阵 / 需要 30 台实体机托管" : "e.g. Interior AI app / Cross-border DTC / Dedicated iPhone rack")}">
            </div>

            <div id="form-err" style="margin-top:16px;min-height:24px;" aria-live="polite"></div>

            <div class="passes-cta-row" style="margin-top:12px;">
              <button type="submit" class="btn-primary t-small"><span>${esc(
                lang === "zh" ? "生成演示配置单（不发送）" : "Preview Demo Request (Not Sent)"
              )}</span></button>
            </div>
          </form>
        </div>
      </div>

      <div class="grid faq-sec" id="faq">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(常见问题 FAQ)" : "(FAQ)")}</p>
        <div class="col-5-12">
          <h2 class="t-h2">${esc(lang === "zh" ? "原创度 · 安全隔离 · 起步节奏" : "Originality · Isolation · Rollout")}</h2>
          <div class="faq-list">
            ${FAQ_ITEMS.map(
              (item, i) => `
              <details class="faq-item"${i === 0 ? " open" : ""}>
                <summary class="faq-summary t-lead">
                  <span>${esc(tBi(item.q, lang))}</span>
                  <span class="faq-icon-plus">${svgPixelIcon("plus", 16)}</span>
                  <span class="faq-icon-minus">${svgPixelIcon("minus", 16)}</span>
                </summary>
                <p class="faq-answer t-body">${esc(tBi(item.a, lang))}</p>
              </details>
            `
            ).join("")}
          </div>
        </div>
      </div>

      <dialog class="raster-dialog" id="booking-dialog">
        <p class="t-micro">${esc(lang === "zh" ? "(本地演示 · 未发送)" : "(Local Demo · Not Sent)")}</p>
        <h2 class="t-h2" style="margin-top:8px;">${esc(lang === "zh" ? "试运行配置预览" : "Pilot Configuration Preview")}</h2>
        <div id="dialog-summary" class="t-body" style="margin-top:16px;"></div>
        <div style="margin-top:28px;">
          <button type="button" class="btn-primary btn-sm t-small" id="dialog-close-btn"><span>${esc(lang === "zh" ? "确认关闭" : "Close")}</span></button>
        </div>
      </dialog>
    </section>
  `;

  const capCtrl = buildCapacityGrid(document.getElementById("pricing-capacity-wrap")!, ctx, {
    withSelection: true,
    instant: true,
  });

  function syncPlanHighlight() {
    const plan = PRICING_TIERS.find((t) => t.id === selectedPlanId) || PRICING_TIERS[1];
    capCtrl.setSelected(plan.nodes);
    document.querySelectorAll<HTMLButtonElement>("[data-plan]").forEach((btn) => {
      const active = btn.dataset.plan === selectedPlanId;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.textContent = active
        ? lang === "zh"
          ? "(已选定配额)"
          : "(Selected)"
        : lang === "zh"
          ? "(预览配额)"
          : "(Select Plan)";
    });
  }

  syncPlanHighlight();

  document.querySelectorAll<HTMLButtonElement>("[data-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPlanId = btn.dataset.plan!;
      ctx.setPreselectedPlan(selectedPlanId);
      syncPlanHighlight();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-fplat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.fplat!;
      if (selectedPlatforms.has(p)) selectedPlatforms.delete(p);
      else selectedPlatforms.add(p);
      btn.setAttribute("aria-pressed", selectedPlatforms.has(p) ? "true" : "false");
    });
  });

  const form = document.getElementById("demo-form") as HTMLFormElement;
  const errEl = document.getElementById("form-err")!;
  const dialog = document.getElementById("booking-dialog") as HTMLDialogElement;
  const dialogSum = document.getElementById("dialog-summary")!;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("book-name") as HTMLInputElement).value.trim();
    const contact = (document.getElementById("book-contact") as HTMLInputElement).value.trim();
    const note = (document.getElementById("book-note") as HTMLInputElement).value.trim();

    if (!name || !contact) {
      errEl.innerHTML = `<span class="error-chip t-micro">${esc(
        lang === "zh" ? "请填写姓名/团队名与有效联系方式。" : "Please provide your name/team and contact info."
      )}</span>`;
      return;
    }
    errEl.innerHTML = "";
    const plan = PRICING_TIERS.find((t) => t.id === selectedPlanId) || PRICING_TIERS[1];
    const plats = Array.from(selectedPlatforms).join(" / ") || "All 7 Platforms";
    dialogSum.innerHTML = `
      <p>${esc(
        lang === "zh"
          ? `${name}，这是意向方案「${plan.name.zh}（${plan.limit.zh}）」的本地预览，覆盖平台：${plats}。表单未发送或保存。`
          : `${name}, this is a local preview for ${plan.name.en} (${plan.limit.en}) across ${plats}. Nothing was sent or saved.`
      )}</p>
      <p class="t-micro t-mono" style="margin-top:12px;">${esc(lang === "zh" ? `联系通道：${contact}` : `Contact: ${contact}`)}${note ? ` · ${esc(note)}` : ""}</p>
    `;
    if (typeof dialog.showModal === "function") dialog.showModal();
  });

  document.getElementById("dialog-close-btn")?.addEventListener("click", () => dialog.close());
}

// Route 7: 16x16 Workspace Pixel Badge Maker (#/badge)
export function renderBadgeMaker(main: HTMLElement, ctx: AppContext) {
  const lang = ctx.getLang();
  document.title = lang === "zh" ? "矩阵像素徽标工坊 — Matrix Social Studio" : "Workspace Pixel Badge — Matrix Social Studio";

  const STORAGE_KEY = "matrixos.badge";
  let gridStr = "";
  let teamName = lang === "zh" ? "MATRIX 增长团队" : "MATRIX GROWTH";
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && typeof saved.grid === "string" && saved.grid.length === 256) gridStr = saved.grid;
    if (saved && typeof saved.name === "string") teamName = saved.name;
  } catch {
    // ignore
  }

  function makeDefaultGrid() {
    const g = new Array(256).fill("0");
    // Draw a crisp pixel "M" emblem in sodium '2' & blue '3'
    const pattern = [
      "................",
      "..22........22..",
      "..222......222..",
      "..2222....2222..",
      "..22.22..22.22..",
      "..22..2222..22..",
      "..22...22...22..",
      "..22........22..",
      "..22...33...22..",
      "..22..3333..22..",
      "..22..3333..22..",
      "..22...33...22..",
      "..22........22..",
      "................",
      "..555555555555..",
      "................",
    ];
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        if (pattern[r][c] !== ".") g[r * 16 + c] = pattern[r][c];
      }
    }
    return g.join("");
  }

  if (!gridStr) gridStr = makeDefaultGrid();
  let grid = gridStr.split("");
  let activeColor = "2";
  let drawing = false;

  const save = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ grid: grid.join(""), name: teamName }));
    } catch {
      // ignore
    }
  };

  main.innerHTML = `
    <section class="sub-sec" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">${esc(lang === "zh" ? "(工作区像素徽标)" : "(Workspace Badge)")}</p>
        <div class="col-5-12">
          <h1 class="t-h1 t-paper" tabindex="-1">${esc(lang === "zh" ? "绘制你的矩阵工作区徽标。" : "Draw your Matrix workspace badge.")}</h1>
          <p class="t-body" style="margin-top:16px;">${esc(
            lang === "zh"
              ? "在 16 × 16 像素网格上绘制团队专属工作区图腾，填写团队名称并直接下载 Crisp-Edges SVG 徽章。"
              : "Paint a 16 × 16 pixel emblem for your social matrix workspace, add your team name, and export as crisp SVG."
          )}</p>
        </div>
      </div>

      <div class="grid badge-layout">
        <div class="col-1-6">
          <canvas class="badge-editor-canvas" id="badge-canvas" width="480" height="480"></canvas>
          <p class="t-micro badge-status" id="badge-status">${esc(lang === "zh" ? "左键绘制 · 拖拽连续填充" : "Click or drag to paint pixels")}</p>
          <div class="palette-group" role="radiogroup" id="badge-palette">
            ${BADGE_PALETTE.map(
              (p) => `
              <button type="button" class="palette-swatch" role="radio" data-cid="${p.id}" aria-checked="${p.id === activeColor ? "true" : "false"}" aria-label="${esc(p.name)}" style="background:${p.hex};"></button>
            `
            ).join("")}
          </div>
          <div class="badge-tools">
            <button type="button" class="chip-toggle t-micro" id="badge-reset">${esc(lang === "zh" ? "(恢复默认 M)" : "(Reset M)")}</button>
            <button type="button" class="chip-toggle t-micro" id="badge-clear">${esc(lang === "zh" ? "(清空画布)" : "(Clear)")}</button>
            <button type="button" class="chip-toggle t-micro" id="badge-mirror">${esc(lang === "zh" ? "(水平镜像)" : "(Mirror X)")}</button>
          </div>
        </div>

        <div class="col-7-12">
          <div id="badge-preview-wrap"></div>
          <div class="field-group badge-name-field">
            <label class="t-micro" for="badge-name-input">${esc(lang === "zh" ? "团队 / 工作区名称" : "Team / Workspace Name")}</label>
            <input class="text-input" id="badge-name-input" type="text" maxlength="28" value="${esc(teamName)}">
          </div>
          <div class="badge-dl-wrap">
            <button type="button" class="btn-primary t-small" id="badge-dl-btn"><span>${esc(
              lang === "zh" ? "下载 SVG 像素徽标" : "Download SVG Badge"
            )}</span></button>
          </div>
        </div>
      </div>
    </section>
  `;

  const canvas = document.getElementById("badge-canvas") as HTMLCanvasElement;
  const c2d = canvas.getContext("2d")!;
  const previewWrap = document.getElementById("badge-preview-wrap")!;
  const nameInput = document.getElementById("badge-name-input") as HTMLInputElement;

  const hexById = (id: string) => BADGE_PALETTE.find((p) => p.id === id)?.hex || TOKENS.ink;

  function buildBadgeSvg(): string {
    let pxRects = "";
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        pxRects += `<rect x="${40 + x * 20}" y="${96 + y * 20}" width="20" height="20" fill="${hexById(grid[y * 16 + x])}"/>`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" class="badge-preview-svg" viewBox="0 0 400 600" shape-rendering="crispEdges">
      <rect width="400" height="600" fill="${TOKENS.sodium}"/>
      <rect x="20" y="20" width="360" height="560" fill="none" stroke="${TOKENS.ink}" stroke-width="2"/>
      <g transform="translate(40,42) scale(0.75)">${svgBitmapText("MATRIX/OS", 4, TOKENS.ink, { ariaHidden: true })}</g>
      <rect x="38" y="94" width="324" height="324" fill="${TOKENS.ink}"/>
      ${pxRects}
      <text x="40" y="468" font-family="Inter Tight, Noto Sans SC, sans-serif" font-size="24" font-weight="700" fill="${TOKENS.ink}">${esc(teamName || "MATRIX")}</text>
      <text x="40" y="502" font-family="JetBrains Mono, monospace" font-size="13" font-weight="500" fill="${TOKENS.ink}">7 PLATFORMS · 100+ CLUSTER READY</text>
      <rect x="40" y="528" width="80" height="10" fill="${TOKENS.blue}"/>
      <rect x="120" y="528" width="80" height="10" fill="${TOKENS.pink}"/>
      <rect x="200" y="528" width="80" height="10" fill="${TOKENS.green}"/>
      <rect x="280" y="528" width="80" height="10" fill="${TOKENS.lavender}"/>
    </svg>`;
  }

  function renderCanvas() {
    const cell = canvas.width / 16;
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        c2d.fillStyle = hexById(grid[y * 16 + x]);
        c2d.fillRect(x * cell, y * cell, cell, cell);
      }
    }
    c2d.strokeStyle = "rgba(243, 172, 240, 0.28)";
    c2d.lineWidth = 1;
    for (let i = 1; i < 16; i++) {
      c2d.beginPath();
      c2d.moveTo(i * cell, 0);
      c2d.lineTo(i * cell, canvas.height);
      c2d.stroke();
      c2d.beginPath();
      c2d.moveTo(0, i * cell);
      c2d.lineTo(canvas.width, i * cell);
      c2d.stroke();
    }
    previewWrap.innerHTML = buildBadgeSvg();
  }

  function paintAt(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * 16);
    const y = Math.floor(((e.clientY - r.top) / r.height) * 16);
    if (x < 0 || x >= 16 || y < 0 || y >= 16) return;
    grid[y * 16 + x] = activeColor;
    save();
    renderCanvas();
  }

  canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    paintAt(e);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (drawing) paintAt(e);
  });
  canvas.addEventListener("pointerup", () => {
    drawing = false;
  });

  document.querySelectorAll<HTMLButtonElement>("#badge-palette .palette-swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      activeColor = sw.dataset.cid || "2";
      document
        .querySelectorAll<HTMLButtonElement>("#badge-palette .palette-swatch")
        .forEach((b) => b.setAttribute("aria-checked", b === sw ? "true" : "false"));
    });
  });

  document.getElementById("badge-reset")?.addEventListener("click", () => {
    grid = makeDefaultGrid().split("");
    save();
    renderCanvas();
  });
  document.getElementById("badge-clear")?.addEventListener("click", () => {
    grid = new Array(256).fill("0");
    save();
    renderCanvas();
  });
  document.getElementById("badge-mirror")?.addEventListener("click", () => {
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 8; x++) {
        grid[y * 16 + (15 - x)] = grid[y * 16 + x];
      }
    }
    save();
    renderCanvas();
  });

  nameInput.addEventListener("input", () => {
    teamName = nameInput.value;
    save();
    renderCanvas();
  });

  document.getElementById("badge-dl-btn")?.addEventListener("click", () => {
    const blob = new Blob([buildBadgeSvg()], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "matrix-workspace-badge.svg";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  renderCanvas();
}
