import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { buildWhatsAppUrl, createCartOrderMessage, formatINR } from "../utils/whatsapp";
import { PeacockDivider } from "../components/PeacockDivider";
import { SareeImage } from "../components/SareeImage";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export function CartPage() {
  const { cart, cartCount, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useStore();
  const [showMessagePreview, setShowMessagePreview] = useState(false);

  const orderMessage = createCartOrderMessage(cart);
  const whatsappOrderUrl = buildWhatsAppUrl(orderMessage);

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="peacock-mesh-bg text-[#FFFDF7] border-b border-[#C5A059]/60 py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#E5C98B] mb-2">
            Shopping Cart
          </h1>
          <PeacockDivider tone="light" className="mb-3" />
          <p className="text-sm text-[#E2ECEB]/90">
            Review your selected sarees and chosen colours before sending your WhatsApp order enquiry.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {cart.length === 0 ? (
          <div className="max-w-lg mx-auto text-center bg-white border border-[#C5A059]/40 rounded-sm p-10">
            <div className="h-14 w-14 mx-auto rounded-full border border-[#C5A059] flex items-center justify-center text-[#005F60] mb-4">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h2 className="font-serif-luxury text-3xl text-[#003F46] mb-2">
              Your cart is currently empty
            </h2>
            <p className="text-sm text-[#4A5A5C] mb-6">
              Select a saree and your preferred colour variation to add it to your cart. Same saree designs in different colours are stored as separate items.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center justify-center px-7 py-3 rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-sm font-medium border border-[#C5A059]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#C5A059]/30">
                <span className="text-sm font-medium text-[#003F46] tabular-nums">
                  {cart.length} {cart.length === 1 ? "line item" : "line items"} &middot; {cartCount}{" "}
                  {cartCount === 1 ? "saree" : "sarees"} total
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#9E1B32] hover:underline cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>

              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-5 p-4 bg-white border border-[#C5A059]/35 rounded-sm shadow-[0_2px_10px_rgba(0,63,70,0.04)]"
                >
                  <Link
                    to={`/product/${item.slug}?color=${encodeURIComponent(item.colorId)}`}
                    className="w-28 aspect-[3/4] shrink-0 overflow-hidden rounded-sm border border-[#C5A059]/45 bg-[#F9F7F2]"
                  >
                    <SareeImage
                      baseImageSrc={item.baseImageSrc}
                      color={{
                        id: item.colorId,
                        name: item.colorName,
                        swatchHex: item.swatchHex,
                        imageSrc: item.imageSrc,
                        recolor: item.recolor,
                      }}
                      alt={`${item.name} in ${item.colorName}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.12em] text-[#8E6F31]">
                          {item.categoryLabel}
                        </p>
                        <Link
                          to={`/product/${item.slug}?color=${encodeURIComponent(item.colorId)}`}
                          className="font-serif-luxury text-2xl font-semibold text-[#003F46] hover:text-[#005F60]"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label={`Remove ${item.name} (${item.colorName})`}
                        className="p-2 text-[#6B7A7C] hover:text-[#9E1B32] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2 inline-flex items-center gap-2 text-xs text-[#314244]">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#C5A059]"
                        style={{ backgroundColor: item.swatchHex }}
                      />
                      <span>
                        Selected Colour: <strong className="text-[#003F46]">{item.colorName}</strong>
                      </span>
                    </div>

                    <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center border border-[#C5A059]/60 rounded-sm bg-[#FFFDF7]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="h-9 w-9 inline-flex items-center justify-center text-[#003F46] hover:bg-[#F5EFE0] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="h-9 w-9 inline-flex items-center justify-center text-[#003F46] hover:bg-[#F5EFE0] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <div className="text-lg font-bold text-[#003F46]">
                          {formatINR(item.price * item.quantity)}
                        </div>
                        <div className="text-xs text-[#6B7A7C]">
                          {formatINR(item.price)} per saree
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-white border border-[#C5A059] rounded-sm p-6 space-y-4 lg:sticky lg:top-32">
              <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46] pb-3 border-b border-[#C5A059]/30">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#4A5A5C]">Items ({cartCount})</span>
                  <span className="font-medium text-[#003F46] tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5A5C]">Shipping</span>
                  <span className="text-xs text-[#005F60] font-medium">Confirmed on WhatsApp</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-[#C5A059]/30">
                  <span className="font-serif-luxury text-xl font-semibold text-[#003F46]">
                    Grand Total
                  </span>
                  <span className="text-2xl font-bold text-[#003F46] tabular-nums">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
              </div>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-sm bg-[#0D6B4F] hover:bg-[#08533D] text-white text-sm font-semibold border border-[#C5A059]/60 luxury-transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </a>

              <Link
                to="/collections"
                className="w-full h-11 inline-flex items-center justify-center rounded-sm bg-[#FFFDF7] hover:bg-[#F5EFE0] text-[#003F46] text-xs font-semibold border border-[#C5A059]/70 luxury-transition"
              >
                Continue Shopping
              </Link>

              <p className="text-[11px] text-[#5B6B6D] leading-relaxed">
                No payment is collected on this website. Opening WhatsApp prepares your itemised saree order enquiry; please send the message to begin order confirmation with our team.
              </p>

              <div className="pt-2 border-t border-[#C5A059]/20">
                <button
                  type="button"
                  onClick={() => setShowMessagePreview((v) => !v)}
                  className="text-xs font-medium text-[#005F60] hover:underline cursor-pointer"
                >
                  {showMessagePreview ? "Hide WhatsApp message preview" : "Preview WhatsApp order message"}
                </button>
                {showMessagePreview && (
                  <pre className="mt-2 p-3 bg-[#FFFDF7] border border-[#C5A059]/35 rounded-sm text-[11px] whitespace-pre-wrap text-[#2C3E40] font-sans leading-relaxed max-h-60 overflow-y-auto">
                    {orderMessage}
                  </pre>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
