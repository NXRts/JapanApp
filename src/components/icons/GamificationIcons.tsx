"use client";

import React, { useId } from "react";

export interface SvgIconProps {
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

const baseStyle: React.CSSProperties = {
  display: "inline-block",
  verticalAlign: "middle",
  flexShrink: 0,
};

/** 🔥 Streak Fire SVG (Colorful Duolingo-style flame) */
export function StreakFireSvg({
  size = 20,
  className,
  style,
  frozen = false,
  inactive = false,
}: SvgIconProps & { frozen?: boolean; inactive?: boolean }) {
  const uid = useId();
  const outerGrad = `fire-outer-${uid}`;
  const innerGrad = `fire-inner-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerGrad} x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor={inactive ? "#94a3b8" : frozen ? "#38bdf8" : "#fb923c"} />
          <stop offset="1" stopColor={inactive ? "#64748b" : frozen ? "#0284c7" : "#ea580c"} />
        </linearGradient>
        <linearGradient id={innerGrad} x1="12" y1="9" x2="12" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor={inactive ? "#cbd5e1" : frozen ? "#bae6fd" : "#fde047"} />
          <stop offset="1" stopColor={inactive ? "#94a3b8" : frozen ? "#38bdf8" : "#f59e0b"} />
        </linearGradient>
      </defs>
      <path
        d="M12.5 2.2C12.1 5.6 9.8 7.5 8.1 9.4C6.2 11.5 5 13.5 5 16C5 19.866 8.134 23 12 23C15.866 23 19 19.866 19 16C19 12.4 17.1 9.5 14.9 7.5C14.7 9.3 13.7 10.4 12.8 11C13.6 8.2 13.8 5 12.5 2.2Z"
        fill={`url(#${outerGrad})`}
      />
      <path
        d="M12 11.2C10.5 12.8 9.2 14.3 9.2 16.5C9.2 18.6 10.45 20.3 12 20.3C13.55 20.3 14.8 18.6 14.8 16.5C14.8 14.6 13.7 13 12 11.2Z"
        fill={`url(#${innerGrad})`}
      />
    </svg>
  );
}

/** 💎 Gem Stone SVG (Faceted sapphire/cyan crystal) */
export function GemSvg({ size = 20, className, style }: SvgIconProps) {
  const uid = useId();
  const gemGrad = `gem-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gemGrad} x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="0.5" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <polygon points="7,3 17,3 22,9 12,21 2,9" fill={`url(#${gemGrad})`} />
      <polygon points="7,3 17,3 15,9 9,9" fill="#bae6fd" fillOpacity="0.65" />
      <polygon points="2,9 9,9 12,21" fill="#0284c7" fillOpacity="0.45" />
      <polygon points="15,9 22,9 12,21" fill="#1d4ed8" fillOpacity="0.45" />
      <polygon points="9,9 15,9 12,21" fill="#7dd3fc" fillOpacity="0.4" />
    </svg>
  );
}

/** ❤️ Heart / Lives SVG */
export function HeartSvg({
  size = 20,
  className,
  style,
  broken = false,
  color,
}: SvgIconProps & { broken?: boolean; color?: string }) {
  const uid = useId();
  const heartGrad = `heart-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={heartGrad} x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor={color || "#fb7185"} />
          <stop offset="1" stopColor={color || "#e11d48"} />
        </linearGradient>
      </defs>
      <path
        d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
        fill={`url(#${heartGrad})`}
      />
      {!broken && (
        <ellipse
          cx="7.5"
          cy="7.2"
          rx="2"
          ry="1.2"
          transform="rotate(-25 7.5 7.2)"
          fill="#ffffff"
          fillOpacity="0.35"
        />
      )}
      {broken && (
        <path
          d="M12 5L10 10L13.5 13L11 18.5"
          stroke="#0f172a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/** ⚡ Lightning / EXP Bolt SVG */
export function BoltSvg({ size = 20, className, style }: SvgIconProps) {
  const uid = useId();
  const boltGrad = `bolt-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={boltGrad} x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde047" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <path
        d="M13 2L4 14H11.5L10.5 22L20 10H12.5L13 2Z"
        fill={`url(#${boltGrad})`}
        stroke="#d97706"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 👑 Crown SVG (Super / Rank #1) */
export function CrownSvg({ size = 20, className, style }: SvgIconProps) {
  const uid = useId();
  const crownGrad = `crown-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={crownGrad} x1="12" y1="4" x2="12" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde047" />
          <stop offset="1" stopColor="#eab308" />
        </linearGradient>
      </defs>
      <path
        d="M3 18L2 7L7.5 11.5L12 5L16.5 11.5L22 7L21 18H3Z"
        fill={`url(#${crownGrad})`}
        stroke="#ca8a04"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="3" y="19" width="18" height="2.2" rx="1" fill="#ca8a04" />
      <circle cx="12" cy="14" r="1.4" fill="#ef4444" />
      <circle cx="7.2" cy="14.5" r="1.1" fill="#38bdf8" />
      <circle cx="16.8" cy="14.5" r="1.1" fill="#10b981" />
    </svg>
  );
}

/** 🛡️ Shield / Streak Freeze / Obsidian SVG */
export function ShieldFreezeSvg({
  size = 20,
  className,
  style,
  variant = "freeze",
}: SvgIconProps & { variant?: "freeze" | "obsidian" }) {
  const uid = useId();
  const shieldGrad = `shield-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={shieldGrad} x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor={variant === "obsidian" ? "#64748b" : "#38bdf8"} />
          <stop offset="1" stopColor={variant === "obsidian" ? "#1e293b" : "#0284c7"} />
        </linearGradient>
      </defs>
      <path
        d="M12 2L4 5.5V11.5C4 16.8 7.4 21.4 12 22.8C16.6 21.4 20 16.8 20 11.5V5.5L12 2Z"
        fill={`url(#${shieldGrad})`}
        stroke={variant === "obsidian" ? "#94a3b8" : "#bae6fd"}
        strokeWidth="1.4"
      />
      <path
        d="M12 6.5V17.5M8 12H16M9.3 9.3L14.7 14.7M14.7 9.3L9.3 14.7"
        stroke="#ffffff"
        strokeOpacity="0.85"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 🇯🇵 / 🇮🇩 / 🇬🇧 Flag SVG */
export function CountryFlagSvg({
  country = "JP",
  size = 20,
  className,
  style,
}: SvgIconProps & { country?: "JP" | "ID" | "GB" }) {
  if (country === "ID") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        style={{ ...baseStyle, ...style }}
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="3.5" fill="#ffffff" stroke="rgba(148,163,184,0.4)" />
        <path d="M2 7.5C2 5.567 3.567 4 5.5 4H18.5C20.433 4 22 5.567 22 7.5V12H2V7.5Z" fill="#ef4444" />
      </svg>
    );
  }
  if (country === "GB") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        style={{ ...baseStyle, ...style }}
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="3.5" fill="#1e3a8a" />
        <path d="M3 5L21 19M21 5L3 19" stroke="#ffffff" strokeWidth="2.5" />
        <path d="M12 4V20M2 12H22" stroke="#ffffff" strokeWidth="4" />
        <path d="M12 4V20M2 12H22" stroke="#dc2626" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4"
        width="20"
        height="16"
        rx="3.5"
        fill="#ffffff"
        stroke="rgba(148,163,184,0.45)"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="12" r="4.3" fill="#e11d48" />
    </svg>
  );
}

/** 🦊 Fox Mascot Avatar SVG (Kitsune) */
export function FoxMascotSvg({ size = 24, className, style }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <path d="M4 3L9.5 8.5L3.5 13.5L4 3Z" fill="#ea580c" />
      <path d="M20 3L14.5 8.5L20.5 13.5L20 3Z" fill="#ea580c" />
      <path d="M5.4 5.2L8.4 8.2L5.1 11L5.4 5.2Z" fill="#fed7aa" />
      <path d="M18.6 5.2L15.6 8.2L18.9 11L18.6 5.2Z" fill="#fed7aa" />
      <path
        d="M3.5 12.5C3.5 8.2 7.3 6 12 6C16.7 6 20.5 8.2 20.5 12.5C20.5 17 16.5 21 12 21C7.5 21 3.5 17 3.5 12.5Z"
        fill="#f97316"
      />
      <path
        d="M4.5 14C7 14 9.5 16 12 20.8C14.5 16 17 14 19.5 14C19 18 15.8 21 12 21C8.2 21 5 18 4.5 14Z"
        fill="#fff7ed"
      />
      <circle cx="8.8" cy="12.5" r="1.3" fill="#1e293b" />
      <circle cx="15.2" cy="12.5" r="1.3" fill="#1e293b" />
      <ellipse cx="12" cy="16.8" rx="1.6" ry="1.1" fill="#1e293b" />
    </svg>
  );
}

/** 🌸 Sakura Cherry Blossom SVG */
export function SakuraSvg({ size = 20, className, style }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <g fill="#f472b6">
        <circle cx="12" cy="6.2" r="4.2" />
        <circle cx="17.5" cy="10.2" r="4.2" />
        <circle cx="15.4" cy="16.8" r="4.2" />
        <circle cx="8.6" cy="16.8" r="4.2" />
        <circle cx="6.5" cy="10.2" r="4.2" />
      </g>
      <circle cx="12" cy="12.2" r="2.6" fill="#fde047" />
    </svg>
  );
}

/** ⛩️ Torii Gate SVG */
export function ToriiSvg({ size = 20, className, style }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <path
        d="M2.5 5.5C8.5 7.2 15.5 7.2 21.5 5.5"
        stroke="#ef4444"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M4 9.5H20M7.5 6.8V21M16.5 6.8V21M12 6.8V9.5"
        stroke="#dc2626"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 🥇 🥈 🥉 Medal SVG */
export function MedalSvg({
  tier = "gold",
  size = 20,
  className,
  style,
}: SvgIconProps & { tier?: "gold" | "silver" | "bronze" }) {
  const palette =
    tier === "gold"
      ? { main: "#facc15", rim: "#ca8a04", label: "1" }
      : tier === "silver"
        ? { main: "#cbd5e1", rim: "#64748b", label: "2" }
        : { main: "#fb923c", rim: "#9a3412", label: "3" };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <path d="M7.5 2.5L10.5 9.5H7.5L4.5 2.5H7.5Z" fill="#ef4444" />
      <path d="M16.5 2.5L13.5 9.5H16.5L19.5 2.5H16.5Z" fill="#3b82f6" />
      <circle
        cx="12"
        cy="14.5"
        r="6.5"
        fill={palette.main}
        stroke={palette.rim}
        strokeWidth="1.8"
      />
      <text
        x="12"
        y="17.3"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="900"
        fill={palette.rim}
        fontFamily="system-ui, sans-serif"
      >
        {palette.label}
      </text>
    </svg>
  );
}

/** 🏆 Colored Trophy SVG */
export function TrophyColoredSvg({ size = 20, className, style }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <path
        d="M6 5H4C3.4 5 3 5.4 3 6V8C3 10.2 4.8 12 7 12M18 5H20C20.6 5 21 5.4 21 6V8C21 10.2 19.2 12 17 12"
        stroke="#f59e0b"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6 3H18V10C18 13.314 15.314 16 12 16C8.686 16 6 13.314 6 10V3Z"
        fill="#fbbf24"
        stroke="#d97706"
        strokeWidth="1.5"
      />
      <path d="M10 16H14V19.5H10V16Z" fill="#d97706" />
      <rect x="7.5" y="19.5" width="9" height="2.2" rx="1" fill="#b45309" />
    </svg>
  );
}

/** 🎁 Gift Box SVG */
export function GiftBoxSvg({ size = 20, className, style }: SvgIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="4" rx="1.2" fill="#f43f5e" />
      <rect x="4.5" y="12" width="15" height="9.5" rx="1.5" fill="#fb7185" />
      <rect x="10.6" y="8" width="2.8" height="13.5" fill="#fde047" />
      <path
        d="M12 8C9.5 8 7.5 6.8 7.5 5.2C7.5 3.9 8.6 3 9.9 3C11.2 3 12 4.8 12 8ZM12 8C14.5 8 16.5 6.8 16.5 5.2C16.5 3.9 15.4 3 14.1 3C12.8 3 12 4.8 12 8Z"
        stroke="#fde047"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 10-Tier League Emblem SVG (`bronze` .. `diamond`) */
export function LeagueEmblemSvg({
  leagueId,
  size = 24,
  className,
  style,
}: SvgIconProps & { leagueId: string }) {
  const id = leagueId.toLowerCase();
  if (id === "bronze") return <MedalSvg tier="bronze" size={size} className={className} style={style} />;
  if (id === "silver") return <MedalSvg tier="silver" size={size} className={className} style={style} />;
  if (id === "gold") return <MedalSvg tier="gold" size={size} className={className} style={style} />;
  if (id === "obsidian") return <ShieldFreezeSvg variant="obsidian" size={size} className={className} style={style} />;
  if (id === "diamond") return <GemSvg size={size} className={className} style={style} />;

  const colors: Record<string, { top: string; bottom: string; stroke: string }> = {
    sapphire: { top: "#38bdf8", bottom: "#0284c7", stroke: "#bae6fd" },
    ruby: { top: "#fb7185", bottom: "#be123c", stroke: "#fecdd3" },
    emerald: { top: "#34d399", bottom: "#047857", stroke: "#a7f3d0" },
    amethyst: { top: "#c084fc", bottom: "#7e22ce", stroke: "#e9d5ff" },
    pearl: { top: "#fbcfe8", bottom: "#db2777", stroke: "#fce7f3" },
  };
  const c = colors[id] || colors.sapphire;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={{ ...baseStyle, ...style }}
      aria-hidden="true"
    >
      <polygon
        points="12,2.5 20.5,9 17,20.5 7,20.5 3.5,9"
        fill={c.bottom}
        stroke={c.stroke}
        strokeWidth="1.5"
      />
      <polygon points="12,2.5 20.5,9 12,12 3.5,9" fill={c.top} />
      <circle cx="9.5" cy="7.5" r="1.2" fill="#ffffff" fillOpacity="0.6" />
    </svg>
  );
}
