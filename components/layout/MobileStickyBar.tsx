// components/layout/MobileStickyBar.tsx
// Sticky bottom Call + WhatsApp conversion bar on mobile viewports (< 768px)

import { site } from '@/content/site';

export function MobileStickyBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#F4F6FC]/95 backdrop-blur-lg border-t border-[#D2DCF0] px-4 py-2.5 flex items-center gap-3 shadow-[0_-8px_30px_rgba(11,21,54,0.08)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <a
        href={site.contact.phoneHref}
        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#0B1536]/25 bg-[#FFFFFF] text-[#0B1536] text-sm font-semibold hover:border-[#E5232E] transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-[#E5232E]" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25z" />
        </svg>
        <span>Call</span>
      </a>

      <a
        href={`${site.contact.whatsappUrl}&text=${encodeURIComponent(
          "Hi Indograce Projects, I'd like a free quote."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#E5232E] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(229,35,46,0.38)] hover:bg-[#C8141F] transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.858L.057 23.804a.75.75 0 0 0 .92.919l6.012-1.47A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.015-1.374l-.36-.214-3.713.908.934-3.619-.235-.372A9.818 9.818 0 1 1 12 21.818z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
