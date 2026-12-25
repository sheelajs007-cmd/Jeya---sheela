import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Smartphone,
} from "lucide-react";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

// Editable boutique contact & Google Maps configuration
const CONTACT_CONFIG = {
  brandName: "JS PEACOCK SAREE'S",
  email: "sheelajs007@gmail.com",
  phoneDisplay: "+91 9003297465",
  whatsappDigits: "919003297465",
  defaultMapLocation: "Tamil Nadu, India", // Edit this address/city/pincode to set your exact store pin
} as const;

const SAREE_CATEGORY_OPTIONS = [
  "Silk Sarees",
  "Soft Silk Sarees",
  "Cotton Sarees",
  "Banarasi Sarees",
  "Kanchipuram Sarees",
  "Organza Sarees",
  "Chiffon Sarees",
  "Georgette Sarees",
  "Designer Sarees",
  "Wedding Sarees",
  "Stone Work Sarees",
  "Party Wear Sarees",
  "Traditional Sarees",
  "Daily Wear Sarees",
  "Embroidery Sarees",
] as const;

function buildContactWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

interface SubmittedEnquiry {
  name: string;
  contactNumber: string;
  mobile: string;
  email: string;
  category: string;
  message: string;
}

export function ContactPage() {
  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [sareeCategory, setSareeCategory] = useState<string>(SAREE_CATEGORY_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  // Editable Google Maps location state (initialized from CONTACT_CONFIG.defaultMapLocation)
  const [mapInput, setMapInput] = useState<string>(CONTACT_CONFIG.defaultMapLocation);
  const [activeMapLocation, setActiveMapLocation] = useState<string>(
    CONTACT_CONFIG.defaultMapLocation
  );

  const directWhatsAppUrl = buildContactWhatsAppUrl(
    [
      `Hello ${CONTACT_CONFIG.brandName}!`,
      ``,
      `I would like assistance with your saree collection.`,
      ``,
      `Thank you!`,
    ].join("\n")
  );

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeMapLocation
  )}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  const mapExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeMapLocation
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record: SubmittedEnquiry = {
      name: name.trim(),
      contactNumber: contactNumber.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      category: sareeCategory,
      message: message.trim(),
    };
    setSubmitted(record);
  };

  const handleReset = () => {
    setName("");
    setContactNumber("");
    setMobile("");
    setEmail("");
    setSareeCategory(SAREE_CATEGORY_OPTIONS[0]);
    setMessage("");
    setSubmitted(null);
  };

  const handleMapUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = mapInput.trim();
    if (trimmed) {
      setActiveMapLocation(trimmed);
    }
  };

  const composedSubmittedWhatsAppUrl = submitted
    ? buildContactWhatsAppUrl(
        [
          `Hello ${CONTACT_CONFIG.brandName}!`,
          ``,
          `Name: ${submitted.name}`,
          submitted.contactNumber ? `Number: ${submitted.contactNumber}` : "",
          `Mobile: ${submitted.mobile}`,
          `Email: ${submitted.email}`,
          `Saree Category: ${submitted.category}`,
          `Message: ${submitted.message}`,
          ``,
          `Please get back to me. Thank you!`,
        ]
          .filter(Boolean)
          .join("\n")
      )
    : directWhatsAppUrl;

  return (
    <div className="bg-[#F4F7FC] min-h-screen text-[#0F2544]">
      {/* Hero Banner — Premium Blue & White */}
      <section className="bg-gradient-to-br from-[#0A254D] via-[#123D7A] to-[#0B2C5C] text-white border-b border-blue-200/20 py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-200 mb-3">
            We&apos;re Here to Help
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-semibold text-white mb-3">
            Contact {CONTACT_CONFIG.brandName}
          </h1>
          <div className="w-16 h-0.5 bg-white/60 mx-auto mb-4" aria-hidden="true" />
          <p className="text-sm sm:text-base text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
            Reach out for saree enquiries, colour options, bridal selections, bulk festive
            orders, or direct booking assistance.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Details & Direct WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#D4E2F4] rounded-md shadow-[0_8px_28px_rgba(12,42,85,0.06)] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-serif-luxury text-3xl font-semibold text-[#0B2A55]">
                  Contact Details
                </h2>
                <p className="text-sm text-[#4B6280] mt-1">
                  Connect with us directly by phone, email, or WhatsApp chat.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5 p-3.5 rounded-md bg-[#F5F9FF] border border-[#DCE8FA]">
                  <div className="h-10 w-10 rounded-md bg-[#123D7A] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#355A8E]">
                      Phone &amp; WhatsApp
                    </div>
                    <a
                      href={`tel:${CONTACT_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                      className="text-base font-semibold text-[#0B2A55] hover:text-[#1D4ED8] tabular-nums mt-0.5 inline-block"
                    >
                      {CONTACT_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-md bg-[#F5F9FF] border border-[#DCE8FA]">
                  <div className="h-10 w-10 rounded-md bg-[#123D7A] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#355A8E]">
                      Email
                    </div>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="text-sm sm:text-base font-semibold text-[#0B2A55] hover:text-[#1D4ED8] mt-0.5 inline-block break-all"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-md bg-[#F5F9FF] border border-[#DCE8FA]">
                  <div className="h-10 w-10 rounded-md bg-[#123D7A] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#355A8E]">
                      Location
                    </div>
                    <div className="text-sm font-medium text-[#0B2A55] mt-0.5">
                      {activeMapLocation}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 inline-flex items-center justify-center gap-2.5 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,211,102,0.28)] luxury-transition"
              >
                <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
                <span className="text-white">WhatsApp Direct Chat</span>
              </a>
            </div>
          </div>

          {/* Right Column: Customer Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#D4E2F4] rounded-md shadow-[0_8px_28px_rgba(12,42,85,0.06)] p-6 sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  className="py-8 px-4 sm:px-6 text-center space-y-5 bg-[#F4FBF6] border border-[#25D366]/45 rounded-md"
                >
                  <div className="h-14 w-14 mx-auto rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-serif-luxury text-3xl font-semibold text-[#0B2A55]">
                      Enquiry Submitted Successfully!
                    </h2>
                    <p className="text-sm text-[#3E5570] max-w-lg mx-auto">
                      Thank you, <strong className="text-[#0B2A55]">{submitted.name}</strong>. We
                      have received your enquiry for{" "}
                      <strong className="text-[#0B2A55]">{submitted.category}</strong>. You can
                      also send it directly to us on WhatsApp for faster response.
                    </p>
                  </div>

                  <div className="max-w-md mx-auto text-left bg-white border border-[#D4E2F4] rounded-md p-4 text-xs text-[#2B4363] space-y-1.5">
                    <div>
                      <span className="font-semibold text-[#0B2A55]">Customer Name:</span>{" "}
                      {submitted.name}
                    </div>
                    {submitted.contactNumber && (
                      <div>
                        <span className="font-semibold text-[#0B2A55]">Number:</span>{" "}
                        {submitted.contactNumber}
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-[#0B2A55]">Mobile:</span>{" "}
                      {submitted.mobile}
                    </div>
                    <div>
                      <span className="font-semibold text-[#0B2A55]">Email:</span>{" "}
                      {submitted.email}
                    </div>
                    <div>
                      <span className="font-semibold text-[#0B2A55]">Saree Category:</span>{" "}
                      {submitted.category}
                    </div>
                    <div>
                      <span className="font-semibold text-[#0B2A55]">Message:</span>{" "}
                      {submitted.message}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={composedSubmittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-6 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold luxury-transition"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                      <span className="text-white">Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-11 px-6 inline-flex items-center justify-center rounded-md bg-white hover:bg-[#EEF4FC] text-[#0B2A55] border border-[#123D7A]/40 text-sm font-semibold cursor-pointer luxury-transition"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-serif-luxury text-3xl font-semibold text-[#0B2A55]">
                      Send Us an Enquiry
                    </h2>
                    <p className="text-sm text-[#4B6280] mt-1">
                      Fill in your details below and click submit, or chat with us directly on
                      WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
                      >
                        Customer Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-number"
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
                      >
                        Number
                      </label>
                      <input
                        id="contact-number"
                        type="tel"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="Enter contact number (optional)"
                        className="w-full h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-mobile"
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55] inline-flex items-center gap-1"
                      >
                        <Smartphone className="w-3.5 h-3.5 text-[#123D7A]" />
                        <span>
                          Mobile <span className="text-red-600">*</span>
                        </span>
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
                      >
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-category"
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
                      >
                        Saree Category <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-category"
                        required
                        value={sareeCategory}
                        onChange={(e) => setSareeCategory(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none"
                      >
                        {SAREE_CATEGORY_OPTIONS.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
                    >
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your saree enquiry, preferred colour, quantity, or occasion details..."
                      className="w-full p-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex-1 sm:flex-none px-8 h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#123D7A] hover:bg-[#0A254D] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(18,61,122,0.22)] cursor-pointer luxury-transition"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Enquiry</span>
                    </button>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none px-7 h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,211,102,0.25)] luxury-transition"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                      <span className="text-white">WhatsApp Direct Chat</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Section with Editable Location */}
        <div className="bg-white border border-[#D4E2F4] rounded-md shadow-[0_8px_28px_rgba(12,42,85,0.06)] overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-[#DCE8FA] bg-[#F8FBFF] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#0B2A55] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#123D7A]" />
                <span>Find Us on Google Maps</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#4B6280] mt-0.5">
                Showing: <strong className="text-[#0B2A55]">{activeMapLocation}</strong> — edit the
                location below or update <code className="text-xs">defaultMapLocation</code> in{" "}
                <code className="text-xs">ContactPage.tsx</code>.
              </p>
            </div>

            <form
              onSubmit={handleMapUpdate}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto"
            >
              <label htmlFor="editable-map-location" className="sr-only">
                Editable store location
              </label>
              <input
                id="editable-map-location"
                type="text"
                value={mapInput}
                onChange={(e) => setMapInput(e.target.value)}
                placeholder="Enter street, area, city, or pincode"
                className="h-10 sm:w-72 px-3 rounded-md bg-white border border-[#C6D8F0] text-sm text-[#0F2544] focus:border-[#123D7A] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-md bg-[#123D7A] hover:bg-[#0A254D] text-white text-xs font-semibold cursor-pointer luxury-transition whitespace-nowrap"
              >
                Update Map
              </button>
              <a
                href={mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-md bg-white hover:bg-[#EEF4FC] text-[#123D7A] border border-[#123D7A]/35 text-xs font-semibold whitespace-nowrap luxury-transition"
              >
                <span>Open Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </form>
          </div>

          <div className="w-full h-[360px] sm:h-[420px] bg-[#EAF0F8]">
            <iframe
              title={`${CONTACT_CONFIG.brandName} Google Map — ${activeMapLocation}`}
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
