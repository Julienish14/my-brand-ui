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
})();
