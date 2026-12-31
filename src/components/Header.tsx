import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { HEADER_NAV_LINKS, SAREE_CATEGORIES } from "../data/categories";
import { useStore } from "../context/StoreContext";
import { buildDirectWhatsAppUrl, createGeneralEnquiryMessage } from "../utils/whatsapp";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount, wishlist, openCartDrawer } = useStore();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/collections?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/collections");
    }
    setMobileSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const whatsappHeaderUrl = buildDirectWhatsAppUrl(
    createGeneralEnquiryMessage("Saree Collection Enquiry")
  );

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-[#2A020A] to-[#3B0410] text-[#FFFDF7] border-b border-[#DCAA5A]/40 shadow-[0_6px_26px_rgba(24,2,7,0.42)] backdrop-blur-md">
      {/* Main Brand & Action Row */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-[68px] sm:h-[78px] flex items-center justify-between gap-2 sm:gap-5">
        {/* Left: Mobile Menu + Official Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 inline-flex items-center justify-center rounded-sm border border-[#E5C98B]/35 text-[#F5D98E] hover:bg-[#5A0A1B] luxury-transition cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLogo variant="light" size="md" showSubtitle />
        </div>

        {/* Center: Desktop Pill Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex flex-1 max-w-[520px] mx-2 lg:mx-4"
          role="search"
          aria-label="Search sarees"
        >
          <div className="relative w-full">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Silk, Kanchipuram, Banarasi, Cotton, colours..."
              className="w-full h-11 pl-5 pr-12 rounded-full bg-[#FFF9F0]/10 border border-[#EBC676]/40 text-sm text-[#FFFDF7] placeholder:text-[#FFF4E0]/65 shadow-[inset_0_2px_6px_rgba(0,0,0,0.22)] focus:bg-[#FFF9F0]/15 focus:border-[#F5D98E] focus:outline-none luxury-transition"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full inline-flex items-center justify-center bg-gradient-to-br from-[#F6D782] to-[#CFA038] text-[#2B030A] hover:from-[#FFE298] hover:to-[#DBA83E] shadow-sm luxury-transition cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[2.4]" />
            </button>
          </div>
        </form>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle search bar"
            className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-full border border-[#E5C98B]/35 text-[#F5D98E] hover:bg-[#5A0A1B] luxury-transition cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative h-9 sm:h-10 px-2 sm:px-3 inline-flex items-center gap-1.5 rounded-full text-[#FFF6E6] hover:bg-[#5A0A1B]/80 hover:text-[#F8DD94] luxury-transition whitespace-nowrap shrink-0"
          >
            <Heart className="w-4 h-4 sm:w-[19px] sm:h-[19px] text-[#F5D78C]" />
            <span className="hidden xl:inline text-[13px] font-medium">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="text-[11px] font-bold text-[#FFD36A] tabular-nums">
                ({wishlist.length})
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative h-9 sm:h-10 px-2 sm:px-3 inline-flex items-center gap-1.5 rounded-full text-[#FFF6E6] hover:bg-[#5A0A1B]/80 hover:text-[#F8DD94] luxury-transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="relative inline-flex items-center">
              <ShoppingBag className="w-4 h-4 sm:w-[19px] sm:h-[19px] text-[#F5D78C]" />
              <span className="ml-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFB800] text-[#2B0209] text-[10.5px] font-extrabold inline-flex items-center justify-center tabular-nums shadow-sm">
                {cartCount}
              </span>
            </span>
            <span className="hidden xl:inline text-[13px] font-medium">Cart</span>
          </button>

          <a
            href={whatsappHeaderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-full bg-gradient-to-b from-[#2EE070] to-[#1EB857] hover:from-[#36EC7A] hover:to-[#22C65E] text-white text-xs font-bold tracking-[0.02em] shadow-[0_6px_18px_rgba(37,211,102,0.3)] luxury-transition whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Expandable Mobile Search */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 border-t border-[#E5C98B]/25 bg-[#2A020A]">
          <form onSubmit={handleSearchSubmit} className="pt-3 flex gap-2" role="search">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sarees or colours..."
              autoFocus
              className="flex-1 h-10 px-4 rounded-full bg-[#FFF9F0]/10 border border-[#EBC676]/45 text-sm text-white placeholder:text-[#FFF4E0]/65 focus:outline-none focus:border-[#F5D98E]"
            />
            <button
              type="submit"
              className="h-10 px-4 rounded-full bg-gradient-to-br from-[#F6D782] to-[#CFA038] text-[#2B030A] text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Desktop Category Navigation Row */}
      <nav
        aria-label="Primary saree collections"
        className="hidden lg:block border-t border-[#DCAA5A]/25 bg-[#210208]/85"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          {HEADER_NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-3 text-[11.5px] tracking-[0.06em] uppercase font-medium whitespace-nowrap shrink-0 luxury-transition border-b-2 ${
                  isActive
                    ? "text-[#FFD36A] font-bold border-[#FFB800]"
                    : "text-[#FFF5E4]/88 border-transparent hover:text-[#F8DD94] hover:border-[#E5C98B]/60"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[86%] max-w-sm bg-gradient-to-b from-[#2B0209] to-[#1E0106] text-[#FFFDF7] h-full flex flex-col border-r border-[#DCAA5A]/50 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-[#E5C98B]/30">
              <BrandLogo variant="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#E5C98B]/40 text-[#F5D98E] hover:bg-[#5A0A1B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-[#E5C98B]/20">
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sarees..."
                  className="flex-1 h-10 px-4 rounded-full bg-[#FFF9F0]/10 border border-[#EBC676]/40 text-sm text-white placeholder:text-[#FFF4E0]/65 focus:outline-none focus:border-[#F5D98E]"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-full bg-gradient-to-br from-[#F6D782] to-[#CFA038] text-[#2B030A] text-xs font-bold cursor-pointer"
                >
                  Go
                </button>
              </form>
            </div>

            <nav className="p-4 space-y-1 flex-1" aria-label="Mobile menu">
              {HEADER_NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-sm text-sm font-medium border luxury-transition ${
                      isActive
                        ? "bg-[#5A0A1B] text-[#FFD36A] border-[#FFB800]/65 font-semibold"
                        : "text-[#FFF5E4] border-transparent hover:bg-[#4B0715]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-4 mt-4 border-t border-[#E5C98B]/20">
                <p className="px-3.5 pb-2 text-[11px] uppercase tracking-[0.14em] text-[#F5D98E]/80">
                  More Saree Collections
                </p>
                {SAREE_CATEGORIES.filter(
                  (cat) => !HEADER_NAV_LINKS.some((nav) => nav.path === cat.route)
                ).map((cat) => (
                  <Link
                    key={cat.slug}
                    to={cat.route}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3.5 py-2 rounded-sm text-sm text-[#F4E6D2]/85 hover:text-[#FFD36A] hover:bg-[#4B0715]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="p-4 border-t border-[#E5C98B]/25 space-y-2.5">
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-full border border-[#E5C98B]/55 text-[#F8DD94] hover:bg-[#4B0715] text-sm font-medium luxury-transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>View Shopping Cart ({cartCount})</span>
              </Link>
              <a
                href={whatsappHeaderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#2EE070] to-[#1EB857] text-white text-sm font-bold shadow-[0_6px_16px_rgba(37,211,102,0.28)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
