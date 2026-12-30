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
      {/* 1. LUXURY HERO SECTION — Deep Royal Red & White */}
      <section className="relative bg-gradient-to-br from-[#4D0512] via-[#6D0B1E] to-[#3B030D] text-white border-b-2 border-[#C5A059] overflow-hidden">
        {/* Decorative subtle inner gold frame */}
        <div
          className="pointer-events-none absolute inset-4 sm:inset-6 border border-white/20"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 max-w-xl">
              <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-white/90 mb-4">
                {SITE_CONFIG.tagline}
              </p>

              <h1
                className="font-serif-luxury text-white font-semibold tracking-[0.04em] leading-[1.08] mb-5"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)", textWrap: "balance" }}
              >
                The Art of Elegant Draping
              </h1>

              <p className="font-serif-luxury italic text-xl sm:text-2xl text-white/95 mb-4">
                Discover Timeless Beauty in Every Thread.
              </p>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-8 max-w-lg">
                Explore our beautiful collection of traditional and contemporary sarees,
                carefully selected to make every occasion special. Every design is available
                in three distinctive colour variations.
              </p>

              <div className="flex flex-wrap items-start gap-4">
                <Link
                  to="/collections"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-transparent hover:bg-white/10 text-white border border-white text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase luxury-transition whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <div className="flex flex-col items-stretch gap-3">
                  <Link
                    to="/wedding-collection"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#FFB800] hover:bg-[#FFC933] text-[#1A1A1A] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase luxury-transition whitespace-nowrap shadow-[0_6px_18px_rgba(0,0,0,0.22)]"
                  >
                    <span>Shop Now</span>
                  </Link>
                  <a
                    href={silkSareesWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-bold tracking-[0.12em] uppercase luxury-transition whitespace-nowrap shadow-[0_6px_18px_rgba(0,0,0,0.22)]"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[390px] p-2.5 border border-[#FFB800]/65 bg-[#3B030D]/55 rounded-sm shadow-[0_18px_46px_rgba(0,0,0,0.38)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#DDD9D3]">
                  <img
                    src="/images/sarees/wedding/bridal-zari-crimson-red-emerald.jpg"
                    alt="Traditional crimson red and emerald green bridal zari woven silk saree"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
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
