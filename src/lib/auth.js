const TOKEN_KEY = "cpsync_jwt";

let _token = null;

function decodeJwtPayload(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    // Convert Base64URL to standard Base64 with proper padding and UTF-8 decoding.
    let base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4 !== 0) {
      base64 += "=";
    }
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function saveToken(token) {
  _token = token;
  if (token) {
    sessionStorage.setItem(TOKEN_KEY, token);
  } else {
    sessionStorage.removeItem(TOKEN_KEY);
  }
}

export function getToken() {
  return _token || sessionStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  _token = null;
  sessionStorage.removeItem(TOKEN_KEY);
}

export function isLoggedIn() {
  const payload = decodeJwtPayload(getToken());
  return Boolean(payload && typeof payload.exp === "number" && payload.exp * 1000 > Date.now());
}

export function getLoginUrl() {
  const url = import.meta.env.VITE_AUTH_URL;
  if (!url) {
    throw new Error("VITE_AUTH_URL is not configured.");
  }
  return url;
}

export function getUserEmail() {
  const payload = decodeJwtPayload(getToken());
  return payload?.email || null;
}

/**
 * UI-only check for admin navigation; backend enforces admin email authorization.
 */
export function isAdmin() {
  const payload = decodeJwtPayload(getToken());
  return payload?.role === "ADMIN";
}