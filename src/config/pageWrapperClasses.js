const PAGE_WRAPPER_CLASSES = {
  '/dashboards/dashboard_1': 'gray-bg dashbard-1',
  '/dashboards/dashboard_2': 'gray-bg',
  '/dashboards/dashboard_3': 'gray-bg',
  '/dashboards/dashboard_4_1': 'gray-bg',
  '/dashboards/dashboard_5': 'gray-bg',
};

export function getPageWrapperClass(pathname) {
  return PAGE_WRAPPER_CLASSES[pathname] ?? 'gray-bg';
}
