import { Link } from "react-router-dom";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ variant = "light", size = "md" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-[#E5C98B]" : "text-[#003F46]";
  const emblemStroke = variant === "light" ? "#E5C98B" : "#C5A059";
  const eyeFill = variant === "light" ? "#C5A059" : "#005F60";

  const iconSize = size === "sm" ? 28 : size === "lg" ? 42 : 34;
  const titleClass =
    size === "sm"
      ? "text-lg tracking-[0.14em]"
      : size === "lg"
      ? "text-2xl sm:text-3xl tracking-[0.16em]"
      : "text-lg sm:text-xl tracking-[0.14em]";

  return (
    <Link
      to="/home"
      aria-label="JS PEACOCK SAREE'S Home"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-[#C5A059]"
    >
      {/* Bespoke peacock feather emblem */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="20" stroke={emblemStroke} strokeWidth="1" strokeOpacity="0.65" />
        <path
          d="M22 36C22 25 22 15 22 9"
          stroke={emblemStroke}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M22 9C15.5 11 12.5 17 14 22.5C15.2 27 19.2 30 22 31C24.8 30 28.8 27 30 22.5C31.5 17 28.5 11 22 9Z"
          stroke={emblemStroke}
          strokeWidth="1.35"
          fill="none"
        />
        <path
          d="M22 13.5C18.5 14.8 17 18.2 17.8 21.3C18.6 24.1 20.6 25.5 22 26C23.4 25.5 25.4 24.1 26.2 21.3C27 18.2 25.5 14.8 22 13.5Z"
          fill={eyeFill}
          fillOpacity="0.28"
          stroke={emblemStroke}
          strokeWidth="1.1"
        />
        <ellipse cx="22" cy="19.5" rx="2.7" ry="3.4" fill={emblemStroke} />
        <circle cx="22" cy="19.2" r="1.25" fill={variant === "light" ? "#003F46" : "#FFFDF7"} />
        <path d="M16 14L11.5 12M28 14L32.5 12M14.5 20L10 19.5M29.5 20L34 19.5" stroke={emblemStroke} strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
      </svg>

      <span className={`font-serif-luxury font-semibold uppercase leading-none ${titleClass} ${textColor}`}>
        JS PEACOCK SAREE&apos;S
      </span>
    </Link>
  );
}
