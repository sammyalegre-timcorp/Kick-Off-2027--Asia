/**
 * Moving Asian Festival Banderitas, Swaying Paper Lanterns, Corner Fretwork,
 * Seigaiha Wave Trims, and Drifting Blossom Petals.
 * Pure SVG + GPU-composited CSS transform animations honoring prefers-reduced-motion.
 */

interface LanternGarlandProps {
  compact?: boolean;
  className?: string;
}

const PENNANT_COLORS = [
  { fill: '#B8252A', accent: '#F0C764' }, // Imperial Crimson & Gold
  { fill: '#D4A23A', accent: '#7A1418' }, // Saffron Gold & Crimson
  { fill: '#12594B', accent: '#F0C764' }, // Jade Green & Gold
  { fill: '#1E3F6B', accent: '#F4D58D' }, // Porcelain Indigo & Gold
  { fill: '#C24D18', accent: '#FDE8B0' }, // Lantern Vermilion & Ivory
];

function SilkLantern({
  variant,
  size = 'md',
}: {
  variant: 'crimson' | 'gold';
  size?: 'sm' | 'md';
}) {
  const isCrimson = variant === 'crimson';
  const bodyFill = isCrimson ? '#C62828' : '#E2AE3B';
  const glowFill = isCrimson ? '#FF7043' : '#FFE082';
  const capFill = '#5E1014';
  const w = size === 'sm' ? 24 : 30;
  const h = size === 'sm' ? 38 : 48;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 36 58"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_3px_10px_rgba(240,160,60,0.45)]"
    >
      {/* Hanging silk cord */}
      <line x1="18" y1="0" x2="18" y2="7" stroke="#D4A23A" strokeWidth="1.4" />
      {/* Top lacquer cap */}
      <rect x="11" y="6" width="14" height="4" rx="1" fill={capFill} stroke="#D4A23A" strokeWidth="0.9" />
      {/* Lantern body with soft inner glow */}
      <ellipse cx="18" cy="23" rx="13.5" ry="13.5" fill={bodyFill} stroke="#F0C764" strokeWidth="0.9" />
      <ellipse cx="18" cy="23" rx="8.5" ry="13" fill={glowFill} fillOpacity="0.32" />
      {/* Vertical bamboo ribs */}
      <ellipse cx="18" cy="23" rx="9" ry="13.2" fill="none" stroke={isCrimson ? '#7A1418' : '#9A6F1C'} strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="18" y1="9.8" x2="18" y2="36.2" stroke={isCrimson ? '#7A1418' : '#9A6F1C'} strokeWidth="0.6" strokeOpacity="0.55" />
      {/* Horizontal ornamental gold band */}
      <path d="M5 23 Q18 25.5 31 23" stroke="#F0C764" strokeWidth="0.8" strokeOpacity="0.7" fill="none" />
      {/* Bottom lacquer cap */}
      <rect x="12" y="35.5" width="12" height="3.8" rx="1" fill={capFill} stroke="#D4A23A" strokeWidth="0.9" />
      {/* Swaying golden tassel */}
      <g className="animate-tassel" style={{ transformOrigin: '18px 39px' }}>
        <line x1="18" y1="39.5" x2="18" y2="44" stroke="#F0C764" strokeWidth="1.4" />
        <circle cx="18" cy="44.2" r="1.8" fill="#D4A23A" />
        <path d="M16.2 46 L14.8 56 M18 46 L18 57 M19.8 46 L21.2 56" stroke="#F0C764" strokeWidth="1.15" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Overhead animated garland of Asian silk banderitas (swallowtail festival pennants)
 * alternating with gently swaying illuminated paper lanterns.
 */
export function LanternGarland({ compact = false, className = '' }: LanternGarlandProps) {
  const items = Array.from({ length: compact ? 15 : 19 });

  return (
    <div
      className={`pointer-events-none select-none overflow-hidden relative w-full ${
        compact ? 'h-12' : 'h-14'
      } ${className}`}
      aria-hidden="true"
    >
      {/* Draped golden braided festival cord (two gentle swags) */}
      <svg
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 w-full h-9"
      >
        <path
          d="M0 4 Q360 30 720 6 Q1080 30 1440 4"
          fill="none"
          stroke="#D4A23A"
          strokeWidth="1.8"
          strokeOpacity="0.88"
        />
        <path
          d="M0 7 Q360 33 720 9 Q1080 33 1440 7"
          fill="none"
          stroke="#B8252A"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
      </svg>

      {/* Row of swaying Asian banderita pennants & lanterns aligned along the swag */}
      <div className="relative flex justify-between items-start px-2 sm:px-5 w-full">
        {items.map((_, idx) => {
          const total = items.length - 1;
          const t = idx / total;
          // Parabolic sag matching two cord swags
          const localT = t <= 0.5 ? t * 2 : (t - 0.5) * 2;
          const sagPx = Math.round(4 * localT * (1 - localT) * (compact ? 14 : 18));
          const isLantern = idx === 0 || idx === 4 || idx === 9 || idx === 14 || idx === total;
          const color = PENNANT_COLORS[idx % PENNANT_COLORS.length];
          const delayMs = (idx % 6) * 280;

          if (isLantern && !compact) {
            return (
              <div
                key={idx}
                className={idx % 2 === 0 ? 'animate-lantern-a' : 'animate-lantern-b'}
                style={{ marginTop: `${sagPx}px`, animationDelay: `${delayMs}ms` }}
              >
                <SilkLantern variant={idx % 4 === 0 ? 'crimson' : 'gold'} size="sm" />
              </div>
            );
          }

          return (
            <div
              key={idx}
              className={idx % 2 === 0 ? 'animate-banderita-a' : 'animate-banderita-b'}
              style={{ marginTop: `${sagPx + 2}px`, animationDelay: `${delayMs}ms` }}
            >
              <svg
                width={compact ? 16 : 20}
                height={compact ? 24 : 30}
                viewBox="0 0 24 34"
                fill="none"
              >
                {/* Swallowtail Asian silk pennant */}
                <path
                  d="M2 0 H22 V32 L12 24.5 L2 32 Z"
                  fill={color.fill}
                  stroke={color.accent}
                  strokeWidth="1.2"
                />
                {/* Tiny diamond emblem inside flag */}
                <path
                  d="M12 8 L16.5 13.5 L12 19 L7.5 13.5 Z"
                  fill="none"
                  stroke={color.accent}
                  strokeWidth="1"
                  strokeOpacity="0.85"
                />
                <circle cx="12" cy="13.5" r="1.4" fill={color.accent} />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Delicate traditional Asian corner fretwork brackets framing a slide.
 */
export function CornerFretwork({
  tone = 'gold',
}: {
  tone?: 'gold' | 'crimson';
}) {
  const stroke = tone === 'gold' ? '#D4A23A' : '#8E1B1E';
  const corners = [
    'top-3 left-3',
    'top-3 right-3 -scale-x-100',
    'bottom-3 left-3 -scale-y-100',
    'bottom-3 right-3 -scale-x-100 -scale-y-100',
  ];

  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      {corners.map((pos) => (
        <svg
          key={pos}
          width="32"
          height="32"
          viewBox="0 0 36 36"
          fill="none"
          className={`absolute ${pos} z-20`}
        >
          <path
            d="M1 34 V1 H34"
            stroke={stroke}
            strokeWidth="1.4"
            strokeOpacity="0.72"
          />
          <path
            d="M6 22 V6 H22 V12 H12 V22 H6 Z"
            stroke={stroke}
            strokeWidth="1"
            strokeOpacity="0.55"
            fill="none"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Traditional red-ink hanko / chop seal displaying the delegation or slide number.
 */
export function HankoSeal({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center justify-center w-8 h-8 border-2 border-[#9E1B20] bg-[#9E1B20]/90 text-[#FDF6E7] font-display text-sm font-bold tabular-nums leading-none shrink-0"
      aria-hidden="true"
    >
      {label}
    </span>
  );
}

/**
 * Gentle drifting golden blossom / lantern-spark petals over dark hero slides.
 */
export function FloatingPetals({ count = 10 }: { count?: number }) {
  const petals = Array.from({ length: count }).map((_, i) => ({
    left: `${(i * 11 + 5) % 94}%`,
    delay: `${(i * 1.15).toFixed(2)}s`,
    duration: `${(9.5 + (i % 4) * 2.4).toFixed(1)}s`,
    size: i % 3 === 0 ? 9 : 7,
    fill: i % 2 === 0 ? '#F2B8A2' : '#F0C764',
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
      {petals.map((p, idx) => (
        <svg
          key={idx}
          width={p.size}
          height={p.size}
          viewBox="0 0 12 12"
          className="absolute -top-6 animate-petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <path
            d="M6 1 C9 2, 11 5.5, 6 11 C1 5.5, 3 2, 6 1 Z"
            fill={p.fill}
            fillOpacity="0.82"
          />
        </svg>
      ))}
    </div>
  );
}
