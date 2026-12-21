import { useMemo, useState } from 'react';
import { Snowflake } from 'lucide-react';

// Visible yet refined drifting snow — crisp cool-white flakes with soft contrast on both dark & light bands.
export function ChristmasOverlay() {
  const [enabled, setEnabled] = useState(true);

  const flakes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 52; i++) {
      const seed = (i * 43 + 17) % 100;
      const layer = i % 3; // 0 = far, 1 = mid, 2 = near
      const size = layer === 0 ? 2.5 : layer === 1 ? 4 : 5.5;
      const left = ((i * 17.3 + seed * 0.37) % 98) + 1;
      const duration = layer === 0 ? 18 + (i % 5) * 2.2 : layer === 1 ? 12 + (i % 5) * 1.6 : 9 + (i % 4) * 1.3;
      const delay = -((i * 1.35) % 18);
      const opacity = layer === 0 ? 0.42 : layer === 1 ? 0.62 : 0.78;
      const drift = (i % 2 === 0 ? 1 : -1) * (14 + (i % 6) * 7);
      arr.push({ id: i, size, layer, left, duration, delay, opacity, drift });
    }
    return arr;
  }, []);

  return (
    <>
      {enabled && (
        <div
          aria-hidden="true"
          className="mkavs-snow-layer pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {flakes.map((f) => (
            <span
              key={f.id}
              className="mkavs-flake absolute top-[-14px] rounded-full"
              style={{
                width: `${f.size}px`,
                height: `${f.size}px`,
                left: `${f.left}%`,
                opacity: f.opacity,
                backgroundColor: f.layer === 2 ? '#FFFFFF' : '#E6EFF9',
                boxShadow:
                  f.layer === 2
                    ? '0 0 8px rgba(255,255,255,0.85), 0 0 2px rgba(17,18,46,0.28)'
                    : '0 0 4px rgba(214,230,248,0.65), 0 0 1px rgba(17,18,46,0.22)',
                filter: f.layer === 2 ? 'blur(0.4px)' : 'none',
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                '--mkavs-drift': `${f.drift}px`,
              }}
            />
          ))}
        </div>
      )}

      {/* Understated bottom-left seasonal toggle */}
      <button
        type="button"
        onClick={() => setEnabled((v) => !v)}
        aria-label={enabled ? 'Pause snowfall' : 'Enable snowfall'}
        title={enabled ? 'Pause snowfall' : 'Enable snowfall'}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 border border-[#D6B779]/50 bg-[#11122E]/90 px-3.5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#D6B779] shadow-[0_8px_24px_rgba(17,18,46,0.24)] backdrop-blur-sm transition-colors hover:border-[#D90D29] hover:bg-[#D90D29] hover:text-white cursor-pointer"
      >
        <Snowflake className={`h-3.5 w-3.5 ${enabled ? 'animate-spin [animation-duration:9s]' : 'opacity-60'}`} />
        <span className="hidden sm:inline">{enabled ? 'Snow On' : 'Snow Off'}</span>
      </button>
    </>
  );
}

// Minimal crisp 4-point Polaris / North Star mark echoing the star in Filled Red.png
export function NorthStar({ className = 'h-4 w-4 text-[#D6B779]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
    </svg>
  );
}

