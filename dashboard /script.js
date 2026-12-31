(() => {
  "use strict";

  const DB_KEY = "northstar_workspace_v1";
  const SESSION_KEY = "northstar_session_v1";
  const PREFS_KEY = "northstar_preferences_v1";
  const READ_KEY = "northstar_read_notifications_v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];
  const icon = (name, className = "") =>
    `<svg class="icon ${className}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const esc = (value = "") =>
    String(value).replace(
      /[&<>'"]/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "'": "&#39;",
          '"': "&quot;",
        })[char],
    );

  const safeExternalUrl = (value) => {
    const url = safeUrl(value);
    return /^https?:/.test(url) ? url : "";
  };
  const truncate = (value, length = 90) =>
    String(value || "").length > length
      ? `${String(value).slice(0, length).trim()}…`
      : String(value || "");

  function svgThumb(label, variant = 0) {
    const palettes = [
      ["#101b38", "#22d3ee", "#1a21ff"],
      ["#11182c", "#61dff2", "#3454d1"],
      ["#0b132b", "#34d399", "#1c2541"],
      ["#131a31", "#818cf8", "#22d3ee"],
      ["#101728", "#fbbf24", "#1a21ff"],
    ];
    const [bg, accent, second] = palettes[variant % palettes.length];
    const safeLabel = esc(label.toUpperCase().slice(0, 24));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="${second}"/></linearGradient><pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="${accent}" stroke-opacity=".09"/></pattern></defs><rect width="800" height="450" fill="url(#g)"/><rect width="800" height="450" fill="url(#p)"/><circle cx="660" cy="90" r="180" fill="none" stroke="${accent}" stroke-opacity=".3"/><circle cx="660" cy="90" r="125" fill="none" stroke="${accent}" stroke-opacity=".18"/><path d="M0 360 240 120l120 120 180-180 260 260v130H0Z" fill="${accent}" fill-opacity=".08"/><path d="m0 360 240-240 120 120 180-180 260 260" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity=".65"/><rect x="48" y="48" width="8" height="8" fill="${accent}"/><text x="70" y="58" fill="${accent}" font-family="monospace" font-size="15" letter-spacing="4">NORTHSTAR / ${String(variant + 1).padStart(2, "0")}</text><text x="48" y="394" fill="#e8f2ff" font-family="Arial,sans-serif" font-weight="700" font-size="34" letter-spacing="-1">${safeLabel}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }
  function seedDatabase() {
    const now = Date.now();
    const ago = (days, hours = 0) =>
      new Date(now - days * 86400000 - hours * 3600000).toISOString();
    const users = [
      {
        id: "usr_admin",
        name: "Alex Rivera",
        email: "admin@northstar.dev",
        password: "admin123",
        role: "admin",
        bio: "Independent designer and developer shaping thoughtful digital products, design systems, and stories for the web.",
        avatar: "",
        website: "https://example.com",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com",
        joined: ago(540),
      },
      {
        id: "usr_maya",
        name: "Maya Chen",
        email: "user@northstar.dev",
        password: "user123",
        role: "user",
        bio: "Product designer, avid reader, and occasional trail photographer.",
        avatar: "",
        website: "",
        linkedin: "",
        github: "",
        joined: ago(126),
      },
      {
        id: "usr_jordan",
        name: "Jordan Ellis",
        email: "jordan@example.com",
        password: "demo123",
        role: "user",
        bio: "Creative technologist exploring humane interfaces.",
        avatar: "",
        website: "",
        linkedin: "",
        github: "",
        joined: ago(84),
      },
      {
        id: "usr_sofia",
        name: "Sofia Martins",
        email: "sofia@example.com",
        password: "demo123",
        role: "user",
        bio: "Writer and researcher interested in tools for thought.",
        avatar: "",
        website: "",
        linkedin: "",
        github: "",
        joined: ago(41),
      },
    ];

    const posts = [
      {
        id: "pst_systems",
        title: "Design systems that stay out of the way",
        category: "Design",
        image: svgThumb("Quiet systems", 0),
        content:
          "The best design systems are less like rulebooks and more like well-designed workspaces. They make the right action feel natural, preserve room for judgment, and remove repetitive decisions without sanding away character.\n\nA healthy system starts with shared language, not a component library. Name the decisions your team makes most often, document the reasoning, and let the code follow. Consistency matters most where it reduces cognitive load; everywhere else, leave space for surprise.",
        publishDate: ago(2, 3),
        likes: 148,
        status: "published",
        comments: [
          {
            id: "cmt_1",
            userId: "usr_maya",
            body: "The distinction between shared language and a component library is so useful. Saving this for our next design review.",
            date: ago(1, 5),
          },
          {
            id: "cmt_2",
            userId: "usr_jordan",
            body: "A system should create momentum, not paperwork. Well said.",
            date: ago(1, 2),
          },
        ],
      },
      {
        id: "pst_local",
        title: "The case for local-first creative tools",
        category: "Technology",
        image: svgThumb("Local first", 1),
        content:
          "Creative work needs a sense of place. Local-first software offers that place by keeping your work close, available, and understandable even when the network is not.\n\nThe benefit is not merely offline access. It is immediacy: every interaction feels direct because it is. Sync becomes a way to connect copies of your work, rather than a gate you must pass through before you can begin.",
        publishDate: ago(7, 2),
        likes: 96,
        status: "published",
        comments: [
          {
            id: "cmt_3",
            userId: "usr_maya",
            body: "Immediacy is exactly the word. The tool disappears when there is no spinner between an idea and the canvas.",
            date: ago(5, 7),
          },
        ],
      },
      {
        id: "pst_portfolio",
        title: "A portfolio should reveal your decisions",
        category: "Career",
        image: svgThumb("Show decisions", 2),
        content:
          "A polished final image can earn attention, but the reasoning behind it earns trust. Show the constraints, the paths you rejected, and the moment the direction changed.\n\nYou do not need to document everything. Choose one decision that demonstrates how you think and give it enough space to be understood.",
        publishDate: ago(14),
        likes: 72,
        status: "published",
        comments: [],
      },
      {
        id: "pst_typography",
        title: "Notes on expressive interface typography",
        category: "Design",
        image: svgThumb("Type & tone", 3),
        content:
          "Interface typography has two jobs: help people act and give a product its voice. The trick is knowing where each job belongs. Keep controls calm and consistent, then let headings, numerals, and editorial moments carry more expression.",
        publishDate: ago(21),
        likes: 64,
        status: "published",
        comments: [
          {
            id: "cmt_4",
            userId: "usr_sofia",
            body: "‘Keep controls calm’ is going on my studio wall.",
            date: ago(18),
          },
        ],
      },
      {
        id: "pst_draft",
        title: "Field notes: Designing with constraints",
        category: "Process",
        image: svgThumb("Field notes", 4),
        content:
          "A draft exploring how narrow constraints can sharpen a creative direction and make collaboration easier.",
        publishDate: todayISO(),
        likes: 0,
        status: "draft",
        comments: [],
      },
    ];
    const projects = [
      {
        id: "prj_atlas",
        title: "Atlas Finance",
        description:
          "A calm financial planning workspace that turns complex cash-flow scenarios into clear, comparable decisions.",
        techStack: ["Vue", "D3", "Node.js"],
        liveLink: "https://example.com/atlas",
        image: svgThumb("Atlas finance", 0),
        createdAt: ago(12),
      },
      {
        id: "prj_drift",
        title: "Drift Journal",
        description:
          "A local-first field journal for capturing notes, routes, and photographs without interrupting the journey.",
        techStack: ["React", "IndexedDB", "MapLibre"],
        liveLink: "https://example.com/drift",
        image: svgThumb("Drift journal", 1),
        createdAt: ago(29),
      },
      {
        id: "prj_forma",
        title: "Forma Studio",
        description:
          "An editorial portfolio and flexible publishing system for an architecture practice working across scales.",
        techStack: ["Eleventy", "Sanity", "GSAP"],
        liveLink: "https://example.com/forma",
        image: svgThumb("Forma studio", 2),
        createdAt: ago(48),
      },
      {
        id: "prj_pulse",
        title: "Pulse Research",
        description:
          "A collaborative research repository that makes interviews, themes, and product evidence easy to trace.",
        techStack: ["TypeScript", "PostgreSQL", "tRPC"],
        liveLink: "https://example.com/pulse",
        image: svgThumb("Pulse research", 3),
        createdAt: ago(70),
      },

      {
        id: "prj_pulse Twooo",
        title: "Pulse Research",
        description:
          "A collaborative research repository that makes interviews, themes, and product evidence easy to trace.",
        techStack: ["TypeScript", "PostgreSQL", "tRPC"],
        liveLink: "https://example.com/pulse",
        image: svgThumb("Pulse research", 3),
        createdAt: ago(70),
      },
    ];
    const messages = [
      {
        id: "msg_1",
        userId: "usr_maya",
        name: "Maya Chen",
        email: "user@northstar.dev",
        body: "Hi Alex — your article on local-first tools really resonated. I’d love to hear how you approach conflict resolution when a workspace syncs across devices.",
        date: ago(0, 4),
        read: false,
      },
      {
        id: "msg_2",
        userId: null,
        name: "Noah Williams",
        email: "noah@example.com",
        body: "Hello! I’m putting together a small design engineering conference and would love to discuss a possible talk about your work on expressive interfaces.",
        date: ago(1, 6),
        read: false,
      },
      {
        id: "msg_3",
        userId: "usr_jordan",
        name: "Jordan Ellis",
        email: "jordan@example.com",
        body: "The Atlas case study is excellent. Is the scenario comparison built with a custom D3 layer or an existing charting library?",
        date: ago(4),
        read: true,
      },
      {
        id: "msg_4",
        userId: null,
        name: "Priya Shah",
        email: "priya@example.com",
        body: "We’re looking for a designer-developer to help rethink our onboarding experience. Could you share your availability for a short project in the next quarter?",
        date: ago(8),
        read: true,
      },
      {
        id: "msg_5",
        userId: "usr_maya",
        name: "Maya Chen",
        email: "user@northstar.dev",
        body: "Thanks again for sharing the reading list. The piece on calm software gave me a lot to think about.",
        date: ago(16),
        read: true,
      },
    ];
    return { version: 1, users, posts, projects, messages };
  }
  function loadDatabase() {
    try {
      const parsed = JSON.parse(localStorage.getItem(DB_KEY));
      if (
        parsed &&
        Array.isArray(parsed.users) &&
        Array.isArray(parsed.posts) &&
        Array.isArray(parsed.projects) &&
        Array.isArray(parsed.messages)
      )
        return parsed;
    } catch (error) {
      console.warn(
        "Workspace data was reset because it could not be read.",
        error,
      );
    }
    const seeded = seedDatabase();
    localStorage.setItem(DB_KEY, JSON.stringify(seeded));
    return seeded;
  }
  function loadJSON(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  const prefs = loadJSON(PREFS_KEY, {});
  const state = {
    db: loadDatabase(),
    session: loadJSON(SESSION_KEY, null),
    view: "overview",
    theme: prefs.theme || "dark",
    collapsed: Boolean(prefs.collapsed),
    readNotifications: new Set(loadJSON(READ_KEY, [])),
    filters: {
      posts: "",
      postStatus: "all",
      projects: "",
      messages: "",
      messageStatus: "all",
      users: "",
    },
    confirmCallback: null,
    modalContext: null,
  };

  const currentUser = () =>
    state.db.users.find((user) => user.id === state.session?.userId) || null;
  const isAdmin = () => currentUser()?.role === "admin";
  const saveDB = () => {
    localStorage.setItem(DB_KEY, JSON.stringify(state.db));
    updateStorageMeter();
  };

  const savePrefs = () =>
    localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({ theme: state.theme, collapsed: state.collapsed }),
    );
  const findPost = (id) => state.db.posts.find((item) => item.id === id);
  const findProject = (id) => state.db.projects.find((item) => item.id === id);
  const findUser = (id) => state.db.users.find((item) => item.id === id);
  const findMessage = (id) => state.db.messages.find((item) => item.id === id);

  const userComments = (userId) =>
    state.db.posts.flatMap((post) =>
      post.comments
        .filter((comment) => comment.userId === userId)
        .map((comment) => ({ ...comment, post })),
    );

  const userMessages = (userId) =>
    state.db.messages.filter((message) => message.userId === userId);
  const avatarHTML = (user, size = "") =>
    `<span class="avatar ${size ? `avatar--${size}` : ""}">${user?.avatar ? `<img src="${esc(safeUrl(user.avatar))}" alt="">` : esc(initials(user?.name))}</span>`;

  function toast(title, detail = "", type = "success") {
    const element = document.createElement("div");
    element.className = `toast ${type === "error" ? "toast--error" : ""}`;
    element.innerHTML = `${icon(type === "error" ? "close" : "check")}<div><strong>${esc(title)}</strong>${detail ? `<small>${esc(detail)}</small>` : ""}</div>`;
    $("#toast-region").append(element);
    setTimeout(() => element.remove(), 3600);
  }
  function viewHeading(kicker, title, description, actions = "") {
    return `<header class="view-heading"><div><p class="eyebrow">${esc(kicker)}</p><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</header>`;
  }

  function emptyState(iconName, title, copy, action = "") {
    return `<div class="empty-state">${icon(iconName)}<h3>${esc(title)}</h3><p>${esc(copy)}</p>${action}</div>`;
  }
  function rowActions(type, id, options = {}) {
    return `<div class="row-actions"><button class="icon-button" type="button" data-action="view-${type}" data-id="${id}" aria-label="View ${type}">${icon("eye")}</button>${options.edit ? `<button class="icon-button" type="button" data-action="edit-${type}" data-id="${id}" aria-label="Edit ${type}">${icon("edit")}</button>` : ""}${options.delete ? `<button class="icon-button delete-action" type="button" data-action="delete-${type}" data-id="${id}" aria-label="Delete ${type}">${icon("trash")}</button>` : ""}</div>`;
  }
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    $("meta[name='theme-color']").content =
      state.theme === "dark" ? "#050810" : "#f2f4f8";
    const toggle = $("#theme-toggle");
    if (toggle) {
      toggle.innerHTML = icon(state.theme === "dark" ? "sun" : "moon");
      toggle.setAttribute(
        "aria-label",
        `Switch to ${state.theme === "dark" ? "light" : "dark"} theme`,
      );
    }
  }

  function updateStorageMeter() {
    const bytes = new Blob([JSON.stringify(state.db)]).size;
    const kb = bytes / 1024;
    $("#storage-size").textContent =
      kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb.toFixed(1)} KB`;
    $("#storage-meter-fill").style.width =
      `${Math.min(100, Math.max(4, bytes / 50000))}%`;
  }
  function navigationItems() {
    if (isAdmin())
      return [
        { section: "WORKSPACE" },
        { id: "overview", label: "Overview", icon: "grid" },
        {
          id: "posts",
          label: "Articles",
          icon: "article",
          count: state.db.posts.length,
        },
        {
          id: "projects",
          label: "Projects",
          icon: "folder",
          count: state.db.projects.length,
        },
        { section: "AUDIENCE" },
        {
          id: "messages",
          label: "Messages",
          icon: "mail",
          count: state.db.messages.filter((message) => !message.read).length,
        },
        {
          id: "users",
          label: "Users",
          icon: "users",
          count: state.db.users.length,
        },
        { section: "ACCOUNT" },
        { id: "profile", label: "My profile", icon: "user" },
      ];
    return [
      { section: "MY WORKSPACE" },
      { id: "overview", label: "Overview", icon: "grid" },
      {
        id: "comments",
        label: "My comments",
        icon: "comment",
        count: userComments(currentUser().id).length,
      },
      {
        id: "messages",
        label: "My messages",
        icon: "mail",
        count: userMessages(currentUser().id).length,
      },
      { section: "ACCOUNT" },
      { id: "profile", label: "My profile", icon: "user" },
    ];
  }
  const viewLabels = {
    overview: "Overview",
    posts: "Articles",
    projects: "Projects",
    messages: "Messages",
    users: "Users",
    profile: "My profile",
    comments: "My comments",
  };
  function renderNav() {
    $("#main-nav").innerHTML = navigationItems()
      .map((item) =>
        item.section
          ? `<div class="nav-section-label">${esc(item.section)}</div>`
          : `<button class="nav-item ${state.view === item.id ? "active" : ""}" type="button" data-nav="${item.id}" title="${esc(item.label)}" ${state.view === item.id ? 'aria-current="page"' : ""}>${icon(item.icon)}<span>${esc(item.label)}</span>${item.count !== undefined ? `<span class="nav-count">${item.count}</span>` : ""}</button>`,
      )
      .join("");
  }
  function updateShell() {
    const user = currentUser();
    if (!user) return;
    $("#workspace-role").textContent = user.role.toUpperCase();
    $("#breadcrumb-current").textContent = viewLabels[state.view] || "Overview";
    $("#topbar-name").textContent = user.name;
    $("#topbar-role").textContent =
      user.role === "admin" ? "Administrator" : "Member";
    $("#topbar-avatar").outerHTML = avatarHTML(user, "small").replace(
      'class="avatar avatar--small"',
      'class="avatar avatar--small" id="topbar-avatar"',
    );
    renderNav();
    renderNotifications();
    updateStorageMeter();
    applyTheme();
  }
  function navigate(view, pushHash = true) {
    const allowed = navigationItems()
      .filter((item) => item.id)
      .map((item) => item.id);
    state.view = allowed.includes(view) ? view : "overview";
    if (pushHash && location.hash !== `#${state.view}`)
      history.pushState(null, "", `#${state.view}`);
    closePopovers();
    closeMobileNav();
    const render = () => {
      renderCurrentView();
      updateShell();
      $("#main-content").scrollTop = 0;
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      document.startViewTransition(render);
    else render();
  }
  function renderCurrentView() {
    const renderers = isAdmin()
      ? {
          overview: renderAdminOverview,
          posts: renderPosts,
          projects: renderProjects,
          messages: renderAdminMessages,
          users: renderUsers,
          profile: renderProfile,
        }
      : {
          overview: renderUserOverview,
          comments: renderComments,
          messages: renderUserMessages,
          profile: renderProfile,
        };
    $("#view").innerHTML = (renderers[state.view] || renderers.overview)();
  }
  function allActivities() {
    const postActivities = state.db.posts.map((post) => ({
      id: `post-${post.id}`,
      icon: "article",
      text: `<strong>${esc(post.title)}</strong> ${post.status === "draft" ? "saved as draft" : "published"}`,
      date: post.publishDate,
    }));
    const messageActivities = state.db.messages.map((message) => ({
      id: `message-${message.id}`,
      icon: "mail",
      text: `<strong>${esc(message.name)}</strong> sent a message`,
      date: message.date,
    }));
    const projectActivities = state.db.projects.map((project) => ({
      id: `project-${project.id}`,
      icon: "folder",
      text: `<strong>${esc(project.title)}</strong> added to projects`,
      date: project.createdAt,
    }));
    const commentActivities = state.db.posts.flatMap((post) =>
      post.comments.map((comment) => ({
        id: `comment-${comment.id}`,
        icon: "comment",
        text: `<strong>${esc(findUser(comment.userId)?.name || "A member")}</strong> commented on ${esc(post.title)}`,
        date: comment.date,
      })),
    );
    return [
      ...postActivities,
      ...messageActivities,
      ...projectActivities,
      ...commentActivities,
    ].sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  function activityHTML(activities) {
    if (!activities.length)
      return `<div class="notification-empty">No activity yet.</div>`;
    return activities
      .map(
        (item) =>
          `<div class="activity-item"><span class="activity-marker">${icon(item.icon)}</span><div><p>${item.text}</p><time datetime="${item.date}">${relativeTime(item.date)}</time></div></div>`,
      )
      .join("");
  }
  function notificationsData() {
    const activities = isAdmin()
      ? allActivities().slice(0, 6)
      : [
          ...userComments(currentUser().id).map((comment) => ({
            id: `comment-${comment.id}`,
            icon: "comment",
            text: `You commented on <strong>${esc(comment.post.title)}</strong>`,
            date: comment.date,
          })),
          ...userMessages(currentUser().id).map((message) => ({
            id: `message-${message.id}`,
            icon: "mail",
            text: "You sent a <strong>contact message</strong>",
            date: message.date,
          })),
        ]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 6);
    return activities;
  }
  function renderNotifications() {
    const items = notificationsData();
    const unread = items.filter(
      (item) => !state.readNotifications.has(item.id),
    );
    $("#notification-dot").hidden = unread.length === 0;
    $("#notification-popover").innerHTML =
      `<div class="popover-head"><h3>Recent activity</h3><button type="button" data-action="mark-notifications-read">Mark all read</button></div>${items.length ? items.map((item) => `<div class="notification-item">${icon(item.icon)}<div><p>${item.text}</p><time>${relativeTime(item.date)}</time></div></div>`).join("") : `<div class="notification-empty">You’re all caught up.</div>`}`;
  }
  function engagementChart() {
    const values = [32, 48, 41, 66, 58, 84, 76];
    const secondary = [24, 31, 36, 44, 47, 58, 63];
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const width = 640,
      height = 180,
      left = 24,
      right = 14,
      top = 12,
      bottom = 28;

    const x = (index) => left + index * ((width - left - right) / 6);
    const y = (value) => top + ((90 - value) / 90) * (height - top - bottom);
    const points = values
      .map((value, index) => `${x(index)},${y(value)}`)
      .join(" ");
    const points2 = secondary
      .map((value, index) => `${x(index)},${y(value)}`)
      .join(" ");
    const area = `${left},${height - bottom} ${points} ${width - right},${height - bottom}`;

    return `<svg class="line-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Seven day engagement trend, rising from 32 to 76 interactions"><defs><linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".2"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>${[0, 30, 60, 90].map((value) => `<line class="grid" x1="${left}" x2="${width - right}" y1="${y(value)}" y2="${y(value)}"/><text class="axis-text" x="0" y="${y(value) + 3}">${value}</text>`).join("")}<polygon class="area" points="${area}"/><polyline class="line-secondary" points="${points2}"/><polyline class="line-primary" points="${points}"/>${values.map((value, index) => `<circle class="point" cx="${x(index)}" cy="${y(value)}" r="3"/>`).join("")}${labels.map((label, index) => `<text class="axis-text" text-anchor="middle" x="${x(index)}" y="${height - 7}">${label}</text>`).join("")}</svg>`;
  }
  function metricCard(index, iconName, value, label, foot) {
    return `<article class="metric-card"><div class="metric-top">${icon(iconName)}<span class="metric-index">0${index}</span></div><strong class="metric-value">${esc(value)}</strong><span class="metric-label">${esc(label)}</span><span class="metric-foot">${icon("trend")}${esc(foot)}</span></article>`;
  }
  function renderAdminOverview() {
    const likes = state.db.posts.reduce(
      (sum, post) => sum + Number(post.likes || 0),
      0,
    );
    const published = state.db.posts.filter(
      (post) => post.status === "published",
    ).length;
    const totalContent = state.db.posts.length + state.db.projects.length;
    const postShare = totalContent
      ? Math.round((state.db.posts.length / totalContent) * 100)
      : 0;
    const latestPosts = [...state.db.posts]
      .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
      .slice(0, 4);
    return `${viewHeading("PORTFOLIO CONTROL ROOM", `Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}, ${currentUser().name.split(" ")[0]}.`, "Here’s what’s happening across your portfolio today.", `<button class="button" type="button" data-action="export">${icon("download")}Export data</button><button class="button button--primary" type="button" data-action="new-post">${icon("plus")}New article</button>`)}
      <div class="overview-grid"><div class="overview-main">
        <section class="metrics-grid" aria-label="Workspace metrics">
          ${metricCard(1, "article", state.db.posts.length, "Total articles", `${published} published`)}
          ${metricCard(2, "folder", state.db.projects.length, "Total projects", "Curated works")}
          ${metricCard(3, "mail", state.db.messages.length, "Contact messages", `${state.db.messages.filter((message) => !message.read).length} need review`)}
          ${metricCard(4, "heart", likes.toLocaleString(), "Total post likes", "Across all articles")}
          ${metricCard(5, "users", state.db.users.length, "Registered users", `${state.db.users.filter((user) => user.role === "user").length} members`)}
        </section>
        <div class="analytics-grid">
          <section class="panel"><div class="panel-head"><div><h2>Engagement pulse</h2><p>Article interactions over the last seven days</p></div><span class="status-badge">LIVE</span></div><div class="chart-wrap"><div class="chart-legend"><span><i></i>INTERACTIONS</span><span><i></i>REACH</span></div>${engagementChart()}</div></section>
          <section class="panel"><div class="panel-head"><div><h2>Content mix</h2><p>Published library</p></div></div><div class="distribution"><div class="donut" style="--post-share:${postShare}%"><div class="donut-center"><strong>${totalContent}</strong><small>TOTAL ITEMS</small></div></div><div class="distribution-legend"><div><i></i>Articles<strong>${state.db.posts.length}</strong></div><div><i></i>Projects<strong>${state.db.projects.length}</strong></div></div></div></section>
        </div>
        <section class="panel"><div class="panel-head"><div><h2>Latest articles</h2><p>Recently added to your knowledge base</p></div><button class="text-button" type="button" data-nav="posts">VIEW ALL${icon("arrow")}</button></div><div class="activity-list">${latestPosts.map((post) => `<button class="rail-list-item" type="button" data-action="view-post" data-id="${post.id}"><span class="activity-marker">${icon("article")}</span><span><strong>${esc(post.title)}</strong><small>${esc(post.category)} · ${post.likes} likes</small></span><small>${relativeTime(post.publishDate)}</small></button>`).join("")}</div></section>
      </div>
      <aside class="overview-rail" aria-label="Workspace shortcuts and activity">
        <section class="panel command-panel"><span class="mono-label">QUICK COMMAND</span><h2>Shape your next idea.</h2><p>Start a draft, add a new project, or catch up with your audience.</p><button class="button button--primary" type="button" data-action="new-project">${icon("plus")}Add a project</button></section>
        <section class="panel"><div class="panel-head"><h2>Recent activity</h2><span class="mono-label">LIVE FEED</span></div><div class="activity-list">${activityHTML(allActivities().slice(0, 5))}</div></section>
        <section class="panel"><div class="panel-head"><h2>Inbox snapshot</h2><button class="text-button" type="button" data-nav="messages">OPEN${icon("arrow")}</button></div><div class="rail-list">${[
          ...state.db.messages,
        ]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 3)
          .map(
            (message) =>
              `<button class="rail-list-item" type="button" data-action="view-message" data-id="${message.id}">${icon("mail")}<span><strong>${esc(message.name)}</strong><small>${esc(truncate(message.body, 40))}</small></span>${!message.read ? '<i class="status-dot"></i>' : ""}</button>`,
          )
          .join("")}</div></section>
      </aside></div>`;
  }
  function renderUserOverview() {
    const user = currentUser();
    const comments = userComments(user.id).sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    );
    const messages = userMessages(user.id).sort(
      (a, b) => new Date(b.date) - new Date(a.date),
    );
    const activities = [
      ...comments.map((item) => ({
        id: item.id,
        icon: "comment",
        text: `You commented on <strong>${esc(item.post.title)}</strong>`,
        date: item.date,
      })),
      ...messages.map((item) => ({
        id: item.id,
        icon: "mail",
        text: "You sent a <strong>contact message</strong>",
        date: item.date,
      })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date));
    const published = state.db.posts.filter(
      (post) => post.status === "published",
    );
    return `${viewHeading("MEMBER WORKSPACE", `Welcome back, ${user.name.split(" ")[0]}.`, "Your conversations, messages, and profile — all in one place.", `<button class="button button--primary" type="button" data-nav="profile">${icon("edit")}Edit profile</button>`)}
      <div class="overview-grid"><div class="overview-main">
        <section class="metrics-grid" aria-label="My workspace metrics">
          ${metricCard(1, "comment", comments.length, "My comments", "Across the journal")}
          ${metricCard(2, "mail", messages.length, "My messages", "Contact history")}
          ${metricCard(3, "article", published.length, "Articles to explore", "Published stories")}
          ${metricCard(4, "folder", state.db.projects.length, "Selected projects", "From the studio")}
          ${metricCard(5, "clock", Math.max(1, Math.ceil((Date.now() - new Date(user.joined)) / 86400000)), "Days as a member", `Joined ${formatDate(user.joined)}`)}
        </section>
        <div class="analytics-grid">
          <section class="panel"><div class="panel-head"><div><h2>Continue reading</h2><p>Fresh ideas from the portfolio journal</p></div><span class="mono-label">${published.length} STORIES</span></div><div class="activity-list">${published
            .slice(0, 4)
            .map(
              (post) =>
                `<button class="rail-list-item" type="button" data-action="view-post" data-id="${post.id}"><span class="activity-marker">${icon("article")}</span><span><strong>${esc(post.title)}</strong><small>${esc(post.category)} · ${post.likes} likes</small></span>${icon("chevron")}</button>`,
            )
            .join("")}</div></section>
          <section class="panel"><div class="panel-head"><div><h2>My participation</h2><p>A small snapshot of your activity</p></div></div><div class="distribution"><div class="donut" style="--post-share:${comments.length + messages.length ? Math.round((comments.length / (comments.length + messages.length)) * 100) : 0}%"><div class="donut-center"><strong>${comments.length + messages.length}</strong><small>TOTAL ACTIONS</small></div></div><div class="distribution-legend"><div><i></i>Comments<strong>${comments.length}</strong></div><div><i></i>Messages<strong>${messages.length}</strong></div></div></div></section>
        </div>
        <section class="panel"><div class="panel-head"><div><h2>My recent activity</h2><p>Your latest contributions</p></div></div><div class="activity-list">${activityHTML(activities.slice(0, 5))}</div></section>
      </div>
      <aside class="overview-rail" aria-label="Member shortcuts">
        <section class="panel command-panel"><span class="mono-label">YOUR VOICE MATTERS</span><h2>Keep the conversation going.</h2><p>Revisit your comments or send a new note to the studio.</p><button class="button button--primary" type="button" data-action="new-message">${icon("mail")}New message</button></section>
        <section class="panel"><div class="panel-head"><h2>Latest comments</h2><button class="text-button" type="button" data-nav="comments">VIEW ALL${icon("arrow")}</button></div><div class="rail-list">${
          comments
            .slice(0, 4)
            .map(
              (comment) =>
                `<button class="rail-list-item" type="button" data-action="view-post" data-id="${comment.post.id}">${icon("comment")}<span><strong>${esc(truncate(comment.body, 34))}</strong><small>${esc(comment.post.title)}</small></span></button>`,
            )
            .join("") ||
          '<div class="notification-empty">No comments yet.</div>'
        }</div></section>
        <section class="panel"><div class="panel-head"><h2>Explore projects</h2><span class="mono-label">SELECTED WORK</span></div><div class="rail-list">${state.db.projects
          .slice(0, 3)
          .map(
            (project) =>
              `<button class="rail-list-item" type="button" data-action="view-project" data-id="${project.id}">${icon("folder")}<span><strong>${esc(project.title)}</strong><small>${esc(project.techStack.join(" · "))}</small></span>${icon("chevron")}</button>`,
          )
          .join("")}</div></section>
      </aside></div>`;
  }

  function filteredPosts() {
    const query = state.filters.posts.toLowerCase();
    return [...state.db.posts]
      .filter((post) => {
        const matchesQuery = `${post.title} ${post.category} ${post.content}`
          .toLowerCase()
          .includes(query);
        const matchesStatus =
          state.filters.postStatus === "all" ||
          post.status === state.filters.postStatus;
        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
  }
  function postMobileCard(post) {
    return `<article class="record-card"><div class="record-card-top"><div class="content-cell"><span class="thumbnail"><img src="${esc(safeUrl(post.image))}" alt=""></span><span><strong>${esc(post.title)}</strong><small>${esc(truncate(post.content, 65))}</small></span></div>${rowActions("post", post.id, { edit: true, delete: true })}</div><div class="record-card-meta"><span class="category-badge">${esc(post.category)}</span><span class="status-badge ${post.status === "draft" ? "status-badge--draft" : ""}">${esc(post.status)}</span><span>${formatDate(post.publishDate)}</span><span class="stat-inline">${icon("heart")}${post.likes}</span><span class="stat-inline">${icon("comment")}${post.comments.length}</span></div></article>`;
  }
  function renderPosts() {
    const posts = filteredPosts();
    const categories = [
      ...new Set(state.db.posts.map((post) => post.category)),
    ];
    return `${viewHeading("CONTENT LIBRARY", "Articles", "Create, refine, and publish the ideas that define your portfolio.", `<button class="button button--primary" type="button" data-action="new-post">${icon("plus")}New article</button>`)}
      <div class="toolbar"><div class="toolbar-search">${icon("search")}<input class="input" type="search" value="${esc(state.filters.posts)}" data-filter="posts" placeholder="Search articles…" aria-label="Search articles"></div><div class="filter-group"><select data-filter="postStatus" aria-label="Filter articles by status"><option value="all" ${state.filters.postStatus === "all" ? "selected" : ""}>All statuses</option><option value="published" ${state.filters.postStatus === "published" ? "selected" : ""}>Published</option><option value="draft" ${state.filters.postStatus === "draft" ? "selected" : ""}>Drafts</option></select><span class="result-count">${posts.length} / ${state.db.posts.length} ITEMS · ${categories.length} TOPICS</span></div></div>
      ${posts.length ? `<section class="panel table-panel desktop-table"><table class="data-table"><thead><tr><th class="col-title">Article</th><th>Category</th><th>Status</th><th class="col-date">Publish date</th><th>Engagement</th><th class="col-actions">Actions</th></tr></thead><tbody>${posts.map((post) => `<tr><td><div class="content-cell"><span class="thumbnail"><img src="${esc(safeUrl(post.image))}" alt=""></span><span><strong title="${esc(post.title)}">${esc(post.title)}</strong><small>${esc(truncate(post.content, 60))}</small></span></div></td><td><span class="category-badge">${esc(post.category)}</span></td><td><span class="status-badge ${post.status === "draft" ? "status-badge--draft" : ""}">${esc(post.status)}</span></td><td>${formatDate(post.publishDate)}</td><td><span class="stat-inline">${icon("heart")}${post.likes}</span><span class="stat-inline">${icon("comment")}${post.comments.length}</span></td><td class="col-actions">${rowActions("post", post.id, { edit: true, delete: true })}</td></tr>`).join("")}</tbody></table></section><div class="mobile-records">${posts.map(postMobileCard).join("")}</div>` : emptyState("article", "No articles found", "Try another search or start a new article.", `<button class="button button--primary" type="button" data-action="new-post">${icon("plus")}New article</button>`)}`;
  }
  function filteredProjects() {
    const query = state.filters.projects.toLowerCase();
    return [...state.db.projects]
      .filter((project) =>
        `${project.title} ${project.description} ${project.techStack.join(" ")}`
          .toLowerCase()
          .includes(query),
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  function renderProjects() {
    const projects = filteredProjects();
    return `${viewHeading("SELECTED WORK", "Projects", "Curate case studies, capabilities, and links to your live work.", `<button class="button button--primary" type="button" data-action="new-project">${icon("plus")}New project</button>`)}
      <div class="toolbar"><div class="toolbar-search">${icon("search")}<input class="input" type="search" value="${esc(state.filters.projects)}" data-filter="projects" placeholder="Search projects or technology…" aria-label="Search projects"></div><span class="result-count">${projects.length} / ${state.db.projects.length} PROJECTS</span></div>
      ${
        projects.length
          ? `<div class="card-grid">${projects
              .map(
                (project) =>
                  `<article class="content-card"><button class="content-card-image" type="button" data-action="view-project" data-id="${project.id}" aria-label="View ${esc(project.title)}"><img src="${esc(safeUrl(project.image))}" alt="Abstract cover for ${esc(project.title)}"></button><div class="content-card-body"><div class="tag-list">${project.techStack
                    .slice(0, 3)
                    .map((tag) => `<span class="tag">${esc(tag)}</span>`)
                    .join(
                      "",
                    )}</div><h3>${esc(project.title)}</h3><p>${esc(project.description)}</p><div class="card-meta"><time>${formatDate(project.createdAt)}</time>${rowActions("project", project.id, { edit: true, delete: true })}</div></div></article>`,
              )
              .join("")}</div>`
          : emptyState(
              "folder",
              "No projects found",
              "Try another search or add your next case study.",
              `<button class="button button--primary" type="button" data-action="new-project">${icon("plus")}New project</button>`,
            )
      }`;
  }
  function filteredMessages(admin) {
    const query = state.filters.messages.toLowerCase();
    const source = admin ? state.db.messages : userMessages(currentUser().id);
    return [...source]
      .filter((message) => {
        const matchesQuery = `${message.name} ${message.email} ${message.body}`
          .toLowerCase()
          .includes(query);
        const matchesStatus =
          !admin ||
          state.filters.messageStatus === "all" ||
          (state.filters.messageStatus === "unread"
            ? !message.read
            : message.read);
        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  function messageMobileCard(message, admin) {
    return `<article class="record-card ${admin && !message.read ? "unread-row" : ""}"><div class="record-card-top"><div class="user-cell">${avatarHTML(message.userId ? findUser(message.userId) : message, "small")}<span><strong>${esc(message.name)}</strong><small>${esc(message.email)}</small></span></div>${rowActions("message", message.id, { delete: admin })}</div><p class="record-card-message">${esc(truncate(message.body, 150))}</p><div class="record-card-meta"><time>${formatDateTime(message.date)}</time>${admin && !message.read ? '<span class="category-badge">UNREAD</span>' : ""}</div></article>`;
  }
  function renderAdminMessages() {
    const messages = filteredMessages(true);
    return `${viewHeading("AUDIENCE INBOX", "Contact messages", "Read and manage every note sent through your portfolio.", `<span class="status-badge">${state.db.messages.filter((message) => !message.read).length} UNREAD</span>`)}
      <div class="toolbar"><div class="toolbar-search">${icon("search")}<input class="input" type="search" value="${esc(state.filters.messages)}" data-filter="messages" placeholder="Search sender or message…" aria-label="Search messages"></div><div class="filter-group"><select data-filter="messageStatus" aria-label="Filter messages by status"><option value="all" ${state.filters.messageStatus === "all" ? "selected" : ""}>All messages</option><option value="unread" ${state.filters.messageStatus === "unread" ? "selected" : ""}>Unread</option><option value="read" ${state.filters.messageStatus === "read" ? "selected" : ""}>Read</option></select><span class="result-count">${messages.length} MESSAGES</span></div></div>
      ${messages.length ? `<section class="panel table-panel desktop-table"><table class="data-table"><thead><tr><th class="col-title">Sender</th><th style="width:34%">Message</th><th class="col-date">Received</th><th>Status</th><th class="col-actions">Actions</th></tr></thead><tbody>${messages.map((message) => `<tr class="${!message.read ? "unread-row" : ""}"><td><div class="user-cell">${avatarHTML(message.userId ? findUser(message.userId) : message, "small")}<span><strong>${esc(message.name)}</strong><small>${esc(message.email)}</small></span></div></td><td><div class="message-preview">${esc(truncate(message.body, 100))}</div></td><td>${formatDateTime(message.date)}</td><td><span class="status-badge ${message.read ? "status-badge--draft" : ""}">${message.read ? "READ" : "NEW"}</span></td><td class="col-actions">${rowActions("message", message.id, { delete: true })}</td></tr>`).join("")}</tbody></table></section><div class="mobile-records">${messages.map((message) => messageMobileCard(message, true)).join("")}</div>` : emptyState("mail", "Inbox zero", "No messages match this view. New contact notes will appear here.")}`;
  }
})();
