// components/layout/FloatingWhatsApp.tsx
// Bottom-right floating WhatsApp action button with pulsing red ring

import { site } from '@/content/site';

export function FloatingWhatsApp() {
  return (
    <div className="hidden md:block fixed bottom-6 right-6 z-40">
      <a
        href={`${site.contact.whatsappUrl}&text=${encodeURIComponent(
          "Hi Indograce Projects, I'd like to enquire about a steel building quote."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Indograce Projects"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#E5232E] text-white shadow-[0_0_40px_rgba(229,35,46,0.6)] hover:bg-[#FF4B55] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4B55]"
      >
        {/* Pulsing red ring */}
        <span
          className="absolute inset-0 rounded-full border-2 border-[#FF4B55] animate-wa-pulse pointer-events-none"
          aria-hidden="true"
        />
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 relative z-10" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.858L.057 23.804a.75.75 0 0 0 .92.919l6.012-1.47A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.015-1.374l-.36-.214-3.713.908.934-3.619-.235-.372A9.818 9.818 0 1 1 12 21.818z" />
        </svg>
        <span className="sr-only">WhatsApp Indograce Projects</span>
      </a>
    </div>
  );
}

