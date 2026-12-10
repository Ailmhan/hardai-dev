export function BrandMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="brand-mark"
    >
      <rect x="1" y="5" width="8" height="10" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11" y="5" width="8" height="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 8h2M9 12h2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 5V3.5M7 5V3.5M4 15v1.5M7 15v1.5M13 5V3.5M16 5V3.5M13 15v1.5M16 15v1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
