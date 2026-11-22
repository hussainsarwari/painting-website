export function isNonEmptyString(value, max = 500) {
  return typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
}

export function isEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) && value.length <= 190;
}

export function isPhone(value) {
  return typeof value === "string" && value.replace(/\D/g, "").length >= 10 && value.length <= 40;
}

export function jsonError(message, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}

export function jsonOk(extra = {}) {
  return Response.json({ ok: true, ...extra }, { status: 200 });
}
