// components/forms/schema.ts
import { z } from 'zod';
import { categories } from '@/content/categories';

// Indian phone format: supports +91 / 91 / 0 prefix + 10 digits starting with 6-9, spaces/hyphens allowed
export const indianPhoneRegex = /^(?:(?:\+|0{0,2})91[\-\s]?)?[6789]\d{9}$/;

export const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ''))
    .refine((v) => indianPhoneRegex.test(v), {
      message: 'Please enter a valid 10-digit Indian phone number (e.g. +91 97447 18000)',
    }),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  category: z.string().min(1, 'Please select a building service'),
  location: z.string().trim().min(2, 'Please enter your project location'),
  approximateSize: z.string().trim().optional(),
  message: z.string().trim().optional(),
  // Honeypot — must remain empty
  _hp: z.string().max(0, 'Bot detected').optional(),
});

export type QuoteFormData = z.infer<typeof quoteSchema>;

export const categoryOptions = [
  ...categories.map((c) => ({
    value: c.slug,
    label: `${c.title} (${c.subcategories.slice(0, 2).join(', ')})`,
  })),
  { value: 'other', label: 'Other / Custom Steel Requirement' },
];
