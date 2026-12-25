interface PeacockDividerProps {
  tone?: "gold" | "light";
  className?: string;
}

export function PeacockDivider({ tone = "gold", className = "" }: PeacockDividerProps) {
  const lineColor = tone === "light" ? "bg-[#E5C98B]/40" : "bg-[#C5A059]/45";
  const strokeColor = tone === "light" ? "#E5C98B" : "#C5A059";

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
        <path
          d="M13 1C9.5 3.5 9.5 10.5 13 13C16.5 10.5 16.5 3.5 13 1Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="13" cy="7" r="2" fill={strokeColor} />
        <path d="M1 7H7.5M18.5 7H25" stroke={strokeColor} strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}
