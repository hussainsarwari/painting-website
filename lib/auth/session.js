const COOKIE_NAME = "hp_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const encoder = new TextEncoder();

function bytesToBase64Url(bytes) {
  let binary = "";
  const array = new Uint8Array(bytes);
  for (let i = 0; i < array.length; i += 1) {
    binary += String.fromCharCode(array[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(value) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function stringToBase64Url(value) {
  return bytesToBase64Url(encoder.encode(value));
}

function base64UrlToString(value) {
  const bytes = base64UrlToBytes(value);
  return new TextDecoder().decode(bytes);
}

async function hmacSign(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return bytesToBase64Url(signature);
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

export function getCookieName() {
  return COOKIE_NAME;
}

export function getSessionSecret() {
  return process.env.SESSION_SECRET || "";
}

export function isAdminAuthConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
      getSessionSecret() &&
      (process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD_HASH)
  );
}

export async function createSessionToken(email) {
  const payload = stringToBase64Url(
    JSON.stringify({
      email,
      exp: Date.now() + MAX_AGE_SECONDS * 1000,
    })
  );
  const signature = await hmacSign(getSessionSecret(), payload);
  return `${payload}.${signature}`;
}

export async function verifySessionToken(token) {
  if (!token || !getSessionSecret()) return null;
  const [payload, signature] = String(token).split(".");
  if (!payload || !signature) return null;
  const expected = await hmacSign(getSessionSecret(), payload);
  if (!timingSafeEqual(signature, expected)) return null;
  try {
    const data = JSON.parse(base64UrlToString(payload));
    if (!data?.email || !data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

async function sha256Hex(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyAdminCredentials(email, password) {
  const expectedEmail = process.env.ADMIN_EMAIL || "";
  if (!email || !password || !timingSafeEqual(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase())) {
    return false;
  }

  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) {
    const incoming = await sha256Hex(password);
    return timingSafeEqual(incoming.toLowerCase(), hash.trim().toLowerCase());
  }

  const plain = process.env.ADMIN_PASSWORD || "";
  return timingSafeEqual(password, plain);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  };
}
