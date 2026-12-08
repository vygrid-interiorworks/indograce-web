// components/sections/CTABuildSection.tsx
import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { QuoteForm } from '@/components/forms/QuoteForm';

export function CTABuildSection() {
  return (
    <section id="quote" aria-labelledby="cta-build-heading">
      {/* Full-Bleed Brand Red Band */}
      <div className="bg-[#E5232E] text-white py-20 md:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(11,21,54,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(11,21,54,0.35) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />

        <div className="container-forged relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <p className="font-mono-label text-white/90 mb-5">
              READY TO START YOUR PROJECT?
            </p>
            <h2
              id="cta-build-heading"
              className="font-display uppercase text-white leading-[0.88] tracking-[-0.03em] text-[64px] sm:text-[96px] lg:text-[150px]"
            >
              <span className="block">LET&rsquo;S</span>
              <span className="block">BUILD.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4 shrink-0">
            <Button
              href={`${site.contact.whatsappUrl}&text=${encodeURIComponent(
                "Hi Indograce Projects, I'd like to discuss a steel building quote."
              )}`}
              external
              target="_blank"
              rel="noopener noreferrer"
              variant="navy"
              size="lg"
              magnetic
              className="px-8 py-4 text-base"
            >
              WhatsApp {site.contact.whatsapp}
            </Button>

            <a
              href={site.contact.phoneHref}
              className="font-mono text-sm uppercase tracking-[0.12em] text-white hover:underline underline-offset-4 pl-2"
            >
              or call {site.contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Compact Quote Form Band on crisp light steel */}
      <div className="bg-[#F4F6FC] py-16 md:py-24 border-t border-[#D2DCF0]">
        <div className="container-forged">
          <div className="max-w-4xl mx-auto rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] shadow-[0_20px_60px_rgba(11,21,54,0.06)] p-6 sm:p-10 md:p-12">
            <div className="mb-8">
              <p className="font-mono-label text-[#C8141F] mb-3">FREE ENGINEERING ESTIMATE</p>
              <h3 className="font-display text-3xl md:text-4xl text-[#0B1536] mb-2">
                Request a Project Quote
              </h3>
              <p className="text-sm text-[#3D4F7A]">
                Share your service, location and approximate dimensions. Replies within 1 working day.
              </p>
            </div>

            <QuoteForm compact />
          </div>
        </div>
      </div>
    </section>
  );
}
