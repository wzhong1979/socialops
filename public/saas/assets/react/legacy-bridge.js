"use strict";
// The sole compatibility boundary. New components must not access legacy globals.
// Once a feature is fully migrated, remove its adapter here and its old renderer.
window.matrixLegacy = (() => {
  let paint = () => {},
    installed = false,
    sidebarOpen = false,
    routeResolver = null,
    mediaRequest = 0,
    productionRowsContext = null,
    briefEditing = null;
  function slot(name, id = "", extra = "") {
    queueMicrotask(() => paint());
    return (
      '<div data-react-view="' +
      name +
      '" data-id="' +
      esc(id) +
      '"' +
      extra +
      "></div>"
    );
  }
  function productionModelFor(c) {
    const list =
      state.studio?.projects.filter((p) => p.campaignId === c.id) || [];
    return {
      tasks: list.map((p) => ({
        id: p.id,
        name: p.name,
        meta:
          p.production.assignee +
          " · Due " +
          dateFmt(p.production.due) +
          " · v" +
          p.revision,
        badge: productionBadge(p),
      })),
    };
  }
  function performanceModelFor(c) {
    const rows = c.metrics.filter((m) => c.channels.includes(m.name));
    return {
      empty: !c.metrics.some((m) => m.leads || m.impressions),
      rows: rows.map((m) => ({
        svg: platform(m.name),
        channel: m.name,
        impressions: whole(m.impressions),
        leads: m.leads,
        cost: usd(channelCost(m.name)),
        costPerLead: m.leads ? usd(channelCost(m.name) / m.leads, 2) : "",
        revenue: usd(m.revenue),
      })),
    };
  }
  function historyModelFor(c) {
    return {
      initialBrief:
        c.initialBrief && c.initialBrief !== c.brief ? c.initialBrief : "",
      currentBrief: c.brief || "",
      versions: (c.versions || [])
        .slice()
        .reverse()
        .map((v, i) => ({
          label: "Accepted plan " + (c.versions.length - i),
          meta:
            new Date(v.at).toLocaleString("en-US") +
            " · " +
            v.actions.length +
            " actions",
          brief: v.brief,
        })),
    };
  }
  function forecastModelFor(c) {
    if (c.status === "Completed")
      return {
        mode: "final",
        scenario: growthScenario,
        final: ["leads", "revenue", "impressions"].map((k) => ({
          label: campaignMetricLabels[k],
          value:
            k === "revenue"
              ? usd(c.metrics.reduce((n, m) => n + m[k], 0))
              : whole(c.metrics.reduce((n, m) => n + m[k], 0)),
        })),
        projected: null,
      };
    if (!c.metrics.some((m) => m.leads))
      return {
        mode: "empty",
        scenario: growthScenario,
        final: null,
        projected: null,
      };
    const g = state.growth,
      t = growthTotals(c.plan.allocations, growthScenario),
      over = t.projectedCost > g.budget + 0.005,
      leadsOk = Math.round(t.projectedLeads) >= g.leadGoal;
    return {
      mode: "forecast",
      scenario: growthScenario,
      final: null,
      projected: {
        leads: whole(t.projectedLeads),
        leadsPill: {
          text: leadsOk
            ? "Goal within reach"
            : whole(g.leadGoal - Math.round(t.projectedLeads)) + " below goal",
          tone: leadsOk ? "green" : "amber",
        },
        revenue: usd(t.projectedRevenue),
        revenueGoal: usd(g.revenueGoal),
        impressions: fmt(t.projectedReach),
        impressionsGoal: fmt(g.reachGoal),
        cost: usd(t.projectedCost),
        costPill: {
          text: over
            ? usd(t.projectedCost - g.budget) + " over budget"
            : usd(g.budget - t.projectedCost) + " unallocated",
          tone: over ? "red" : "gray",
        },
      },
    };
  }

  function creativeCardsFor() {
    const list = creativeResources().filter(
      (r) =>
        (creativeOrigin !== "Radar" || r.radar) &&
        (creativeScene === "All" || r.scene === creativeScene) &&
        (creativeType === "All" || r.type === creativeType) &&
        [r.title, r.type, r.scene]
          .join(" ")
          .toLowerCase()
          .includes(creativeQuery.toLowerCase()),
    );
    return {
      count: list.length,
      cards: list.map((r) => ({
        id: r.id,
        title: r.title,
        scene: r.scene,
        radar: !!r.radar,
        type: r.type,
        meta:
          r.type === "Music & sound"
            ? "Direction preset"
            : r.type === "Templates" || r.type === "Reference videos"
              ? "9:16 · " + r.duration + "s"
              : "Preview preset",
        art: creativeArtwork(r),
      })),
    };
  }
  function estimateModelFor(d, review = false) {
    const q = ctCost(d),
      money = (n) => usd(n, Number.isInteger(n) ? 0 : 2);
    return {
      moneyNote: typeof smMoneyNote === "function" ? smMoneyNote(d.weeks) : "",
      low: money(q.low),
      high: usd(q.high),
      meta:
        "USD total · " + d.weeks + " weeks · " + d.slots.length + " accounts",
      summary: [
        q.masters + " original content items",
        d.variants +
          " channel adaptations · " +
          q.placements +
          " planned posts",
        q.newAccounts + " new account setups",
      ],
      lines: q.rows.map((r) => ({
        label: r.label,
        qty: String(r.qty),
        rate: money(r.rate),
        total: money(r.total),
      })),
      contingency: {
        label: "Contingency (" + d.rates.contingency + "%)",
        value: money(q.high - q.low),
      },
      review,
    };
  }
  function studioTasksFor(list) {
    const role = typeof studioRole === "function" ? studioRole() : "Creator";
    const client = role === "Client";
    return {
      client,
      rows: list.map((raw) => {
        const p =
          client && typeof wfReviewView === "function"
            ? wfReviewView(raw)
            : raw;
        const q = p.production;
        const cta = client
          ? { label: "Review content", tab: "review" }
          : role === "Operator"
            ? !q.assignee
              ? { label: "Assign creator", tab: "brief" }
              : [
                    "Ready to schedule",
                    "Scheduled",
                    "Publishing failed",
                    "Needs re-review",
                    "Final file needed",
                    "Ready for handoff",
                  ].includes(wfPublication(p).status)
                ? { label: "Open delivery", tab: "review" }
                : { label: "View task", tab: "brief" }
            : (() => {
                const [label, tab] = productionCTA(p);
                return { label, tab };
              })();
        const notes =
          client && typeof wfReviewNotes === "function"
            ? wfReviewNotes(p).length
            : productionOpenNotes(p).length;
        const state =
          typeof productionState === "function" ? productionState(p) : q.stage;
        return {
          id: p.id,
          name: p.name,
          campaignName:
            studioCampaign(p.campaignId)?.plan.name || "Independent task",
          type: p.type,
          aspect: p.aspect,
          highPriority: q.priority === "High",
          artUrl: studioArtUrl(p.clips[0]?.seed || 0),
          due: {
            text:
              q.due === demoDate
                ? "Today"
                : dateFmt(q.due).replace(", 2026", ""),
            time: timeFmt(q.dueTime),
            urgent: q.due <= demoDate && q.stage !== "Delivered",
          },
          badge: productionBadge(p),
          note:
            state === "Blocked"
              ? q.blockers.filter((b) => !b.resolved).length +
                " item to confirm"
              : notes
                ? notes + " open feedback notes"
                : q.stage === "In review"
                  ? "With " + (q.reviewer || "")
                  : "Version " + (client ? wfReview(p)?.revision : p.revision),
          owner: {
            initials: q.assignee
              ? q.assignee
                  .split(" ")
                  .map((x) => x[0])
                  .slice(0, 2)
                  .join("")
              : "—",
            name: q.assignee || "Unassigned",
          },
          openTab: client ? "review" : "brief",
          cta,
        };
      }),
    };
  }
  async function flushForExecution() {
    // A latched workspace conflict (409 from another tab or an earlier save)
    // only blocks the pre-save flush; adopt the server state so the delivery /
    // review action POSTs with the fresh revision instead of dead-ending.
    try {
      await saasFlush();
    } catch (e) {
      if (!saasConflict) throw e;
      saasConflict = false;
      saasAdopt(await saasApi("/api/workspace"));
    }
  }
  function plannedRows(query, filter) {
    // Campaign-planned content items across all campaigns, unified into two
    // states: To submit (planned or returned) and To review (submitted,
    // awaiting approval). Approved items are done and leave the list.
    if (typeof studioRole === "function" && studioRole() === "Client")
      return [];
    const rows = [];
    const q = String(query || "").toLowerCase();
    for (const c of state.campaigns || []) {
      if (!c.templateRun || !c.executionV1) continue;
      const briefs = c.executionV1.slotBriefs || {};
      const deliveries = c.executionV1.deliveries || {};
      const records = c.executionV1.records || [];
      const slots = c.scopeSlots || [];
      const weeks = typeof xeWeeks === "function" ? xeWeeks(c) : [];
      slots.forEach((slot, index) => {
        const brief = briefs[slot.id];
        if (!brief) return; // positioning not confirmed for this week yet
        const delivery = deliveries[slot.id] || null;
        const approved =
          !!(delivery && delivery.ready) &&
          records.some(
            (r) =>
              r.checkpoint === "approve" &&
              r.slotId === slot.id &&
              r.fingerprint === delivery.fingerprint,
          );
        if (approved) return; // done — approved items leave the to-do list
        const planState = delivery ? "submitted" : "planned";
        if (filter === "To submit" && planState !== "planned") return;
        if (filter === "To review" && planState !== "submitted") return;
        const submitted = planState === "submitted";
        const account = state.accounts.find(
          (a) => String(a.id) === String(slot.accountId),
        );
        const name =
          brief.title ||
          (c.plan?.name ? c.plan.name + " · " : "") +
            (slot.format || "item") +
            " " +
            slot.week +
            "-" +
            (index + 1);
        const row = {
          id: "plan:" + c.id + ":" + slot.id,
          href: "#campaign-work/" + c.id + "/" + slot.week + "/create",
          name,
          campaignName: c.plan?.name || "Campaign",
          type: slot.format === "image" ? "Image" : "Video",
          aspect:
            slot.format === "long"
              ? "16:9"
              : slot.format === "image"
                ? "1:1"
                : "9:16",
          highPriority: false,
          artUrl: studioArtUrl((slot.week + index) % 6),
          due: {
            text: dateFmt(slot.dueDate || weeks[slot.week - 1]?.end || c.endDate).replace(
              ", 2026",
              "",
            ),
            time: "Week " + slot.week,
            urgent:
              !submitted &&
              (slot.dueDate || weeks[slot.week - 1]?.end || c.endDate) <= demoDate,
          },
          badge: submitted
            ? '<span class="saas-badge nt-success">To review</span>'
            : '<span class="saas-badge">To submit</span>',
          note: submitted
            ? "Submitted · awaiting Content review"
            : "Planned · audience, story and CTA ready",
          owner: {
            initials: "—",
            name: account ? "@" + account.handle : "Unassigned",
          },
          campaignId: c.id,
          slotId: slot.id,
          format: slot.format || "",
          planState: submitted ? "submitted" : "planned",
          // Video planning lengths follow the codebase convention
          // (short = 15-45s, long = 5-8 min); images and copy carry no length.
          lengthLabel:
            slot.format === "short"
              ? "15-45s"
              : slot.format === "long"
                ? "5-8 min"
                : undefined,
          brief: {
            audience: brief.audience || "",
            story: brief.story || "",
            mustInclude: brief.mustInclude || "",
            cta: brief.cta || "",
          },
          cta: {
            label: submitted
              ? "Review submission"
              : slot.format === "image"
                ? "Submit image"
                : ["copy", "variants"].includes(slot.format)
                  ? "Submit copy"
                  : "Submit video",
            tab: "create",
          },
          planned: true,
        };
        if (
          q &&
          ![row.name, row.campaignName, brief.audience, brief.story]
            .join(" ")
            .toLowerCase()
            .includes(q)
        )
          return;
        rows.push(row);
      });
    }
    return rows;
  }
  function budgetModelFor(c) {
    const t = campaignTotals(c);
    return {
      categories: Object.entries(growthCategory).map(([key, label]) => ({
        label,
        amount: usd(
          c.plan.expenses
            .filter((e) => e.category === key)
            .reduce((n, e) => n + e.amount, 0),
        ),
      })),
      remainingLabel:
        t.spent > c.plan.budget ? "Over budget" : "Remaining budget",
      remaining: usd(Math.abs(c.plan.budget - t.spent)),
      allocations: c.channels.map((p) => ({
        platform: p,
        svg: platform(p),
        amount: usd(c.plan.allocations[p] || 0),
      })),
      canLogExpense: c.status !== "Completed" && c.startDate <= demoDate,
      canAdjust: c.status !== "Completed" && !!c.plan.budget,
    };
  }
  return {
    async completeAccountDevice(platform, handle) {
      await saasFlush();
      const { workspace } = await saasApi("/api/account-device", {
        method: "POST",
        body: JSON.stringify({ action: "complete", platform, handle }),
      });
      saasAdopt(workspace);
      render();
    },
    install(renderer, services = {}) {
      paint = renderer;
      // React now owns most view rendering; this one-line hint saves the
      // recurring "I edited app.js and nothing changed" debugging session.
      console.info(
        "[matrix-bridge] React components own the rendered UI — legacy renderers in app.js/*-ui.js are rollback-only. Ownership map: npm run bridge-owners",
      );
      // The Studio module was folded into the Content task menu: a load that
      // lands on #studio moves to the Content task queue immediately.
      if (location.hash === "#studio") location.hash = "#content-tasks";
      services.setWorkspaceSession?.(saasUser.id, saasUser.currentTeamId);
      if (services.request) saasApi = services.request;
      if (services.visibleChecks) cwPeriodSteps = services.visibleChecks;
      if (services.checkpointLabel) cwCheckLabel = services.checkpointLabel;
      if (services.resolveRoute) routeResolver = services.resolveRoute;
      if (!installed) {
        installed = true;
        actions["add-account"] = () => {
          showModal(
            "Add an account to Matrix",
            "",
            slot("addAccount"),
            "",
            760,
          );
        };
        actions["search"] = () => {
          page = "accounts";
          if (location.hash !== "#accounts") location.hash = "accounts";
          render();
          queueMicrotask(() =>
            document
              .querySelector("#react-account-search, #account-search")
              ?.focus(),
          );
        };
        actions["account-view"] = (e) => {
          accountView = e.dataset.value;
          try {
            localStorage.setItem("matrix-account-view", accountView);
          } catch {}
          render();
          queueMicrotask(() =>
            document
              .querySelector(
                '[data-action="account-view"][data-value="' +
                  accountView +
                  '"]',
              )
              ?.focus(),
          );
        };
        actions["bulk-sync"] = async () => {
          try {
            await actions["saas-sync-accounts"]();
            selected.clear();
            paint();
            toast("Current team accounts refreshed from Matrix.");
          } catch (e) {
            toast(e.message);
          }
        };
        // Both shells render as React hosts; the originals stay as rollback.
        shell = function () {
          const studio = page.startsWith("studio");
          const sidebar = document.querySelector("#sidebar");
          const topbar = document.querySelector("#topbar");
          if (sidebar)
            sidebar.innerHTML =
              '<div data-react-view="' +
              (studio ? "studioSidebar" : "shellSidebar") +
              '"></div>';
          if (topbar)
            topbar.innerHTML =
              '<div data-react-view="' +
              (studio ? "studioTopbar" : "shellTopbar") +
              '"></div>';
          queueMicrotask(() => paint());
        };
        actions["menu"] = () => {
          const bar = document.querySelector("#sidebar");
          if (!bar) return;
          sidebarOpen = bar.classList.toggle("open");
          paint();
        };
        // Team switching lives in the React shell dropdown; every workspace
        // button (sidebar and topbar avatar) opens it through this action.
        actions["workspace"] = () => {
          window.dispatchEvent(new CustomEvent("matrix-team-switcher"));
        };
        // Route resolution comes from the typed React router; this wrapper keeps only
        // the legacy document-level side effects. #template-management and the
        // pre-install fallback keep the previous navigate behavior.
        const previousNavigate = navigate;
        window.removeEventListener("hashchange", previousNavigate);
        navigate = function () {
          // #studio was folded into the Content task menu; replace the URL so
          // the old location stops existing for good.
          if (location.hash === "#studio") location.hash = "#content-tasks";
          if (location.hash === "#studio-create")
            location.hash = "#content-tasks/create";
          if (!routeResolver || location.hash === "#template-management")
            return previousNavigate();
          const decision = routeResolver({
            hash: location.hash,
            defaultView: document.body.dataset.defaultView || "overview",
            pages: [
              ...navs.map((n) => n[0]),
              ...studioNav.map((n) => n[0]),
              "studio-editor",
              "studio-create",
              "studio-review",
              "settings",
            ],
            clientLocked: studioRole() === "Client",
          });
          if (decision.assistantRewrite && window.history?.replaceState)
            window.history.replaceState(null, "", "#campaigns");
          if (decision.focusMain) {
            document.querySelector("#main")?.focus();
            return;
          }
          if (page === "studio-editor") {
            studioStop();
            if (studioDirty && studioRole() !== "Client") studioSave(true);
          }
          if (document.querySelector("#modal")?.open) closeModal();
          studioCampaignTab = decision.studioCampaignTab;
          studioCampaignRoute = decision.studioCampaignId;
          if (decision.studioEditor) {
            studioProjectId = decision.studioProjectId;
            studioSelectedClip = 0;
            studioPlayhead = 0;
            studioDirty = !!studioProject()?.production?.hasDraft;
            productionTab = productionPendingTab || "brief";
            productionPendingTab = null;
          }
          campaignRouteId = decision.campaignId;
          if (decision.campaignId) bindCampaign(decision.campaignId);
          if (page !== "media" && decision.page === "media" && typeof mediaPaging !== "undefined") {
            mediaRequest++;
            mediaPaging.page = 1;
            mediaPaging.data = null;
            mediaPaging.error = "";
            mediaPaging.loading = false;
          }
          if (decision.accountSearchId) {
            accountQuery = "#" + decision.accountSearchId;
            accountTab = accountPlatform = accountStatus = "all";
            accountView = "list";
          }
          page = decision.page;
          render();
          window.scrollTo(0, 0);
        };
        window.addEventListener("hashchange", navigate);
        accounts = function () {
          return slot("accounts");
        };
        ccWeekly = function (c) {
          return slot("weekly", c.id);
        };
        cwReviewStage = function (c, r) {
          return slot("review", c.id, ' data-week="' + r.week + '"');
        };
        // The remaining stage pages follow the same slot pattern; originals stay as rollback.
        const stageSlot = (name) => (c, r) =>
          slot(
            name,
            c.id,
            ' data-week="' + (r ? r.week : xeState(c).week) + '"',
          );
        const originalSlotList = cwSlotList;
        cwAccounts = stageSlot("accountsStage");
        cwPosition = stageSlot("positionStage");
        cwSlotList = function (c, r) {
          return ["create", "deliveries"].includes(r.stage)
            ? slot("productionStage", c.id, ' data-week="' + r.week + '"')
            : originalSlotList(c, r);
        };
        cwPublishStage = stageSlot("publishStage");
        ctOperations = (c) => slot("campaignDetail", c.id);
        // Campaign list rows render as React inside the assistant workspace fold,
        // the plain index and the legacy search repaint; the original stays as rollback.
        campaignListResults = function () {
          return slot("campaignList");
        };
        // Studio task rows render as React for the My-tasks queue, the shared
        // campaign task list and the search repaint; an explicit list argument
        // marks the campaign-scoped call.
        productionTaskRows = function (list) {
          productionRowsContext = Array.isArray(list) ? list : null;
          return slot("studioTasks");
        };
        // The My-tasks page renders as React including its chrome; the original
        // studioHome stays as rollback (also reached before install).
        studioHome = function () {
          return slot("studioQueue");
        };
        // Studio campaigns: the grid and the campaign task list render as React;
        // the radar tab and unavailable fallback keep the legacy renderer.
        // Creative library renders as React; creativeCards stays the seam the legacy
        // search listener uses to repaint #creative-results.
        studioAssets = function () {
          return slot("studioAssets");
        };
        // The create flow renders as React; the draft initializes exactly like the
        // legacy page and every field keeps its data-studio-draft delegation.
        studioCreate = function () {
          if (!studioDraft) studioDraft = studioDefaultDraft();
          return slot("studioCreate");
        };
        // The template library renders as React; the sm-wrapped original stays as
        // rollback and still feeds the bridge chrome (purchase paths, entry).
        ctLibrary = function () {
          return slot("templateLibrary");
        };
        // Template detail renders as React with the sm copy adjustments applied;
        // the sm-wrapped original stays as rollback.
        ctDetail = function (id) {
          return slot("templateDetail", id);
        };
        // The configure page and its live estimate render as React; the delegated
        // field listeners keep updating the draft and repaint #ct-estimate through
        // the ctEstimate seam.
        ctBuilder = function (id) {
          if (!ctTemplate(id)) return slot("templateLibrary");
          if (ctReview === id) return slot("templateReview", id);
          return slot("templateBuilder", id);
        };
        ctEstimate = function () {
          return slot("templateEstimate");
        };
        // Assistant workspace sections render as React progressively; the
        // originals stay as rollback.
        asToolbar = function () {
          return slot("assistantToolbar");
        };
        ucResume = function () {
          return slot("assistantResume");
        };
        studioReview = function () {
          if (typeof ensureProduction === "function") ensureProduction();
          return slot("studioReviewList");
        };
        apComposer = function () {
          return slot("assistantComposer");
        };
        apPlan = function () {
          return slot("assistantPlan");
        };
        apRail = function () {
          return slot("assistantRail");
        };
        apExecution = function () {
          return slot("assistantExecution");
        };
        // Campaigns fold chrome: toolbar and Reddit banner render as React.
        campaignToolbar = function () {
          return slot("campaignsToolbar");
        };
        rgBanner = function () {
          return slot("campaignsBanner");
        };
        // The whole campaigns workspace composes as one React page; the legacy
        // apWorkspace pipeline (session migration/restore) still runs first.
        campaignIndex = function () {
          if (typeof cnMigrate === "function") cnMigrate();
          const s = nrHomeSession();
          if (typeof apRestore === "function") apRestore(s);
          if (
            studioRole() !== "Client" &&
            !s.questions &&
            (!s.agent || (s.agent.status === "ready" && !s.plan))
          )
            aqInit(s);
          return slot("campaignsPage");
        };
        // Deterministic indicative estimate for the guided wizard: runs the real
        // planner on a throwaway session, never writes state or persists.
        window.matrixGuidedPreview = (fields) => {
          try {
            const r = gaMakePlan(
              { fields: { ...fields, weeks: fields.weeks || 4 }, messages: [] },
              true,
            );
            if (!r.plan) return null;
            const quote = ctCost(r.plan);
            return {
              low: quote.low,
              high: quote.high,
              weeks: r.plan.weeks,
              channels: [...new Set(r.plan.slots.map((x) => x.platform))],
            };
          } catch {
            return null;
          }
        };
        // React owns #main painting: render keeps only the document-level side
        // effects and mounts a single page host. Excluded and not-yet-migrated
        // pages (studio editor/review, account live view, radar tab, template
        // management) fall back to the previous legacy pipeline.
        // campaign-work keeps its own dispatch (#campaign-work routes plus the
        // contextual helper banners it injects on native pages) on the legacy
        // pipeline until that module migrates.
        const cwRenderPage = () => {
          if (!location.hash.startsWith("#campaign-work/")) return false;
          const r = typeof cwRoute === "function" ? cwRoute() : null;
          return !!(r && r.slot && r.stage !== "create");
        };
        const legacyRenderPage = () =>
          page === "studio-editor" ||
          (page === "studio-campaigns" &&
            studioCampaignRoute &&
            !studioCampaign(studioCampaignRoute)) ||
          cwRenderPage();
        const previousRender = render;
        render = function () {
          if (location.hash === "#template-management" || legacyRenderPage())
            return previousRender();
          if (typeof pro !== "undefined" && !pro.exporting) proStop();
          const cwR = typeof cwRoute === "function" ? cwRoute() : null;
          if (cwR) {
            page = "campaigns";
            document.body.classList.toggle(
              "cw-fit-layout",
              cwR.stage === "position",
            );
            const cwC = state.campaigns.find((x) => x.id === cwR.id);
            const fresh = cwLoadedRoute !== cwR.key;
            if (fresh) {
              cwLoadedRoute = cwR.key;
              cwPanel = null;
              if (campaignChecks.get(cwR.id)?.data) ccLoad(cwC, true);
            }
            if (cwC?.templateRun)
              document.title =
                (cwStages[cwR.stage] || cwR.stage) + " · " + cwC.plan.name;
          } else {
            if (typeof cwLoadedRoute !== "undefined") cwLoadedRoute = "";
            document.body.classList.remove("cw-fit-layout");
          }
          document.body.classList.toggle(
            "studio-mode",
            page.startsWith("studio"),
          );
          shell();
          document.querySelector("#main").innerHTML =
            '<div class="fade-in"><div data-react-view="pageHost"></div></div>';
          const footerLabel = document.querySelector(".app-footer > span:first-child");
          if (footerLabel) footerLabel.textContent = page.startsWith("studio")
            ? "Content Studio workspace"
            : "Matrix workspace";
          document.title = page.startsWith("studio")
            ? (page === "studio-editor"
                ? studioProject()?.name || "Editor"
                : studioNav.find((n) => n[0] === page)?.[1] || "Content task") +
              " · Content Studio"
            : (navs.find((n) => n[0] === page) || ["", "Settings"])[1] +
              " · Matrix";
          if (page === "publishing") centerPublishingMonth();
          if (typeof pro !== "undefined") proMount();
          queueMicrotask(() => {
            paint();
            if (typeof apSchedule === "function") apSchedule();
            if (typeof amMaybeAutoSolution === "function")
              amMaybeAutoSolution();
            // app.js's render wrapper repainted an open execution modal after
            // every render; keep that hook on the React path so modal bodies
            // waiting on async loads (ccLoad) refresh once data arrives.
            if (typeof apConfigDirty !== "undefined") {
              if (!apConfigDirty && typeof amConfigDraft !== "undefined")
                amConfigDraft = null;
              if (
                typeof amView !== "undefined" &&
                amView &&
                document.querySelector("#modal")?.open &&
                (amView.mode !== "solution" || !apConfigDirty) &&
                typeof amPaint === "function"
              )
                amPaint();
            }
          });
        };
        creativeCards = function () {
          return slot("creativeResults");
        };
        rvMap = function () {
          return slot("radarMap");
        };
        const previousCampaigns = studioCampaigns;
        studioCampaigns = function () {
          if (typeof studioRole === "function" && studioRole() === "Client")
            return slot("studioQueue");
          if (studioCampaignRoute) {
            const c = studioCampaign(studioCampaignRoute);
            if (!c) return previousCampaigns();
            if (studioCampaignTab === "radar") return slot("radarPage", c.id);
            return slot("studioCampaignTasks", c.id);
          }
          return slot("studioCampaigns");
        };
        // Legacy campaign-detail fold bodies render as React; the routed campaign owns
        // the data. The shared action rows stay legacy until the growth surface migrates.
        productionCampaignWork = function () {
          return slot("campaignProduction");
        };
        campaignBudgetDetails = function () {
          return slot("campaignBudget");
        };
        campaignPerformance = function () {
          return slot("campaignPerformance");
        };
        campaignHistory = function () {
          return slot("campaignHistory");
        };
        campaignForecast = function () {
          return slot("campaignForecast");
        };
        // Reddit campaign detail renders as React ahead of the legacy dispatch chain;
        // every other detail variant keeps its legacy renderer as the rollback path.
        const previousDetail = campaignDetail;
        campaignDetail = function () {
          const c = state.campaigns.find((x) => x.id === campaignRouteId);
          if (c?.reddit) {
            bindCampaign(c.id);
            return slot("redditDetail", c.id);
          }
          if (c?.quickTrial) {
            bindCampaign(c.id);
            return slot("quickTrialDetail", c.id);
          }
          if (c && !c.templateRun && !c.reddit && !c.quickTrial) {
            bindCampaign(c.id);
            return slot("plainCampaignDetail", c.id);
          }
          return previousDetail();
        };
        const scheduleModalSlot = (mode) => (e) => {
          const c = ccCampaign(e);
          const slotId = e.dataset.slot;
          const w = ccWeek(c);
          const slot = w?.slots.find((s) => s.id === slotId);
          if (!slot) return toast("Refresh this week’s status first.");
          if (mode === "update" && !(slot.publication?.tasks || []).length)
            return;
          const bound = state.accounts.filter((a) =>
            c.templateRun.config.slots.some(
              (cs) => String(cs.accountId) === String(a.id),
            ),
          );
          const usable = bound.filter(
            (a) =>
              a.matrixStatus !== "banned",
          );
          if (!usable.length)
            return toast(
              bound.length
                ? "Assign an available account in Account setup before publishing."
                : "No campaign account is available; assign accounts in Account setup first.",
            );
          showModal(
            mode === "update"
              ? "Modify publishing settings"
              : "Set up publishing",
            "Pick the accounts and the time. The copy and tags stay fixed with the approved version.",
            '<div data-react-view="scheduleModal" data-id="' +
              esc(c.id) +
              '" data-slot="' +
              esc(slotId) +
              '" data-mode="' +
              mode +
              '"></div>',
            "",
            720,
          );
          queueMicrotask(() => paint());
        };
        actions["cc-schedule"] = scheduleModalSlot("create");
        actions["cw-schedule-edit"] = scheduleModalSlot("update");
        publishing = () => slot("publishingPage");
        saasRenderManager = () => {
          page = "template-management";
          document.body.classList.remove("studio-mode");
          shell();
          document.title = "Template management";
          document.querySelector("#main").innerHTML =
            '<div data-react-view="templateManager"></div>';
          queueMicrotask(() => paint());
        };
        media = () => slot("mediaPage");
        tasks = () => slot("tasksPage");
        overview = () => slot("overviewPage");
        analytics = () => slot("analyticsPage");
        settings = () => slot("settingsPage");
        const originalRecords = actions["cc-records"];
        actions["cc-records"] = (e) => {
          const c = ccCampaign(e);
          const data = campaignChecks.get(c.id)?.data;
          if (!data) return originalRecords(e);
          showModal(
            "Acceptance records",
            c.plan.name,
            '<div data-react-view="recordsModal" data-id="' +
              esc(c.id) +
              '"></div>',
            "",
            720,
          );
          queueMicrotask(() => paint());
        };
        actions["cc-delivery"] = (e) => {
          const c = ccCampaign(e);
          const slotId = e.dataset.slot;
          const w = ccWeek(c);
          const slot = w?.slots.find((s) => s.id === slotId);
          if (!slot) return toast("Refresh this week’s status first.");
          showModal(
            typeof cwSubmitLabel === "function"
              ? cwSubmitLabel(slot.format)
              : "Submit video",
            "Pick a finished file from the team library, a linked Studio task, or paste final copy. The server re-verifies every submission.",
            '<div data-react-view="pickerModal" data-id="' +
              esc(c.id) +
              '" data-slot="' +
              esc(slotId) +
              '"></div>',
            btn("Back", "cc-back", "left", "small"),
            900,
          );
          queueMicrotask(() => paint());
        };
        cwReport = stageSlot("reportStage");
        // Batch dispatch lives in the legacy dialog so the Automations
        // auto-refresh (which repaints #main) cannot close it mid-compose.
        actions["nt-dispatch"] = () => {
          showModal(
            "New task",
            "Pick accounts, choose a script, and dispatch engagement or collection work.",
            '<div data-react-view="taskDispatch"></div>',
            "",
            880,
          );
          queueMicrotask(() => paint());
        };
        // My-tasks planned items reuse the Campaign execution delivery picker
        // and the review form, so the interaction matches Campaign execution.
        const planSlotContext = async (campaignId, slotId) => {
          const c = state.campaigns.find((x) => x.id === campaignId);
          const slot = (c?.scopeSlots || []).find((s) => s.id === slotId);
          if (!c || !slot) return null;
          if (!campaignChecks.get(campaignId)?.data) {
            const cache = await saasApi(
              "/api/campaigns/" + campaignId + "/execution",
            );
            campaignChecks.set(campaignId, { data: cache });
          }
          return { c, slot };
        };
        actions["plan-deliver"] = async (e) => {
          try {
            const ctx = await planSlotContext(
              e.dataset.campaign,
              e.dataset.slot,
            );
            if (!ctx) return toast("Campaign or planned item unavailable.");
            const label =
              ctx.slot.format === "image"
                ? "Submit image"
                : ["copy", "variants"].includes(ctx.slot.format)
                  ? "Submit copy"
                  : "Submit video";
            showModal(
              label + " · planned content",
              "Pick a finished file from the team library; it re-enters Content review once submitted.",
              '<div data-react-view="pickerModal" data-id="' +
                esc(ctx.c.id) +
                '" data-slot="' +
                esc(ctx.slot.id) +
                '"></div>',
              btn("Back", "close-modal", "left", "small"),
              900,
            );
            queueMicrotask(() => paint());
          } catch (err) {
            toast(err.message);
          }
        };
        actions["plan-review"] = async (e) => {
          try {
            const ctx = await planSlotContext(
              e.dataset.campaign,
              e.dataset.slot,
            );
            if (!ctx) return toast("Campaign or planned item unavailable.");
            showModal(
              "Review submission",
              "Approve the submitted version or return it to Content production.",
              '<div data-react-view="slotReviewModal" data-campaign="' +
                esc(ctx.c.id) +
                '" data-slot="' +
                esc(ctx.slot.id) +
                '"></div>',
              btn("Back", "close-modal", "left", "small"),
              860,
            );
            queueMicrotask(() => paint());
          } catch (err) {
            toast(err.message);
          }
        };
        // Publishing composer uses the same dialog so the 30s auto-refresh
        // cannot close it while the operator writes the copy.
        actions["mp-create"] = () => {
          showModal(
            "Create post",
            "Pick a video from the team library, then add the publishing copy and schedule.",
            '<div data-react-view="publishCreate"></div>',
            "",
            880,
          );
          queueMicrotask(() => paint());
        };
      }
      if (routeResolver && (/^#(?:chat|content-tasks)\/video-templates(?:\/|$)/.test(location.hash)
        || /^#accounts\?account=[1-9]\d*$/.test(location.hash))) navigate();
      else render();
      if (amView?.mode === "execution") amPaint();
    },
    accounts: () => ({
      view: accountView === "live" ? "live" : "list",
      accounts: state.accounts,
      filters: {
        query: accountQuery,
        tab: accountTab,
        platform: accountPlatform,
        status: accountStatus,
      },
      selected: [...selected],
      platforms,
    }),
    campaignList() {
      const tone = (status) =>
        status === "Active" ? "green" : status === "Paused" ? "amber" : "gray";
      return {
        rows: filteredCampaigns().map((c) => {
          const t = campaignTotals(c),
            awaiting = campaignAwaitingResults(c);
          return {
            id: c.id,
            name: c.plan.name,
            dateRange: campaignDateRange(c),
            status: c.status,
            tone: tone(c.status),
            icon:
              c.status === "Completed"
                ? "check"
                : c.status === "Draft"
                  ? "file"
                  : "spark",
            actual: campaignValue(c, t.actual),
            target: t.target ? campaignValue(c, t.target) : "",
            metricLabel: campaignMetricLabels[c.objectiveMetric] || "",
            awaiting,
            progress:
              t.target && !awaiting
                ? Math.min(100, (t.actual / t.target) * 100)
                : null,
            spent: usd(t.spent),
            budget: c.quickTrial
              ? "$0 demo"
              : c.plan.budget
                ? usd(c.plan.budget)
                : "—",
            note:
              c.status === "Completed"
                ? awaiting
                  ? "Awaiting results"
                  : t.actual >= t.target
                    ? "Goal met"
                    : "Goal not met"
                : t.tasks
                  ? t.done + " of " + t.tasks + " actions done"
                  : "Awaiting a plan",
          };
        }),
      };
    },
    campaignProduction() {
      const c = activeCampaign();
      return c ? productionModelFor(c) : null;
    },
    campaignBudget() {
      const c = activeCampaign();
      return c ? budgetModelFor(c) : null;
    },
    campaignPerformance() {
      const c = activeCampaign();
      return c ? performanceModelFor(c) : null;
    },
    campaignHistory() {
      const c = activeCampaign();
      return c ? historyModelFor(c) : null;
    },
    quickTrialDetail(id) {
      const c = state.campaigns.find((x) => x.id === id);
      if (!c?.quickTrial) return null;
      const g = qtGoals[c.quickTrial.goal],
        d = c.templateRun.config,
        tasks = state.studio.projects
          .filter((p) => p.campaignId === c.id)
          .slice()
          .reverse(),
        reviewed = tasks.filter(
          (p) => p.production.approvedRevision === p.revision,
        ).length;
      return {
        id,
        brand: d.brand,
        goalName: g.name,
        platform: d.slots[0].platform,
        firstTaskId: tasks[0]?.id || "",
        tasksCount: tasks.length,
        reviewed,
        angles: tasks.map((p, i) => ({
          id: p.id,
          step:
            "0" +
            (i + 1) +
            " / " +
            (i === 0 ? "INTRODUCE" : i === 1 ? "DEMONSTRATE" : "ANSWER"),
          topic: g.topics[i],
          text: [
            "Give " +
              d.brand +
              " a clear introduction. Open with a specific audience need.",
            "Show one useful benefit of " +
              d.brand +
              " in an everyday situation.",
            "Answer a common question about " +
              d.brand +
              " and offer one next step.",
          ][i],
          status:
            p.production.stage +
            " · " +
            (p.production.assignee || "Unassigned"),
        })),
        brief: c.brief,
        checklist: c.plan.tasks.map((a) => ({
          id: a.id,
          title: a.title,
          platform: a.platform,
          owner: a.owner,
          date: dateFmt(a.date).replace(", 2026", ""),
          status: a.status,
          done: a.status === "Done",
        })),
        notes: c.quickTrial.notes || "",
      };
    },
    plainCampaignDetail(id) {
      const c = state.campaigns.find((x) => x.id === id);
      if (!c || c.templateRun || c.reddit || c.quickTrial) return null;
      const t = campaignTotals(c),
        closed = c.status === "Completed",
        pending = c.plan.tasks
          .filter((x) => x.status !== "Done")
          .sort((a, b) => a.date.localeCompare(b.date)),
        next = pending[0],
        hasBudget = !!(c.plan.budget || c.approvedBrief),
        productionList =
          state.studio?.projects.filter((p) => p.campaignId === c.id) || [],
        statusTone =
          c.status === "Active"
            ? "green"
            : c.status === "Paused"
              ? "amber"
              : "gray";
      const taskRow = (a) => ({
        id: a.id,
        title: a.title,
        platform: a.platform,
        owner: a.owner,
        date: dateFmt(a.date).replace(", 2026", ""),
        status: a.status,
        done: a.status === "Done",
      });
      const fold = (key, title, summary) => ({
        key,
        title,
        summary,
        open: !!campaignFolds.get(c.id + ":" + key),
      });
      return {
        id,
        name: c.plan.name,
        status: c.status,
        statusTone,
        closed,
        dateRange: campaignDateRange(c),
        channels: c.channels.length || 0,
        brief: c.brief,
        changed: c.brief !== c.approvedBrief && !!c.approvedBrief,
        hasTasks: !!c.plan.tasks.length,
        metricLabel: campaignMetricLabels[c.objectiveMetric] || "",
        actual: campaignValue(c, t.actual),
        target: t.target ? campaignValue(c, t.target) : "",
        progress: t.target ? Math.min(100, (t.actual / t.target) * 100) : 0,
        goalNote: t.target
          ? ((t.actual / t.target) * 100).toFixed(0) + "% of goal"
          : "Set a goal when reviewing the plan",
        budgetActual: usd(t.spent),
        budgetTotal: hasBudget ? usd(c.plan.budget) : "",
        budgetNote: hasBudget
          ? usd(Math.max(0, c.plan.budget - t.spent)) + " remaining"
          : "Confirm the budget before starting",
        done: t.done,
        total: t.tasks,
        nextDue: next
          ? "Next due " + dateFmt(next.date).replace(", 2026", "")
          : closed
            ? "Campaign completed"
            : "No pending actions",
        heading: closed
          ? {
              title: "Campaign result",
              note:
                t.actual >= t.target
                  ? "The primary goal was reached."
                  : "The primary goal was not reached.",
            }
          : {
              title: "What happens next",
              note: "The next few actions that move this campaign forward.",
            },
        resultNote:
          campaignValue(c, t.actual) +
          " " +
          (campaignMetricLabels[c.objectiveMetric] || "").toLowerCase() +
          " delivered with " +
          usd(t.spent) +
          " spent. Expand results below to review the channel breakdown.",
        pending: pending.slice(0, 3).map(taskRow),
        allDone: !pending.length && !!c.plan.tasks.length,
        proposal:
          c.proposal && !closed
            ? {
                stale: c.proposal.brief !== c.brief,
                taskCount: c.proposal.tasks.length,
                metricOptions: Object.entries(campaignMetricLabels).map(
                  ([value, label]) => ({
                    value,
                    label,
                  }),
                ),
                metric: c.proposal.metric,
                target: c.proposal.target || "",
                budget:
                  c.proposal.budget === null ? "" : String(c.proposal.budget),
                minBudget: t.spent,
                channelSvgs: c.proposal.channels.map(platform),
                channelsText: c.proposal.channels.join(", "),
                through: dateFmt(c.proposal.endDate),
                tasks: c.proposal.tasks.map((pt, i) => ({
                  index: i,
                  title: pt.title,
                  meta:
                    pt.platform +
                    " · " +
                    dateFmt(pt.date).replace(", 2026", "") +
                    " · Owner to assign",
                })),
                assumptions: c.proposal.assumptions,
              }
            : null,
        folds: [
          fold(
            "production",
            "Content production",
            productionList.length +
              " production tasks · " +
              productionList.filter((p) => p.production?.stage === "Delivered")
                .length +
              " delivered",
          ),
          fold(
            "actions",
            "All execution actions",
            t.tasks + " actions · owners, dates, and notes",
          ),
          fold(
            "budget",
            "Budget & spending",
            usd(t.spent) +
              " spent · " +
              (c.plan.budget
                ? usd(c.plan.budget) + " total budget"
                : "budget not set"),
          ),
          fold(
            "performance",
            "Channel results",
            c.metrics.some((m) => m.leads || m.impressions)
              ? "Compare results across " + c.channels.length + " channels"
              : "No performance data yet",
          ),
          fold(
            "forecast",
            closed ? "Final results & measurement" : "Forecast & assumptions",
            closed
              ? "Actual outcomes and metric definitions"
              : c.metrics.some((m) => m.leads)
                ? "Explore expected results and planning assumptions"
                : "Available after performance data is connected",
          ),
          fold(
            "history",
            "Brief & plan history",
            (c.versions?.length || 0) +
              " accepted " +
              (c.versions?.length === 1 ? "revision" : "revisions"),
          ),
        ],
        production: productionModelFor(c),
        budget: budgetModelFor(c),
        performance: performanceModelFor(c),
        forecast: forecastModelFor(c),
        history: historyModelFor(c),
        checklist: c.plan.tasks.map(taskRow),
      };
    },
    redditDetail(id) {
      const c = state.campaigns.find((x) => x.id === id);
      if (!c?.reddit) return null;
      const r = c.reddit,
        d = r.config,
        last = r.measurements.at(-1),
        t = campaignTotals(c),
        phase = c.plan.tasks.find((x) => x.status !== "Done"),
        est = rgCost(d),
        assigned = r.assignedAccounts.filter((aid) =>
          state.accounts.some(
            (a) =>
              a.id === aid &&
              a.platform === "Reddit" &&
              a.state === "Connected",
          ),
        );
      const statusTone =
        c.status === "Active"
          ? "green"
          : c.status === "Paused"
            ? "amber"
            : "gray";
      return {
        id,
        name: c.plan.name,
        status: c.status,
        statusTone,
        paused: c.status === "Paused",
        dateRange: campaignDateRange(c),
        market: d.market,
        weeks: d.weeks,
        phaseTitle: phase?.title || "Review the completed plan",
        phasePaused: c.status === "Paused",
        assigned: assigned.length,
        accountsPlanned: d.accounts,
        milestonesDone: t.done,
        milestonesTotal: t.tasks,
        latestReport: last
          ? "Manual report updated " + dateFmt(last.date)
          : "Baseline pending — no live reporting connected",
        goals: [
          {
            name: "Organic interactions",
            actual: last?.interactions,
            target: d.interactions,
          },
          {
            name: "Useful feedback",
            actual: last?.feedback,
            target: d.feedback,
          },
          {
            name: "Topics covered",
            actual: last?.topics,
            target: rgLines(d.topics).length,
          },
        ].map((g) => ({
          name: g.name,
          actualText: g.actual === undefined ? "—" : whole(g.actual),
          targetText: whole(g.target),
          progress: Math.min(100, ((g.actual || 0) / g.target) * 100),
          note:
            g.actual === undefined
              ? "Awaiting first observation"
              : Math.round((g.actual / g.target) * 100) + "% of target",
        })),
        tasks: c.plan.tasks.map((a) => ({
          id: a.id,
          title: a.title,
          platform: a.platform,
          owner: a.owner,
          date: dateFmt(a.date).replace(", 2026", ""),
          status: a.status,
          done: a.status === "Done",
        })),
        delivery: {
          posts: (last?.posts || 0) + "/" + d.posts,
          replies: (last?.replies || 0) + "/" + d.replies,
        },
        spend: {
          actual: usd(t.spent),
          range: usd(r.estimate.low) + "–" + usd(r.estimate.high),
          capNote:
            t.spent > c.plan.budget
              ? usd(t.spent - c.plan.budget) + " over the planning cap."
              : usd(c.plan.budget - t.spent) +
                " remains against the planning cap.",
          canRecord: c.startDate <= demoDate,
          ai: !!d.ai,
        },
        scope: {
          brief: c.brief,
          topics: rgLines(d.topics).join(" · "),
          communities: rgLines(d.communities).join(" · "),
          summary:
            d.posts +
            " planned posts · " +
            d.replies +
            " operator responses · " +
            d.accounts +
            " authorized accounts · " +
            d.language,
        },
        estimate: {
          low: usd(est.low),
          high: usd(est.high),
          meta:
            "USD total · " +
            d.weeks +
            " weeks · " +
            d.accounts +
            " account" +
            (d.accounts > 1 ? "s" : ""),
          rows: est.rows.map((row) => ({
            label: row.label,
            qty: row.qty,
            rate: usd(row.rate),
            total: usd(row.total),
          })),
          base: usd(est.low),
          contingency: usd(est.high - est.low),
          contingencyPct: d.rates.contingency,
        },
        budget: budgetModelFor(c),
        measurements: r.measurements.length
          ? [...r.measurements].reverse().map((m) => ({
              date: dateFmt(m.date),
              line:
                m.interactions +
                " organic interactions · " +
                m.feedback +
                " feedback items · " +
                m.topics +
                " topics · " +
                m.posts +
                " posts · " +
                m.replies +
                " operator responses" +
                (m.aiMentions !== null
                  ? " · AI category mentions " + m.aiMentions + "/10 questions"
                  : ""),
              evidence: m.evidence,
            }))
          : [],
        measurementCount: r.measurements.length,
      };
    },
    campaignForecast() {
      const c = activeCampaign();
      return c ? forecastModelFor(c) : null;
    },
    weekly(id) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) return null;
      const cache = campaignChecks.get(id);
      return {
        id,
        status: c.status,
        week: xeState(c).week,
        weeks: cache?.data?.weeks || [],
        error: cache?.error,
        loading: !!cache?.loading,
        engage: c.templateRun?.config?.dailyEngage || null,
        engagePlan: cache?.data?.engagePlan || [],
        engageScripts: cache?.data?.engageScripts || {},
        objective: { metric: c.objectiveMetric, target: c.objectiveTarget },
      };
    },
    review(id, week) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      const w = data?.weeks?.find((x) => x.week === week) || data?.weeks?.[0];
      if (!c || !w) return null;
      const briefs = data.slotBriefs || {};
      const slots = w.slots.map((s, i) => {
        const recs = (data.records || []).filter((x) => x.slotId === s.id);
        const versions = recs.filter((x) => x.checkpoint === "delivery");
        const lastReturn = [...recs]
          .reverse()
          .find((x) => x.checkpoint === "return");
        const brief = briefs[s.id];
        return {
          id: s.id,
          title:
            brief?.title || (ccFormat[s.format] || s.format) + " " + (i + 1),
          format: s.format,
          ready: !!s.delivery?.ready,
          approved: !!s.approved,
          kind: s.delivery?.kind || null,
          assetId: s.delivery?.id,
          caption: s.delivery?.caption || "",
          tags: s.delivery?.tags || "",
          version: versions.length,
          latestNote: versions.at(-1)?.evidence || "",
          lastReturn: lastReturn
            ? {
                evidence: lastReturn.evidence,
                by: lastReturn.by,
                at: lastReturn.at,
              }
            : null,
          brief:
            brief &&
            (brief.audience || brief.story || brief.mustInclude || brief.cta)
              ? {
                  audience: brief.audience || "",
                  story: brief.story || "",
                  mustInclude: brief.mustInclude || "",
                  cta: brief.cta || "",
                }
              : null,
          requirementText: cwDefaultBrief(c, s, i),
          timeline: recs
            .filter((x) =>
              ["delivery", "return", "approve", "delivery-remove"].includes(
                x.checkpoint,
              ),
            )
            .map((x) => ({
              kind: x.checkpoint,
              evidence: x.evidence || "",
              by: x.by,
              at: x.at,
            })),
        };
      });
      const pending = slots.filter((s) => s.ready && !s.approved);
      const focus = slots.find((s) => s.id === cwReviewFocus);
      const current =
        (focus && !focus.approved ? focus : undefined) ||
        pending[0] ||
        focus ||
        slots.find((s) => s.lastReturn && !s.ready) ||
        slots[0] ||
        null;
      return {
        id: c.id,
        name: c.plan.name,
        week: w.week,
        status: c.status,
        total: slots.length,
        approved: slots.filter((s) => s.approved).length,
        currentId: current ? current.id : null,
        slots,
      };
    },
    async reviewAction(id, week, slotId, action, evidence) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) throw Error("Campaign unavailable.");
      await flushForExecution();
      const cache = await saasApi("/api/campaigns/" + id + "/execution", {
        method: "POST",
        body: JSON.stringify({
          action,
          slotId,
          week,
          evidence,
          owner: saasUser.name,
          revision: saasRevision,
        }),
      });
      saasAdopt(await saasApi("/api/workspace"));
      campaignChecks.set(id, { data: cache });
      if (typeof cwAfterSave !== "function" || !cwAfterSave(id)) render();
      toast(
        action === "return"
          ? "Version returned to production."
          : cache.autoSchedule?.status === "ok"
            ? "Version approved. Publishing scheduled automatically."
            : "Version approved.",
      );
    },
    slotReview(campaignId, slotId) {
      const c = state.campaigns.find((x) => x.id === campaignId);
      const slot = (c?.scopeSlots || []).find((s) => s.id === slotId);
      if (!c || !slot) return null;
      const model = window.matrixLegacy.review(campaignId, slot.week);
      if (!model) return null;
      return {
        id: model.id,
        name: model.name,
        week: model.week,
        slot: model.slots.find((s) => s.id === slotId) || null,
      };
    },
    reviewFocus(slotId) {
      cwReviewFocus = slotId || null;
      render();
    },
    // Campaign details shows live checkpoint rows; the execution cache is
    // empty on first visit, so fetch it once and repaint when it arrives.
    loadExecution(id) {
      const c = state.campaigns.find((x) => x.id === id);
      if (!c || !c.templateRun) return;
      if (!campaignChecks.get(id)?.data && typeof ccLoad === "function")
        ccLoad(c, true);
    },
    campaignDetail(id) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) return null;
      const t = campaignTotals(c),
        awaiting = campaignAwaitingResults(c),
        data = campaignChecks.get(id)?.data,
        weeks = data?.weeks || [],
        w = weeks.find((x) => x.week === xeState(c).week) || weeks[0];
      const allSlots = weeks.flatMap((x) => x.slots);
      const isPub = (s) =>
        (s.publication?.tasks || []).length &&
        !s.publication.error &&
        (s.publication?.tasks || []).every((tt) =>
          ["success", "succeeded", "completed", "published"].includes(
            String(tt.status || "").toLowerCase(),
          ),
        );
      const allChecks = weeks.flatMap((x) => x.checks || []);
      const open = (w?.checks || []).filter((x) => !x.done);
      const withProgress = open.filter((x) => x.count > 0);
      const next = open.length
        ? withProgress.length
          ? w.checks.find(
              (x) => x.id === withProgress[withProgress.length - 1].id,
            )
          : open[0]
        : null;
      const d = c.templateRun.config,
        q = c.templateRun.quote;
      return {
        id,
        name: c.plan.name,
        kicker:
          (typeof ctNames !== "undefined"
            ? ctNames[d.templateId] || d.templateId
            : d.templateId || "") +
          " · " +
          (d.market || ""),
        dateRange: campaignDateRange(c),
        status: {
          text: c.status,
          tone:
            c.status === "Active"
              ? "green"
              : c.status === "Completed"
                ? "gray"
                : "amber",
        },
        paused: c.status === "Paused",
        completed: c.status === "Completed",
        metricLabel:
          campaignMetricLabels[c.objectiveMetric] || "Primary outcome",
        actual: awaiting ? null : campaignValue(c, t.actual),
        target: t.target ? campaignValue(c, t.target) : null,
        awaiting,
        spent: t.spent,
        budget: c.plan.budget,
        checksDone: allChecks.filter((x) => x.done).length,
        checksTotal: allChecks.length,
        week: w ? w.week : xeState(c).week,
        next: next
          ? {
              id: next.id,
              title: next.title,
              status: next.status,
              count: next.count,
              total: next.total,
              done: next.done,
            }
          : null,
        pipeline: {
          items: allSlots.length,
          submitted: allSlots.filter((s) => s.delivery?.ready).length,
          approved: allSlots.filter((s) => s.approved).length,
          scheduled: allSlots.filter(
            (s) => (s.publication?.tasks || []).length && !s.publication.error,
          ).length,
          published: allSlots.filter(isPub).length,
        },
        studioLinks: (state.studioConnections || []).filter(
          (x) => x.campaignId === id,
        ).length,
        measurements: (c.templateRun.measurements || []).length,
        formats: ["short", "long", "image", "copy", "variants"]
          .filter((k) => d[k] > 0)
          .map((k) => {
            const list = allSlots.filter((s) => s.format === k);
            const labels = {
              short: "Short videos",
              long: "Tutorials",
              image: "Images / carousels",
              copy: "Text posts",
              variants: "Extra channel adaptations",
            };
            return {
              key: k,
              label: labels[k] || k,
              ready: list.filter((s) => s.delivery?.ready).length,
              approved: list.filter((s) => s.approved).length,
              planned: list.length || d[k],
            };
          }),
        targets: { interactions: d.interactions, feedback: d.feedback },
        goals: (() => {
          const m = (c.templateRun.measurements || []).at(-1);
          return [
            {
              label:
                campaignMetricLabels[c.objectiveMetric] || "Primary outcome",
              actual: m ? m.primary : null,
              target: d.target || 0,
            },
            {
              label: "Organic interactions",
              actual: m ? m.interactions : null,
              target: d.interactions || 0,
            },
            {
              label: "Useful feedback",
              actual: m ? m.feedback : null,
              target: d.feedback || 0,
            },
          ];
        })(),
        platform: (() => {
          if (typeof cwReportLoad !== "function")
            return { loading: false, error: "", empty: true, rows: [] };
          cwReportLoad(c);
          if (cwReportCache.error && !cwReportCache.data)
            return {
              loading: false,
              error: cwReportCache.error,
              empty: false,
              rows: [],
            };
          const rows = cwReportCache.loading
            ? []
            : cwCampaignAccounts(c, cwReportCache.data).map((a) => ({
                platform: a.platform,
                handle: a.username,
                followers: a.followers,
                interactions: a.interactions,
                trackedWorks: a.trackedWorks ?? 0,
                works: a.workCount,
                publishedCount: a.publishedCount,
                videoViews: a.videoViews,
              }));
          return {
            loading: !!cwReportCache.loading,
            error: "",
            empty: !cwReportCache.loading && rows.length === 0,
            rows,
          };
        })(),
        history: (c.templateRun.measurements || [])
          .slice()
          .reverse()
          .map((x) => ({
            date: dateFmt(x.date),
            label: (
              campaignMetricLabels[c.objectiveMetric] || "primary outcome"
            ).toLowerCase(),
            primary: x.primary,
            interactions: x.interactions,
            feedback: x.feedback,
            topics: x.topics,
            placements: x.placements,
            evidence: x.evidence || "",
          })),
        quote: {
          masters: q.masters,
          adaptations: d.variants,
          placements: q.placements,
          low: q.low,
          high: q.high,
        },
        checks: (w?.checks || []).map((x) => ({
          id: x.id,
          title: x.title,
          count: x.count,
          total: x.total,
          status: x.status,
          done: x.done,
        })),
        canDelete: ["admin", "operator"].includes(saasUser.role),
      };
    },
    scheduleModal(id, slotId, mode) {
      const c = state.campaigns.find((c) => c.id === id);
      const w = ccWeek(c);
      const slot = w?.slots.find((s) => s.id === slotId);
      if (!c || !w || !slot) return null;
      const bound = state.accounts.filter((a) =>
        c.templateRun.config.slots.some(
          (cs) => String(cs.accountId) === String(a.id),
        ),
      );
      const checked = new Set(
        (slot.publication?.tasks || []).map((t) => String(t.accountId)),
      );
      const accounts = bound
        .filter(
          (a) =>
            a.matrixStatus !== "banned",
        )
        .map((a) => ({
          id: String(a.id),
          platform: a.platform,
          handle: a.handle,
          checked: checked.has(String(a.id)),
        }));
      const runAt = slot.publication?.tasks?.[0]?.runAt;
      return {
        id,
        slotId,
        week: w.week,
        mode,
        accounts,
        excluded: Math.max(0, bound.length - accounts.length),
        runAt: runAt
          ? typeof cwHkClock === "function"
            ? cwHkClock(runAt).replace(" ", "T")
            : ""
          : "",
        caption: slot.delivery?.caption || "",
        tags: slot.delivery?.tags || "",
        // Guidance only: scheduling itself accepts any future HK time.
        weekStart: w.start,
        weekEnd: w.end,
      };
    },
    async submitSchedule(id, week, slotId, mode, accountIds, runAt) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) throw Error("Campaign unavailable.");
      await saasFlush();
      const cache = await saasApi("/api/campaigns/" + id + "/execution", {
        method: "POST",
        body: JSON.stringify({
          revision: saasRevision,
          week,
          action: mode === "update" ? "schedule-update" : "schedule-create",
          slotId,
          accountIds,
          runAt,
          evidence: "",
        }),
      });
      saasAdopt(await saasApi("/api/workspace"));
      campaignChecks.set(id, { data: cache });
      closeModal();
      if (typeof cwAfterSave !== "function" || !cwAfterSave(id)) render();
      toast("Publishing settings saved.");
    },
    overviewPage() {
      if (typeof ov === "undefined") return null;
      if (typeof ovLoad === "function") ovLoad();
      const t = typeof ovTotals === "function" ? ovTotals() : {};
      const channels = [...new Set(state.accounts.map((a) => a.platform))];
      return {
        loading: !!ov.loading,
        error: ov.error || "",
        loaded: !!ov.loaded,
        totals: {
          accounts: t.accounts ?? null,
          active: t.active ?? null,
          attention: t.attention ?? null,
          campaigns: t.campaigns ?? null,
          approved: t.approved ?? null,
          review: t.review ?? null,
          scheduled: t.scheduled ?? null,
          content: t.content ?? null,
          actions: t.actions ?? null,
        },
        days: ov.days,
        platform: ov.platform,
        channels,
        kind: ov.kind,
        selected: ov.selected,
        daily: ov.data?.matrix?.daily || null,
        asOf: ov.data?.matrix?.asOf || "",
        upcoming: ov.data?.matrix?.upcoming || [],
        scheduledCount: ov.data?.matrix?.scheduledPosts ?? null,
        channelRows: (ov.data?.channelPerformance || []).filter(
          (a) => !ov.platform || a.platform === ov.platform,
        ),
        channelError: ov.data?.channelError || "",
        channelPage: ov.channelPage,
        studioError: ov.data?.studioError || "",
        workspaceError: ov.data?.workspaceError || "",
      };
    },
    overviewFilter(patch) {
      if (typeof ov === "undefined") return;
      if ("days" in patch) ov.days = Number(patch.days);
      if ("platform" in patch) ov.platform = patch.platform;
      ov.sequence++;
      ov.loading = false;
      ov.loaded = false;
      ov.data = null;
      ov.selected = null;
      ov.channelPage = 1;
      if (typeof ovLoad === "function") ovLoad(true);
      render();
    },
    overviewKind(kind) {
      if (["content", "accounts", "actions", "influence"].includes(kind)) {
        ov.kind = kind;
        render();
      }
    },
    overviewDay(date) {
      if (typeof ov === "undefined") return;
      ov.selected = date;
      render();
    },
    overviewChannelPage(n) {
      if (typeof ov === "undefined") return;
      ov.channelPage = Number(n) || 1;
      render();
    },
    analyticsPage() {
      if (typeof na === "undefined") return null;
      if (typeof naLoad === "function") naLoad();
      return {
        loading: !!na.loading,
        collecting: !!na.collecting,
        collectionMessage: na.collectionMessage || "",
        error: na.error || "",
        days: na.days,
        summary: na.data?.summary || null,
        daily: na.data?.daily || [],
        previousDaily: na.data?.previousDaily || [],
        accounts: na.data?.accounts || [],
        asOf: na.data?.asOf || "",
      };
    },
    analyticsPeriod(days) {
      if (typeof na === "undefined") return;
      na.days = Number(days) || 7;
      if (typeof naReload === "function") naReload();
    },
    settingsPage() {
      return {
        name: state.settings.name,
        timezone: state.settings.timezone,
        weekStart: state.settings.weekStart,
        notifications: !!state.settings.notifications,
        summary: !!state.settings.summary,
      };
    },
    async saveSettings(patch) {
      const name = String(patch.name || "").trim();
      if (!name) throw Error("Enter a workspace name.");
      state.settings = {
        name,
        timezone: patch.timezone,
        weekStart: patch.weekStart,
        notifications: !!patch.notifications,
        summary: !!patch.summary,
      };
      persist();
      render();
      toast("Workspace preferences saved.");
    },
    publishingPage() {
      if (typeof mp === "undefined") return null;
      if (typeof mpLoad === "function") mpLoad();
      const rows = typeof mpRows === "function" ? mpRows() : [];
      const range =
        typeof mpRange === "function" ? mpRange() : { from: "", to: "" };
      const days = typeof mpDays === "function" ? mpDays() : [];
      const accounts =
        mp.accounts ||
        state.accounts.map((a) => ({
          id: a.id,
          platform: a.platform,
          username: a.handle,
        }));
      const groups = {};
      for (const key of Object.keys({
        scheduled: 1,
        success: 1,
        other: 1,
        all: 1,
      }))
        groups[key] = mp.data
          ? mp.data.records.filter(
              (t) => typeof mpInGroup === "function" && mpInGroup(t, key),
            ).length
          : null;
      return {
        view: mp.view,
        tab: mp.tab,
        anchor: mp.anchor,
        selected: mp.selected,
        account: mp.account,
        accounts,
        error: mp.error || "",
        loading: !mp.data && !mp.error,
        records: rows,
        groups,
        days,
        range,
        today: typeof mpToday === "function" ? mpToday() : "",
        plannedTotal: mp.data?.plannedTotal ?? null,
        nextPlannedAt: mp.data?.nextPlannedAt || "",
        undated: rows.filter((t) => !t.runAt),
      };
    },
    publishingPatch(patch) {
      if (typeof mp === "undefined") return;
      if (
        "tab" in patch &&
        ["scheduled", "success", "other", "all"].includes(patch.tab)
      )
        mp.tab = patch.tab;
      if ("view" in patch && ["month", "week", "list"].includes(patch.view))
        mp.view = patch.view;
      if ("day" in patch) mp.selected = patch.day;
      if ("month" in patch) {
        mp.anchor = mp.selected = patch.month + "-01";
      }
      if ("today" in patch) {
        mp.anchor = mp.selected = mpToday();
      }
      if ("move" in patch) {
        const offset = Number(patch.move);
        if ([-1, 1].includes(offset)) {
          if (mp.view === "week") mp.anchor = addDays(mp.anchor, offset * 7);
          else {
            const date = new Date(mp.anchor.slice(0, 7) + "-01T12:00:00Z");
            date.setUTCMonth(date.getUTCMonth() + offset);
            mp.anchor = date.toISOString().slice(0, 10);
          }
          mp.selected = mp.anchor;
        }
      }
      if ("account" in patch) {
        mp.account = patch.account;
        mp.sequence++;
        mp.loadingKey = "";
        mp.loadedKey = "";
        mp.data = null;
      }
      render();
      if (typeof mpLoad === "function") mpLoad(true);
    },
    mediaPage() {
      const paging = typeof mediaPaging !== "undefined" ? mediaPaging : null;
      if (!paging) return null;
      if (!paging.data && !paging.error && !paging.loading) this.mediaLoad();
      const local =
        typeof mediaLocalItems === "function" ? mediaLocalItems() : [];
      return {
        records: paging.data?.records || [],
        total: paging.data?.total ?? 0,
        page: paging.page,
        error: paging.error || "",
        loading: paging.loading || (!paging.data && !paging.error),
        filters: {
          account:
            typeof matrixMediaAccount !== "undefined"
              ? matrixMediaAccount
              : "all",
          format:
            typeof matrixMediaFormat !== "undefined"
              ? matrixMediaFormat
              : "All",
          query: typeof mediaQuery !== "undefined" ? String(mediaQuery) : "",
          purpose:
            typeof smLibraryPurpose !== "undefined" ? smLibraryPurpose : "all",
        },
        localItems: local.map((x) => ({
          id: x.id,
          title: x.title,
          kind: x.kind,
          html: x.html,
          preview: x.preview,
        })),
      };
    },
    mediaFilter(patch) {
      if (patch.account !== undefined) matrixMediaAccount = patch.account;
      if (patch.format !== undefined) matrixMediaFormat = patch.format;
      if (patch.query !== undefined) mediaQuery = patch.query;
      if (patch.purpose !== undefined) smLibraryPurpose = patch.purpose;
      mediaPaging.page = 1;
      mediaPaging.key = "";
      mediaPaging.data = null;
      mediaPaging.error = "";
      render();
      this.mediaLoad();
    },
    mediaPageTo(page) {
      mediaPaging.page = page;
      mediaPaging.data = null;
      render();
      this.mediaLoad();
    },
    mediaLoad() {
      const request = ++mediaRequest;
      mediaPaging.loading = true;
      mediaPaging.error = "";
      const run = async () => {
        try {
          const q = new URLSearchParams({
            page: String(mediaPaging.page),
            size: "20",
            account: matrixMediaAccount,
            type: matrixMediaFormat,
            q: mediaQuery.trim(),
          });
          const data = ["all", "source"].includes(smLibraryPurpose)
            ? await saasApi("/api/media?" + q)
            : { records: [], total: 0 };
          if (request !== mediaRequest) return;
          if (!Array.isArray(data.records) || !Number.isSafeInteger(data.total))
            throw Error("Media pagination data unavailable");
          mediaPaging.data = data;
          mediaPaging.error = "";
        } catch (e) {
          if (request !== mediaRequest) return;
          mediaPaging.error = e.message;
        }
        mediaPaging.loading = false;
        render();
      };
      run();
    },
    mediaUse(record) {
      const index = state.assets.findIndex(asset => asset.id === Number(record.id));
      const asset = { ...record, id: Number(record.id) };
      if (index === -1) state.assets.push(asset);
      else state.assets[index] = { ...state.assets[index], ...asset };
      this.action("use-media", { id: String(record.id) });
    },
    async mediaUpload(files) {
      const ok = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
        "video/mp4",
        "video/webm",
      ];
      let done = 0,
        skipped = 0,
        failed = 0;
      for (const [i, file] of files.entries()) {
        if (!ok.includes(file.type) || file.size > 100 * 1024 * 1024) {
          skipped++;
          continue;
        }
        try {
          await saasUpload("media-" + Date.now() + "-" + i, file, file.name);
          done++;
        } catch {
          failed++;
        }
      }
      if (done) {
        mediaPaging.page = 1;
        mediaPaging.key = "";
        mediaPaging.data = null;
        mediaPaging.error = "";
        render();
        this.mediaLoad();
      }
      toast(
        done
          ? done +
              " file" +
              (done === 1 ? "" : "s") +
              " uploaded to the media library." +
              (skipped || failed ? " " + (skipped + failed) + " skipped." : "")
          : "Nothing uploaded. " +
              (skipped
                ? skipped + " skipped: unsupported type or over 100 MB."
                : "Upload failed."),
      );
    },
    tasksPage() {
      if (typeof nt === "undefined") return null;
      if (typeof ntLoad === "function") ntLoad();
      const counts = nt.data?.statusCounts;
      const statuses = [
        ...new Set([
          "running",
          "queued",
          "pending",
          "success",
          "failed",
          "timeout",
          "cancelled",
          "paused",
          "skipped",
          "killed",
          ...Object.keys(counts || {}),
        ]),
      ];
      return {
        records: nt.data?.records || [],
        agentError: nt.data?.agentError,
        counts: counts || null,
        executionCounts: nt.data?.executionStatusCounts || {},
        total: nt.data?.total ?? null,
        page: nt.page,
        size: nt.size,
        statuses,
        filters: {
          status: nt.status,
          executionStatus: nt.executionStatus,
          category: nt.category,
          accountId: nt.accountId,
          search: nt.search,
        },
        error: nt.error || "",
        loading: !nt.data && !nt.error,
        timezone: state.settings.timezone,
      };
    },
    tasksFilter(patch) {
      if (typeof nt === "undefined") return;
      for (const key of [
        "status",
        "executionStatus",
        "category",
        "accountId",
        "search",
      ])
        if (key in patch) nt[key] = patch[key];
      nt.page = 1;
      if (typeof ntReload === "function") ntReload();
    },
    tasksPageTo(page) {
      if (typeof nt === "undefined") return;
      nt.page = Number(page) || 1;
      if (typeof ntReload === "function") ntReload();
    },
    templateManager() {
      const templates = (
        typeof saasBoot !== "undefined" ? saasBoot.catalog.templates : []
      ).map((t) => ({
        code: t.code,
        version: t.version,
        status: t.status,
        name: t.summary.name,
        weeks: t.defaults.weeks,
        roles: t.slots.length,
        items:
          t.defaults.short +
          t.defaults.long +
          t.defaults.image +
          t.defaults.copy,
      }));
      return { templates };
    },
    shell() {
      const solo = typeof smSolo === "function" ? smSolo() : true;
      const role = typeof studioRole === "function" ? studioRole() : "Creator";
      const cwR =
        typeof cwRoute === "function" &&
        location.hash.startsWith("#campaign-work/")
          ? cwRoute()
          : null;
      return {
        page,
        viewerId: typeof saasUser !== "undefined" ? saasUser.id : undefined,
        workspace: state.settings.name,
        cwWeek: cwR ? cwR.week : null,
        title:
          page === "template-management"
            ? "Template management"
            : (navs.find((n) => n[0] === page) || ["", "Settings"])[1],
        navs: navs.map(([id, label, ico]) => ({
          id,
          label,
          icon: ico,
          count:
            id === "accounts"
              ? state.accounts.length
              : null,
        })),
        admin: typeof saasUser !== "undefined" && saasUser.role === "admin",
        team:
          typeof saasUser !== "undefined"
            ? {
                id: saasUser.currentTeamId,
                name:
                  saasUser.currentTeamName ||
                  "Matrix team " + saasUser.currentTeamId,
                canSwitch: !!saasUser.canSwitchTeam,
              }
            : null,
        profile: {
          name: solo ? "You" : studioPeople[role] || "Unassigned",
          sub: solo
            ? "Workspace owner"
            : role === "Creator"
              ? "Content creator"
              : role === "Operator"
                ? "Account operator"
                : "Client reviewer",
          initials: "AM",
        },
        sidebarOpen,
      };
    },
    studioShell() {
      const role = typeof studioRole === "function" ? studioRole() : "Creator";
      const client = role === "Client";
      const solo = typeof smSolo === "function" ? smSolo() : true;
      const people =
        typeof studioPeople !== "undefined"
          ? studioPeople[role] || "Unassigned"
          : "Unassigned";
      const title =
        page === "studio-editor"
          ? "Content task"
          : page === "studio-create"
            ? "New content task"
            : client
              ? "My reviews"
              : (typeof studioNav !== "undefined"
                  ? studioNav.find((n) => n[0] === page)?.[1]
                  : "") || "Campaigns";
      return {
        client,
        workspace: state.settings.name,
        title,
        badge:
          typeof saasUser !== "undefined"
            ? saasUser.name + " · " + saasUser.role
            : "",
        team:
          typeof saasUser !== "undefined"
            ? {
                id: saasUser.currentTeamId,
                name:
                  saasUser.currentTeamName ||
                  "Matrix team " + saasUser.currentTeamId,
                canSwitch: !!saasUser.canSwitchTeam,
              }
            : null,
        navs: [
          {
            id: "studio",
            label: client ? "My reviews" : "My tasks",
            icon: "grid",
          },
          { id: "studio-campaigns", label: "Campaigns", icon: "calendar" },
          client
            ? null
            : { id: "studio-assets", label: "Creative library", icon: "image" },
        ]
          .filter(Boolean)
          .map((n) => ({
            ...n,
            active:
              page === n.id ||
              (n.id === "studio" &&
                (page === "studio-editor" || page === "studio-create")),
          })),
        profile: {
          initials: people
            .split(" ")
            .map((x) => x[0])
            .join(""),
          name: solo ? "You" : people,
          sub: solo
            ? "Workspace owner"
            : role === "Creator"
              ? "Content creator"
              : role === "Operator"
                ? "Account operator"
                : "Client reviewer",
        },
        sidebarOpen,
      };
    },
    studioTasks() {
      // Campaign-scoped repaint (Campaign execution task list) keeps its own
      // rows; the Content task queue shows only the unified planned items.
      if (productionRowsContext) return studioTasksFor(productionRowsContext);
      const queueFilter = ["All", "To submit", "To review"].includes(
        typeof roleQueueFilter !== "undefined" ? roleQueueFilter : "",
      )
        ? roleQueueFilter
        : "To submit";
      return {
        client: false,
        rows: plannedRows(productionQuery, queueFilter),
      };
    },
    studioQueue() {
      const role = typeof studioRole === "function" ? studioRole() : "Creator";
      const client = role === "Client";
      const people =
        typeof studioPeople !== "undefined"
          ? studioPeople[role] || "Unassigned"
          : "Unassigned";
      const list =
        typeof studioVisibleTasks === "function" ? studioVisibleTasks() : [];
      const stats =
        role === "Operator"
          ? [
              {
                label: "To assign",
                count: list.filter((p) => !p.production.assignee).length,
                filter: "To assign",
              },
              {
                label: "To confirm",
                count: list.filter(
                  (p) =>
                    !p.production.confirmed || productionState(p) === "Blocked",
                ).length,
                filter: "To confirm",
              },
              {
                label: "Ready to publish",
                count:
                  typeof roleReadyToPublish === "function"
                    ? list.filter(roleReadyToPublish).length
                    : 0,
                filter: "Ready to publish",
              },
            ]
          : role === "Client"
            ? [
                {
                  label: "Awaiting your review",
                  count: list.filter((p) => wfReview(p)?.status === "In review")
                    .length,
                  filter: "My queue",
                },
                {
                  label: "Changes requested",
                  count: list.filter(
                    (p) => wfReview(p)?.status === "Changes requested",
                  ).length,
                  filter: "Needs changes",
                },
                {
                  label: "Approved",
                  count: list.filter((p) => wfReview(p)?.status === "Approved")
                    .length,
                  filter: "Reviewed",
                },
              ]
            : [
                {
                  label: "Due today",
                  count: list.filter(
                    (p) =>
                      p.production.due === demoDate &&
                      p.production.stage !== "Delivered",
                  ).length,
                  filter: "Due today",
                },
                {
                  label: "Need changes",
                  count: list.filter(
                    (p) => p.production.stage === "Changes requested",
                  ).length,
                  filter: "Needs changes",
                },
                {
                  label: "In review",
                  count: list.filter((p) => p.production.stage === "In review")
                    .length,
                  filter: "In review",
                },
              ];
      const filters =
        role === "Operator"
          ? [
              "My queue",
              "To assign",
              "To confirm",
              "Needs changes",
              "Ready to publish",
              "All assigned",
            ]
          : role === "Client"
            ? ["My queue", "Needs changes", "Reviewed", "All assigned"]
            : ["My queue", "Needs changes", "In review", "All assigned"];
      const queueFilter = ["All", "To submit", "To review"].includes(
        typeof roleQueueFilter !== "undefined" ? roleQueueFilter : "",
      )
        ? roleQueueFilter
        : "To submit";
      // Counts always cover the full to-do list, independent of the filter.
      const planned = plannedRows(productionQuery);
      return {
        client,
        eyebrow:
          (client
            ? "CLIENT REVIEW"
            : role === "Operator"
              ? "ACCOUNT OPERATIONS"
              : "CONTENT CREATOR") +
          " · " +
          people,
        title: client
          ? "Ready for your feedback."
          : role === "Operator"
            ? "Keep content moving."
            : "Your content tasks.",
        description: client
          ? "Review the content shared with you. Leave a note or approve the version."
          : role === "Operator"
            ? "Confirm the brief, assign a creator, and get approved content into Matrix."
            : "One task, one creative idea. Your assigned work, ready to pick up.",
        newTask: !client,
        stats: client
          ? stats
          : [
              {
                label: "To submit",
                count: planned.filter((r) => r.planState === "planned").length,
                filter: "To submit",
              },
              {
                label: "To review",
                count: planned.filter((r) => r.planState === "submitted")
                  .length,
                filter: "To review",
              },
            ],
        filters: client ? filters : ["All", "To submit", "To review"],
        activeFilter: queueFilter,
        query: typeof productionQuery !== "undefined" ? productionQuery : "",
        footNote: client
          ? "Only content assigned to you for review is shown."
          : "Showing work assigned to " + people + " · " + tz(),
        browse: !client,
        tasks: {
          client,
          rows: plannedRows(productionQuery, queueFilter),
        },
      };
    },
    studioCampaignGrid() {
      const tone = (status) =>
        ({
          "Needs attention": "warning",
          Scheduled: "blue",
          Running: "blue",
          Paused: "gray",
          Draft: "gray",
          Failed: "red",
        })[status] || "";
      return {
        campaigns: state.campaigns.map((c) => {
          const list = state.studio.projects.filter(
            (p) => p.campaignId === c.id,
          );
          return {
            id: c.id,
            name: c.plan.name,
            brief: c.brief.length > 150 ? c.brief.slice(0, 150) + "…" : c.brief,
            status: c.status,
            tone: tone(c.status),
            tasks: list.length,
            delivered: list.filter((p) => p.production.stage === "Delivered")
              .length,
          };
        }),
      };
    },
    studioCampaignTasks(id) {
      const c = state.campaigns.find((x) => x.id === id);
      if (!c) return null;
      const list = state.studio.projects.filter((p) => p.campaignId === c.id);
      return {
        id,
        name: c.plan.name,
        brief: c.brief,
        radarCurrent:
          typeof studioCampaignTab !== "undefined" &&
          studioCampaignTab === "radar",
        counts: {
          tasks: list.length,
          delivered: list.filter((p) => p.production.stage === "Delivered")
            .length,
          inReview: list.filter((p) => p.production.stage === "In review")
            .length,
        },
        list: studioTasksFor(list),
      };
    },
    studioAssets() {
      return {
        query: creativeQuery,
        total: creativeResources().length,
        radarCount: radarTemplates().length,
        scenes: ["All", ...creativeScenes],
        types: ["All", ...creativeTypes],
        scene: creativeScene,
        type: creativeType,
        origin: creativeOrigin,
        ...creativeCardsFor(),
      };
    },
    creativeResults() {
      return creativeCardsFor();
    },
    studioCreate() {
      if (!studioDraft) studioDraft = studioDefaultDraft();
      const d = studioDraft;
      const c = studioCampaign(d.campaignId);
      return {
        campaign: c ? { id: c.id, name: c.plan.name } : null,
        campaigns: state.campaigns
          .filter((x) => x.status !== "Completed")
          .map((x) => ({ id: x.id, name: x.plan.name })),
        name: d.name,
        prompt: d.prompt,
        type: d.type,
        remix: d.type === "Remix",
        reference: String(d.reference),
        aspect: d.aspect,
        duration: Number(d.duration),
        image: d.type === "Image",
        look: Number(d.look),
        looks: studioLooks
          .slice(0, 4)
          .map((l, i) => ({ index: i, name: l.name, url: studioArtUrl(i) })),
        allLooks: studioLooks.map((l, i) => ({ index: i, name: l.name })),
        inspirationUrl: studioArtUrl(d.look),
        accounts: state.accounts
          .filter((a) => a.state === "Connected")
          .map((a) => ({
            id: a.id,
            platform: a.platform,
            svg: platform(a.platform),
            handle: a.handle,
            checked: d.accounts.includes(a.id),
          })),
      };
    },
    templateLibrary() {
      const filtered = ctTemplates.filter(
        (t) =>
          (ctCategory === "All" || ctGroups[t.id[0]].short === ctCategory) &&
          (ctStage === "All" ||
            (t.id[0] === "W" ? "Sprint" : ctStages[Number(t.id[1]) - 1]) ===
              ctStage) &&
          (!ctSearch ||
            (
              ctNames[t.id] +
              " " +
              ctGroups[t.id[0]].name +
              " " +
              ctGroups[t.id[0]].channels.join(" ")
            )
              .toLowerCase()
              .includes(ctSearch.toLowerCase())),
      );
      const reddit = ctShowReddit();
      const cards = filtered.map((t) => {
        const g = ctGroups[t.id[0]];
        return {
          kind: "template",
          id: t.id,
          name: ctNames[t.id],
          metaLeft:
            g.short +
            " · " +
            (t.id[0] === "W" ? "Sprint" : ctStages[Number(t.id[1]) - 1]),
          metaRight: t.weeks + " weeks",
          channels: g.channels.join(" · "),
          blurb: g.blurb,
          thumbnail: {
            src: ctThumbnailSources[t.id],
            alt: ctThumbnailAlts[t.id],
            info: ctThumbnailInfo(t.id),
          },
          color: g.color,
          caseOverview: ctCaseOverview(t.id),
          numbers: [
            { label: String(t.accounts) },
            { label: String(t.masters) },
            { label: String(t.publications) },
          ],
          priceLow: usd(t.base),
          priceHigh: usd(t.cap),
          priceNote:
            "Illustrative total · " +
            t.new +
            " new account" +
            (t.new === 1 ? "" : "s"),
          link: "#campaigns/template/" + t.id,
        };
      });
      if (reddit)
        cards.push({
          kind: "reddit",
          id: "R1",
          name: "Reddit reputation & discovery",
          metaLeft: "Community",
          metaRight: "4–12 weeks",
          channels: "Reddit · Standard plan shown",
          blurb:
            "Build trust through useful discussions, customer feedback, and community participation.",
          thumbnail: {
            src: ctThumbnailSources.R1,
            alt: ctThumbnailAlts.R1,
            info: ctThumbnailInfo("R1"),
          },
          color: "coral",
          caseOverview: ctCaseOverview("R1"),
          numbers: [{ label: "Reference cases" }, { label: "Editable scope" }],
          priceLow: "Build your estimate",
          priceHigh: "",
          priceNote: "Configure the community workload",
          link: "#campaigns/reddit",
        });
      return {
        purchasePaths:
          typeof smPurchasePaths === "function" ? smPurchasePaths() : "",
        entry: typeof qtEntry === "function" ? qtEntry() : "",
        category: ctCategory,
        search: ctSearch,
        stage: ctStage,
        stages: [...ctStages, "Sprint"],
        visibleCount: filtered.length + (reddit ? 1 : 0),
        cards,
      };
    },
    templateDetail(id) {
      const t = ctTemplate(id);
      if (!t) return null;
      const g = ctGroups[id[0]],
        ref = ctCases[id[0]],
        matrix = ctMatrix(t);
      return {
        id,
        name: ctNames[id],
        kicker:
          g.name +
          " / " +
          (id[0] === "W" ? "Sprint" : ctStages[Number(id[1]) - 1]),
        tag: g.tag,
        weeks: t.weeks,
        moneyNote:
          typeof smMoneyNote === "function" ? smMoneyNote(t.weeks) : "",
        case: {
          kind: ref.kind,
          name: ref.name,
          body: ref.body,
          actions: [...ref.actions],
          fact: ref.fact,
          limit: ref.limit,
          url: ref.url,
          source: ref.source,
        },
        priceLow: usd(t.base),
        priceHigh: usd(t.cap),
        stats: {
          accounts: t.accounts,
          newAccounts: t.new,
          masters: t.masters,
          publications: t.publications,
        },
        assumptionNote:
          t.accounts -
          t.new +
          " existing account" +
          (t.accounts - t.new === 1 ? "" : "s") +
          " assumed. Starting from scratch? Change those slots to “Create new” for a revised estimate.",
        matrix: matrix.map((row) => ({
          platform: row.platform,
          role: row.role,
          modeLabel:
            row.mode === "new" ? "New account" : "Reuse authorized account",
        })),
        matrixNote:
          "Use brand-owned accounts or real, authorized people. Paired creator accounts represent the same person across platforms. External partners (" +
          t.partners +
          ") and owned groups (" +
          t.groups +
          ") are separate from managed accounts." +
          (id[0] === "A" ? " LinkedIn is planning-only in this demo." : ""),
        themes: [...g.themes],
        countsNote:
          t.short +
          " short videos · " +
          t.long +
          " tutorials · " +
          t.image +
          " images / carousels · " +
          t.copy +
          " text posts · " +
          t.variants +
          " extra adaptations. These are deliverable targets; none has been produced yet.",
      };
    },
    templateBuilder(id) {
      if (!ctTemplate(id)) return null;
      const d = ctDraft(id),
        guided = !!d.guidedContext,
        cap = d.guidedContext?.requirements?.budget;
      return {
        id,
        name: ctNames[id],
        guided: {
          back: guided,
          budgetWarning:
            guided && cap !== undefined && ctCost(d).high > cap
              ? "This plan’s upper estimate exceeds your original " +
                usd(cap) +
                " budget cap. Edit parameters before starting, or explicitly approve the revised scope."
              : "",
        },
        fields: {
          name: d.name,
          brand: d.brand,
          market: d.market,
          language: d.language,
          brief: d.brief,
          topics: d.topics,
          metric: d.metric,
          target: String(d.target),
          interactions: String(d.interactions),
          feedback: String(d.feedback),
          start: d.start,
          weeks: String(d.weeks),
          counts: Object.keys(ctCountLabels).map((k) => ({
            key: k,
            label: ctCountLabels[k],
            value: String(d[k]),
            max: { partners: 50, groups: 10, replies: 3000 }[k] || 200,
          })),
        },
        metricOptions:
          typeof smAllowedMetrics === "function"
            ? smAllowedMetrics(id[0]).map((k) => ({
                value: k,
                label: campaignMetricLabels[k],
              }))
            : Object.entries(campaignMetricLabels).map(([value, label]) => ({
                value,
                label,
              })),
        rates: Object.entries(ctRateLabels).map(([k, v]) => ({
          key: k,
          label: v,
          value: String(d.rates[k]),
          max: k === "contingency" ? 100 : 10000,
        })),
        definitions: typeof ctDefinitions === "function" ? ctDefinitions() : "",
        slots: d.slots.map((sl, i) => ({
          index: i,
          platform: sl.platform,
          role: sl.role,
          mode: sl.mode,
          accountId: String(sl.accountId || ""),
          placeholder:
            sl.platform === "LinkedIn"
              ? "LinkedIn · planning only"
              : sl.mode === "new"
                ? "Connect after setup"
                : "Assign later / not connected",
          accounts: state.accounts
            .filter(
              (a) => a.platform === sl.platform && a.state === "Connected",
            )
            .map((a) => ({
              value: String(a.id),
              label: a.name + " · " + a.handle,
            })),
        })),
        addPlatforms: [...ctGroups[id[0]].channels],
        familyNote:
          "Counts are managed accounts, not fictional people. Facebook discussion groups and external creator partners are separate." +
          (id[0] === "A"
            ? " LinkedIn has no demo connector; it remains an external operating task."
            : ""),
        estimate: estimateModelFor(d, false),
      };
    },
    templateEstimate() {
      const m = location.hash.match(/#campaigns\/configure\/([^/]+)/);
      const d = m ? ctDraft(decodeURIComponent(m[1])) : null;
      return d
        ? estimateModelFor(d, false)
        : estimateModelFor(ctDraft("B1"), false);
    },
    templateReview(id) {
      const d = ctDraft(id);
      if (!ctTemplate(id) || ctReview !== id || !d) return null;
      const q = ctCost(d);
      return {
        id: d.templateId,
        templateName: ctNames[d.templateId],
        name: d.name,
        brief: d.brief,
        market: d.market + " · " + d.language,
        timing: dateFmt(d.start) + " · " + d.weeks + " weeks",
        goal:
          whole(d.target) +
          " " +
          (campaignMetricLabels[d.metric] || "").toLowerCase(),
        setup:
          d.slots.length +
          " total · " +
          q.newAccounts +
          " new · " +
          (d.slots.length - q.newAccounts) +
          " reused",
        content: q.masters + " originals · " + q.placements + " placements",
        goals: whole(d.interactions) + " / " + whole(d.feedback),
        topics: ctLines(d.topics).join(" · "),
        slots: d.slots.map(
          (sl) =>
            sl.platform +
            " · " +
            sl.role +
            " · " +
            (sl.mode === "new" ? "new setup" : "reuse") +
            " · " +
            (sl.accountId ? "connected" : "assignment pending"),
        ),
        quantities: Object.keys(ctCountLabels)
          .map((k) => d[k] + " " + ctCountLabels[k].toLowerCase())
          .join(" · "),
        badge:
          typeof saasUser !== "undefined"
            ? saasUser.name + " · " + saasUser.role
            : "",
        canRun: typeof studioRole === "function" && studioRole() === "Operator",
        conversation: (d.guidedContext?.messages || []).map((m) => ({
          role: m.role,
          text: m.text,
        })),
        estimate: estimateModelFor(d, true),
      };
    },
    assistantToolbar() {
      const s =
        typeof nrHomeSession === "function"
          ? nrHomeSession()
          : { id: "", questions: null, messages: [], plan: null };
      const editable =
        typeof studioRole === "function" ? studioRole() !== "Client" : true;
      return {
        editable,
        currentId: s.id,
        options: state.guidedCampaigns
          .filter((x) => !nrCompleted(x) && (x.id === s.id || nrHasWork(x)))
          .map((x) => ({
            value: x.id,
            label: nrHasWork(x)
              ? (x.plan?.name || cnName(x.questions?.fields || x.fields)) +
                " · " +
                (x.questions && !x.questions.complete
                  ? "Question " + (x.questions.index + 1) + " of 6"
                  : x.agent?.status === "ready"
                    ? "Plan ready"
                    : "Draft")
              : "New campaign",
          })),
        hasQuestions: !!s.questions,
        hasConversation: !!(s.messages?.length || s.plan),
      };
    },
    assistantResume() {
      const s = typeof nrHomeSession === "function" ? nrHomeSession() : null;
      if (!s) return null;
      const c = typeof ucCampaign === "function" ? ucCampaign(s) : null;
      const merged =
        s.plan &&
        ["ready", "launched"].includes(s.agent?.status) &&
        (!s.questions || s.questions.complete);
      if (merged && c?.id === state.executionFocus) return null;
      const focus = state.campaigns.find((x) => x.id === state.executionFocus);
      if (
        !focus?.templateRun ||
        focus.quickTrial ||
        location.hash === "#campaign/" + focus.id
      )
        return null;
      const x = xeState(focus);
      return {
        id: focus.id,
        name: focus.plan.name,
        meta:
          "Week " +
          x.week +
          " · " +
          (x.mode === "demo" ? "Demo walkthrough" : "Workspace execution") +
          " · " +
          xeDone(focus, x.week) +
          " / " +
          xeSteps(focus, x.week).length +
          " checkpoints saved",
      };
    },
    assistantComposer() {
      const s = nrHomeSession();
      if (studioRole() !== "Client" && s.questions && !s.questions.complete) {
        const guidedBudgetChips = (step, estimate) => {
          if (step.key !== "budget" || !estimate) return null;
          const r500 = (v) => Math.max(500, Math.round(v / 500) * 500);
          const mid = r500((estimate.low + estimate.high) / 2);
          return [
            ...new Set([
              usd(r500(mid * 0.6)),
              usd(mid),
              usd(r500(mid * 1.5)),
              "Suggest a budget",
            ]),
          ];
        };
        const q = s.questions,
          step = aqSteps[q.index],
          channels = ctGroups[q.fields.family || "B"].channels,
          estimate = q.index >= 4 ? window.matrixGuidedPreview(q.fields) : null,
          budgetChoices = guidedBudgetChips(step, estimate),
          choices =
            step.key === "channels"
              ? [
                  channels[0],
                  channels.slice(0, 2).join(" + "),
                  "Recommend a mix",
                ]
              : step.key === "goal"
                ? Object.entries(gaGoals)
                    .filter(
                      ([key]) =>
                        q.fields.family === "A" || key !== "activations",
                    )
                    .map(([, value]) => value)
                : budgetChoices || step.choices;
        return {
          mode: "guided",
          eyebrow: "CAMPAIGN BRIEF",
          title: "",
          subtitle: step.hint,
          showExamples: false,
          examples: [],
          needsInput: false,
          question: {
            index: q.index,
            title:
              "Step " +
              (q.index + 1) +
              " of " +
              aqSteps.length +
              " · " +
              step.label,
            hint: step.hint,
            choices: [...new Set(choices || [])],
            channelChanged: !!(q.familyChanged && step.key === "channels"),
            estimate:
              estimate && q.index >= 4
                ? {
                    low: usd(estimate.low),
                    high: usd(estimate.high),
                    meta:
                      estimate.weeks +
                      " weeks · " +
                      estimate.channels.join(", "),
                  }
                : null,
            steps: aqSteps.map((item, index) => ({
              index,
              label: item.label,
              answered: !!q.answers[item.key],
              current: index === q.index,
              disabled: index > aqReach(q),
            })),
          },
          composer: vcComposer()
            .replace('id="vc-message-form"', 'id="ap-message-form"')
            .replace(
              "Tell me in your own words…",
              step.placeholder || "Choose above, speak or type your answer…",
            )
            .replace(
              ">Send ",
              ">" +
                (q.index === aqSteps.length - 1
                  ? "Build my plan "
                  : "Continue "),
            )
            .replace(
              '<label class="sr-only" for="vc-input">',
              step.key === "product"
                ? '<label class="aq-category">Business category<select name="family"><option value="">Select a category</option>' +
                    Object.entries(gaFamilies)
                      .map(
                        ([key, value]) =>
                          '<option value="' +
                          key +
                          '" ' +
                          ((s.categoryDraft ?? q.fields.family) === key
                            ? "selected"
                            : "") +
                          ">" +
                          value +
                          "</option>",
                      )
                      .join("") +
                    '</select></label><label class="sr-only" for="vc-input">'
                : '<label class="sr-only" for="vc-input">',
            ),
        };
      }
      const status = s.agent?.status;
      const title =
        status === "needs-input"
          ? "Let’s confirm a few essentials."
          : status === "working"
            ? "We’re shaping your campaign."
            : status === "ready"
              ? "Your solution is ready to review."
              : status === "launched"
                ? "What would you like to plan next?"
                : "What should your next campaign achieve?";
      const subtitle =
        status === "needs-input"
          ? s.agent.question
          : status === "working"
            ? apSteps[Math.min(s.agent.step, 4)] +
              ". Follow progress in Campaign agent."
            : status === "ready"
              ? "Review the solution below, or tell us what you’d like to change."
              : status === "launched"
                ? "New instructions create a new proposal. Your running campaign stays saved."
                : "Describe your product, audience and goal. Speak or type to get started.";
      return {
        mode: "standard",
        eyebrow:
          status === "working"
            ? "BUILDING YOUR PLAN"
            : status === "needs-input"
              ? "YOUR INPUT NEEDED"
              : status === "ready"
                ? "REVIEW & REFINE"
                : "YOUR NEXT CAMPAIGN",
        title,
        subtitle,
        showExamples: !s.messages.length,
        examples: Object.entries(gaFamilies).map(([family, label]) => ({
          family,
          label,
        })),
        needsInput: status === "needs-input",
        composer: vcComposer()
          .replace('id="vc-message-form"', 'id="ap-message-form"')
          .replace(
            "Tell me in your own words…",
            s.messages.length
              ? "Add a detail or request a change…"
              : "Describe your product, audience and goal…",
          )
          .replace(
            ">Send ",
            ">" + (s.messages.length ? "Update plan " : "Build my plan "),
          ),
      };
    },
    assistantPlan() {
      const s = nrHomeSession();
      if (s.questions && !s.questions.complete) return { state: "note" };
      const d = s.plan;
      if (!d || !["ready", "launched"].includes(s.agent?.status))
        return s.agent
          ? { state: "pending", needsInput: s.agent.status === "needs-input" }
          : { state: "hidden" };
      const q = ctCost(d),
        launchedId = state.guidedDrafts?.[s.id + "-v" + s.version]?.launchedId,
        counts = Object.fromEntries(
          [...new Set(d.slots.map((x) => x.platform))].map((p) => [
            p,
            d.slots.filter((x) => x.platform === p).length,
          ]),
        );
      return {
        state: "ready",
        needsInput: false,
        name: d.name,
        confirmed: !!launchedId,
        requirements:
          typeof cnRequirements === "function" ? cnRequirements(s) : "",
        weeks: d.weeks,
        items: q.masters,
        accounts: d.slots.length,
        channels: Object.keys(counts).length,
        price: usd(q.low) + "–" + usd(q.high),
        moneyNote:
          typeof smMoneyNote === "function" ? smMoneyNote(d.weeks) : "",
        target: whole(d.target) + " " + (campaignMetricLabels[d.metric] || ""),
        interactions: d.interactions,
        distribution: Object.entries(counts).map(([p, n]) => ({
          svg: platform(p),
          name: p,
          meta:
            n +
            " account" +
            (n > 1 ? "s" : "") +
            " · " +
            Math.round((n / d.slots.length) * 100) +
            "%",
          pct: (n / d.slots.length) * 100,
        })),
        budgetWarning:
          s.fields.budget !== undefined && q.high > s.fields.budget
            ? "Upper estimate is " +
              usd(q.high - s.fields.budget) +
              " above your " +
              usd(s.fields.budget) +
              " cap. Your hard cap is unchanged. Reduce scope, explicitly edit the budget, or choose the free trial before starting."
            : "",
        budgetFitOffer:
          s.fields.budget !== undefined &&
          q.high > s.fields.budget &&
          (s.fields.preset || "balanced") !== "focus",
        referenceName: ctNames[d.templateId],
        referenceOverview: ctCaseOverview(d.templateId),
        summaryText: typeof gaSummary === "function" ? gaSummary(s.fields) : "",
        audiencePending: !s.fields.audience,
        launched: !!launchedId,
        config:
          !launchedId && s.agent.configure && typeof apConfig === "function"
            ? apConfig(s)
            : "",
      };
    },
    assistantRail() {
      const s = nrHomeSession();
      const a = s.agent,
        done = a?.records || [],
        status = a?.status;
      const messages = s.messages || [];
      let last = -1;
      for (let i = messages.length - 1; i >= 0; i--)
        if (messages[i].role === "user") {
          last = i;
          break;
        }
      const entry = (m, i) => ({
        index: i,
        role: m.role,
        text: m.text,
        long: m.text.length > 180,
      });
      const history = {
        empty: last < 0,
        last: last >= 0 ? entry(messages[last], last) : null,
        earlier: messages.map(entry),
        earlierCount: messages.length - 1,
        editRequirements: !!s.agent && studioRole() !== "Client",
      };
      if (s.questions && !s.questions.complete)
        return {
          statusLabel: "Collecting your brief",
          working: false,
          intake: {
            saved: aqSteps.filter((step) => s.questions.answers[step.key])
              .length,
            total: aqSteps.length,
          },
          history,
          steps: [],
          wait: null,
          configRecords: [],
          earlierRuns: { count: 0, runs: [] },
        };
      return {
        intake: null,
        statusLabel:
          status === "working"
            ? "Building your plan"
            : status === "needs-input"
              ? "Waiting for your input"
              : status === "ready"
                ? "Plan ready for review"
                : status === "launched"
                  ? "Handed off to execution"
                  : "Ready when you are",
        working: status === "working",
        history,
        steps: apSteps.map((title, i) => {
          const r = done.find((x) => x.index === i),
            active = a && a.step === i;
          if (r)
            return {
              title,
              state: "done",
              brief:
                i === 0
                  ? s.fields.brand + " · " + gaGoals[s.fields.goal]
                  : i === 1
                    ? ctNames[a.candidate] || "Template selected"
                    : i === 2
                      ? (s.plan?.slots.length || 0) + " planned accounts"
                      : i === 3
                        ? s.plan
                          ? usd(ctCost(s.plan).low) +
                            "–" +
                            usd(ctCost(s.plan).high)
                          : "Estimate prepared"
                        : "Ready for your review",
              detail: r.detail,
              source: r.source,
              open: i === done.at(-1)?.index,
              note: "",
            };
          if (active)
            return {
              title,
              state: "current",
              brief: "",
              detail: "",
              source: "",
              open: false,
              note:
                status === "needs-input"
                  ? "Your confirmation is needed to continue."
                  : "Processing the demo brief…",
            };
          return {
            title,
            state: "pending",
            brief: "",
            detail: "",
            source: "",
            open: false,
            note: "Queued after the previous step",
          };
        }),
        wait: status === "needs-input" ? a.question : null,
        configRecords: done
          .filter((x) => x.index > 4)
          .map((x) => ({ title: x.title, detail: x.detail })),
        earlierRuns: {
          count: s.agentHistory?.length || 0,
          runs: (s.agentHistory || [])
            .slice()
            .reverse()
            .map((r) => ({
              steps: r.records.length,
              records: r.records.map((x) => ({
                title: x.title,
                detail: x.detail,
              })),
            })),
        },
      };
    },
    assistantExecution() {
      const s = nrHomeSession();
      const id = state.guidedDrafts?.[s.id + "-v" + s.version]?.launchedId;
      const c = state.campaigns.find((x) => x.id === id);
      if (!c?.templateRun || !s.agent?.executionOpen) return null;
      bindCampaign(c.id);
      if (typeof xeObserve === "function") xeObserve(c);
      const x = xeState(c);
      return {
        id: c.id,
        name: c.plan.name,
        week: x.week,
        totalWeeks: xeWeeks(c).length,
        done: xeDone(c, x.week),
        total: xeSteps(c, x.week).length,
        demo: x.mode === "demo",
      };
    },
    campaignsToolbar() {
      return {
        filter: campaignFilter,
        query: campaignQuery,
        tabs: ["All", "Active", "Paused", "Completed", "Draft"].map(
          (value) => ({
            value,
            label: value === "Draft" ? "Drafts" : value,
            count: state.campaigns.filter(
              (c) => value === "All" || c.status === value,
            ).length,
          }),
        ),
      };
    },
    campaignsPage() {
      const s = nrHomeSession();
      return {
        planning: !!(s.agent || s.messages.length),
        campaignCount: state.campaigns.length,
      };
    },
    currentPage() {
      const h = location.hash;
      let campaignsView = "workspace";
      let templateId = "";
      if (h === "#campaigns/templates") campaignsView = "library";
      else if (h.startsWith("#campaigns/template/")) {
        campaignsView = "detail";
        templateId = decodeURIComponent(h.split("/")[2] || "");
      } else if (h.startsWith("#campaigns/configure/")) {
        templateId = decodeURIComponent(h.split("/")[2] || "");
        campaignsView = ctReview === templateId ? "review" : "builder";
      } else if (campaignRouteId) campaignsView = "campaign";
      return {
        page,
        campaignsView,
        templateId,
        campaignId: campaignRouteId || "",
        contentCreate: h === "#content-tasks/create",
        studioCampaignId:
          typeof studioCampaignRoute !== "undefined"
            ? studioCampaignRoute || ""
            : "",
        radarTab:
          typeof studioCampaignTab !== "undefined" &&
          studioCampaignTab === "radar",
        cw:
          typeof cwRoute === "function" &&
          location.hash.startsWith("#campaign-work/") &&
          cwRoute()
            ? (() => {
                const r = cwRoute();
                return { id: r.id, week: r.week, stage: r.stage };
              })()
            : null,
      };
    },
    studioReviewList() {
      const list = state.studio.projects.filter((p) =>
        ["In review", "Changes requested", "Approved", "Delivered"].includes(
          p.production.stage,
        ),
      );
      return {
        items: list.map((p) => ({
          id: p.id,
          name: p.name,
          artUrl: studioArtUrl(p.clips[0].seed),
          badge: productionBadge(p),
          meta:
            (p.production.stage === "In review"
              ? "Awaiting " + (p.production.reviewer || "")
              : productionOpenNotes(p).length + " open notes") +
            " · v" +
            p.revision +
            " · " +
            (studioCampaign(p.campaignId)?.plan.name || "Independent task"),
        })),
      };
    },
    cwBanner() {
      if (
        typeof cwNativeContext === "function" &&
        ["publishing", "analytics"].includes(page)
      ) {
        const context = cwNativeContext();
        if (context)
          return {
            kind: "context",
            id: context.c.id,
            name: context.c.plan.name,
            week: context.week,
            analytics: page === "analytics",
            href: "",
          };
      }
      return null;
    },
    xeBar() {
      const c = state.campaigns.find((x) => x.id === state.executionFocus);
      if (
        !c?.templateRun ||
        c.quickTrial ||
        location.hash === "#campaign/" + c.id
      )
        return null;
      const x = xeState(c);
      return {
        id: c.id,
        name: c.plan.name,
        meta:
          "Week " +
          x.week +
          " · " +
          (x.mode === "demo" ? "Demo walkthrough" : "Workspace execution") +
          " · " +
          xeDone(c, x.week) +
          " / " +
          xeSteps(c, x.week).length +
          " checkpoints saved",
      };
    },
    cwWorkspace() {
      const r = typeof cwRoute === "function" ? cwRoute() : null;
      if (!r || (r.slot && r.stage !== "create")) return null;
      const c = state.campaigns.find((x) => x.id === r.id);
      if (
        !c ||
        !c.templateRun ||
        r.week < 1 ||
        r.week > c.templateRun.config.weeks
      )
        return null;
      const st = cwStageState(c),
        hasEngage = !!c.templateRun.config.dailyEngage,
        unlocked = {
          accounts: true,
          engage: true,
          position: true,
          create: st.briefDone && st.planned > 0,
          review: st.allDelivered,
          publish: st.allApproved,
          report: st.allApproved,
        },
        w = ccWeek(c);
      const content = !w
        ? "loading"
        : r.stage === "accounts"
          ? "accounts"
          : r.stage === "engage"
            ? "engage"
            : r.stage === "position"
              ? "position"
              : r.stage === "review"
                ? "review"
                : r.stage === "publish"
                  ? "publish"
                  : r.stage === "report"
                    ? "report"
                    : "create";
      const stageKeys = [
        "accounts",
        "engage",
        "position",
        "create",
        "review",
        "publish",
        "report",
      ].filter(
        (k) =>
          (k !== "engage" || hasEngage) && (r.week === 1 || k !== "accounts"),
      );
      const cache = campaignChecks.get(c.id);
      return {
        id: c.id,
        week: r.week,
        stage: r.stage,
        stageTitle: cwStages[r.stage] || r.stage,
        subtitle: c.plan.name + " · Week " + r.week,
        stages: stageKeys.map((k) => ({
          key: k,
          label: cwStages[k],
          unlocked: !!unlocked[k] || k === r.stage,
          lockTitle:
            k === "create"
              ? "Confirm the positioning and generate the AI plan first"
              : k === "review"
                ? "Submit every deliverable first"
                : k === "publish"
                  ? "Approve every version first"
                  : "Complete the content review first",
        })),
        content,
        engage:
          r.stage === "engage" && c.templateRun.config.dailyEngage
            ? {
                quota: c.templateRun.config.dailyEngage,
                plan: cache?.data?.engagePlan || [],
                tasks: cache?.data?.engageTasks || [],
              }
            : null,
        error: campaignChecks.get(c.id)?.error || "",
        panel:
          typeof cwPanel !== "undefined" && cwPanel?.key === r.key
            ? cwPanel.body
            : "",
        documentTitle: (cwStages[r.stage] || r.stage) + " · " + c.plan.name,
      };
    },
    radarMap() {
      const c =
        typeof studioCampaignRoute !== "undefined" && studioCampaignRoute
          ? studioCampaign(studioCampaignRoute)
          : null;
      if (!c) return null;
      const r = radarState(c),
        a = r.analysis,
        inputs = a?.inputs || r.inputs;
      return {
        hasAnalysis: !!a,
        accounts: radarLines(inputs.accounts).map((x, index) => ({
          name: x,
          platform:
            radarPlatform(x) === "Platform not specified"
              ? "Add a URL to identify platform"
              : radarPlatform(x),
          initial: rvInitial(x),
          tone: index % 3,
        })),
        products: radarLines(inputs.products).map((x, index) => ({
          name: x,
          icon: index % 2 ? "grid" : "image",
        })),
        ownProduct: inputs.ownProduct || "Your product / offer",
        audience: inputs.audience || "Define your audience",
        patternsNote: a
          ? a.patterns.length + " creative patterns"
          : "Patterns appear after analysis",
      };
    },
    radarPage() {
      const c =
        typeof studioCampaignRoute !== "undefined" && studioCampaignRoute
          ? studioCampaign(studioCampaignRoute)
          : null;
      if (!c) return null;
      const r = radarState(c),
        i = r.inputs,
        a = r.analysis;
      return {
        id: c.id,
        name: c.plan.name,
        inputs: {
          accounts: i.accounts,
          products: i.products,
          ownProduct: i.ownProduct,
          audience: i.audience,
          scene: i.scene,
          notes: i.notes,
        },
        sceneOptions:
          typeof creativeScenes !== "undefined" ? [...creativeScenes] : [],
        open: !i.accounts && !i.products,
        hasAnalysis: !!a,
        analysis: a ? radarResults(c, a) : "",
        map: this.radarMap(),
      };
    },
    recordsModal(id) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      if (!c || !data) return null;
      return {
        id,
        name: c.plan.name,
        records: (data.records || [])
          .slice()
          .reverse()
          .map((r) => ({
            evidence: r.evidence,
            owner: r.owner,
            by: r.by,
            at: r.at,
            checkpoint: r.checkpoint,
            week: r.week,
          })),
      };
    },
    pickerMedia(query, type, page) {
      const params = new URLSearchParams({
        page: String(page || 1),
        size: "20",
        type: type || "All",
        q: String(query || "").trim(),
      });
      return saasApi("/api/media?" + params);
    },
    pickerInit(id, slotId) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      // Planned items can live in any week; search every week, not just the
      // campaign's current one (the My-tasks queue opens them cross-week).
      const slot =
        (data?.weeks || [])
          .flatMap((x) => x.slots || [])
          .find((s) => s.id === slotId) ||
        ccWeek(c)?.slots.find((s) => s.id === slotId);
      const w = data?.weeks?.find((x) => x.week === slot?.week) || ccWeek(c);
      if (!c || !slot) return null;
      const connections = (state.studioConnections || []).filter(
        (x) => x.campaignId === id && x.slotId === slotId,
      );
      const kinds = [
        { k: "matrix", label: "Library media" },
        connections.length
          ? { k: "studio", label: "Linked Studio task" }
          : null,
        ["copy", "variants"].includes(slot.format)
          ? { k: "copy", label: "Final copy" }
          : null,
      ].filter(Boolean);
      return {
        id,
        slotId,
        week: slot.week || w.week,
        format: slot.format,
        initialType: ["short", "long"].includes(slot.format)
          ? "Video"
          : slot.format === "image"
            ? "Image"
            : "All",
        kinds,
        studioOptions: connections.map((x) => ({
          id: x.itemId,
          title: x.title,
        })),
      };
    },
    mediaPreview(a) {
      return typeof smLibraryAssetPreview === "function"
        ? smLibraryAssetPreview(a)
        : "";
    },
    async submitDelivery(id, week, slotId, payload) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) throw Error("Campaign unavailable.");
      await flushForExecution();
      const cache = await saasApi("/api/campaigns/" + id + "/execution", {
        method: "POST",
        body: JSON.stringify({
          revision: saasRevision,
          week,
          action: "delivery",
          slotId,
          ...payload,
        }),
      });
      saasAdopt(await saasApi("/api/workspace"));
      campaignChecks.set(id, { data: cache });
      closeModal();
      if (typeof cwAfterSave !== "function" || !cwAfterSave(id)) render();
      toast("Deliverable linked and recorded.");
    },
    accountsStage(id, week) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      const w = data?.weeks?.find((x) => x.week === week) || data?.weeks?.[0];
      if (!c || !w) return null;
      return {
        id,
        week: w.week,
        roles: c.templateRun.config.slots.map((s, i) => ({
          index: i,
          platform: s.platform,
          role: s.role,
          accountId: String(s.accountId || ""),
          options: state.accounts
            .filter((a) => a.platform === s.platform)
            .map((a) => ({
              value: String(a.id),
              label: "@" + a.handle + (a.note ? " · " + a.note : ""),
            })),
        })),
        checks: c.templateRun.config.slots
          .map((s) => {
            const a = state.accounts.find(
              (a) => String(a.id) === String(s.accountId),
            );
            return a
              ? {
                  platform: a.platform,
                  handle: a.handle,
                  online: a.matrixStatus !== "banned",
                  note: a.note || "",
                  accountId: String(a.id),
                }
              : null;
          })
          .filter(Boolean),
      };
    },
    async saveAccounts(id, assignments) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) throw Error("Campaign unavailable.");
      const ids = Object.values(assignments).map(String).filter(Boolean);
      if (new Set(ids).size !== ids.length)
        throw Error("Use a different account for each role.");
      const before = structuredClone(c.templateRun.config.slots);
      c.templateRun.config.slots.forEach(
        (s, i) => (s.accountId = String(assignments[i] || "")),
      );
      try {
        await saasFlush();
      } catch (err) {
        c.templateRun.config.slots = before;
        throw err;
      }
      ccLoad(c, true);
      render();
      toast("Account assignment saved.");
    },
    positionStage(id, week) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      const w = data?.weeks?.find((x) => x.week === week) || data?.weeks?.[0];
      if (!c || !w) return null;
      const p = c.executionV1?.positioning || c.templateRun.config;
      const briefs = data?.slotBriefs || {};
      const planned = w.slots.filter((s) => briefs[s.id]);
      return {
        id,
        week: w.week,
        weekOne: w.week === 1,
        fields: {
          facts: p.facts || "",
          source: p.source || "",
          audience: p.audience || "",
          topics: p.topics || "",
        },
        plannedCount: planned.length,
        total: w.slots.length,
        plan: planned.map((s, i) => {
          const b = briefs[s.id];
          return {
            title: b.title || (ccFormat[s.format] || s.format) + " " + (i + 1),
            type:
              s.format === "image"
                ? "Image set"
                : ["copy", "variants"].includes(s.format)
                  ? "Copy"
                  : "Video",
            format:
              s.format === "short"
                ? "9:16 · Reels & TikTok"
                : s.format === "long"
                  ? "16:9 · Landscape"
                  : s.format === "image"
                    ? "1:1 · Square"
                    : "",
            length:
              s.format === "short"
                ? "15-45s"
                : s.format === "long"
                  ? "5-8 min"
                  : "",
            audience: b.audience || "",
            story: b.story || "",
            mustInclude: b.mustInclude || "",
            cta: b.cta || "",
          };
        }),
      };
    },
    async confirmPosition(id, week, fields) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) throw Error("Campaign unavailable.");
      await saasFlush();
      const result = await saasApi("/api/campaigns/" + id + "/execution", {
        method: "POST",
        body: JSON.stringify({
          revision: saasRevision,
          week,
          action: "manual",
          checkpoint: "brief",
          positioning: fields,
          evidence:
            "Positioning and material rights verified: " +
            Object.values(fields).join("; ").slice(0, 3500),
        }),
      });
      saasAdopt(await saasApi("/api/workspace"));
      campaignChecks.set(id, { data: result });
      render();
      const planned =
        result.planning?.status === "ok" ? result.planning.filled : 0;
      toast(
        planned
          ? "Brief confirmed. The AI planner drafted requirements for " +
              planned +
              " item" +
              (planned === 1 ? "" : "s") +
              " — continue to content production."
          : result.planning?.status === "failed"
            ? "Brief confirmed. AI planning was unavailable (" +
              result.planning.error +
              ") — requirements use the confirmed brief."
            : result.planning?.status === "skipped"
              ? "Brief confirmed. The AI plan is already up to date."
              : "Positioning and this week’s brief confirmed. Continue to content production.",
      );
    },
    productionStage(id, week) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      const w = data?.weeks?.find((x) => x.week === week) || data?.weeks?.[0];
      if (!c || !w) return null;
      const briefs = data?.slotBriefs || {};
      const records = data?.records || [];
      const slots = w.slots.map((s, i) => {
        const recs = records.filter((x) => x.slotId === s.id);
        const versions = recs.filter((x) => x.checkpoint === "delivery");
        const lastReturn = [...recs]
          .reverse()
          .find((x) => x.checkpoint === "return");
        const brief = briefs[s.id];
        return {
          id: s.id,
          title:
            brief?.title || (ccFormat[s.format] || s.format) + " " + (i + 1),
          format: s.format,
          brief:
            brief &&
            (brief.audience || brief.story || brief.mustInclude || brief.cta)
              ? {
                  audience: brief.audience || "",
                  story: brief.story || "",
                  mustInclude: brief.mustInclude || "",
                  cta: brief.cta || "",
                }
              : null,
          requirementText: cwDefaultBrief(c, s, i),
          ready: !!s.delivery?.ready,
          kind: s.delivery?.kind || null,
          assetId: s.delivery?.id,
          version: versions.length,
          stateLabel: s.approved
            ? "Approved"
            : lastReturn
              ? "Re-submitted · awaiting review"
              : "Awaiting customer review",
          opinion: lastReturn
            ? {
                evidence: lastReturn.evidence,
                by: lastReturn.by,
                at: lastReturn.at,
              }
            : null,
          aiTag: !!(brief && String(brief.by || "").startsWith("AI planner")),
        };
      });
      return {
        id,
        week: w.week,
        total: slots.length,
        submitted: slots.filter((s) => s.ready).length,
        slots,
        editing: briefEditing,
      };
    },
    async saveBrief(id, week, slotId, fields) {
      const c = state.campaigns.find((c) => c.id === id);
      if (!c) throw Error("Campaign unavailable.");
      const data = await saasApi("/api/campaigns/" + id + "/execution", {
        method: "POST",
        body: JSON.stringify({
          revision: saasRevision,
          week,
          action: "slot-brief",
          slotId,
          ...fields,
        }),
      });
      saasRevision = data.revision;
      campaignChecks.set(id, { data });
      briefEditing = null;
      render();
    },
    setBriefEditing(slotId) {
      briefEditing = slotId || null;
      render();
    },
    async addBriefSlot(id, week, afterSlotId) {
      let data;
      try {
        data = await saasApi("/api/campaigns/" + id + "/execution", {
          method: "POST",
          body: JSON.stringify({
            revision: saasRevision,
            week,
            action: "slot-add",
            afterSlotId,
          }),
        });
      } catch (e) {
        toast(e.message);
        return null;
      }
      saasRevision = data.revision;
      campaignChecks.set(id, { data });
      const w = (data.weeks || []).find((x) => x.week === week);
      const ids = (w?.slots || []).map((s) => s.id);
      briefEditing = ids[ids.indexOf(afterSlotId) + 1] || null;
      render();
      return ids;
    },
    async removeBriefSlot(id, week, slotId) {
      let data;
      try {
        data = await saasApi("/api/campaigns/" + id + "/execution", {
          method: "POST",
          body: JSON.stringify({
            revision: saasRevision,
            week,
            action: "slot-remove",
            slotId,
          }),
        });
      } catch (e) {
        toast(e.message);
        return false;
      }
      saasRevision = data.revision;
      campaignChecks.set(id, { data });
      // Mirror the deletion into the client state so the Content task queue
      // drops the removed item without a full reload.
      const owner = state.campaigns.find((x) => x.id === id);
      if (owner) {
        owner.scopeSlots = (owner.scopeSlots || []).filter(
          (x) => x.id !== slotId,
        );
        if (owner.executionV1) {
          delete owner.executionV1.slotBriefs?.[slotId];
          delete owner.executionV1.deliveries?.[slotId];
          delete owner.executionV1.publications?.[slotId];
          owner.executionV1.records = (owner.executionV1.records || []).filter(
            (r) => r.slotId !== slotId,
          );
        }
      }
      briefEditing = null;
      render();
      return true;
    },
    publishStage(id, week) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      const w = data?.weeks?.find((x) => x.week === week) || data?.weeks?.[0];
      if (!c || !w) return null;
      const isPublished = (tasks) =>
        tasks.length &&
        tasks.every((t) =>
          ["success", "succeeded", "completed", "published"].includes(
            String(t.status || "").toLowerCase(),
          ),
        );
      const slots = w.slots.map((s, i) => {
        const tasks = s.publication?.tasks || [];
        const brief = (data?.slotBriefs || {})[s.id];
        const failed = tasks.some((t) =>
          [
            "failed",
            "timeout",
            "cancelled",
            "canceled",
            "stopped",
            "skipped",
          ].includes(String(t.status || "").toLowerCase()),
        );
        const running = tasks.some((t) =>
          ["running", "executing"].includes(
            String(t.status || "").toLowerCase(),
          ),
        );
        const status = s.publication?.error
          ? { text: "Schedule error", tone: "amber" }
          : isPublished(tasks)
            ? { text: "Published", tone: "green" }
            : failed
              ? { text: "Publish failed", tone: "amber" }
              : running
                ? { text: "Publishing…", tone: "amber" }
                : tasks.length
                  ? { text: "Scheduled", tone: "gray" }
                  : s.approved
                    ? { text: "Not scheduled", tone: "amber" }
                    : s.delivery?.ready
                      ? { text: "Awaiting review", tone: "gray" }
                      : { text: "In production", tone: "gray" };
        return {
          id: s.id,
          title:
            brief?.title || (ccFormat[s.format] || s.format) + " " + (i + 1),
          caption: s.delivery?.caption || "",
          accounts:
            tasks.length && !s.publication.error
              ? tasks
                  .map(
                    (t) =>
                      (t.platform || "Account") +
                      (t.accountId != null ? " · #" + t.accountId : ""),
                  )
                  .join(", ")
              : "",
          date:
            tasks[0]?.runAt && !s.publication.error
              ? cwHkClock(tasks[0].runAt) + " HK"
              : "",
          status,
          published: isPublished(tasks) && !s.publication?.error,
          hasTasks: !!tasks.length && !s.publication?.error,
          approved: !!s.approved,
          matrix: s.delivery?.kind === "matrix",
          error: s.publication?.error || "",
        };
      });
      return {
        id,
        week: w.week,
        total: slots.length,
        scheduled: slots.filter((s) => s.hasTasks).length,
        slots,
      };
    },
    reportStage(id, week) {
      const c = state.campaigns.find((c) => c.id === id);
      const data = campaignChecks.get(id)?.data;
      const w = data?.weeks?.find((x) => x.week === week) || data?.weeks?.[0];
      if (!c || !w) return null;
      if (typeof cwReportLoad === "function") cwReportLoad(c);
      const allSlots = (data?.weeks || []).flatMap((x) => x.slots);
      const isPublished = (s) =>
        (s.publication?.tasks || []).length &&
        !s.publication.error &&
        (s.publication?.tasks || []).every((t) =>
          ["success", "succeeded", "completed", "published"].includes(
            String(t.status || "").toLowerCase(),
          ),
        );
      const pipeline = {
        items: allSlots.length,
        submitted: allSlots.filter((s) => s.delivery?.ready).length,
        approved: allSlots.filter((s) => s.approved).length,
        scheduled: allSlots.filter(
          (s) => (s.publication?.tasks || []).length && !s.publication.error,
        ).length,
        published: allSlots.filter(isPublished).length,
      };
      const ids = new Set(
        c.templateRun.config.slots
          .map((s) => String(s.accountId || ""))
          .filter((v) => v && v !== "null"),
      );
      const rows = cwReportCache.loading
        ? null
        : cwReportCache.error
          ? null
          : cwCampaignAccounts(c, cwReportCache.data).map((a) => ({
              platform: a.platform,
              handle: a.username,
              followers: a.followers,
              interactions: a.interactions,
              trackedWorks: a.trackedWorks ?? 0,
              works: a.workCount,
              publishedCount: a.publishedCount,
              videoViews: a.videoViews,
            }));
      return {
        id,
        week: w.week,
        pipeline,
        loading: !!cwReportCache.loading,
        error: cwReportCache.error || "",
        empty:
          !cwReportCache.loading &&
          !cwReportCache.error &&
          rows &&
          rows.length === 0,
        rows: rows || [],
        scheduledCount: allSlots.filter((s) => s.publication).length,
        publishedCount: pipeline.published,
        checks: w.checks.map((x) => ({
          title: x.title,
          count: x.count,
          total: x.total,
          status: x.status,
        })),
        records: (data?.records || [])
          .filter((x) => x.week === w.week && x.checkpoint === "report")
          .slice()
          .reverse()
          .map((x) => ({ evidence: x.evidence, by: x.by, at: x.at })),
      };
    },
    filter(patch) {
      if ("query" in patch) accountQuery = patch.query;
      if ("tab" in patch) {
        accountTab = patch.tab;
        selected.clear();
      }
      if ("platform" in patch) {
        accountPlatform = patch.platform;
        selected.clear();
      }
      if ("status" in patch) {
        accountStatus = patch.status;
        selected.clear();
      }
      paint();
    },
    select(ids, checked) {
      ids.forEach((id) => (checked ? selected.add(id) : selected.delete(id)));
      paint();
    },
    action(name, data = {}) {
      const target = document.createElement("button");
      Object.assign(target.dataset, data);
      return actions[name]?.(target);
    },
    async teams() {
      const teams = await saasApi("/api/teams");
      return teams.map((t) => ({ id: t.id, name: t.displayName || t.name }));
    },
    async switchTeam(teamId) {
      await saasApi("/api/switch-team", {
        method: "POST",
        body: JSON.stringify({ teamId: Number(teamId) }),
      });
    },
    async dispatchScripts(category, platform) {
      const scripts = await saasApi(
        "/api/task-scripts?" + new URLSearchParams({ category, platform }),
      );
      return scripts.map((s) => ({
        scriptKey: s.scriptKey,
        name: s.name,
        description: s.description || "",
        platform: s.platform || platform,
        paramsSchema: Array.isArray(s.paramsSchema) ? s.paramsSchema : [],
      }));
    },
    async dispatchTasks(payload) {
      return await saasApi("/api/batch-dispatch", {
        method: "POST",
        body: JSON.stringify({
          accountIds: payload.accountIds.map(Number),
          scriptKey: payload.scriptKey,
          title: payload.title,
          params: payload.params || {},
          scheduleType: payload.scheduleType,
          runAt: payload.runAt ?? null,
          jitterMinutes: Number(payload.jitterMinutes) || 0,
        }),
      });
    },
    slotReview(campaignId, slotId) {
      const c = state.campaigns.find((x) => x.id === campaignId);
      const slot = (c?.scopeSlots || []).find((s) => s.id === slotId);
      if (!c || !slot) return null;
      const model = window.matrixLegacy.review(campaignId, slot.week);
      if (!model) return null;
      return {
        id: model.id,
        name: model.name,
        week: model.week,
        slot: model.slots.find((s) => s.id === slotId) || null,
      };
    },
    async dispatchPublish(payload) {
      const result = await saasApi("/api/publish-dispatch", {
        method: "POST",
        body: JSON.stringify({
          accountId: Number(payload.accountId),
          assetId: Number(payload.assetId),
          caption: String(payload.caption || ""),
          tags: Array.isArray(payload.tags) ? payload.tags : [],
          scheduleType: payload.scheduleType,
          runAt: payload.runAt ?? null,
        }),
      });
      window.dispatchEvent(new Event("matrix-publication-changed"));
      return result;
    },
    icon: (name) => icon(name),
    format: (value) => fmt(value),
  };
})();
