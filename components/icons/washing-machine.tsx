export default function WashingMachineIcon({ className }: { className?: string }) {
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
      <rect x="3" y="2" width="18" height="20" rx="2" ry="2" />
      <circle cx="12" cy="13" r="5" />
      <circle cx="12" cy="13" r="3" />
      <circle cx="7" cy="6" r="1" />
      <circle cx="17" cy="6" r="1" />
    </svg>
  )
}
