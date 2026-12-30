import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, X } from "lucide-react";
import type { SareeProduct } from "../types/saree";
import { useStore } from "../context/StoreContext";
import { buildWhatsAppUrl, createSingleSareeMessage, formatINR } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

type ViewAngle = "front" | "pallu" | "blouse";

interface QuickViewModalProps {
  product: SareeProduct;
  initialColorIndex: number;
  onClose: () => void;
}

const DEFAULT_VIEW_TABS: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Body",
    style: { objectPosition: "50% 48%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "80% 38%", transform: "scale(1.65)", transformOrigin: "80% 38%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "44% 46%", transform: "scale(1.9)", transformOrigin: "44% 46%" },
  },
];

const VIEW_TABS_CLASSIC: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 45%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "78% 22%", transform: "scale(1.65)", transformOrigin: "78% 22%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "42% 62%", transform: "scale(1.75)", transformOrigin: "42% 62%" },
  },
];

const VIEW_TABS_BRIDAL: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Back/Pallu",
    style: { objectPosition: "74% 18%", transform: "scale(1.75)", transformOrigin: "74% 18%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "44% 34%", transform: "scale(2.05)", transformOrigin: "44% 34%" },
  },
];

const VIEW_TABS_KATAN: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "88% 58%", transform: "scale(1.85)", transformOrigin: "88% 58%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "54% 34%", transform: "scale(1.9)", transformOrigin: "54% 34%" },
  },
];

const VIEW_TABS_KANCHIPURAM_SOFT: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "42% 66%", transform: "scale(1.65)", transformOrigin: "42% 66%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "66% 24%", transform: "scale(1.9)", transformOrigin: "66% 24%" },
  },
];

const VIEW_TABS_PARTY_FOIL: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "78% 18%", transform: "scale(1.75)", transformOrigin: "78% 18%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "45% 47%", transform: "scale(2.05)", transformOrigin: "45% 47%" },
  },
];

const VIEW_TABS_VAIRA_OOSI: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "46% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "62% 72%", transform: "scale(1.9)", transformOrigin: "62% 72%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "36% 28%", transform: "scale(1.85)", transformOrigin: "36% 28%" },
  },
];

const VIEW_TABS_GLOSSY_PEACOCK: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "50% 82%", transform: "scale(1.65)", transformOrigin: "50% 82%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "48% 42%", transform: "scale(1.85)", transformOrigin: "48% 42%" },
  },
];

const VIEW_TABS_BUTTERFLY: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "45% 80%", transform: "scale(1.75)", transformOrigin: "45% 80%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "48% 36%", transform: "scale(1.9)", transformOrigin: "48% 36%" },
  },
];

const VIEW_TABS_FLORAL_TASSEL: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu",
    style: { objectPosition: "22% 52%", transform: "scale(1.75)", transformOrigin: "22% 52%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "56% 42%", transform: "scale(1.65)", transformOrigin: "56% 42%" },
  },
];

const VIEW_TABS_GEORGETTE: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Body",
    style: { objectPosition: "50% 45%" },
  },
  {
    id: "pallu",
    label: "Border/Zari",
    style: { objectPosition: "62% 84%", transform: "scale(1.85)", transformOrigin: "62% 84%" },
  },
  {
    id: "blouse",
    label: "Checks Detail",
    style: { objectPosition: "44% 52%", transform: "scale(1.9)", transformOrigin: "44% 52%" },
  },
];

const VIEW_TABS_GEORGETTE_PASTEL: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu/Border",
    style: { objectPosition: "66% 74%", transform: "scale(1.7)", transformOrigin: "66% 74%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "28% 43%", transform: "scale(2.05)", transformOrigin: "28% 43%" },
  },
];

const VIEW_TABS_GEORGETTE_BOTTLE: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu/Border",
    style: { objectPosition: "52% 84%", transform: "scale(1.75)", transformOrigin: "52% 84%" },
  },
  {
    id: "blouse",
    label: "Blouse & Belt",
    style: { objectPosition: "70% 42%", transform: "scale(1.95)", transformOrigin: "70% 42%" },
  },
];

const VIEW_TABS_CREPE_DAILY: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 48%" },
  },
  {
    id: "pallu",
    label: "Border Detail",
    style: { objectPosition: "30% 76%", transform: "scale(1.8)", transformOrigin: "30% 76%" },
  },
  {
    id: "blouse",
    label: "Fabric Close-Up",
    style: { objectPosition: "54% 40%", transform: "scale(1.9)", transformOrigin: "54% 40%" },
  },
];

