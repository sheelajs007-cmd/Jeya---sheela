export function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path d="M9.5 9.2c.2-.3.5-.3.8-.2l1 .4c.2.1.3.4.2.7l-.4.8c.4.8 1.2 1.5 2 1.9l.8-.4c.3-.1.6 0 .7.2l.4 1c.1.3.1.6-.2.8-.6.4-1.4.6-2.1.3-2-.7-3.6-2.3-4.3-4.3-.3-.7-.1-1.5.3-2.1l.8-.1Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
