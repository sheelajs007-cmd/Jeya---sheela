import React, { useState } from "react";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { buildWhatsAppUrl, createGeneralEnquiryMessage } from "../utils/whatsapp";
import { PeacockDivider } from "../components/PeacockDivider";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export function ContactPage() {
  const [name, setName] = useState("");
  const [sareeInterest, setSareeInterest] = useState("Silk & Kanchipuram Sarees");
  const [message, setMessage] = useState("");

  const handleWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const composed = [
      `Hello ${SITE_CONFIG.name}!`,
      ``,
      name.trim() ? `Name: ${name.trim()}` : "",
      `Interested In: ${sareeInterest}`,
      message.trim() ? `Message: ${message.trim()}` : `Please share more details about your collection.`,
      ``,
      `Thank you!`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl(composed);
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    createGeneralEnquiryMessage("Direct Boutique Support")
  );

  return (
    <div className="bg-[#FFFDF7] min-h-screen">
      <section className="peacock-mesh-bg text-[#FFFDF7] border-b border-[#C5A059]/60 py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-[#E5C98B] mb-2">
            We&apos;re Here to Help
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#E5C98B] mb-3">
            Contact JS PEACOCK SAREE&apos;S
          </h1>
          <PeacockDivider tone="light" className="mb-4" />
          <p className="text-sm sm:text-base text-[#E2ECEB]/90 max-w-2xl mx-auto">
            Reach out for colour pairing assistance, bridal saree enquiries, bulk festive orders, or delivery details.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#C5A059]/45 rounded-sm p-6 sm:p-7 space-y-6">
              <h2 className="font-serif-luxury text-3xl font-semibold text-[#003F46]">
                Boutique Details
              </h2>

              <div className="space-y-4 text-sm text-[#314244]">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-sm bg-[#005F60]/10 text-[#005F60] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.12em] text-[#8E6F31]">
                      WhatsApp &amp; Phone
                    </div>
                    <div className="font-semibold text-[#003F46] tabular-nums mt-0.5">
                      {SITE_CONFIG.phoneDisplay}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-sm bg-[#005F60]/10 text-[#005F60] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.12em] text-[#8E6F31]">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium text-[#003F46] hover:text-[#005F60] mt-0.5 inline-block break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-sm bg-[#005F60]/10 text-[#005F60] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.12em] text-[#8E6F31]">Instagram</div>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#003F46] hover:text-[#005F60] mt-0.5 inline-block"
                    >
                      {SITE_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-sm bg-[#005F60]/10 text-[#005F60] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.12em] text-[#8E6F31]">
                      Customer Support Hours
                    </div>
                    <div className="text-[#003F46] mt-0.5">{SITE_CONFIG.supportHours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-sm bg-[#005F60]/10 text-[#005F60] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.12em] text-[#8E6F31]">Location</div>
                    <div className="text-[#003F46] mt-0.5">{SITE_CONFIG.location}</div>
                  </div>
                </div>
              </div>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-sm bg-[#0D6B4F] hover:bg-[#08533D] text-white text-sm font-semibold border border-[#C5A059]/60 luxury-transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Direct WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* WhatsApp Enquiry Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleWhatsAppEnquiry}
              className="bg-white border border-[#C5A059]/45 rounded-sm p-6 sm:p-8 space-y-5"
            >
              <div>
                <h2 className="font-serif-luxury text-3xl font-semibold text-[#003F46]">
                  Send a WhatsApp Enquiry
                </h2>
                <p className="text-sm text-[#4A5A5C] mt-1">
                  Share your preference below to open a pre-filled WhatsApp message to our boutique team.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003F46]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 px-3.5 rounded-sm bg-[#FFFDF7] border border-[#C5A059]/50 text-sm text-[#172325] focus:border-[#005F60] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-category" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003F46]">
                  Saree Category
                </label>
                <select
                  id="contact-category"
                  value={sareeInterest}
                  onChange={(e) => setSareeInterest(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm bg-[#FFFDF7] border border-[#C5A059]/50 text-sm text-[#172325] focus:border-[#005F60] focus:outline-none"
                >
                  <option>Silk &amp; Kanchipuram Sarees</option>
                  <option>Banarasi Silk Sarees</option>
                  <option>Soft Silk Sarees</option>
                  <option>Cotton &amp; Daily Wear Sarees</option>
                  <option>Organza, Chiffon &amp; Georgette Sarees</option>
                  <option>Designer, Stone Work &amp; Embroidery Sarees</option>
                  <option>Wedding &amp; Bridal Saree Collection</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#003F46]">
                  Message / Colour Preference
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the occasion, saree style, or colour you are looking for..."
                  className="w-full p-3.5 rounded-sm bg-[#FFFDF7] border border-[#C5A059]/50 text-sm text-[#172325] focus:border-[#005F60] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 h-12 inline-flex items-center justify-center gap-2 rounded-sm bg-[#005F60] hover:bg-[#003F46] text-[#FFFDF7] text-sm font-semibold border border-[#C5A059] cursor-pointer luxury-transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Open Enquiry in WhatsApp</span>
              </button>

              <p className="text-[11px] text-[#5B6B6D]">
                Your enquiry is not submitted automatically. Clicking the button opens WhatsApp where you can review and send your message directly.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
