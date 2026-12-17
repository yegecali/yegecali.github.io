export default function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path className="brand-mark-arch" d="M58 116a70 70 0 0 1 140 0" />
      <path className="brand-mark-structure" d="m62 164 36-40 29 31 35-43 33 52" />
      <path className="brand-mark-structure" d="m82 188-19 19 19 19M174 188l19 19-19 19" />
      <path className="brand-mark-accent" d="m142 184-28 50" />
    </svg>
  )
}
