// components/hero/HeroSteelSVG.tsx
// Static SVG steel portal-frame background fallback (< 900px or prefers-reduced-motion) on light steel canvas

export function HeroSteelSVG() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none opacity-35 flex items-center justify-end overflow-hidden"
    >
      <svg
        viewBox="0 0 560 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[680px] h-auto mr-0 md:mr-8 mt-12"
      >
        <defs>
          <linearGradient id="forgedBeamLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B1536" />
            <stop offset="50%" stopColor="#3D4F7A" />
            <stop offset="100%" stopColor="#0B1536" />
          </linearGradient>
        </defs>

        {/* Perspective grid floor lines */}
        <line x1="20" y1="290" x2="540" y2="290" stroke="#8CA1CC" strokeWidth="1.5" />
        <line x1="70" y1="260" x2="490" y2="260" stroke="#8CA1CC" strokeWidth="1" />
        <line x1="90" y1="290" x2="145" y2="245" stroke="#8CA1CC" strokeWidth="1" />
        <line x1="470" y1="290" x2="415" y2="245" stroke="#8CA1CC" strokeWidth="1" />

        {/* Back bay portal frame */}
        <path
          d="M145 245 V125 L280 72 L415 125 V245"
          stroke="#3D4F7A"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Purlins */}
        <line x1="90" y1="120" x2="145" y2="125" stroke="#3D4F7A" strokeWidth="2" />
        <line x1="185" y1="84" x2="212" y2="98" stroke="#3D4F7A" strokeWidth="2" />
        <line x1="280" y1="50" x2="280" y2="72" stroke="#E5232E" strokeWidth="2.5" />
        <line x1="375" y1="84" x2="348" y2="98" stroke="#3D4F7A" strokeWidth="2" />
        <line x1="470" y1="120" x2="415" y2="125" stroke="#3D4F7A" strokeWidth="2" />

        {/* Front primary steel portal frame */}
        <rect x="84" y="120" width="12" height="170" fill="url(#forgedBeamLight)" rx="1" />
        <rect x="464" y="120" width="12" height="170" fill="url(#forgedBeamLight)" rx="1" />
        <polygon points="86,122 94,128 282,54 278,46" fill="url(#forgedBeamLight)" />
        <polygon points="474,122 466,128 278,54 282,46" fill="url(#forgedBeamLight)" />

        {/* Red bolt nodes */}
        {[
          [90, 122],
          [470, 122],
          [280, 50],
          [90, 286],
          [470, 286],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="5" fill="#E5232E" stroke="#FFFFFF" strokeWidth="1.5" />
        ))}
      </svg>
    </div>
  );
}
