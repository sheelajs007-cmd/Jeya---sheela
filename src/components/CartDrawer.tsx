import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { buildWhatsAppUrl, createCartOrderMessage, formatINR } from "../utils/whatsapp";
import { SareeImage } from "./SareeImage";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const whatsappOrderUrl = buildWhatsAppUrl(createCartOrderMessage(cart));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={closeCartDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FFFDF7] text-[#172325] h-full flex flex-col border-l border-[#C5A059] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#003F46] text-[#FFFDF7] border-b border-[#C5A059]/60">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#E5C98B]" />
            <h2 className="font-serif-luxury text-2xl font-semibold text-[#E5C98B]">
              Shopping Cart ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close cart drawer"
            className="h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/40 text-[#E5C98B] hover:bg-[#005F60] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-14 w-14 rounded-full border border-[#C5A059]/60 flex items-center justify-center mb-4 text-[#005F60]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif-luxury text-2xl text-[#003F46] mb-2">
                Your cart is empty
              </h3>
              <p className="text-sm text-[#4A5A5C] max-w-xs mb-6">
                Explore our Banarasi, Kanchipuram, Soft Silk, and Designer sarees in three colours each.
              </p>
              <Link
                to="/collections"
                onClick={closeCartDrawer}
                className="px-6 py-2.5 rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-sm font-medium border border-[#C5A059]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3.5 pb-4 border-b border-[#C5A059]/25"
              >
                <Link
                  to={`/product/${item.slug}?color=${encodeURIComponent(item.colorId)}`}
                  onClick={closeCartDrawer}
                  className="w-20 aspect-[3/4] shrink-0 overflow-hidden rounded-sm border border-[#C5A059]/40 bg-[#F9F7F2]"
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

                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.slug}?color=${encodeURIComponent(item.colorId)}`}
                      onClick={closeCartDrawer}
                      className="font-serif-luxury text-lg font-semibold text-[#003F46] leading-snug hover:text-[#005F60] line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartKey)}
                      aria-label={`Remove ${item.name} (${item.colorName})`}
                      className="text-[#6B7A7C] hover:text-[#9E1B32] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#4A5A5C] mt-0.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[#C5A059]/60 shrink-0"
                      style={{ backgroundColor: item.swatchHex }}
                    />
                    <span>Colour: <strong className="text-[#003F46]">{item.colorName}</strong></span>
                  </div>

                  <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-[#C5A059]/50 rounded-sm bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="h-7 w-7 inline-flex items-center justify-center text-[#003F46] hover:bg-[#F5EFE0] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="h-7 w-7 inline-flex items-center justify-center text-[#003F46] hover:bg-[#F5EFE0] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right tabular-nums">
                      <div className="text-sm font-semibold text-[#003F46]">
                        {formatINR(item.price * item.quantity)}
                      </div>
                      {item.quantity > 1 && (
                        <div className="text-[11px] text-[#6B7A7C]">
                          {formatINR(item.price)} each
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#C5A059]/45 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4A5A5C]">Subtotal</span>
              <span className="font-semibold text-[#003F46] tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-base pt-2 border-t border-[#C5A059]/20">
              <span className="font-serif-luxury text-xl font-semibold text-[#003F46]">
                Total
              </span>
              <span className="text-lg font-bold text-[#003F46] tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#5B6B6D]">
              Clicking Order via WhatsApp opens a pre-filled enquiry. Your order is confirmed only after you send the message and receive confirmation.
            </p>

            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-[#0D6B4F] hover:bg-[#08533D] text-white text-sm font-semibold border border-[#C5A059]/50 luxury-transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order via WhatsApp</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/cart"
                onClick={closeCartDrawer}
                className="h-10 inline-flex items-center justify-center rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-xs font-medium luxury-transition"
              >
                Open Full Cart
              </Link>
              <button
                type="button"
                onClick={closeCartDrawer}
                className="h-10 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/70 text-[#003F46] hover:bg-[#F5EFE0] text-xs font-medium cursor-pointer luxury-transition"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
