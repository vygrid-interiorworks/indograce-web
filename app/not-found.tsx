// app/not-found.tsx
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="min-h-[82vh] pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] flex items-center">
      <div className="container-forged">
        <p className="font-mono-label text-[#C8141F] mb-4">Error 404 · Structure Not Found</p>
        <h1 className="hero-h1 mb-6">
          <span className="block hero-forged-fill">404</span>
        </h1>
        <p className="text-lg text-[#3D4F7A] max-w-lg mb-10">
          The page or legacy product URL you requested has moved to our redesigned Pre-Engineered
          Building showcase. Explore our 12 steel services or request a quote.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Button href="/" variant="primary" size="lg" magnetic>
            Back to Home →
          </Button>
          <Button href="/services" variant="secondary" size="lg">
            Browse 12 Services
          </Button>
          <Button href="/projects" variant="secondary" size="lg">
            View Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
