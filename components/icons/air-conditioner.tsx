export default function AirConditionerIcon({ className }: { className?: string }) {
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
      <rect x="2" y="6" width="20" height="8" rx="1" />
      <path d="M6 15v2" />
      <path d="M10 15v2" />
      <path d="M14 15v2" />
      <path d="M18 15v2" />
      <path d="M7 19l-1 2" />
      <path d="M17 19l1 2" />
    </svg>
  )
}
