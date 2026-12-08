'use client';
// components/sections/FaqAccordion.tsx
import { useState } from 'react';
import type { Faq } from '@/content/faqs';

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <dl className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] hover:border-[#8CA1CC] overflow-hidden transition-colors shadow-sm"
          >
            <dt>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-[#0B1536] hover:text-[#E5232E] transition-colors cursor-pointer"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                <span className="font-semibold text-base leading-snug">{faq.question}</span>
                <span
                  aria-hidden="true"
                  className={`font-mono text-lg text-[#E5232E] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
            </dt>
            <dd
              id={`faq-answer-${i}`}
              role="region"
              aria-labelledby={`faq-question-${i}`}
              hidden={!isOpen}
              className="px-6 pb-6 border-t border-[#D2DCF0] pt-4"
            >
              <p className="text-sm text-[#3D4F7A] leading-relaxed">{faq.answer}</p>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
