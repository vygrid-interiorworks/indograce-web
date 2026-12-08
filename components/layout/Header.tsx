'use client';
// components/layout/Header.tsx
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { site } from '@/content/site';
import { categories, type CategoryItem } from '@/content/categories';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { MobileMenu } from './MobileMenu';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<CategoryItem>(categories[0]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenTimeRef = useRef<number>(0);
  const megaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && megaOpen) setMegaOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [megaOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!megaOpen) {
      hoverOpenTimeRef.current = Date.now();
      setMegaOpen(true);
    }
  };

  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  const toggleMega = () => {
    if (megaOpen && Date.now() - hoverOpenTimeRef.current < 350) {
      return;
    }
    setMegaOpen((prev) => !prev);
  };

  const handleMegaBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setMegaOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'h-[68px] bg-[#F4F6FC]/88 backdrop-blur-xl border-b border-[#D2DCF0] shadow-[0_8px_30px_rgba(11,21,54,0.06)]'
            : 'h-[var(--header-h)] bg-transparent'
        }`}
        role="banner"
      >
        <div className="container-forged h-full flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <Logo size="md" tone="light" />

          {/* Centre: Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              return link.label === 'Services' ? (
                <div
                  key="services"
                  ref={megaContainerRef}
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                  onBlur={handleMegaBlur}
                >
                  <button
                    type="button"
                    onClick={toggleMega}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setMegaOpen(true);
                      }
                    }}
                    className={`px-4 py-2 text-sm font-semibold transition-colors rounded-full flex items-center gap-1.5 cursor-pointer ${
                      isActive || megaOpen
                        ? 'text-[#E5232E] bg-[#E5232E]/8'
                        : 'text-[#3D4F7A] hover:text-[#0B1536]'
                    }`}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    aria-controls="services-mega-menu"
                  >
                    <span>Services</span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        megaOpen ? 'rotate-180 text-[#E5232E]' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        id="services-mega-menu"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed left-1/2 -translate-x-1/2 top-[72px] w-[min(1120px,calc(100vw-48px))] rounded-[20px] bg-[#FFFFFF]/98 backdrop-blur-2xl border border-[#D2DCF0] shadow-[0_32px_80px_rgba(11,21,54,0.16)] p-6 z-50"
                        role="menu"
                        aria-label="Steel building services"
                      >
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#D2DCF0]">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3D4F7A]">
                            12 Pre-Engineered Steel Services
                          </span>
                          <Link
                            href="/services"
                            onClick={() => setMegaOpen(false)}
                            className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C8141F] hover:underline"
                          >
                            View all services →
                          </Link>
                        </div>
                        <div className="grid grid-cols-12 gap-6">
                          {/* 3-column services tree */}
                          <div className="col-span-9 grid grid-cols-3 gap-x-5 gap-y-2">
                            {categories.map((cat) => {
                              const isActiveItem = activeCat.slug === cat.slug;
                              return (
                                <Link
                                  key={cat.slug}
                                  href={`/services/${cat.slug}`}
                                  role="menuitem"
                                  onMouseEnter={() => setActiveCat(cat)}
                                  onFocus={() => setActiveCat(cat)}
                                  onClick={() => setMegaOpen(false)}
                                  className={`group p-3 rounded-xl border transition-all ${
                                    isActiveItem
                                      ? 'bg-[#F4F6FC] border-[#8CA1CC]'
                                      : 'border-transparent hover:bg-[#F4F6FC] hover:border-[#D2DCF0]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[11px] font-semibold text-[#C8141F]">
                                      {cat.number}
                                    </span>
                                    <span className="text-[#E5232E] opacity-0 group-hover:opacity-100 transition-opacity text-xs">
                                      →
                                    </span>
                                  </div>
                                  <div className="font-display text-sm text-[#0B1536] group-hover:text-[#E5232E] transition-colors mt-0.5">
                                    {cat.title}
                                  </div>
                                  <p className="text-[11px] text-[#3D4F7A] line-clamp-1 mt-0.5">
                                    {cat.subcategories.join(' · ')}
                                  </p>
                                </Link>
                              );
                            })}
                          </div>

                          {/* Service photo preview panel */}
                          <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-[#F4F6FC] border border-[#D2DCF0] overflow-hidden p-4">
                            <div>
                              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B1536] border border-[#D2DCF0] mb-3">
                                <Image
                                  src={activeCat.previewImage}
                                  alt={`${activeCat.title} by Indograce Projects`}
                                  fill
                                  className="object-cover"
                                  sizes="260px"
                                />
                                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#E5232E] text-white font-mono text-[10px] tracking-widest uppercase">
                                  {activeCat.number}
                                </span>
                              </div>
                              <div className="font-display text-base text-[#0B1536]">
                                {activeCat.title}
                              </div>
                              <p className="text-xs text-[#3D4F7A] mt-1.5 leading-relaxed line-clamp-3">
                                {activeCat.shortDesc}
                              </p>
                            </div>

                            <Link
                              href={`/services/${activeCat.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C8141F] hover:underline"
                            >
                              Explore service →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2 text-sm font-semibold transition-colors rounded-full ${
                    isActive
                      ? 'text-[#E5232E] bg-[#E5232E]/8'
                      : 'text-[#3D4F7A] hover:text-[#0B1536]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Quote pill + WhatsApp round icon + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Button
              href="/contact#quote"
              variant="primary"
              size="sm"
              magnetic
              className="hidden md:inline-flex"
            >
              Get a Free Quote
            </Button>

            <a
              href={`${site.contact.whatsappUrl}&text=${encodeURIComponent(
                "Hi Indograce Projects, I'd like a free quote."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-[#D2DCF0] bg-[#FFFFFF] text-[#0B1536] hover:border-[#E5232E] hover:text-[#E5232E] shadow-sm transition-all"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.858L.057 23.804a.75.75 0 0 0 .92.919l6.012-1.47A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.015-1.374l-.36-.214-3.713.908.934-3.619-.235-.372A9.818 9.818 0 1 1 12 21.818z" />
              </svg>
            </a>

            {/* Mobile menu trigger */}
            <button
              type="button"
              className="lg:hidden flex flex-col justify-center items-end gap-1.5 w-10 h-10 p-2 rounded-full border border-[#D2DCF0] bg-[#FFFFFF] hover:border-[#E5232E] transition-colors shadow-sm"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <span className="w-5 h-0.5 bg-[#0B1536]" />
              <span className="w-5 h-0.5 bg-[#E5232E]" />
              <span className="w-3.5 h-0.5 bg-[#0B1536]" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} navLinks={navLinks} />
    </>
  );
}
