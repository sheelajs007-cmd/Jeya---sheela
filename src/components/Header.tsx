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
    <header className="sticky top-0 z-40 bg-[#003F46] text-[#FFFDF7] border-b border-[#C5A059]/50 shadow-[0_4px_20px_rgba(0,40,44,0.18)]">
      {/* Main Brand & Action Row */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-[68px] sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/40 text-[#E5C98B] hover:bg-[#005F60] luxury-transition cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLogo variant="light" size="md" />
        </div>

        {/* Center: Desktop Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex flex-1 max-w-md mx-4"
          role="search"
          aria-label="Search sarees"
        >
          <div className="relative w-full">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Banarasi, Kanchipuram, Cotton, colours..."
              className="w-full h-10 pl-4 pr-11 rounded-sm bg-[#005F60]/65 border border-[#C5A059]/45 text-sm text-[#FFFDF7] placeholder:text-[#D9E5E3]/65 focus:bg-[#005F60] focus:border-[#E5C98B] focus:outline-none luxury-transition"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-0 top-0 h-10 w-10 inline-flex items-center justify-center text-[#E5C98B] hover:text-white cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Toggle search bar"
            className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/35 text-[#E5C98B] hover:bg-[#005F60] luxury-transition cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative h-9 sm:h-10 px-2 sm:px-3 inline-flex items-center gap-1.5 rounded-sm border border-[#C5A059]/35 text-[#FFFDF7] hover:bg-[#005F60] hover:border-[#E5C98B] luxury-transition whitespace-nowrap shrink-0"
          >
            <Heart className="w-4 h-4 text-[#E5C98B]" />
            <span className="hidden xl:inline text-xs font-medium">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="text-[11px] font-semibold text-[#E5C98B] tabular-nums">
                ({wishlist.length})
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative h-9 sm:h-10 px-2 sm:px-3 inline-flex items-center gap-1.5 rounded-sm border border-[#C5A059]/45 bg-[#005F60]/80 text-[#FFFDF7] hover:bg-[#005F60] hover:border-[#E5C98B] luxury-transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#E5C98B]" />
            <span className="hidden xl:inline text-xs font-medium">Cart</span>
            <span className="text-[11px] font-semibold text-[#E5C98B] tabular-nums">
              {cartCount}
            </span>
          </button>

          <a
            href={whatsappHeaderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-sm bg-[#C5A059] hover:bg-[#E5C98B] text-[#003F46] text-xs font-semibold luxury-transition whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Expandable Mobile Search */}
      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 border-t border-[#C5A059]/25 bg-[#003F46]">
          <form onSubmit={handleSearchSubmit} className="pt-3 flex gap-2" role="search">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sarees or colours..."
              autoFocus
              className="flex-1 h-10 px-3 rounded-sm bg-[#005F60]/75 border border-[#C5A059]/45 text-sm text-white placeholder:text-[#D9E5E3]/70 focus:outline-none focus:border-[#E5C98B]"
            />
            <button
              type="submit"
              className="h-10 px-4 rounded-sm bg-[#C5A059] text-[#003F46] text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Desktop Category Navigation Row */}
      <nav
        aria-label="Primary saree collections"
        className="hidden lg:block border-t border-[#C5A059]/30 bg-[#064E68]/90"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          {HEADER_NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-3 text-[12px] tracking-[0.04em] font-medium whitespace-nowrap shrink-0 luxury-transition border-b-2 ${
                  isActive
                    ? "text-[#E5C98B] border-[#C5A059]"
                    : "text-[#F2F6F5]/90 border-transparent hover:text-[#E5C98B] hover:border-[#C5A059]/60"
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
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[86%] max-w-sm bg-[#003F46] text-[#FFFDF7] h-full flex flex-col border-r border-[#C5A059]/60 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-[#C5A059]/35">
              <BrandLogo variant="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/40 text-[#E5C98B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-[#C5A059]/25">
              <form onSubmit={handleSearchSubmit} className="flex gap-2">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sarees..."
                  className="flex-1 h-10 px-3 rounded-sm bg-[#005F60]/80 border border-[#C5A059]/40 text-sm text-white placeholder:text-[#D9E5E3]/70 focus:outline-none focus:border-[#E5C98B]"
                />
                <button
                  type="submit"
                  className="h-10 px-3 rounded-sm bg-[#C5A059] text-[#003F46] text-xs font-semibold cursor-pointer"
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
                    `block px-3 py-2.5 rounded-sm text-sm font-medium border luxury-transition ${
                      isActive
                        ? "bg-[#005F60] text-[#E5C98B] border-[#C5A059]/70"
                        : "text-[#FFFDF7] border-transparent hover:bg-[#005F60]/60"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-4 mt-4 border-t border-[#C5A059]/25">
                <p className="px-3 pb-2 text-[11px] uppercase tracking-[0.14em] text-[#E5C98B]/80">
                  More Saree Collections
                </p>
                {SAREE_CATEGORIES.filter(
                  (cat) => !HEADER_NAV_LINKS.some((nav) => nav.path === cat.route)
                ).map((cat) => (
                  <Link
                    key={cat.slug}
                    to={cat.route}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-sm text-sm text-[#D9E5E3] hover:text-[#E5C98B] hover:bg-[#005F60]/50"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="p-4 border-t border-[#C5A059]/35 space-y-2">
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm border border-[#C5A059]/60 text-[#E5C98B] text-sm font-medium"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>View Shopping Cart ({cartCount})</span>
              </Link>
              <a
                href={whatsappHeaderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm bg-[#C5A059] text-[#003F46] text-sm font-semibold"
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
