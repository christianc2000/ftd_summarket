export const STORAGE_ACCESS = 'summarket.accessToken';
export const STORAGE_REFRESH = 'summarket.refreshToken';

export function readStoredToken(key) {
  const value = localStorage.getItem(key);
  return value && value.trim() ? value : null;
}

export function hasStoredAccessToken() {
  return Boolean(readStoredToken(STORAGE_ACCESS));
}

export function hasStoredRefreshToken() {
  return Boolean(readStoredToken(STORAGE_REFRESH));
}

export function hasAnyStoredToken() {
  return hasStoredAccessToken() || hasStoredRefreshToken();
}
