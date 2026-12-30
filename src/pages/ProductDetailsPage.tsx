import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { SAREES, getSareeBySlug } from "../data/sarees";
import { getCategoryBySlug } from "../data/categories";
import { useStore } from "../context/StoreContext";
import { buildWhatsAppUrl, createSingleSareeMessage, formatINR } from "../utils/whatsapp";
import { SareeImage } from "../components/SareeImage";
import { ProductCard } from "../components/ProductCard";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const product = slug ? getSareeBySlug(slug) : undefined;

  const { addToCart, isInWishlist, toggleWishlist, openCartDrawer } = useStore();
  const [quantity, setQuantity] = useState(1);

  const initialColorId = searchParams.get("color");
  const initialIdx = product
    ? Math.max(
        0,
        product.colors.findIndex((c) => c.id === initialColorId)
      )
    : 0;
  const [selectedColorIdx, setSelectedColorIdx] = useState(initialIdx);

  useEffect(() => {
    if (!product) return;
    const paramColor = searchParams.get("color");
    const found = product.colors.findIndex((c) => c.id === paramColor);
    setSelectedColorIdx(found >= 0 ? found : 0);
    setQuantity(1);
  }, [product, searchParams]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif-luxury text-4xl text-[#003F46] mb-3">
          Saree Not Found
        </h1>
        <p className="text-sm text-[#4A5A5C] mb-6">
          The saree design you are looking for is currently unavailable or moved.
        </p>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#005F60] text-[#FFFDF7] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore All Sarees</span>
        </Link>
      </div>
    );
  }

  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const categoryInfo = getCategoryBySlug(product.category);
  const wishlisted = isInWishlist(product.id);
  const totalPrice = product.price * quantity;
  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const whatsappUrl = buildWhatsAppUrl(
    createSingleSareeMessage({
      name: product.name,
      sku: product.sku,
      colorName: selectedColor.name,
      price: product.price,
      quantity,
      length: product.length,
    })
  );

  const handleSelectColor = (idx: number) => {
    setSelectedColorIdx(idx);
    const chosen = product.colors[idx];
    if (chosen) {
      const next = new URLSearchParams(searchParams);
      next.set("color", chosen.id);
      setSearchParams(next, { replace: true });
    }
  };

  const handleBuyAdd = () => {
    addToCart(product, selectedColor, quantity);
    openCartDrawer();
  };

  const relatedSarees = SAREES.filter((s) => s.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#C5A059]/25 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 text-xs text-[#5B6B6D] flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <Link to="/home" className="hover:text-[#003F46]">
            Home
          </Link>
          <span>/</span>
          <Link to={categoryInfo?.route ?? "/collections"} className="hover:text-[#003F46]">
            {categoryInfo?.name ?? "Collections"}
          </Link>
          <span>/</span>
          <span className="text-[#003F46] font-medium truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Contiguous PDP Layout */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-32 space-y-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#C5A059]/60 bg-[#F9F7F2] shadow-[0_8px_28px_rgba(0,63,70,0.08)]">
              <SareeImage
                baseImageSrc={product.baseImageSrc}
                color={selectedColor}
                alt={`${product.name} in ${selectedColor.name}`}
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 bg-[#003F46]/90 text-[#FFFDF7] px-4 py-2.5 border border-[#C5A059]/60 rounded-sm">
                <span className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#E5C98B] shrink-0"
                    style={{ backgroundColor: selectedColor.swatchHex }}
                  />
                  Selected Colour: <strong className="text-[#E5C98B]">{selectedColor.name}</strong>
                </span>
                <span className="text-[11px] text-[#E5C98B]/85 shrink-0">
                  {selectedColorIdx + 1} / {product.colors.length}
                </span>
              </div>
            </div>

            {/* Colour Thumbnails */}
            <div
              className={`grid gap-3 ${
                product.colors.length === 1
                  ? "grid-cols-1 max-w-[180px]"
                  : product.colors.length === 2
                  ? "grid-cols-2 max-w-[360px]"
                  : product.colors.length === 4
                  ? "grid-cols-2 sm:grid-cols-4"
                  : product.colors.length === 5
                  ? "grid-cols-3 sm:grid-cols-5"
                  : "grid-cols-3"
              }`}
            >
              {product.colors.map((variant, idx) => {
                const isActive = idx === selectedColorIdx;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => handleSelectColor(idx)}
                    className={`group flex flex-col p-1.5 rounded-sm border luxury-transition cursor-pointer bg-white ${
                      isActive
                        ? "border-[#005F60] ring-2 ring-[#C5A059]"
                        : "border-[#C5A059]/35 hover:border-[#C5A059]"
                    }`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#F9F7F2]">
                      <SareeImage
                        baseImageSrc={product.baseImageSrc}
                        color={variant}
                        alt={`${product.name} in ${variant.name}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <span className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-[#003F46] truncate">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-[#C5A059]/60 shrink-0"
                        style={{ backgroundColor: variant.swatchHex }}
                      />
                      <span className="truncate">{variant.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#8E6F31] mb-2">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">&middot;</span>
                <span>SKU: {product.sku}</span>
              </div>
              <h1 className="font-serif-luxury text-4xl sm:text-[42px] font-semibold text-[#003F46] leading-tight mb-3">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3 tabular-nums flex-wrap">
                <span className="text-3xl font-bold text-[#003F46]">
                  {formatINR(product.price)}
                </span>
                {product.priceNote && (
                  <span className="text-xs font-semibold text-[#0D6B4F] bg-[#0D6B4F]/10 border border-[#0D6B4F]/25 px-2.5 py-0.5 rounded-sm">
                    {product.priceNote}
                  </span>
                )}
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-[#6B7A7C] line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#0D6B4F]">
                      Save {formatINR(savings)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[#5B6B6D] mt-1">
                {product.priceNote
                  ? `${product.priceNote} · Inclusive of unstitched blouse piece`
                  : "Inclusive of blouse piece · Dispatch details confirmed on WhatsApp"}
              </p>
            </div>

            {product.productNote && (
              <div className="p-3.5 rounded-sm bg-[#FFF8E7] border border-[#C5A059]/60 text-sm text-[#003F46]">
                <strong className="font-semibold">Note:</strong> {product.productNote}
              </div>
            )}

            <p className="text-sm sm:text-base text-[#2C3E40] leading-relaxed border-t border-[#C5A059]/25 pt-5">
              {product.description}
            </p>

            {/* Clear Selected Colour Box */}
            <div className="p-4 rounded-sm bg-white border border-[#C5A059]/50 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003F46]">
                  Choose Colour Variation ({product.colors.length}{" "}
                  {product.colors.length === 1 ? "Option" : "Options"})
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005F60]">
                  <span
                    className="h-3 w-3 rounded-full border border-[#C5A059]"
                    style={{ backgroundColor: selectedColor.swatchHex }}
                  />
                  {selectedColor.name}
                </span>
              </div>

              <div
                className={`grid gap-2.5 ${
                  product.colors.length === 1
                    ? "grid-cols-1 max-w-[240px]"
                    : product.colors.length === 2 || product.colors.length === 4 || product.colors.length === 5
                    ? "grid-cols-2"
                    : "grid-cols-3"
                }`}
              >
                {product.colors.map((variant, idx) => {
                  const isActive = idx === selectedColorIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => handleSelectColor(idx)}
                      className={`px-3 py-2.5 rounded-sm border text-xs font-medium flex items-center justify-center gap-2 cursor-pointer luxury-transition ${
                        isActive
                          ? "bg-[#003F46] text-[#E5C98B] border-[#C5A059]"
                          : "bg-[#FFFDF7] text-[#003F46] border-[#C5A059]/40 hover:border-[#C5A059]"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/80 shrink-0"
                        style={{ backgroundColor: variant.swatchHex }}
                      />
                      <span className="truncate">{variant.name}</span>
                      {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Live Order Summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-sm bg-white border border-[#C5A059]/35">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003F46]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#C5A059]/60 rounded-sm bg-[#FFFDF7]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-9 w-9 inline-flex items-center justify-center text-[#003F46] hover:bg-[#F5EFE0] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="h-9 w-9 inline-flex items-center justify-center text-[#003F46] hover:bg-[#F5EFE0] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-left sm:text-right tabular-nums">
                <span className="text-xs text-[#5B6B6D] block">Order Total</span>
                <span className="text-xl font-bold text-[#003F46]">
                  {formatINR(totalPrice)}
                </span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleBuyAdd}
                  className="h-12 inline-flex items-center justify-center gap-2 rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-sm font-semibold border border-[#C5A059] cursor-pointer luxury-transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product, selectedColor.id)}
                  className={`h-12 inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold border cursor-pointer luxury-transition ${
                    wishlisted
                      ? "bg-[#003F46] text-[#E5C98B] border-[#C5A059]"
                      : "bg-white text-[#003F46] border-[#C5A059]/80 hover:bg-[#F5EFE0]"
                  }`}
                >
                  <Heart className="w-4 h-4" fill={wishlisted ? "currentColor" : "none"} />
                  <span>{wishlisted ? "Saved in Wishlist" : "Add to Wishlist"}</span>
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-13 inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#0D6B4F] hover:bg-[#08533D] text-white text-sm font-semibold border border-[#C5A059]/60 luxury-transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Order via WhatsApp — {selectedColor.name}</span>
              </a>

              <p className="text-xs text-[#5B6B6D]">
                Clicking Order via WhatsApp opens a pre-filled message containing{" "}
                <strong className="text-[#003F46]">{product.name}</strong>, colour{" "}
                <strong className="text-[#003F46]">{selectedColor.name}</strong>, quantity{" "}
                <strong className="text-[#003F46]">{quantity}</strong>, and total{" "}
                <strong className="text-[#003F46]">{formatINR(totalPrice)}</strong>. Please send the message in WhatsApp to submit your order enquiry.
              </p>
            </div>

            {/* Saree Specifications */}
            <div className="pt-6 border-t border-[#C5A059]/30">
              <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46] mb-4">
                Saree Specifications
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm bg-white border border-[#C5A059]/35 rounded-sm p-5">
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Fabric</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Weave / Craft</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.weave}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Border</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.border}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Blouse Piece</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.blouse}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Length</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.length}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Occasion</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.occasion}</dd>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-[#C5A059]/20">
                  <dt className="text-xs uppercase tracking-[0.1em] text-[#8E6F31]">Wash Care</dt>
                  <dd className="text-[#172325] font-medium mt-0.5">{product.care}</dd>
                </div>
              </dl>
            </div>

            {/* Quiet Service Assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#314244]">
              <div className="flex items-center gap-2.5 p-3 bg-white border border-[#C5A059]/25 rounded-sm">
                <Truck className="w-4 h-4 text-[#005F60] shrink-0" />
                <span>Pan-India dispatch coordinated via WhatsApp</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 bg-white border border-[#C5A059]/25 rounded-sm">
                <ShieldCheck className="w-4 h-4 text-[#005F60] shrink-0" />
                <span>Consistent weave across all 3 colour shades</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Sarees */}
      <section className="border-t border-[#C5A059]/30 bg-white py-14 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-serif-luxury text-3xl font-semibold text-[#003F46]">
              More Designs You May Love
            </h2>
            <Link
              to="/collections"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#005F60] border-b border-[#C5A059] pb-1 whitespace-nowrap"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {relatedSarees.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
