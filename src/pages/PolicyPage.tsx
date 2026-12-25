import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../config/site";
import { PeacockDivider } from "../components/PeacockDivider";

interface PolicyPageProps {
  type: "privacy" | "terms";
}

export function PolicyPage({ type }: PolicyPageProps) {
  const isPrivacy = type === "privacy";

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="peacock-mesh-bg text-[#FFFDF7] border-b border-[#C5A059]/60 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#E5C98B] mb-2">
            {isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
          </h1>
          <PeacockDivider tone="light" />
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-[#C5A059]/40 rounded-sm p-7 sm:p-10 space-y-6 text-sm leading-relaxed text-[#2C3E40]">
          {isPrivacy ? (
            <>
              <p>
                At <strong>{SITE_CONFIG.name}</strong>, we respect your privacy. This storefront operates as a frontend-only online boutique catalogue with no online payment processing or account database.
              </p>
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46]">
                  Local Browser Storage
                </h2>
                <p>
                  Your Shopping Cart and Wishlist selections are saved solely in your device&apos;s browser using LocalStorage so your items remain available when you refresh the page. Clearing your browser data removes these items.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46]">
                  WhatsApp Enquiries
                </h2>
                <p>
                  When you click any Order via WhatsApp button, your device opens WhatsApp with a pre-filled message listing your selected saree, colour, quantity, and price. No information is transmitted unless you choose to send that message in WhatsApp.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46]">
                  Contact
                </h2>
                <p>
                  For any privacy questions, email us at{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#005F60] underline">
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <p>
                Welcome to <strong>{SITE_CONFIG.name}</strong>. By browsing this website, you agree to the following terms governing product listings and WhatsApp order enquiries.
              </p>
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46]">
                  Women&apos;s Sarees Only
                </h2>
                <p>
                  {SITE_CONFIG.name} showcases and accepts enquiries exclusively for women&apos;s sarees across our fifteen listed categories.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46]">
                  Ordering &amp; Confirmation
                </h2>
                <p>
                  Submitting items via WhatsApp constitutes an order enquiry, not an automatically confirmed purchase. Stock availability, shipping timelines, and payment details are shared directly by our team in WhatsApp before confirmation.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-serif-luxury text-2xl font-semibold text-[#003F46]">
                  Colour Representation
                </h2>
                <p>
                  Each saree design displays three colour variations of the same weave and border style. Slight variations in perceived tone may occur due to screen calibration and natural or studio lighting.
                </p>
              </section>
            </>
          )}

          <div className="pt-4 border-t border-[#C5A059]/25">
            <Link
              to="/home"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#005F60] border-b border-[#C5A059] pb-1"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
