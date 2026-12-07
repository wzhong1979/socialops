/* Present existing Matrix view-model data with the application's React instance. */
export function overviewHero(h, model, metrics, formatTime) {
  const next = model.upcoming[0];
  const name = window.__MATRIX_SAAS__?.user?.name;
  const emptyTitle = model.error ? "Queue unavailable" : model.loading || !model.loaded
    ? "Loading queue…" : "No upcoming publications";
  return h("section", {className: "mx-board", "aria-labelledby": "mx-board-title"},
    h("header", {className: "mx-board-head"},
      h("div", null,
        h("span", {className: "mx-kicker"}, "Operations dashboard"),
        h("h1", {id: "mx-board-title"}, name ? "Welcome back, " + name : "Workspace overview")),
      h("a", {className: "mx-pill", href: "#analytics"}, "View analytics ↗")),
    h("div", {className: "mx-board-body"}, metrics,
      h("article", {className: "mx-next"},
        h("span", {className: "mx-kicker"}, "Publishing queue"),
        next && h("span", {className: "mx-next-platform"}, next.platform || "Publication"),
        h("h2", null, next?.title || emptyTitle),
        next && h("p", null, [next.accountUsername && "@" + next.accountUsername, formatTime(next.runAt, true)].filter(Boolean).join(" · ")),
        h("a", {className: "mx-pill light", href: "#publishing"}, "Open calendar ↗"))));
}

export function projectHero(h, data, platformOverview) {
  const platforms = data?.platforms;
  const accounts = platforms?.reduce((sum, platform) => sum + platform.total, 0);
  function measure(label, value) {
    return h("div", null, h("dt", null, label), h("dd", null, value ?? "—"));
  }
  return h("section", {className: "mx-project", "aria-labelledby": "mx-project-title"},
    h("div", {className: "mx-project-intro"},
      h("span", {className: "mx-kicker"}, "Project chats"),
      h("h2", {id: "mx-project-title"}, "Campaign workspace"),
      h("p", null, "Start with a brief, build a weekly plan, or choose a task for your accounts."),
      h("div", {className: "mx-project-links"},
        h("button", {className: "mx-pill light", type: "button", onClick: () => document.getElementById("chat-message")?.focus()}, "Write a brief ↘"),
        h("a", {className: "mx-pill", href: "#chat/plans"}, "View plans ↗"))),
    h("div", {className: "mx-project-status"},
      h("span", {className: "mx-kicker"}, "Workspace status"),
      h("dl", null, measure("Team accounts", accounts), measure("Channels", platforms?.length)),
      accounts > 0 && h("figure", {className: "mx-channel-chart"},
        h("figcaption", null, "Share of team accounts"),
        h("ul", null, platforms.map(({platform, total}) =>
          h("li", {key: platform},
            h("span", {className: "mx-channel-name"}, platform),
            h("span", {className: "mx-channel-track", "aria-hidden": true},
              h("span", {style: {width: (100 * total / accounts) + "%"}})),
            h("span", {className: "mx-channel-count"}, total))))),
      platformOverview));
}

export function sidebarContext(h, team, workspace, Icon) {
  return h("a", {
    href: "#accounts", className: "mx-current-workspace", title: "View workspace accounts"
  },
    h("span", null, h("small", null, "Current workspace"),
      h("strong", null, team?.name || workspace || "Workspace")),
    h(Icon, {name: "chevron"}));
}
