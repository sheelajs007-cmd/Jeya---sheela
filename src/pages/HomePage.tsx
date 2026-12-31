import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { SAREE_CATEGORIES } from "../data/categories";
import { getBestSellers, getNewArrivals } from "../data/sarees";
import { SAMPLE_REVIEWS } from "../data/reviews";
import { SITE_CONFIG } from "../config/site";
import {
  buildDirectWhatsAppUrl,
  buildWhatsAppUrl,
  createCategoryOrderMessage,
  createGeneralEnquiryMessage,
} from "../utils/whatsapp";
import { PeacockDivider } from "../components/PeacockDivider";
import { ProductCard } from "../components/ProductCard";
import { SareeImage } from "../components/SareeImage";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export function HomePage() {
  const newArrivals = getNewArrivals().slice(0, 6);
  const bestSellers = getBestSellers().slice(0, 6);
  const whatsappUrl = buildWhatsAppUrl(
    createGeneralEnquiryMessage("Boutique Assistance")
  );
  const silkSareesWhatsAppUrl = buildWhatsAppUrl(
    createCategoryOrderMessage("Silk Sarees")
  );

  return (
    <div className="bg-[#FFFDF7]">
      {/* 1. LUXURY HERO SECTION — Royal Maroon & Gold Theme (no duplicate navbar) */}
      <section className="relative bg-gradient-to-br from-[#2B0209] via-[#5E0819] to-[#3A030E] text-white border-b-2 border-[#C5A059] overflow-hidden">
        {/* Subtle silk drapery & gold zari background accents */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 1440 720"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="heroZariPattern" width="64" height="64" patternUnits="userSpaceOnUse">
              <path
                d="M32 3 L61 32 L32 61 L3 32 Z"
                fill="none"
                stroke="#E5C98B"
                strokeWidth="0.6"
                opacity="0.1"
              />
              <circle cx="32" cy="32" r="1.8" fill="#E5C98B" opacity="0.11" />
            </pattern>
            <linearGradient id="heroGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E9BD62" stopOpacity="0" />
              <stop offset="35%" stopColor="#F7DF9D" stopOpacity="0.34" />
              <stop offset="68%" stopColor="#C78D31" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F7DF9D" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroSilkFold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A61934" stopOpacity="0.38" />
              <stop offset="55%" stopColor="#4A0412" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#210107" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <rect width="1440" height="720" fill="url(#heroZariPattern)" />
          <path
            d="M-60 90 C220 210, 440 40, 760 165 C1060 280, 1260 95, 1520 190 L1520 -20 L-60 -20 Z"
            fill="url(#heroSilkFold)"
            opacity="0.7"
          />
          <path
            d="M-40 620 C240 470, 480 650, 820 510 C1110 390, 1300 540, 1520 360 L1520 750 L-40 750 Z"
            fill="url(#heroSilkFold)"
            opacity="0.82"
          />
          <path
            d="M-40 555 C260 430, 500 595, 840 470 C1120 365, 1300 495, 1520 315"
            fill="none"
            stroke="url(#heroGoldRibbon)"
            strokeWidth="2.2"
          />
          <path
            d="M-40 568 C260 443, 500 608, 840 483 C1120 378, 1300 508, 1520 328"
            fill="none"
            stroke="url(#heroGoldRibbon)"
            strokeWidth="0.9"
            opacity="0.65"
          />
        </svg>

        {/* Warm ambient spotlight behind right-side portrait */}
        <div
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full bg-[radial-gradient(circle,rgba(232,184,84,0.28)_0%,rgba(128,16,38,0.18)_45%,transparent_72%)] blur-2xl"
          aria-hidden="true"
        />

        {/* Delicate antique gold inner hairline frame */}
        <div
          className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#E5C98B]/25 rounded-[2px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-10 lg:px-16 py-10 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              <div className="inline-flex items-center justify-center lg:justify-start gap-3 mb-4 sm:mb-5">
                <span className="hidden sm:block w-8 h-px bg-gradient-to-r from-transparent to-[#F2CF78]" />
                <p className="text-[10.5px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.24em] uppercase text-[#F5D98E]">
                  {SITE_CONFIG.tagline}
                </p>
                <span className="hidden sm:block w-8 h-px bg-gradient-to-l from-transparent to-[#F2CF78]" />
              </div>

              <h1
                className="font-serif-luxury font-semibold tracking-[0.02em] leading-[1.05] mb-5 text-white drop-shadow-[0_4px_18px_rgba(18,0,4,0.55)]"
                style={{ fontSize: "clamp(2.4rem, 5.2vw, 4.65rem)", textWrap: "balance" }}
              >
                <span className="block">The Art of</span>
                <span className="block bg-gradient-to-b from-[#FFFBE8] via-[#F7DC91] to-[#D49C39] bg-clip-text text-transparent">
                  Elegant Draping
                </span>
              </h1>

              <p className="font-serif-luxury italic text-xl sm:text-2xl lg:text-[26px] text-[#FDECCF] mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Discover Timeless Beauty in Every Thread.
              </p>

              <p className="text-sm sm:text-base text-[#FFF4E6]/85 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                Explore our beautiful collection of traditional and contemporary sarees,
                carefully selected to make every occasion special. Every design is crafted
                with rich weaves and curated colour variations.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-start justify-center lg:justify-start gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto lg:mx-0">
                <Link
                  to="/collections"
                  className="inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-sm bg-[#2B0209]/35 hover:bg-white/10 text-white border border-white/90 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase luxury-transition whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="flex flex-col items-stretch gap-3">
                  <Link
                    to="/wedding-collection"
                    className="inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-sm bg-gradient-to-b from-[#FFCA2C] to-[#FFB800] hover:from-[#FFD34D] hover:to-[#FFC420] text-[#24040A] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase luxury-transition whitespace-nowrap shadow-[0_8px_22px_rgba(255,184,0,0.28)]"
                  >
                    <span>Shop Now</span>
                  </Link>
                  <a
                    href={silkSareesWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-sm bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold tracking-[0.1em] uppercase luxury-transition whitespace-nowrap shadow-[0_8px_22px_rgba(37,211,102,0.3)]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Model Portrait inside Royal Golden Arch Frame (unaltered original photo) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[295px] sm:max-w-[385px] lg:max-w-[420px]">
                {/* Crown lotus ornament */}
                <svg
                  className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 w-24 h-12 z-20 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
                  viewBox="0 0 120 60"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="archLotus" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF6D6" />
                      <stop offset="55%" stopColor="#E6BD61" />
                      <stop offset="100%" stopColor="#A97420" />
                    </linearGradient>
                  </defs>
                  <path d="M60 4 C69 20, 71 31, 60 42 C49 31, 51 20, 60 4 Z" fill="url(#archLotus)" stroke="#7E5010" strokeWidth="1" />
                  <path d="M60 40 C43 34, 34 22, 42 12 C51 19, 55 29, 60 40 Z" fill="url(#archLotus)" stroke="#7E5010" strokeWidth="0.8" />
                  <path d="M60 40 C77 34, 86 22, 78 12 C69 19, 65 29, 60 40 Z" fill="url(#archLotus)" stroke="#7E5010" strokeWidth="0.8" />
                  <path d="M60 42 C34 42, 20 33, 24 21 C38 26, 48 34, 60 42 Z" fill="url(#archLotus)" opacity="0.92" />
                  <path d="M60 42 C86 42, 100 33, 96 21 C82 26, 72 34, 60 42 Z" fill="url(#archLotus)" opacity="0.92" />
                  <circle cx="60" cy="29" r="4.5" fill="#FFFDF2" />
                </svg>

                {/* Double-rimmed golden arch frame */}
                <div className="relative p-2.5 sm:p-3 rounded-t-[999px] rounded-b-sm bg-gradient-to-b from-[#F5DB94] via-[#C9963A] to-[#9A6B1C] shadow-[0_22px_54px_rgba(12,0,3,0.62)]">
                  <div className="p-1.5 rounded-t-[999px] rounded-b-[2px] bg-[#3B030E] border border-[#F2CF78]/50">
                    <div className="relative aspect-[1340/1830] w-full overflow-hidden rounded-t-[999px] rounded-b-[2px] bg-[#2B0209]">
                      <img
                        src="/images/brand/hero-model-maroon-gold.jpg"
                        alt="Woman wearing a royal maroon and gold silk saree"
                        className="absolute max-w-none pointer-events-none select-none"
                        style={{
                          width: "194.85%",
                          height: "190.22%",
                          left: "-41.04%",
                          top: "-83.5%",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Stepped gold plinth base */}
                <div className="mx-2 h-2.5 rounded-b-[3px] bg-gradient-to-r from-[#A67322] via-[#F7DC91] to-[#A67322] shadow-[0_8px_18px_rgba(0,0,0,0.45)]" />
                <div className="mx-6 h-1.5 rounded-b-[3px] bg-gradient-to-r from-[#875814] via-[#D9A74A] to-[#875814]" />
              </div>
            </div>
          </div>
        </div>

        {/* Dancing Royal Peacock Video — Right Side Only (autoPlay, muted, loop) */}
        <div className="relative z-10 flex justify-center pb-8 px-5 sm:px-10 min-[1360px]:p-0 min-[1360px]:block min-[1360px]:absolute min-[1360px]:bottom-14 min-[1360px]:right-[478px] 2xl:right-[515px] pointer-events-none">
          <div
            className="relative w-full max-w-[300px] sm:max-w-[330px] min-[1360px]:w-[290px] aspect-[506/336] overflow-hidden"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 54% 54% at 50% 52%, #000 56%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 54% 54% at 50% 52%, #000 56%, transparent 100%)",
            }}
          >
            <video
              src="/videos/peacock-dance.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Dancing royal peacock animation"
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      </section>

      {/* 2. ALL 15 SAREE CATEGORIES */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8E6F31] mb-2">
            Curated Boutique Collections
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#003F46] mb-3">
            Explore Saree Categories
          </h2>
          <PeacockDivider className="mb-4" />
          <p className="text-sm sm:text-base text-[#4A5A5C]">
            Browse all fifteen signature women&apos;s saree collections — from heritage Kanchipuram
            and Banarasi silks to featherlight organza, daily wear cotton, and evening stone work.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {SAREE_CATEGORIES.map((category) => {
            const categoryWhatsAppUrl = buildWhatsAppUrl(
              createCategoryOrderMessage(category.name)
            );
            return (
              <div
                key={category.slug}
                className="group flex flex-col bg-white border border-[#C5A059]/35 hover:border-[#C5A059] rounded-sm overflow-hidden shadow-[0_2px_10px_rgba(0,63,70,0.04)] hover:shadow-[0_10px_24px_rgba(0,63,70,0.12)] luxury-transition hover:-translate-y-0.5"
              >
                <Link
                  to={category.route}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#F9F7F2] block"
                >
                  <SareeImage
                    baseImageSrc={category.previewImage}
                    color={category.previewColor}
                    alt={category.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#003F46]/90 via-[#003F46]/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 text-left">
                    <h3 className="font-serif-luxury text-lg sm:text-xl font-semibold text-[#E5C98B] leading-tight">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-[#FFFDF7]/85 truncate mt-0.5">
                      {category.tagline}
                    </p>
                  </div>
                </Link>
                <div className="p-2.5 bg-white border-t border-[#C5A059]/25">
                  <a
                    href={categoryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1 sm:gap-1.5 py-2 px-1.5 sm:px-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-[10.5px] sm:text-xs font-semibold rounded-sm luxury-transition whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className="bg-white border-y border-[#C5A059]/30 py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8E6F31] mb-1.5">
                Fresh From Our Looms
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#003F46]">
                New Arrivals
              </h2>
              <p className="text-sm text-[#4A5A5C] mt-1.5">
                Select any of the three matching colour thumbnails beneath each saree to preview the exact shade.
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#005F60] hover:text-[#003F46] border-b border-[#C5A059] pb-1 whitespace-nowrap self-start sm:self-auto"
            >
              <span>View All Sarees</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {newArrivals.map((saree, idx) => (
              <ProductCard key={saree.id} product={saree} initialColorIndex={idx % 3} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEST SELLING COLLECTION */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8E6F31] mb-2">
            Signature Boutique Favourites
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#003F46] mb-3">
            Best Selling Collection
          </h2>
          <PeacockDivider className="mb-4" />
          <p className="text-sm sm:text-base text-[#4A5A5C]">
            Traditional silk, breathable cotton, evening party wear, bridal heirloom, and stone work
            designs — each presented in three carefully paired colours.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {bestSellers.map((saree, idx) => (
            <ProductCard
              key={saree.id}
              product={saree}
              initialColorIndex={(idx + 1) % 3}
            />
          ))}
        </div>
      </section>

      {/* 5. ABOUT JS PEACOCK SAREE'S */}
      <section className="peacock-mesh-bg text-[#FFFDF7] border-y-2 border-[#C5A059] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#E5C98B]">
                Our Heritage &amp; Craft
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#E5C98B] leading-tight">
                About JS PEACOCK SAREE&apos;S
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#E7EFEE]">
                At JS PEACOCK SAREE&apos;S, we celebrate the timeless elegance of Indian sarees.
                Our collection brings together traditional craftsmanship, beautiful colours and
                modern styles to make every woman feel special.
              </p>
              <p className="text-sm leading-relaxed text-[#D2DFDE]/85">
                Every saree in our boutique is offered in three curated shades of the exact same
                design, so you can compare your favourite weave side by side before sending a
                direct WhatsApp enquiry for personalised assistance.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#C5A059]/35">
                <div>
                  <div className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#E5C98B] tabular-nums">
                    15
                  </div>
                  <div className="text-xs text-[#D7E4E2]/85 mt-0.5">Saree Categories</div>
                </div>
                <div>
                  <div className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#E5C98B] tabular-nums">
                    3
                  </div>
                  <div className="text-xs text-[#D7E4E2]/85 mt-0.5">Colours Per Design</div>
                </div>
                <div>
                  <div className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#E5C98B]">
                    100%
                  </div>
                  <div className="text-xs text-[#D7E4E2]/85 mt-0.5">Women&apos;s Sarees</div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#C5A059] hover:bg-[#E5C98B] text-[#003F46] text-xs font-semibold uppercase tracking-[0.12em] luxury-transition"
                >
                  <span>Visit Contact Page</span>
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold uppercase tracking-[0.12em] luxury-transition"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative p-3 border border-[#C5A059]/65 bg-[#003F46]/40">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/sarees/kanchipuram/vaira-oosi-royal-purple-teal.jpg"
                    alt="JS Peacock Saree's Kanchipuram handloom vaira oosi soft silk saree"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAMPLE CUSTOMER REVIEWS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8E6F31] mb-2">
            Sample Reviews
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#003F46] mb-3">
            Words of Appreciation
          </h2>
          <PeacockDivider className="mb-4" />
          <p className="text-xs sm:text-sm text-[#5B6B6D]">
            These entries are sample review previews displayed for layout demonstration until
            verified customer reviews are collected and published.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col p-6 bg-white border border-[#C5A059]/40 rounded-sm shadow-[0_2px_12px_rgba(0,63,70,0.04)]"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-0.5 text-[#C5A059]" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] uppercase tracking-[0.12em] text-[#7D6535]">
                  Sample Review
                </span>
              </div>

              <p className="text-sm text-[#314244] leading-relaxed mb-5 flex-1">
                &ldquo;{review.comment}&rdquo;
              </p>

              <div className="pt-3 border-t border-[#C5A059]/20">
                <div className="font-serif-luxury text-lg font-semibold text-[#003F46]">
                  {review.name}
                </div>
                <div className="text-xs text-[#6B7A7C]">
                  {review.city} &middot; {review.sareeType}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
