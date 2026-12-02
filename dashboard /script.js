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
})();
