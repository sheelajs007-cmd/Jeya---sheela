import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { SAREE_CATEGORIES } from "../data/categories";
import { buildWhatsAppUrl, createGeneralEnquiryMessage } from "../utils/whatsapp";
import { BrandLogo } from "./BrandLogo";
import { PeacockDivider } from "./PeacockDivider";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    createGeneralEnquiryMessage("General Boutique Enquiry")
  );

  return (
    <footer className="bg-[#003F46] text-[#FFFDF7] border-t-2 border-[#C5A059]/70 mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="light" size="md" />
            <p className="font-serif-luxury italic text-lg text-[#E5C98B]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-[#D7E4E2]/85">
              Dedicated exclusively to timeless women&apos;s sarees — curated with traditional
              Indian weaves, graceful colours, and three colour variations for every design.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact on WhatsApp"
                className="h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/50 text-[#E5C98B] hover:bg-[#C5A059] hover:text-[#003F46] luxury-transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow JS Peacock Saree's on Instagram"
                className="h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/50 text-[#E5C98B] hover:bg-[#C5A059] hover:text-[#003F46] luxury-transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email JS Peacock Saree's"
                className="h-9 w-9 inline-flex items-center justify-center rounded-sm border border-[#C5A059]/50 text-[#E5C98B] hover:bg-[#C5A059] hover:text-[#003F46] luxury-transition"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Sarees */}
          <div>
            <h3 className="font-serif-luxury text-xl font-semibold text-[#E5C98B] mb-4">
              Shop Sarees
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#D7E4E2]/90">
              {SAREE_CATEGORIES.slice(0, 12).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={cat.route}
                    className="hover:text-[#E5C98B] transition-colors"
                  >
                    {cat.shortName} Sarees
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Policies */}
          <div>
            <h3 className="font-serif-luxury text-xl font-semibold text-[#E5C98B] mb-4">
              Boutique Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D7E4E2]/90">
              <li>
                <Link to="/home" className="hover:text-[#E5C98B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#E5C98B] transition-colors">
                  All Sarees
                </Link>
              </li>
              <li>
                <Link to="/wedding-collection" className="hover:text-[#E5C98B] transition-colors">
                  Wedding Collection
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#E5C98B] transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#E5C98B] transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E5C98B] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#E5C98B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#E5C98B] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-serif-luxury text-xl font-semibold text-[#E5C98B]">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-[#D7E4E2]/90">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#E5C98B] break-all">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#C5A059] hover:bg-[#E5C98B] text-[#003F46] text-xs font-semibold luxury-transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <PeacockDivider tone="light" className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D7E4E2]/75">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Exclusively Women&apos;s Sarees &middot; Orders confirmed via WhatsApp enquiry</p>
        </div>
      </div>
    </footer>
  );
}
