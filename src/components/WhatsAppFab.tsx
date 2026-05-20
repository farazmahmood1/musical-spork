import { Whatsapp } from "@/components/icons/brand"
import { BRAND } from "@/lib/constants"

export function WhatsAppFab() {
  return (
    <a
      href={BRAND.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Stormpixels on WhatsApp"
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 group"
    >
      <span className="fab-pulse relative inline-flex items-center justify-center size-14 md:size-16 rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.5)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-white">
        <Whatsapp className="size-7 md:size-8" />
      </span>
      {/* Hover label */}
      <span className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-3 py-1.5 rounded-sm bg-surface border border-line text-text text-xs whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none hidden sm:block">
        Chat on WhatsApp
      </span>
    </a>
  )
}
