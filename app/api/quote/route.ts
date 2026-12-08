// app/api/quote/route.ts
// Lead capture API route: Zod validation, honeypot, rate limiting, Resend email & Sanity/Webhook hook.

import { NextRequest, NextResponse } from 'next/server';
import { quoteSchema } from '@/components/forms/schema';

// Simple per-instance sliding window rate limit: max 5 requests per IP per 10 minutes
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipLog.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a few minutes or WhatsApp us.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = quoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot silent drop
    if (data._hp) {
      return NextResponse.json({ ok: true });
    }

    const leadEmail = process.env.LEAD_DESTINATION_EMAIL || 'info@indograce.com';
    const resendKey = process.env.RESEND_API_KEY;

    // 1. Send email via Resend REST API when RESEND_API_KEY is configured
    if (resendKey && !resendKey.includes('your_api_key')) {
      const emailBody = [
        'New quote enquiry from indograce.com',
        '-------------------------------------',
        `Name:        ${data.name}`,
        `Phone:       ${data.phone}`,
        `Email:       ${data.email || 'Not provided'}`,
        `Service:     ${data.category}`,
        `Location:    ${data.location}`,
        `Size/Budget: ${data.approximateSize || 'Not specified'}`,
        `Message:     ${data.message || 'None'}`,
        `Submitted:   ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`,
      ].join('\n');

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || 'Indograce Quotes <quotes@indograce.com>',
          to: [leadEmail],
          subject: `New Quote Request — ${data.category} (${data.location})`,
          text: emailBody,
        }),
      });

      if (!resendRes.ok) {
        console.error('[RESEND ERROR]', await resendRes.text());
      }
    }

    // 2. Optional Sanity / Google Sheet webhook storage
    const webhookUrl = process.env.LEADS_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          source: 'indograce.com',
          submittedAt: new Date().toISOString(),
        }),
      }).catch((err) => console.error('[WEBHOOK ERROR]', err));
    }

    if (process.env.NODE_ENV === 'development') {
      console.log('[QUOTE LEAD]', {
        name: data.name,
        phone: data.phone,
        category: data.category,
        location: data.location,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[QUOTE API ERROR]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
