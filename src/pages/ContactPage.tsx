import React, { useState } from "react";
import {
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Star,
} from "lucide-react";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

// Editable boutique contact & Google Maps configuration
const CONTACT_CONFIG = {
  brandName: "JS PEACOCK SAREE'S",
  email: "sheelajs007@gmail.com",
  phoneDisplay: "+91 9003297465",
  whatsappDigits: "919003297465",
  defaultMapLocation: "M.Thangammalpuram, Tuticorin, Tamil Nadu, India", // Edit this address/city/pincode to set your exact store pin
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

export function ContactPage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [sareeCategory, setSareeCategory] = useState<string>(SAREE_CATEGORY_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");

  // Customer Feedback state (sent directly to WhatsApp, no backend database)
  const [feedbackName, setFeedbackName] = useState("");
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackError, setFeedbackError] = useState("");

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

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMobile = mobile.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMobile) {
      setFormError("Please enter both your Customer Name and Mobile number before opening WhatsApp.");
      return;
    }

    setFormError("");
    const composedUrl = buildContactWhatsAppUrl(
      [
        `Hello ${CONTACT_CONFIG.brandName}!`,
        ``,
        `Customer Name: ${trimmedName}`,
        `Mobile: ${trimmedMobile}`,
        `Saree Category: ${sareeCategory}`,
        trimmedMessage ? `Message: ${trimmedMessage}` : "",
        ``,
        `Please get back to me. Thank you!`,
      ]
        .filter(Boolean)
        .join("\n")
    );
    window.open(composedUrl, "_blank", "noopener,noreferrer");
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = feedbackName.trim();
    const trimmedComment = feedbackComment.trim();

    if (!trimmedName || !trimmedComment) {
      setFeedbackError("Please enter your Customer Name and Feedback comment before sending on WhatsApp.");
      return;
    }

    setFeedbackError("");
    const feedbackUrl = buildContactWhatsAppUrl(
      [
        `Hello ${CONTACT_CONFIG.brandName}!`,
        ``,
        `Customer Feedback:`,
        `Customer Name: ${trimmedName}`,
        `Rating: ${feedbackRating} / 5 Stars`,
        `Feedback: ${trimmedComment}`,
        ``,
        `Thank you!`,
      ].join("\n")
    );
    window.open(feedbackUrl, "_blank", "noopener,noreferrer");
  };

  const handleMapUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = mapInput.trim();
    if (trimmed) {
      setActiveMapLocation(trimmed);
    }
  };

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
              <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="font-serif-luxury text-3xl font-semibold text-[#0B2A55]">
                    Send Us an Enquiry
                  </h2>
                  <p className="text-sm text-[#4B6280] mt-1">
                    Fill in your details below and click WhatsApp Direct Chat to send your enquiry.
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-md bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 font-medium"
                  >
                    {formError}
                  </div>
                )}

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
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="Enter your full name"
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
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="+91 9876543210"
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
                    className="flex-1 sm:flex-none px-7 h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,211,102,0.25)] cursor-pointer luxury-transition"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span className="text-white">WhatsApp Direct Chat</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Customer Feedback Section */}
        <div className="bg-white border border-[#D4E2F4] rounded-md shadow-[0_8px_28px_rgba(12,42,85,0.06)] p-6 sm:p-8">
          <form onSubmit={handleFeedbackSubmit} noValidate className="space-y-5">
            <div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#0B2A55]">
                Customer Feedback
              </h2>
              <p className="text-sm text-[#4B6280] mt-1">
                Share your experience with our sarees and send your feedback directly to us on
                WhatsApp.
              </p>
            </div>

            {feedbackError && (
              <div
                role="alert"
                className="p-3 rounded-md bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 font-medium"
              >
                {feedbackError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="space-y-1.5">
                <label
                  htmlFor="feedback-name"
                  className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
                >
                  Customer Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  required
                  value={feedbackName}
                  onChange={(e) => {
                    setFeedbackName(e.target.value);
                    if (feedbackError) setFeedbackError("");
                  }}
                  placeholder="Enter your name"
                  className="w-full h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55] block">
                  Rating (1 to 5 Stars) <span className="text-red-600">*</span>
                </span>
                <div
                  className="h-11 px-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] inline-flex items-center gap-1.5 w-full"
                  role="group"
                  aria-label="Select rating from 1 to 5 stars"
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= feedbackRating;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFeedbackRating(star)}
                        aria-label={`Rate ${star} ${star === 1 ? "star" : "stars"}`}
                        aria-pressed={star === feedbackRating}
                        className="p-0.5 cursor-pointer transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            active ? "text-amber-500 fill-amber-400" : "text-[#B5C6DC]"
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-semibold text-[#0B2A55] tabular-nums">
                    {feedbackRating} / 5
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="feedback-comment"
                className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0B2A55]"
              >
                Feedback Comment <span className="text-red-600">*</span>
              </label>
              <textarea
                id="feedback-comment"
                rows={3}
                required
                value={feedbackComment}
                onChange={(e) => {
                  setFeedbackComment(e.target.value);
                  if (feedbackError) setFeedbackError("");
                }}
                placeholder="Tell us what you loved about the saree fabric, colour, or service..."
                className="w-full p-3.5 rounded-md bg-[#F9FBFF] border border-[#C6D8F0] text-sm text-[#0F2544] placeholder:text-[#7890AD] focus:border-[#123D7A] focus:ring-2 focus:ring-[#123D7A]/15 focus:outline-none resize-none"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="w-full sm:w-auto px-7 h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(37,211,102,0.25)] cursor-pointer luxury-transition"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span className="text-white">Send Feedback on WhatsApp</span>
              </button>
            </div>
          </form>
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
