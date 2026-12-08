// app/opengraph-image.tsx
import { ImageResponse } from 'next/og';

export const alt = 'Indograce Projects — Forged in Steel · Trivandrum, Kerala';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          backgroundColor: '#070B18',
          backgroundImage:
            'radial-gradient(circle at 80% 35%, rgba(229,35,46,0.35), rgba(7,11,24,0) 55%)',
          color: '#F4F6FC',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Logo lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '9999px',
              backgroundColor: '#E5232E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: '28px',
              fontWeight: 900,
            }}
          >
            IP
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: '36px', fontWeight: 900, letterSpacing: '-0.02em' }}>
              <span style={{ color: '#F4F6FC' }}>INDO</span>
              <span style={{ color: '#FF4B55' }}>GRACE</span>
            </div>
            <span style={{ fontSize: '14px', letterSpacing: '0.24em', color: '#9FB0D4', marginTop: '4px' }}>
              PROJECTS · KERALA
            </span>
          </div>
        </div>

        {/* Display Headline */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '18px', letterSpacing: '0.18em', color: '#FF4B55', marginBottom: '16px' }}>
            PRE-ENGINEERED STEEL BUILDINGS · TRIVANDRUM
          </span>
          <span style={{ fontSize: '88px', fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.03em' }}>
            FORGED IN STEEL.
          </span>
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid #1F2B52',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#9FB0D4',
          }}
        >
          <span>16th Milestone, Thonnakkal, Trivandrum</span>
          <span style={{ color: '#FF4B55' }}>indograce.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

