import { useEffect, useState } from "react";
import type { SareeColorVariant } from "../types/saree";
import { getCachedRecoloredUrl, recolorSareeImage } from "../utils/recolorImage";

interface SareeImageProps {
  baseImageSrc: string;
  color: SareeColorVariant;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function SareeImage({
  baseImageSrc,
  color,
  alt,
  className = "",
  loading = "lazy",
}: SareeImageProps) {
  // Primary path: every color swatch maps directly to its own unique static image file
  const directSrc = color.imageSrc;
  const usesRecolor = !directSrc && Boolean(color.recolor && !color.recolor.isOriginal);

  const initialSrc = directSrc
    ? directSrc
    : usesRecolor && color.recolor
    ? getCachedRecoloredUrl(baseImageSrc, color.id, color.recolor) ?? baseImageSrc
    : baseImageSrc;

  const [displaySrc, setDisplaySrc] = useState<string>(initialSrc);
  const [isProcessing, setIsProcessing] = useState<boolean>(
    usesRecolor &&
      Boolean(color.recolor && !getCachedRecoloredUrl(baseImageSrc, color.id, color.recolor))
  );
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    setHasError(false);

    if (color.imageSrc) {
      setDisplaySrc(color.imageSrc);
      setIsProcessing(false);
      return;
    }

    if (!color.recolor || color.recolor.isOriginal) {
      setDisplaySrc(baseImageSrc);
      setIsProcessing(false);
      return;
    }

    const cached = getCachedRecoloredUrl(baseImageSrc, color.id, color.recolor);
    if (cached) {
      setDisplaySrc(cached);
      setIsProcessing(false);
      return;
    }

    setIsProcessing(true);
    recolorSareeImage(baseImageSrc, color.id, color.recolor)
      .then((url) => {
        if (!active) return;
        setDisplaySrc(url);
        setIsProcessing(false);
      })
      .catch(() => {
        if (!active) return;
        setDisplaySrc(baseImageSrc);
        setIsProcessing(false);
      });

    return () => {
      active = false;
    };
  }, [baseImageSrc, color.id, color.imageSrc, color.recolor]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 text-center ${className}`}
        style={{
          background: `linear-gradient(155deg, ${color.swatchHex}22 0%, #003F4618 100%)`,
        }}
      >
        <div
          className="h-10 w-10 rounded-full border border-[#C5A059] mb-2"
          style={{ backgroundColor: color.swatchHex }}
        />
        <span className="font-serif-luxury text-sm text-[#003F46]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={displaySrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`luxury-transition ${isProcessing ? "opacity-90" : "opacity-100"} ${className}`}
    />
  );
}
