const icons = {
  handyman: (
    <path
      fill="currentColor"
      d="M9 2 7.5 5H4l1.8 2.4L4.2 11l3.3-.6L9 14l1.5-3.6 3.3.6-1.6-3.6L14 5h-3.5L9 2Zm8 8v2h-2v2h2v2h2v-2h2v-2h-2v-2h-2Zm-9 7.5V22h2v-2.2c1.7.4 3.4.7 5 .7 1.6 0 3.3-.3 5-.7V22h2v-4.7c-2.2.7-4.6 1.2-7 1.2s-4.8-.5-7-1.2Z"
    />
  ),
  carpentry: (
    <path
      fill="currentColor"
      d="M3 21 14.5 9.5l2 2L5 23 3 21Zm13.7-12.3 1.8-1.8 2.1 2.1-1.8 1.8-2.1-2.1ZM15 6.2 16.8 4.4c.8-.8 2-.8 2.8 0l.9.9-2.8 2.8L15 6.2Z"
    />
  ),
  drywall: (
    <path
      fill="currentColor"
      d="M3 5h18v14H3V5Zm2 2v10h14V7H5Zm2 2h4v2H7V9Zm6 0h4v2h-4V9ZM7 13h10v2H7v-2Z"
    />
  ),
  painting: (
    <path
      fill="currentColor"
      d="M7 3h7a3 3 0 0 1 3 3v2h2.5A2.5 2.5 0 0 1 22 10.5 4.5 4.5 0 0 1 17.5 15H16v6h-2v-8H7V3Zm2 2v6h5V6a1 1 0 0 0-1-1H9Z"
    />
  ),
  plumbing: (
    <path
      fill="currentColor"
      d="M7 2h4v3H9v3.2A5 5 0 0 1 13 13v2h2v-1.2A5 5 0 0 1 20 9h2v6h-2v-1h-2v5h-2v2H8v-2H6v-5H4v1H2V9h2a5 5 0 0 1 5 4.8V9H7V2Z"
    />
  ),
  exteriors: (
    <path
      fill="currentColor"
      d="M12 3 2 12h3v9h6v-6h2v6h6v-9h3L12 3Zm0 3.4 6 5.4V19h-2v-6H8v6H6v-7.2l6-5.4Z"
    />
  ),
  renovation: (
    <path
      fill="currentColor"
      d="M4 21V9l8-6 8 6v12h-6v-7H10v7H4Zm8-16.3L6 9.3V19h2v-7h8v7h2V9.3l-6-4.6Z"
    />
  ),
  tile: (
    <path
      fill="currentColor"
      d="M3 3h8v8H3V3Zm10 0h8v8h-8V3ZM3 13h8v8H3v-8Zm10 0h8v8h-8v-8Zm2 2v4h4v-4h-4Z"
    />
  ),
};

export default function ServiceIcon({ name, className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {icons[name] || icons.handyman}
    </svg>
  );
}
