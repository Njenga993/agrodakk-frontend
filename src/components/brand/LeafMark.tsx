// Simplified version of the Agrodakk logo mark: two leaves over a sweeping stem.
export default function LeafMark({
  className = "",
  leafColor = "currentColor",
  stemColor = "currentColor",
}: {
  className?: string;
  leafColor?: string;
  stemColor?: string;
}) {
  return (
    <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
      <path d="M30 31C17 31 8 22 4 8c13 0 24 7 26 23z" fill={leafColor} />
      <path d="M34 31c13 0 22-9 26-23-13 0-24 7-26 23z" fill={leafColor} />
      <path d="M1 33c17-1 32 5 43 18" fill="none" stroke={stemColor} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
