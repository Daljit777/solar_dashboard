export default function RefrigeratorIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="9" y1="9" x2="9" y2="10" />
      <line x1="9" y1="15" x2="9" y2="16" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  )
}
