const TOKEN_KEY = "AuthToken";

/** Reads the stored auth token. Returns null during server rendering. */
export function getAuthToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const stored = window.localStorage.getItem(TOKEN_KEY);
  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return stored;
  }
}

export function setAuthToken(token: string): void {
  window.localStorage.setItem(TOKEN_KEY, JSON.stringify(token));
}

export function clearAuthToken(): void {
  window.localStorage.removeItem(TOKEN_KEY);
}
