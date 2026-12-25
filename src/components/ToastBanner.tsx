import { Check, X } from "lucide-react";
import { useStore } from "../context/StoreContext";

export function ToastBanner() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-sm bg-[#003F46] text-[#FFFDF7] border border-[#C5A059] shadow-[0_10px_28px_rgba(0,40,44,0.35)] max-w-[92vw]"
    >
      <span className="h-5 w-5 rounded-full bg-[#C5A059] text-[#003F46] inline-flex items-center justify-center shrink-0">
        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
      </span>
      <span className="text-xs sm:text-sm font-medium truncate">{toast.text}</span>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-[#E5C98B] hover:text-white cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
