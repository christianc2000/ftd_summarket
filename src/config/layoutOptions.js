const TOPBAR_WHITE_PATHS = new Set([
  '/dashboards/dashboard_2',
  '/dashboards/dashboard_3',
  '/dashboards/dashboard_4_1',
  '/dashboards/dashboard_5',
]);

const SMALL_CHAT_PATHS = new Set([
  '/dashboards/dashboard_1',
  '/miscellaneous/chat_view',
]);

export function getTopbarWhiteBg(pathname) {
  return TOPBAR_WHITE_PATHS.has(pathname);
}

export function getShowSmallChat(pathname) {
  return SMALL_CHAT_PATHS.has(pathname);
}