// Architectural geometric Christmas tree built in mKavs brand language:
// deep evergreen planes, crisp champagne-gold linework, subtle twinkling ornaments, and the Polaris North Star topper.
export function EditorialChristmasTree({ className = '' }) {
  const lights = [
    { cx: 160, cy: 132, r: 3.2, color: '#D6B779', delay: '0s' },
    { cx: 134, cy: 166, r: 3.5, color: '#FB3450', delay: '0.8s' },
    { cx: 186, cy: 170, r: 3.0, color: '#FFFFFF', delay: '1.4s' },
    { cx: 118, cy: 214, r: 3.8, color: '#D6B779', delay: '0.4s' },
    { cx: 162, cy: 208, r: 3.2, color: '#FFFFFF', delay: '1.9s' },
    { cx: 204, cy: 218, r: 3.5, color: '#D90D29', delay: '1.1s' },
    { cx: 98, cy: 274, r: 4.0, color: '#FB3450', delay: '0.2s' },
    { cx: 140, cy: 266, r: 3.2, color: '#D6B779', delay: '1.6s' },
    { cx: 184, cy: 272, r: 3.6, color: '#FFFFFF', delay: '0.9s' },
    { cx: 224, cy: 280, r: 3.4, color: '#D6B779', delay: '2.1s' },
    { cx: 82, cy: 336, r: 3.8, color: '#FFFFFF', delay: '0.6s' },
    { cx: 126, cy: 330, r: 4.2, color: '#D90D29', delay: '1.3s' },
    { cx: 168, cy: 342, r: 3.5, color: '#D6B779', delay: '0.1s' },
    { cx: 210, cy: 332, r: 3.8, color: '#FB3450', delay: '1.8s' },
    { cx: 244, cy: 340, r: 3.0, color: '#FFFFFF', delay: '0.5s' },
  ];

  return (
    <svg
      viewBox="0 0 320 420"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="mkavsStarGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6B779" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#D90D29" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0B0C20" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mkavsTreeFill1" x1="160" y1="70" x2="160" y2="370" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B4D3E" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#0D261F" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id="mkavsTreeFacet" x1="160" y1="70" x2="260" y2="370" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#266350" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0B1F19" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Soft halo behind the Polaris star topper */}
      <circle cx="160" cy="54" r="56" fill="url(#mkavsStarGlow)" />

      {/* Ground shadow / architectural base */}
      <line x1="68" y1="396" x2="252" y2="396" stroke="#D6B779" strokeOpacity="0.35" strokeWidth="1" />
      <rect x="148" y="362" width="24" height="34" fill="#1C1924" stroke="#D6B779" strokeOpacity="0.4" strokeWidth="1" />

      {/* Layered geometric pine tiers */}
      <polygon points="160,210 56,362 264,362" fill="url(#mkavsTreeFill1)" stroke="#D6B779" strokeOpacity="0.32" strokeWidth="1" />
      <polygon points="160,152 76,294 244,294" fill="url(#mkavsTreeFill1)" stroke="#D6B779" strokeOpacity="0.38" strokeWidth="1" />
      <polygon points="160,104 98,228 222,228" fill="url(#mkavsTreeFill1)" stroke="#D6B779" strokeOpacity="0.45" strokeWidth="1" />
      <polygon points="160,68 118,162 202,162" fill="url(#mkavsTreeFill1)" stroke="#D6B779" strokeOpacity="0.58" strokeWidth="1" />

      {/* Right-side architectural light facets */}
      <polygon points="160,68 160,162 202,162" fill="url(#mkavsTreeFacet)" />
      <polygon points="160,104 160,228 222,228" fill="url(#mkavsTreeFacet)" />
      <polygon points="160,152 160,294 244,294" fill="url(#mkavsTreeFacet)" />
      <polygon points="160,210 160,362 264,362" fill="url(#mkavsTreeFacet)" />

      {/* Delicate sweeping gold garland ribbons */}
      <path d="M126 146 Q160 162 194 146" stroke="#D6B779" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M106 212 Q160 236 214 212" stroke="#D6B779" strokeOpacity="0.48" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M84 282 Q160 314 236 282" stroke="#D6B779" strokeOpacity="0.42" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M64 346 Q160 378 256 346" stroke="#D6B779" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />

      {/* Subtle twinkling ornament lights */}
      {lights.map((l, idx) => (
        <g key={idx} className="mkavs-twinkle" style={{ animationDelay: l.delay }}>
          <circle cx={l.cx} cy={l.cy} r={l.r * 2.4} fill={l.color} opacity="0.2" />
          <circle cx={l.cx} cy={l.cy} r={l.r} fill={l.color} />
        </g>
      ))}

      {/* Polaris / North Star topper (matches the emblem star in Filled Red.png) */}
      <g className="mkavs-twinkle" style={{ animationDelay: '0.3s' }}>
        <path
          d="M160 22 L164.8 46.5 L188 54 L164.8 61.5 L160 86 L155.2 61.5 L132 54 L155.2 46.5 Z"
          fill="#D6B779"
        />
        <path
          d="M160 36 L162.5 51 L176 54 L162.5 57 L160 72 L157.5 57 L144 54 L157.5 51 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}
