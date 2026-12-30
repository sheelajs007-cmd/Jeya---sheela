import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import type { SareeProduct } from "../types/saree";
import { useStore } from "../context/StoreContext";
import { buildWhatsAppUrl, createSingleSareeMessage, formatINR } from "../utils/whatsapp";
import { SareeImage } from "./SareeImage";
import { QuickViewModal } from "./QuickViewModal";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ProductCardProps {
  product: SareeProduct;
  initialColorIndex?: number;
}

export function ProductCard({ product, initialColorIndex = 0 }: ProductCardProps) {
  const safeInitial = Math.min(Math.max(0, product.colors.length - 1), Math.max(0, initialColorIndex));
  const [selectedIdx, setSelectedIdx] = useState<number>(safeInitial);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const { addToCart, isInWishlist, toggleWishlist } = useStore();

  const selectedColor = product.colors[selectedIdx] ?? product.colors[0];
  const wishlisted = isInWishlist(product.id);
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
    <article className="group flex flex-col bg-white border border-[#C5A059]/35 hover:border-[#C5A059] rounded-sm overflow-hidden shadow-[0_2px_12px_rgba(0,63,70,0.05)] hover:shadow-[0_10px_28px_rgba(0,63,70,0.12)] luxury-transition hover:-translate-y-0.5">
      {/* Main Product Photograph */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F9F7F2]">
        <Link to={detailUrl} className="block w-full h-full" aria-label={`View ${product.name} in ${selectedColor.name}`}>
          <SareeImage
            baseImageSrc={product.baseImageSrc}
            color={selectedColor}
            alt={`${product.name} in ${selectedColor.name}`}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {/* Subtle single quiet text label when new arrival */}
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 bg-[#003F46]/90 text-[#E5C98B] text-[10px] font-medium tracking-[0.14em] uppercase px-2.5 py-1 border border-[#C5A059]/50">
            New
          </span>
        )}

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product, selectedColor.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center border luxury-transition cursor-pointer ${
            wishlisted
              ? "bg-[#003F46] text-[#E5C98B] border-[#C5A059]"
              : "bg-white/90 text-[#003F46] border-[#C5A059]/40 hover:bg-[#003F46] hover:text-[#E5C98B]"
          }`}
        >
          <Heart className="w-4 h-4" fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Quick View trigger button */}
        <button
          type="button"
          onClick={() => setQuickViewOpen(true)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-[#003F46]/90 hover:bg-[#003F46] text-[#E5C98B] text-[10.5px] font-semibold uppercase tracking-[0.08em] border border-[#C5A059]/60 cursor-pointer luxury-transition"
        >
          <Eye className="w-3.5 h-3.5 shrink-0" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Three Matching Colour Selection Thumbnails */}
      <div className="px-4 pt-3.5 pb-2 border-b border-[#C5A059]/20 bg-[#FFFDF7]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-medium text-[#003F46]/75 truncate">
            Colour: <span className="text-[#003F46] font-semibold">{selectedColor.name}</span>
          </span>
          <span className="text-[11px] text-[#8E6F31] shrink-0">
            {product.colors.length === 1 ? "1 colour" : `${product.colors.length} colours`}
          </span>
        </div>
        <div
          className={`grid gap-2 ${
            product.colors.length === 1
              ? "grid-cols-1 max-w-[104px]"
              : product.colors.length === 2
              ? "grid-cols-2 max-w-[208px]"
              : product.colors.length === 4
              ? "grid-cols-4"
              : "grid-cols-3"
          }`}
          role="radiogroup"
          aria-label={`Select colour for ${product.name}`}
        >
          {product.colors.map((variant, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => setSelectedIdx(idx)}
                title={variant.name}
                className={`group/thumb relative flex flex-col items-center p-1 rounded-sm border luxury-transition cursor-pointer ${
                  isActive
                    ? "border-[#005F60] bg-[#005F60]/5 ring-1 ring-[#C5A059]"
                    : "border-[#C5A059]/25 bg-white hover:border-[#C5A059]"
                }`}
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[2px] bg-[#F9F7F2]">
                  <SareeImage
                    baseImageSrc={product.baseImageSrc}
                    color={variant}
                    alt={`${product.name} in ${variant.name}`}
                    className="w-full h-full object-cover object-top"
                  />
                  <span
                    className="absolute bottom-1 right-1 h-3 w-3 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: variant.swatchHex }}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className={`mt-1 w-full text-center text-[10px] leading-tight truncate ${
                    isActive ? "font-semibold text-[#003F46]" : "text-[#4A5A5C]"
                  }`}
                >
                  {variant.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Copy & Pricing */}
      <div className="flex flex-col flex-1 p-4">
        <div className="text-[11px] uppercase tracking-[0.12em] text-[#7D6535] mb-1 truncate">
          {product.categoryLabel}
        </div>
        <Link to={detailUrl} className="block mb-2">
          <h3 className="font-serif-luxury text-xl font-semibold text-[#003F46] leading-snug group-hover:text-[#005F60] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2.5 mb-4 tabular-nums flex-wrap">
          <span className="text-base font-semibold text-[#003F46]">{formatINR(product.price)}</span>
          {product.priceNote && (
            <span className="text-[11px] font-medium text-[#0D6B4F]">({product.priceNote})</span>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-[#6B7A7C] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => addToCart(product, selectedColor, 1)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-xs font-medium rounded-sm border border-[#C5A059]/60 luxury-transition cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>Add to Cart</span>
            </button>
            <Link
              to={detailUrl}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#FFFDF7] hover:bg-[#F5EFE0] text-[#003F46] text-xs font-medium rounded-sm border border-[#C5A059]/70 luxury-transition whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>View Details</span>
            </Link>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#0D6B4F] hover:bg-[#08533D] text-white text-xs font-medium rounded-sm border border-[#C5A059]/45 luxury-transition whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Order via WhatsApp</span>
          </a>
        </div>
      </div>

      {quickViewOpen && (
        <QuickViewModal
          product={product}
          initialColorIndex={selectedIdx}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </article>
  );
}
