import { Flame, Droplets } from 'lucide-react';
import { useState } from 'react';

/**
 * Animated red cartoon fire truck SVG that bounces softly and spins its wheels.
 */
export function AnimatedFireTruck({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 96"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g className="animate-truck-bounce">
        {/* Flashing emergency beacon */}
        <circle
          cx="116"
          cy="14"
          r="9"
          fill="#FCA5A5"
          opacity="0.6"
          className="animate-beacon-red"
        />
        <rect x="109" y="13" width="14" height="8" rx="3" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
        <rect x="116" y="13" width="7" height="8" rx="2" fill="#FBBF24" stroke="#7F1D1D" strokeWidth="1.5" className="animate-beacon-amber" />

        {/* Ladder on roof */}
        <rect x="16" y="17" width="84" height="7" rx="2" fill="#E5E7EB" stroke="#475569" strokeWidth="2" />
        <line x1="28" y1="17" x2="28" y2="24" stroke="#475569" strokeWidth="2" />
        <line x1="42" y1="17" x2="42" y2="24" stroke="#475569" strokeWidth="2" />
        <line x1="56" y1="17" x2="56" y2="24" stroke="#475569" strokeWidth="2" />
        <line x1="70" y1="17" x2="70" y2="24" stroke="#475569" strokeWidth="2" />
        <line x1="84" y1="17" x2="84" y2="24" stroke="#475569" strokeWidth="2" />

        {/* Main rear body */}
        <rect x="12" y="26" width="90" height="46" rx="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
        {/* Roll-up shutter compartment */}
        <rect x="24" y="36" width="38" height="28" rx="3" fill="#F8FAFC" stroke="#7F1D1D" strokeWidth="2" />
        <line x1="26" y1="43" x2="60" y2="43" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="26" y1="50" x2="60" y2="50" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="26" y1="57" x2="60" y2="57" stroke="#94A3B8" strokeWidth="1.5" />
        {/* Coiled hose emblem */}
        <circle cx="80" cy="49" r="10" fill="#FBBF24" stroke="#7F1D1D" strokeWidth="2" />
        <circle cx="80" cy="49" r="5" fill="#DC2626" />

        {/* Yellow stripe */}
        <rect x="12" y="61" width="148" height="6" fill="#FBBF24" />

        {/* Front cab */}
        <path
          d="M100 22H134C144 22 152 28 156 38L161 52V72H100V22Z"
          fill="#DC2626"
          stroke="#7F1D1D"
          strokeWidth="2.5"
        />
        {/* Windshield */}
        <path
          d="M108 29H132C139 29 144 33 147 40L150 48H108V29Z"
          fill="#BAE6FD"
          stroke="#0369A1"
          strokeWidth="2"
        />
        <line x1="115" y1="33" x2="112" y2="44" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />

        {/* Headlight */}
        <rect x="154" y="54" width="9" height="8" rx="2" fill="#FEF08A" stroke="#7F1D1D" strokeWidth="1.5" />
        {/* Bumper */}
        <rect x="8" y="68" width="158" height="7" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
      </g>

      {/* Rear wheel */}
      <g className="animate-wheel-spin">
        <circle cx="46" cy="76" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="46" cy="76" r="6" fill="#E2E8F0" />
        <line x1="46" y1="70" x2="46" y2="82" stroke="#64748B" strokeWidth="2" />
        <line x1="40" y1="76" x2="52" y2="76" stroke="#64748B" strokeWidth="2" />
      </g>

      {/* Front wheel */}
      <g className="animate-wheel-spin">
        <circle cx="132" cy="76" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle cx="132" cy="76" r="6" fill="#E2E8F0" />
        <line x1="132" y1="70" x2="132" y2="82" stroke="#64748B" strokeWidth="2" />
        <line x1="126" y1="76" x2="138" y2="76" stroke="#64748B" strokeWidth="2" />
      </g>
    </svg>
  );
}

/**
 * Progress meter showing flames waiting to be cooled down with water drops.
 */
export function FlameProgressTrack({
  total,
  cleared,
  justAnsweredCorrect,
}: {
  total: number;
  cleared: number;
  justAnsweredCorrect?: boolean;
}) {
  const displayCount = Math.min(total, 10);
  const ratio = total > 0 ? cleared / total : 0;
  const extinguishedCount = Math.round(ratio * displayCount);

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: displayCount }).map((_, idx) => {
          const isOut = idx < extinguishedCount;
          return (
            <span
              key={idx}
              className={`relative inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 ${
                isOut
                  ? 'bg-sky-100 text-sky-600 scale-100'
                  : 'bg-red-100 text-red-600'
              }`}
              title={isOut ? 'Api sudah dipadamkan' : 'Target api'}
            >
              {isOut ? (
                <Droplets className="h-4 w-4" />
              ) : (
                <Flame
                  className={`h-4 w-4 ${idx === extinguishedCount ? 'animate-flame-sway' : ''}`}
                />
              )}
              {justAnsweredCorrect && idx === extinguishedCount - 1 && (
                <span className="pointer-events-none absolute -top-2 -right-2 text-sky-500 animate-water-arc">
                  <Droplets className="h-3.5 w-3.5 fill-sky-400" />
                </span>
              )}
            </span>
          );
        })}
      </div>
      <span className="text-xs font-medium text-neutral-600 tabular-nums ml-1">
        {cleared}/{total} padam
      </span>
    </div>
  );
}

/**
 * Resilient image component with styled CSS/SVG fallback so no broken image ever appears.
 */
export function SafeAssetImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-red-600 via-red-500 to-amber-500 text-white p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <AnimatedFireTruck className="w-32 h-16" />
        <span className="text-sm font-semibold text-center">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