const VIEW_TABS_CREPE_OFFER: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Border Detail",
    style: { objectPosition: "38% 72%", transform: "scale(1.75)", transformOrigin: "38% 72%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "72% 46%", transform: "scale(1.7)", transformOrigin: "72% 46%" },
  },
];

const VIEW_TABS_PAISLEY_PORTRAIT: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Drape",
    style: { objectPosition: "50% 25%" },
  },
  {
    id: "pallu",
    label: "Pallu/Border",
    style: { objectPosition: "46% 80%", transform: "scale(1.65)", transformOrigin: "46% 80%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "52% 40%", transform: "scale(1.8)", transformOrigin: "52% 40%" },
  },
];

const VIEW_TABS_CRUSH_EMBROIDERY: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Front",
    style: { objectPosition: "50% 48%" },
  },
  {
    id: "pallu",
    label: "Pallu/Tassels",
    style: { objectPosition: "60% 52%", transform: "scale(1.8)", transformOrigin: "60% 52%" },
  },
  {
    id: "blouse",
    label: "Blouse",
    style: { objectPosition: "76% 24%", transform: "scale(2.0)", transformOrigin: "76% 24%" },
  },
];

const VIEW_TABS_KALAMKARI: { id: ViewAngle; label: string; style: React.CSSProperties }[] = [
  {
    id: "front",
    label: "Full Print",
    style: { objectPosition: "50% 50%" },
  },
  {
    id: "pallu",
    label: "Pallu Art",
    style: { objectPosition: "80% 50%", transform: "scale(1.65)", transformOrigin: "80% 50%" },
  },
  {
    id: "blouse",
    label: "Border Detail",
    style: { objectPosition: "38% 82%", transform: "scale(1.75)", transformOrigin: "38% 82%" },
  },
];

