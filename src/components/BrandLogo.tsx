import { Link } from "react-router-dom";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export function BrandLogo({
  variant = "light",
  size = "md",
  showSubtitle = false,
}: BrandLogoProps) {
  const textColor =
    variant === "light"
      ? "bg-gradient-to-b from-[#FFF5D4] via-[#EBD08C] to-[#C79238] bg-clip-text text-transparent"
      : "text-[#003F46]";

  const logoSizeClass =
    size === "sm"
      ? "w-9 h-9"
      : size === "lg"
      ? "w-14 h-14"
      : "w-9 h-9 sm:w-12 sm:h-12";

  const ringClass =
    variant === "light"
      ? "p-[2px] bg-gradient-to-br from-[#FFF0BA] via-[#C9973B] to-[#9B6C1F] shadow-[0_0_16px_rgba(232,188,92,0.36)]"
      : "p-[2px] bg-gradient-to-br from-[#E5C98B] to-[#A67626] shadow-sm";

  const titleClass =
    size === "sm"
      ? "text-sm sm:text-base tracking-[0.08em]"
      : size === "lg"
      ? "text-xl sm:text-3xl tracking-[0.12em]"
      : "text-[12.5px] sm:text-xl tracking-[0.04em] sm:tracking-[0.09em]";

  return (
    <Link
      to="/home"
      aria-label="JS PEACOCK SAREE'S Home"
      className="inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full group focus-visible:outline-[#C5A059]"
    >
      {/* Official JS Peacock circular logo (unaltered original image) */}
      <span
        className={`relative rounded-full shrink-0 aspect-square ${logoSizeClass} ${ringClass} transition-transform duration-300 group-hover:scale-105`}
      >
        <span className="block w-full h-full rounded-full overflow-hidden bg-black">
          <img
            src="/images/brand/js-peacock-logo.jpg"
            alt="JS Peacock official logo"
            className="w-full h-full object-cover object-center block"
          />
        </span>
      </span>

      <span className="flex flex-col min-w-0 leading-tight">
        <span
          className={`font-serif-luxury font-bold uppercase leading-none truncate ${titleClass} ${textColor}`}
        >
          JS PEACOCK SAREE&apos;S
        </span>
        {showSubtitle && (
          <span className="hidden sm:block mt-1 text-[9.5px] font-semibold tracking-[0.22em] uppercase text-[#F4DBA5]/80 truncate">
            Luxury Silk &amp; Handloom Boutique
          </span>
        )}
      </span>
    </Link>
  );
}
