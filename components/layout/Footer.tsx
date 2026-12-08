// components/layout/Footer.tsx
// Anchoring Deep Navy (#0B1536) footer paired with the light steel page surface.
import Link from 'next/link';
import { site } from '@/content/site';
import { categories } from '@/content/categories';
import { Logo } from '@/components/ui/Logo';

const year = new Date().getFullYear();

export function Footer() {
  const topCategories = categories.slice(0, 6);

  return (
    <footer className="bg-[#0B1536] border-t border-[#1F2B52] relative overflow-hidden pb-20 md:pb-0 text-[#F4F6FC]" role="contentinfo">
      {/* Subtle forged red glow */}
      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[700px] h-[260px] rounded-full bg-[#E5232E]/12 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-forged py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo size="md" tone="dark" />
            <p className="text-sm text-[#9FB0D4] leading-relaxed max-w-sm">
              Pre-engineered steel buildings, industrial warehouses, steel homes, roofing and
              customized interiors engineered, fabricated and erected across Kerala from
              Thonnakkal, Trivandrum.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indograce Projects on Facebook"
                className="w-10 h-10 rounded-full bg-[#142252] border border-[#1F2B52] flex items-center justify-center text-[#9FB0D4] hover:text-[#FF4B55] hover:border-[#FF4B55] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indograce Projects on Instagram (@buildhub_tvm)"
                className="w-10 h-10 rounded-full bg-[#142252] border border-[#1F2B52] flex items-center justify-center text-[#9FB0D4] hover:text-[#FF4B55] hover:border-[#FF4B55] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>

              <a
                href={site.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indograce Projects on Pinterest"
                className="w-10 h-10 rounded-full bg-[#142252] border border-[#1F2B52] flex items-center justify-center text-[#9FB0D4] hover:text-[#FF4B55] hover:border-[#FF4B55] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>

              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indograce Projects on YouTube"
                className="w-10 h-10 rounded-full bg-[#142252] border border-[#1F2B52] flex items-center justify-center text-[#9FB0D4] hover:text-[#FF4B55] hover:border-[#FF4B55] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Top Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-label text-[#FF4B55] mb-5">Top Services</h3>
            <ul className="space-y-2.5">
              {topCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="text-sm text-[#9FB0D4] hover:text-[#F4F6FC] transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sm font-medium text-[#FF4B55] hover:underline"
                >
                  All 12 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-label text-[#FF4B55] mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'Projects', href: '/projects' },
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#9FB0D4] hover:text-[#F4F6FC] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-label text-[#FF4B55] mb-5">Visit &amp; Contact</h3>
            <address className="not-italic space-y-3.5 text-sm text-[#9FB0D4]">
              <a
                href={site.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 hover:text-[#F4F6FC] transition-colors"
              >
                <span className="text-[#FF4B55] shrink-0 font-mono">01</span>
                <span>{site.contact.address}</span>
              </a>
              <a
                href={site.contact.phoneHref}
                className="flex gap-2.5 hover:text-[#F4F6FC] transition-colors"
              >
                <span className="text-[#FF4B55] shrink-0 font-mono">02</span>
                <span>{site.contact.phone}</span>
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="flex gap-2.5 hover:text-[#F4F6FC] transition-colors"
              >
                <span className="text-[#FF4B55] shrink-0 font-mono">03</span>
                <span>{site.contact.email}</span>
              </a>
              <div className="flex gap-2.5">
                <span className="text-[#FF4B55] shrink-0 font-mono">04</span>
                <span>{site.hours.display}</span>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-[#1F2B52] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9FB0D4]">
          <p>© {year} Indograce Projects. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#F4F6FC] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#F4F6FC] transition-colors">
              Terms of Use
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#F4F6FC] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
