'use client';
// components/layout/MobileMenu.tsx
import { useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { site } from '@/content/site';
import { categories } from '@/content/categories';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';

type Props = {
  open: boolean;
  onClose: () => void;
  navLinks: { label: string; href: string }[];
};

export function MobileMenu({ open, onClose, navLinks }: Props) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[60] bg-[#0B1536] flex flex-col lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#1F2B52]">
            <Logo size="sm" asLink={false} tone="dark" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-full border border-[#1F2B52] bg-[#142252] flex items-center justify-center text-[#F4F6FC] hover:border-[#FF4B55] hover:text-[#FF4B55] transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Staggered Links + Categories */}
          <div className="flex-1 overflow-y-auto px-6 py-8 pb-28 space-y-8">
            <nav aria-label="Mobile primary navigation" className="space-y-2">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-3 border-b border-[#1F2B52] font-display text-3xl text-[#F4F6FC] hover:text-[#FF4B55] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-[#FF4B55] text-xl">→</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.35 }}
            >
              <p className="font-mono-label text-[#FF4B55] mb-4">12 Steel Services</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/services/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#142252]/70 border border-[#1F2B52] hover:border-[#34447A] transition-colors"
                  >
                    <span className="font-mono text-xs text-[#FF4B55]">{cat.number}</span>
                    <span className="text-sm font-medium text-[#F4F6FC]">{cat.title}</span>
                  </Link>
                ))}
              </div>
            </motion.div>

            <div className="pt-2">
              <Button href="/contact#quote" variant="primary" size="lg" className="w-full" onClick={onClose}>
                Get a Free Quote →
              </Button>
            </div>
          </div>

          {/* Sticky bottom bar inside mobile drawer */}
          <div className="fixed bottom-0 inset-x-0 bg-[#0B1536]/95 backdrop-blur-lg border-t border-[#1F2B52] px-6 py-3 flex items-center gap-3">
            <a
              href={site.contact.phoneHref}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#34447A] bg-[#142252] text-[#F4F6FC] text-sm font-semibold"
            >
              Call {site.contact.phone}
            </a>
            <a
              href={site.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#E5232E] text-white text-sm font-semibold shadow-[0_0_24px_rgba(229,35,46,0.5)]"
            >
              WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
