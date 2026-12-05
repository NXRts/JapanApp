"use client";

import React from "react";
import { EmojiSvg } from "./EmojiSvg";

export interface SpeakerAvatarSvgProps {
  avatar: string;
  size?: number;
  className?: string;
}

type RolePreset = {
  bg: string;
  hair: string;
  shirt: string;
  skin: string;
  gender: "male" | "female" | "neutral";
  accessory?: "chef" | "doctor" | "police" | "pilot" | "glasses" | "bowtie" | "tie" | "cap" | "sick" | "elder";
};

function resolvePreset(raw: string): RolePreset | null {
  const s = raw.replace(/\uFE0F/g, "").trim();

  if (s.includes("🍳")) {
    return { bg: "#ffedd5", hair: "#292524", shirt: "#ffffff", skin: "#fde68a", gender: "male", accessory: "chef" };
  }
  if (s.includes("⚕")) {
    return { bg: "#dcfce7", hair: "#1e293b", shirt: "#ffffff", skin: "#fde68a", gender: "male", accessory: "doctor" };
  }
  if (s.includes("👮")) {
    return { bg: "#dbeafe", hair: "#1e293b", shirt: "#1e3a8a", skin: "#fde68a", gender: "male", accessory: "police" };
  }
  if (s.includes("✈")) {
    return { bg: "#e0f2fe", hair: "#0f172a", shirt: "#1e293b", skin: "#fde68a", gender: "male", accessory: "pilot" };
  }
  if (s.includes("💻")) {
    return { bg: "#e0e7ff", hair: "#312e81", shirt: "#4f46e5", skin: "#fde68a", gender: "male", accessory: "glasses" };
  }
  if (s.includes("🎓")) {
    return { bg: "#ede9fe", hair: "#1e1b4b", shirt: "#312e81", skin: "#fde68a", gender: "neutral", accessory: "cap" };
  }
  if (s.includes("🤵")) {
    return { bg: "#f1f5f9", hair: "#0f172a", shirt: "#1e293b", skin: "#fde68a", gender: "male", accessory: "bowtie" };
  }
  if (s.includes("🤒")) {
    return { bg: "#fee2e2", hair: "#451a03", shirt: "#94a3b8", skin: "#fef08a", gender: "male", accessory: "sick" };
  }
  if (s.includes("🦳")) {
    return { bg: "#f3f4f6", hair: "#cbd5e1", shirt: "#475569", skin: "#fde68a", gender: "male", accessory: "elder" };
  }
  if (s.includes("👩") || s.includes("👧") || s.includes("👱🏻‍♀") || s.includes("👱‍♀")) {
    const isBlonde = s.includes("👱");
    const isRed = s.includes("🦰");
    const isOffice = s.includes("💼") || s.includes("🏫");
    return {
      bg: isOffice ? "#fce7f3" : "#ffe4e6",
      hair: isBlonde ? "#eab308" : isRed ? "#c2410c" : "#1e293b",
      shirt: isOffice ? "#be185d" : "#ec4899",
      skin: "#fde68a",
      gender: "female",
      accessory: isOffice ? "tie" : undefined,
    };
  }
  if (
    s.includes("👨") ||
    s.includes("👦") ||
    s.includes("🧑") ||
    s.includes("🧔") ||
    s.includes("👱") ||
    s === "🕺" ||
    s === "👤"
  ) {
    const isBlonde = s.includes("👱");
    const isOffice = s.includes("💼") || s.includes("🏫");
    return {
      bg: isOffice ? "#e0e7ff" : "#dbeafe",
      hair: isBlonde ? "#ca8a04" : "#1e293b",
      shirt: isOffice ? "#1d4ed8" : "#3b82f6",
      skin: "#fde68a",
      gender: "male",
      accessory: isOffice ? "tie" : undefined,
    };
  }

  return null;
}

