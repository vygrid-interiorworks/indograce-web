'use client';
// components/forms/QuoteForm.tsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { quoteSchema, type QuoteFormData, categoryOptions } from './schema';
import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';

type Props = {
  compact?: boolean;
  defaultCategory?: string;
};

function trackGA4Event(eventName: string, params: Record<string, string>) {
  if (typeof window !== 'undefined') {
    const win = window as unknown as { gtag?: (...args: unknown[]) => void };
    win.gtag?.('event', eventName, params);
  }
}

export function QuoteForm({ compact = false, defaultCategory = '' }: Props) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submittedData, setSubmittedData] = useState<QuoteFormData | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      category: defaultCategory,
    },
  });

  const onSubmit = async (data: QuoteFormData) => {
    if (data._hp) return;

    setStatus('submitting');
    setServerError(null);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.error || 'Could not submit quote request');
      }
      setSubmittedData(data);
      setStatus('success');
      trackGA4Event('generate_lead', {
        category: data.category,
        location: data.location,
      });
      reset({ category: defaultCategory });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Something went wrong');
      setStatus('error');
    }
  };

  if (status === 'success' && submittedData) {
    const waText = encodeURIComponent(
      `Hi Indograce Projects, I submitted a quote request.\nName: ${submittedData.name}\nPhone: ${submittedData.phone}\nService: ${submittedData.category.replace(/-/g, ' ')}\nLocation: ${submittedData.location}${
        submittedData.approximateSize ? `\nSize/Budget: ${submittedData.approximateSize}` : ''
      }${submittedData.message ? `\nNotes: ${submittedData.message}` : ''}`
    );

    return (
      <div className="text-center py-8 space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#E5232E]/10 border border-[#E5232E]/40 flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(229,35,46,0.2)]">
          <svg viewBox="0 0 24 24" fill="none" stroke="#E5232E" strokeWidth={2.5} className="w-8 h-8" aria-hidden="true">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 12.75 6 6 9-13.5"
            />
          </svg>
        </div>
        <h3 className="font-display text-3xl text-[#0B1536]">Thank you, {submittedData.name}!</h3>
        <p className="text-[#3D4F7A] text-sm max-w-md mx-auto leading-relaxed">
          Your enquiry has been sent to our Thonnakkal engineering desk. We respond within one
          working day. Want an immediate reply? Continue on WhatsApp with your details pre-filled.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            href={`${site.contact.whatsappUrl}&text=${waText}`}
            external
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            magnetic
          >
            Continue on WhatsApp →
          </Button>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="text-xs font-mono uppercase tracking-wider text-[#3D4F7A] hover:text-[#E5232E] underline underline-offset-4 cursor-pointer px-4 py-2"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-[#F4F6FC] border border-[#D2DCF0] text-[#0B1536] text-sm placeholder:text-[#3D4F7A]/60 focus:outline-none focus:border-[#E5232E] focus:bg-[#FFFFFF] transition-colors';
  const labelClass = 'block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3D4F7A] mb-1.5';
  const errorClass = 'mt-1 text-xs text-[#C8141F] font-semibold';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute opacity-0 pointer-events-none w-0 h-0"
        {...register('_hp')}
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-name" className={labelClass}>
            Name *
          </label>
          <input
            id="quote-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
            aria-required="true"
            {...register('name')}
          />
          {errors.name && (
            <p className={errorClass} role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-phone" className={labelClass}>
            Phone (India) *
          </label>
          <input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 97447 18000"
            className={inputClass}
            aria-required="true"
            {...register('phone')}
          />
          {errors.phone && (
            <p className={errorClass} role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="quote-category" className={labelClass}>
            Service *
          </label>
          <select
            id="quote-category"
            className={`${inputClass} cursor-pointer`}
            aria-required="true"
            {...register('category')}
          >
            <option value="">Select service…</option>
            {categoryOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className={errorClass} role="alert">
              {errors.category.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-location" className={labelClass}>
            Project Location *
          </label>
          <input
            id="quote-location"
            type="text"
            placeholder="e.g. Trivandrum / Kollam"
            className={inputClass}
            aria-required="true"
            {...register('location')}
          />
          {errors.location && (
            <p className={errorClass} role="alert">
              {errors.location.message}
            </p>
          )}
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="quote-email" className={labelClass}>
            Email (Optional)
          </label>
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            {...register('email')}
          />
          {errors.email && (
            <p className={errorClass} role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quote-size" className={labelClass}>
            Approx. Size or Budget (Optional)
          </label>
          <input
            id="quote-size"
            type="text"
            placeholder="e.g. 5,000 sq ft"
            className={inputClass}
            {...register('approximateSize')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className={labelClass}>
          Message (Optional)
        </label>
        <textarea
          id="quote-message"
          rows={compact ? 2 : 3}
          placeholder="Tell us about span, eave height or timeline…"
          className={`${inputClass} resize-none`}
          {...register('message')}
        />
      </div>

      {status === 'error' && (
        <p className="text-xs text-[#C8141F] text-center font-semibold" role="alert">
          {serverError ?? `Submission failed. Please call us on ${site.contact.phone}.`}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        magnetic
        className="w-full"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending Request…' : 'Get a Free Quote →'}
      </Button>
    </form>
  );
}
