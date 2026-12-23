import type { ServiceIconName, ServiceTheme } from "@/lib/services";

const PALETTE: Record<
  ServiceTheme,
  { light: string; mid: string; deep: string; glow: string }
> = {
  strategy: {
    light: "#e6ebff",
    mid: "#6f7dff",
    deep: "#1a2ac9",
    glow: "#2f5bff",
  },
  saas: { light: "#e3f1ff", mid: "#5aa2ff", deep: "#1a3df0", glow: "#2f5bff" },
  content: { light: "#f6e9ff", mid: "#c07cff", deep: "#6d2ed1", glow: "#a65cff" },
  seo: { light: "#e0f0ff", mid: "#4aa2ff", deep: "#1438b8", glow: "#1b6fff" },
  web: { light: "#e1f6ff", mid: "#45c6ff", deep: "#1063b8", glow: "#1b9fff" },
  automation: {
    light: "#e2e7ff",
    mid: "#5a6fd8",
    deep: "#0a1230",
    glow: "#2f5bff",
  },
  ai: { light: "#e6e6ff", mid: "#7a6bff", deep: "#1b2cff", glow: "#5a3bff" },
};

export function ServiceArt({
  icon,
  theme,
}: {
  icon: ServiceIconName;
  theme: ServiceTheme;
}) {
  const c = PALETTE[theme];
  const g1 = `sa-g1-${theme}`;
  const g2 = `sa-g2-${theme}`;
  const spark = `sa-sp-${theme}`;

  return (
    <div className="svc-art" aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none">
        <defs>
          <linearGradient id={g1} x1="20" y1="10" x2="180" y2="190">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor={c.light} />
            <stop offset="0.72" stopColor={c.mid} />
            <stop offset="1" stopColor={c.deep} />
          </linearGradient>
          <linearGradient id={g2} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.55" stopColor={c.mid} />
            <stop offset="1" stopColor={c.deep} />
          </linearGradient>
          <radialGradient id={spark} cx="0.3" cy="0.25" r="0.8">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.5" stopColor={c.light} stopOpacity="0.7" />
            <stop offset="1" stopColor={c.mid} stopOpacity="0" />
          </radialGradient>
        </defs>

        {icon === "bulb" && (
          <>
            <ellipse cx="100" cy="160" rx="62" ry="16" fill={c.deep} opacity="0.22" />
            <rect x="56" y="144" width="88" height="20" rx="9" fill={`url(#${g2})`} />
            <rect x="82" y="120" width="36" height="20" rx="7" fill={`url(#${g2})`} />
            <circle cx="100" cy="84" r="44" fill={`url(#${g1})`} />
            <circle cx="100" cy="84" r="44" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
            <path
              d="M72 78c4-18 18-30 34-32"
              stroke="#ffffff"
              strokeOpacity="0.8"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M88 112c5 10 19 10 24 0"
              stroke={c.deep}
              strokeOpacity="0.45"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="100" cy="70" r="24" fill={`url(#${spark})`} />
          </>
        )}

        {icon === "rocket" && (
          <>
            <path
              d="M100 20c32 24 36 76 14 116H86C64 96 68 44 100 20Z"
              fill={`url(#${g1})`}
            />
            <path
              d="M100 20c32 24 36 76 14 116H100Z"
              fill="#ffffff"
              opacity="0.14"
            />
            <path
              d="M86 108c-18 6-28 18-30 34 16-2 28-10 36-22Z"
              fill={`url(#${g2})`}
            />
            <path
              d="M114 108c18 6 28 18 30 34-16-2-28-10-36-22Z"
              fill={`url(#${g2})`}
            />
            <circle cx="100" cy="76" r="15" fill="#ffffff" fillOpacity="0.85" />
            <circle cx="100" cy="76" r="10" fill={c.deep} fillOpacity="0.8" />
            <circle cx="96" cy="72" r="4" fill="#ffffff" fillOpacity="0.9" />
            <path
              d="M88 136c4 16 8 28 12 38 4-10 8-22 12-38-4 8-8 12-12 12s-8-4-12-12Z"
              fill={`url(#${g1})`}
            />
            <path
              d="M88 44c4-12 12-18 12-18s8 6 12 18"
              stroke="#ffffff"
              strokeOpacity="0.65"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}

        {icon === "prism" && (
          <>
            <ellipse cx="100" cy="164" rx="60" ry="14" fill={c.deep} opacity="0.2" />
            <path d="M100 26 166 146H34Z" fill={`url(#${g1})`} />
            <path d="M100 26 166 146H100Z" fill="#ffffff" opacity="0.18" />
            <path
              d="M100 26 166 146H34Z"
              stroke="#ffffff"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <path
              d="M62 108 30 94M68 96 24 78M74 84 32 58"
              stroke={c.light}
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.8"
            />
            <path
              d="M100 58 116 80 100 102 84 80Z"
              fill="#ffffff"
              fillOpacity="0.7"
            />
          </>
        )}

        {icon === "search" && (
          <>
            <ellipse cx="96" cy="158" rx="56" ry="12" fill={c.deep} opacity="0.2" />
            <circle
              cx="90"
              cy="88"
              r="46"
              stroke={`url(#${g1})`}
              strokeWidth="16"
            />
            <circle
              cx="90"
              cy="88"
              r="46"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
            <path
              d="M126 126 164 164"
              stroke={`url(#${g2})`}
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M72 80c4-12 14-20 26-22"
              stroke="#ffffff"
              strokeOpacity="0.75"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M90 70l3.4 9.6L103 83l-9.6 3.4L90 96l-3.4-9.6L77 83l9.6-3.4z"
              fill="#ffffff"
              fillOpacity="0.9"
            />
          </>
        )}

        {icon === "browser" && (
          <>
            <ellipse cx="100" cy="164" rx="62" ry="14" fill={c.deep} opacity="0.22" />
            <rect x="32" y="44" width="136" height="110" rx="18" fill={`url(#${g1})`} />
            <rect x="32" y="44" width="136" height="28" rx="14" fill={c.deep} fillOpacity="0.5" />
            <circle cx="48" cy="58" r="4" fill="#ffffff" fillOpacity="0.85" />
            <circle cx="60" cy="58" r="4" fill="#ffffff" fillOpacity="0.65" />
            <circle cx="72" cy="58" r="4" fill="#ffffff" fillOpacity="0.45" />
            <rect x="48" y="88" width="46" height="12" rx="6" fill="#ffffff" fillOpacity="0.85" />
            <rect x="48" y="108" width="76" height="8" rx="4" fill="#ffffff" fillOpacity="0.55" />
            <rect x="48" y="124" width="58" height="8" rx="4" fill="#ffffff" fillOpacity="0.4" />
            <rect x="112" y="88" width="40" height="44" rx="10" fill="#ffffff" fillOpacity="0.28" />
            <path
              d="M126 110l10 10 15-18"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {icon === "flow" && (
          <>
            <path
              d="M52 62c44 0 44 76 48 76M148 62c-44 0-44 76-48 76"
              stroke={`url(#${g2})`}
              strokeWidth="9"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <circle cx="52" cy="62" r="22" fill={`url(#${g1})`} />
            <circle cx="148" cy="62" r="22" fill={`url(#${g1})`} />
            <circle cx="100" cy="138" r="26" fill={`url(#${g1})`} />
            <circle cx="52" cy="62" r="22" stroke="#ffffff" strokeOpacity="0.5" />
            <circle cx="148" cy="62" r="22" stroke="#ffffff" strokeOpacity="0.5" />
            <circle cx="100" cy="138" r="26" stroke="#ffffff" strokeOpacity="0.5" />
            <path
              d="M100 126l3.2 8.8L112 138l-8.8 3.2L100 150l-3.2-8.8L88 138l8.8-3.2z"
              fill="#ffffff"
              fillOpacity="0.9"
            />
            <circle cx="44" cy="54" r="5" fill="#ffffff" fillOpacity="0.7" />
            <circle cx="140" cy="54" r="5" fill="#ffffff" fillOpacity="0.7" />
          </>
        )}

        {icon === "orb" && (
          <>
            <circle cx="100" cy="98" r="62" fill={`url(#${g1})`} />
            <circle cx="100" cy="98" r="62" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />
            <circle cx="100" cy="98" r="40" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="6" />
            <circle cx="100" cy="98" r="26" fill={`url(#${spark})`} />
            <path
              d="M100 78l4.8 13.2L118 96l-13.2 4.8L100 114l-4.8-13.2L82 96l13.2-4.8z"
              fill="#ffffff"
              fillOpacity="0.95"
            />
            <circle cx="146" cy="54" r="10" fill="#ffffff" fillOpacity="0.75" />
            <circle cx="52" cy="140" r="7" fill="#ffffff" fillOpacity="0.55" />
            <path
              d="M54 92c2-22 20-40 42-46"
              stroke="#ffffff"
              strokeOpacity="0.6"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
