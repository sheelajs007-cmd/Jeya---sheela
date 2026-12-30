import { Link } from "react-router-dom";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ variant = "light", size = "md" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-[#E5C98B]" : "text-[#003F46]";

  const logoSizeClass =
    size === "sm"
      ? "w-9 h-9"
      : size === "lg"
      ? "w-14 h-14"
      : "w-9 h-9 sm:w-12 sm:h-12";
  const ringClass =
    variant === "light"
      ? "ring-2 ring-[#E5C98B]/80 shadow-[0_0_14px_rgba(229,201,139,0.28)]"
      : "ring-2 ring-[#C5A059] shadow-sm";
  const titleClass =
    size === "sm"
      ? "text-sm sm:text-lg tracking-[0.08em] sm:tracking-[0.12em]"
      : size === "lg"
      ? "text-xl sm:text-3xl tracking-[0.12em] sm:tracking-[0.15em]"
      : "text-[12.5px] sm:text-xl tracking-[0.04em] sm:tracking-[0.13em]";

  return (
    <Link
      to="/home"
      aria-label="JS PEACOCK SAREE'S Home"
      className="inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full group focus-visible:outline-[#C5A059]"
    >
      {/* Official JS Peacock Logo (unaltered original image) */}
      <span
        className={`relative rounded-full overflow-hidden shrink-0 bg-black aspect-square ${logoSizeClass} ${ringClass} transition-transform duration-300 group-hover:scale-105`}
      >
        <img
          src="/images/brand/js-peacock-logo.jpg"
          alt="JS Peacock official logo"
          className="w-full h-full object-cover object-center block"
        />
      </span>

      <span className={`font-serif-luxury font-semibold uppercase leading-none truncate ${titleClass} ${textColor}`}>
        JS PEACOCK SAREE&apos;S
      </span>
    </Link>
  );
}
