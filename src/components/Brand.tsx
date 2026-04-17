/* Brand assets — Kingsford Consulting Group
   Reproduces the brand shield, full lockup, and the Kingsford Executive
   sub-brand mark used on the business-card system.
*/

type ShieldProps = {
  className?: string;
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
};

export function ShieldMark({
  className = "w-10 h-10",
  stroke = "currentColor",
  fill = "none",
  strokeWidth = 1.4,
}: ShieldProps) {
  // Kingsford shield silhouette — flat top, gentle shoulders, pointed base
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden="true">
      <path
        d="M10 10 H90 V58 C90 86 72 104 50 112 C28 104 10 86 10 58 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Centre seam — gives the shield its dimensional plate look */}
      <path
        d="M50 10 L50 112"
        stroke={stroke}
        strokeWidth={strokeWidth * 0.5}
        opacity="0.35"
      />
    </svg>
  );
}

export function ShieldFilled({
  className = "w-10 h-10",
  color = "#ffffff",
}: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden="true">
      <path
        d="M10 10 H90 V58 C90 86 72 104 50 112 C28 104 10 86 10 58 Z"
        fill={color}
      />
    </svg>
  );
}

/* ---------------- Full lockup ---------------- */

type LockupProps = {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
};

export function KingsfordLockup({
  variant = "dark",
  size = "md",
  showTagline = false,
}: LockupProps) {
  const isLight = variant === "light"; // light = white shield on dark background
  const textColor = isLight ? "text-white" : "text-ink";
  const subColor = isLight ? "text-white/70" : "text-ink-muted";
  const ruleColor = isLight ? "bg-white/50" : "bg-ink/40";

  const shieldSize =
    size === "sm" ? "w-9 h-11" : size === "lg" ? "w-16 h-20" : "w-12 h-14";
  const wordSize =
    size === "sm"
      ? "text-[13px]"
      : size === "lg"
      ? "text-[20px]"
      : "text-[15px]";
  const subSize =
    size === "sm" ? "text-[9px]" : size === "lg" ? "text-[11px]" : "text-[10px]";

  return (
    <div className="flex items-center gap-3">
      <ShieldMark
        className={`${shieldSize} ${isLight ? "text-white" : "text-ink"}`}
        strokeWidth={1.6}
      />
      <div className="leading-tight">
        <div className={`font-sans font-light tracking-[0.14em] ${wordSize} ${textColor}`}>
          KINGSFORD
        </div>
        <div className={`font-sans font-light tracking-[0.14em] ${wordSize} ${textColor}`}>
          CONSULTING&nbsp;GROUP
        </div>
        {showTagline && (
          <div className="flex items-center gap-2 mt-1.5">
            <div className={`h-px w-5 ${ruleColor}`} />
            <div className={`italic-serif ${subSize} tracking-wide ${subColor}`}>
              Advisory that Drives Impact
            </div>
            <div className={`h-px w-5 ${ruleColor}`} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Kingsford Executive (group company) ---------------- */

export function KingsfordExecutiveMark({
  className = "w-12 h-12",
}: { className?: string }) {
  // Rounded-square navy badge with a centred shield + check tick
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="14" fill="#1c2b4a" />
      <circle cx="50" cy="50" r="34" fill="#ffffff" />
      <path
        d="M30 32 H70 V52 C70 68 60 78 50 82 C40 78 30 68 30 52 Z"
        fill="#1c2b4a"
        stroke="#1c2b4a"
        strokeWidth="2"
      />
      <path
        d="M40 52 L47 60 L62 44"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KingsfordExecutiveLockup({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  return (
    <div className="flex items-center gap-3">
      <KingsfordExecutiveMark className="w-11 h-11" />
      <div className="leading-tight">
        <div
          className={`font-sans text-[15px] tracking-tight ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          Kingsford <span className="font-medium">Executive</span>
        </div>
        <div
          className={`text-[10px] tracking-wide mt-0.5 ${
            isDark ? "text-white/60" : "text-ink-muted"
          }`}
        >
          Precision Hiring for Leadership Roles
        </div>
      </div>
    </div>
  );
}

/* ---------------- Decorative oversized shield (hero / business-card style) ---------------- */

export function ShieldWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 240"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path
        d="M20 18 H180 V112 C180 168 144 204 100 220 C56 204 20 168 20 112 Z"
        fill="url(#shieldGrad)"
        stroke="#ffffff"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <path
        d="M100 18 L100 220"
        stroke="#ffffff"
        strokeOpacity="0.10"
        strokeWidth="0.8"
      />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/*  Social Links — Kingsford Consulting Group                        */
/* ---------------------------------------------------------------- */

export const SOCIAL_LINKS = {
  linkedin:
    "https://www.linkedin.com/in/kingsford-consulting-group-india-255211404/",
  twitter: "https://x.com/Kingsfordcg",
} as const;

type IconProps = { className?: string };

export function LinkedInIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function XIcon({ className = "w-4 h-4" }: IconProps) {
  // X (formerly Twitter) glyph
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/* Compact horizontal pill row of social links — used in the header & footer.
   Variant controls light vs dark backgrounds. */
type SocialRowProps = {
  variant?: "light" | "dark" | "ghost";
  size?: "sm" | "md";
  className?: string;
};

export function SocialRow({
  variant = "dark",
  size = "sm",
  className = "",
}: SocialRowProps) {
  const dim =
    size === "md" ? "w-10 h-10" : "w-8 h-8";
  const icon = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";

  const styles =
    variant === "light"
      ? "border-line text-ink-muted hover:text-ink hover:border-ink/40 bg-white/0"
      : variant === "ghost"
      ? "border-white/15 text-white/70 hover:text-white hover:border-white/40 bg-white/[0.02]"
      : "border-white/20 text-white/80 hover:text-white hover:border-accent hover:text-accent bg-white/[0.03]";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Kingsford Consulting Group on LinkedIn"
        title="LinkedIn"
        className={`inline-flex items-center justify-center ${dim} border ${styles} transition-colors`}
      >
        <LinkedInIcon className={icon} />
      </a>
      <a
        href={SOCIAL_LINKS.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Kingsford Consulting Group on X (Twitter)"
        title="X (Twitter)"
        className={`inline-flex items-center justify-center ${dim} border ${styles} transition-colors`}
      >
        <XIcon className={icon} />
      </a>
    </div>
  );
}
