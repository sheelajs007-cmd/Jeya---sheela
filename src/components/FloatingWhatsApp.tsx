import { buildWhatsAppUrl, createGeneralEnquiryMessage } from "../utils/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    createGeneralEnquiryMessage("Saree Enquiry")
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or enquire on WhatsApp"
      title="Order via WhatsApp"
      className="fixed bottom-5 right-5 z-40 h-13 w-13 sm:h-14 sm:w-14 rounded-full bg-[#0D6B4F] hover:bg-[#08533D] text-white border-2 border-[#E5C98B] shadow-[0_8px_24px_rgba(0,63,70,0.32)] flex items-center justify-center luxury-transition hover:scale-105"
    >
      <WhatsAppIcon className="w-6 h-6" />
    </a>
  );
}
