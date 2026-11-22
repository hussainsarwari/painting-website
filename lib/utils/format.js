export function formatDateTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("en-CA", {
    timeZone: "America/Toronto",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatStatus(value) {
  return String(value || "").replace(/-/g, " ");
}