export function QuickViewModal({ product, initialColorIndex, onClose }: QuickViewModalProps) {
  const [selectedIdx, setSelectedIdx] = useState(
    Math.min(Math.max(0, initialColorIndex), Math.max(0, product.colors.length - 1))
  );
  const [activeView, setActiveView] = useState<ViewAngle>("front");
  const { addToCart } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const VIEW_TABS =
    product.id === "traditional-kalamkari-cotton"
      ? VIEW_TABS_KALAMKARI
      : product.id === "christmas-special-crush-embroidery"
      ? VIEW_TABS_CRUSH_EMBROIDERY
      : product.id === "traditional-paisley-butta-silk"
      ? VIEW_TABS_PAISLEY_PORTRAIT
      : product.id === "daily-wear-crepe-silk-offer"
      ? VIEW_TABS_CREPE_OFFER
      : product.id === "daily-wear-crepe-silk-dwcs23"
      ? VIEW_TABS_CREPE_DAILY
      : product.id === "georgette-silver-embroidery-pastel-yellow" ||
    product.id === "georgette-silver-embroidery-pastel-mint-green"
      ? VIEW_TABS_GEORGETTE_PASTEL
      : product.id === "georgette-silver-embroidery-deep-bottle-green"
      ? VIEW_TABS_GEORGETTE_BOTTLE
      : product.id === "bright-yellow-checked-viscose-georgette"
      ? VIEW_TABS_GEORGETTE
      : product.id === "floral-zari-tassel-designer"
      ? VIEW_TABS_FLORAL_TASSEL
      : product.id === "butterfly-embroidered-zigzag-designer"
      ? VIEW_TABS_BUTTERFLY
      : product.id === "glossy-scallop-peacock-gimiki-party"
      ? VIEW_TABS_GLOSSY_PEACOCK
      : product.id === "kanchipuram-handloom-vaira-oosi-soft-silk"
      ? VIEW_TABS_VAIRA_OOSI
      : product.id === "party-wear-foil-stone-work"
      ? VIEW_TABS_PARTY_FOIL
      : product.id === "kanchipuram-soft-silk"
      ? VIEW_TABS_KANCHIPURAM_SOFT
      : product.id === "banarasi-katan-soft-silk"
      ? VIEW_TABS_KATAN
      : product.id === "traditional-bridal-zari-woven-silk"
      ? VIEW_TABS_BRIDAL
      : product.id === "banarasi-tissue-silk" ||
        product.id === "banarasi-inspired-checked-silk" ||
        product.id === "fancy-scallop-cut-embroidery" ||
        product.id === "glory-silk-stone-work" ||
        product.id === "premium-full-jari-subha-muhurtha-pattu" ||
        product.id === "floral-woven-zari-silk"
      ? DEFAULT_VIEW_TABS
      : VIEW_TABS_CLASSIC;
  const selectedColor = product.colors[selectedIdx] ?? product.colors[0];
  const currentTab = VIEW_TABS.find((t) => t.id === activeView) ?? VIEW_TABS[0];
  const detailUrl = `/product/${product.slug}?color=${encodeURIComponent(selectedColor.id)}`;
  const whatsappUrl = buildWhatsAppUrl(
    createSingleSareeMessage({
      name: product.name,
      sku: product.sku,
      colorName: selectedColor.name,
      price: product.price,
      quantity: 1,
      length: product.length,
    })
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-[#00282C]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFDF7] border-2 border-[#C5A059] rounded-sm shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-3.5 bg-[#003F46] text-[#FFFDF7] border-b border-[#C5A059]/60">
          <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#E5C98B] truncate">
            Product Details — Quick View
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="h-8 w-8 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/50 text-[#E5C98B] hover:bg-[#005F60] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left: View Image + Front / Pallu / Blouse Tabs */}
          <div className="md:col-span-6 space-y-3">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#C5A059]/60 bg-[#F9F7F2]">
              <img
                src={selectedColor.imageSrc}
                alt={`${product.name} in ${selectedColor.name} — ${currentTab.label} view`}
                style={currentTab.style}
                className="w-full h-full object-cover transition-transform duration-300"
              />
              <span className="absolute bottom-3 left-3 bg-[#003F46]/90 text-[#E5C98B] text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 border border-[#C5A059]/50 rounded-sm">
                {currentTab.label} View
              </span>
            </div>

            {/* 3 View Tabs: Front / Pallu / Blouse */}
            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Saree view angle">
              {VIEW_TABS.map((tab) => {
                const isActive = tab.id === activeView;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveView(tab.id)}
                    className={`py-2 px-2 text-xs font-semibold rounded-sm border cursor-pointer luxury-transition ${
                      isActive
                        ? "bg-[#003F46] text-[#E5C98B] border-[#C5A059]"
                        : "bg-white text-[#003F46] border-[#C5A059]/40 hover:border-[#C5A059]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Details & Actions */}
          <div className="md:col-span-6 flex flex-col space-y-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#8E6F31] mb-1">
                {product.categoryLabel} &middot; {product.sku}
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#003F46] leading-tight">
                {product.name}
              </h3>
            </div>

            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-2xl font-bold text-[#003F46]">{formatINR(product.price)}</span>
              {product.priceNote && (
                <span className="text-xs font-semibold text-[#0D6B4F]">({product.priceNote})</span>
              )}
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-[#6B7A7C] line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#314244] leading-relaxed">{product.description}</p>

            {/* Color Variants Switcher */}
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#003F46] block">
                  Colour: <strong className="text-[#005F60]">{selectedColor.name}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((variant, idx) => {
                    const isActive = idx === selectedIdx;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-xs font-medium cursor-pointer luxury-transition ${
                          isActive
                            ? "bg-[#003F46] text-[#E5C98B] border-[#C5A059]"
                            : "bg-white text-[#003F46] border-[#C5A059]/40 hover:border-[#C5A059]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/80 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key Specs */}
            <dl className="border-y border-[#C5A059]/30 py-3 space-y-1.5 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B6B6D]">Fabric</dt>
                <dd className="font-medium text-[#003F46] text-right">{product.fabric}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B6B6D]">Length</dt>
                <dd className="font-medium text-[#003F46] text-right">{product.length}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B6B6D]">Occasion</dt>
                <dd className="font-medium text-[#003F46] text-right">{product.occasion}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-[#5B6B6D]">Care</dt>
                <dd className="font-medium text-[#003F46] text-right">{product.care}</dd>
              </div>
            </dl>

            {/* Buttons */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => addToCart(product, selectedColor, 1)}
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-xs sm:text-sm font-semibold border border-[#C5A059] cursor-pointer luxury-transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-semibold luxury-transition"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span className="text-white">
                  Order on WhatsApp — {selectedColor.name} ({formatINR(product.price)})
                </span>
              </a>
              <Link
                to={detailUrl}
                onClick={onClose}
                className="w-full h-10 inline-flex items-center justify-center rounded-sm bg-white hover:bg-[#F5EFE0] text-[#003F46] text-xs font-medium border border-[#C5A059]/60 luxury-transition"
              >
                Open Full Product Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