export function SpeakerAvatarSvg({
  avatar,
  size = 36,
  className,
}: SpeakerAvatarSvgProps) {
  const preset = resolvePreset(avatar || "");

  if (!preset) {
    return <EmojiSvg symbol={avatar || "👤"} size={Math.round(size * 0.65)} className={className} />;
  }

  const { bg, hair, shirt, skin, gender, accessory } = preset;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ display: "inline-block", flexShrink: 0, borderRadius: "50%" }}
    >
      <circle cx="24" cy="24" r="24" fill={bg} />

      {/* Back hair for female */}
      {gender === "female" && (
        <path
          d="M12 22c0-7.5 5.4-13 12-13s12 5.5 12 13v11c0 1.5-1.2 2.5-2.8 2.5H14.8C13.2 35.5 12 34.5 12 33V22z"
          fill={hair}
        />
      )}

      {/* Shoulders / Shirt */}
      <path d="M10 44c1.2-7.5 6.8-11.5 14-11.5S36.8 36.5 38 44H10z" fill={shirt} />

      {/* Tie or Bowtie */}
      {accessory === "tie" && (
        <path d="M22.5 33.5h3l-.8 7-1.2-1.5-1.2 1.5.2-7z" fill="#ef4444" />
      )}
      {accessory === "bowtie" && (
        <path d="M20 33.5l4 2-4 2v-4zm8 0l-4 2 4 2v-4z" fill="#ef4444" />
      )}
      {accessory === "doctor" && (
        <path
          d="M18 34c0 4 2.5 6.5 6 6.5s6-2.5 6-6.5"
          stroke="#0284c7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}

      {/* Neck */}
      <rect x="21" y="28" width="6" height="6" rx="2" fill="#fcd34d" />

      {/* Head */}
      <circle cx="24" cy="22" r="9.5" fill={skin} />

      {/* Front Hair */}
      {gender === "female" ? (
        <path
          d="M14.5 21c.5-5.5 4.5-9 9.5-9s9 3.5 9.5 9c-2-2.5-4.5-3.5-7-3.5-1.5 0-3 .8-4.5.8-2.5 0-5.5 1-7.5 2.7z"
          fill={hair}
        />
      ) : (
        <path
          d="M14.5 20.5c0-6 4.2-9.8 9.5-9.8s9.5 3.8 9.5 9.8c-1.8-2-4.2-3.2-7-3.2-2.2 0-4.2.8-6 2-2-1-4-.8-6 1.2z"
          fill={hair}
        />
      )}

      {/* Hats & Accessories */}
      {accessory === "chef" && (
        <g>
          <path d="M16 14.5c-1.5-3.5 1-6.5 4.2-6.2 1.2-1.8 6.4-1.8 7.6 0 3.2-.3 5.7 2.7 4.2 6.2H16z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <rect x="16.5" y="13.5" width="15" height="3" rx="1" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
        </g>
      )}
      {accessory === "police" && (
        <g>
          <path d="M15 15.5l2-5h14l2 5H15z" fill="#1e3a8a" />
          <rect x="14.5" y="15" width="19" height="2.2" rx="1" fill="#0f172a" />
          <circle cx="24" cy="13" r="1.4" fill="#fbbf24" />
        </g>
      )}
      {accessory === "pilot" && (
        <g>
          <path d="M15 15.5l2-4.5h14l2 4.5H15z" fill="#0f172a" />
          <rect x="14.5" y="15" width="19" height="2" rx="1" fill="#334155" />
          <path d="M21 12.5h6l-3 1.8-3-1.8z" fill="#fbbf24" />
        </g>
      )}
      {accessory === "cap" && (
        <g>
          <path d="M14 13.5l10-4 10 4-10 4-10-4z" fill="#312e81" />
          <rect x="18" y="14.5" width="12" height="2" rx="1" fill="#1e1b4b" />
        </g>
      )}

      {/* Eyes */}
      <circle cx="20.5" cy="22.5" r="1.3" fill="#1e293b" />
      <circle cx="27.5" cy="22.5" r="1.3" fill="#1e293b" />

      {/* Glasses */}
      {accessory === "glasses" && (
        <g stroke="#334155" strokeWidth="1.2" fill="none">
          <rect x="17.8" y="20.5" width="5.2" height="4" rx="1.2" />
          <rect x="25" y="20.5" width="5.2" height="4" rx="1.2" />
          <line x1="23" y1="22.3" x2="25" y2="22.3" />
        </g>
      )}

      {/* Mouth or Mask/Thermometer */}
      {accessory === "sick" ? (
        <rect x="19" y="25" width="10" height="4.5" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
      ) : (
        <path
          d="M21.5 26.2c1.2 1.2 3.8 1.2 5 0"
          stroke="#b45309"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default SpeakerAvatarSvg;
