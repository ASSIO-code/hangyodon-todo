"use client";

import React from "react";

interface HangyodonAvatarProps {
  equippedHead: string | null;
  equippedFace: string | null;
  equippedHand: string | null;
  onPet: () => void;
}

export function HangyodonAvatar({
  equippedHead,
  equippedFace,
  equippedHand,
  onPet,
}: HangyodonAvatarProps) {
  return (
    <button
      type="button"
      onClick={onPet}
      aria-label="한교동 쓰다듬기"
      className="group relative flex items-center justify-center w-36 h-36 rounded-full bg-sub-surface border border-border transition-transform duration-120 ease-out active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
    >
      <svg
        viewBox="0 0 140 140"
        className="w-32 h-32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sayuri-chan (small octopus companion) */}
        <g transform="translate(96, 86)">
          <circle
            cx="14"
            cy="12"
            r="10"
            fill="#E3979E"
            stroke="#112A2A"
            strokeWidth="1.75"
          />
          <path
            d="M7 21c0 4 2 6 3 6s2-3 4-3 3 3 4 3 3-2 3-6"
            fill="#E3979E"
            stroke="#112A2A"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="11" r="1.2" fill="#112A2A" />
          <circle cx="17" cy="11" r="1.2" fill="#112A2A" />
        </g>

        {/* Hangyodon Body */}
        <ellipse
          cx="66"
          cy="104"
          rx="24"
          ry="18"
          fill="#58B8B8"
          stroke="#112A2A"
          strokeWidth="1.75"
        />
        {/* Belly */}
        <ellipse cx="66" cy="107" rx="13" ry="11" fill="#F8FAFA" />

        {/* Hangyodon Head */}
        <ellipse
          cx="66"
          cy="66"
          rx="32"
          ry="27"
          fill="#58B8B8"
          stroke="#112A2A"
          strokeWidth="1.75"
        />

        {/* Dorsal Fin */}
        <path
          d="M54 40c2-7 8-10 12-6 4-4 10-1 12 6"
          fill="#1A7577"
          stroke="#112A2A"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Side Fins (Ears) */}
        <path
          d="M34 64c-8-4-10 4-6 10 3 4 7 2 7 2"
          fill="#58B8B8"
          stroke="#112A2A"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M98 64c8-4 10 4 6 10-3 4-7 2-7 2"
          fill="#58B8B8"
          stroke="#112A2A"
          strokeWidth="1.75"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle
          cx="52"
          cy="58"
          r="7.5"
          fill="#FFFFFF"
          stroke="#112A2A"
          strokeWidth="1.75"
        />
        <circle
          cx="80"
          cy="58"
          r="7.5"
          fill="#FFFFFF"
          stroke="#112A2A"
          strokeWidth="1.75"
        />
        <circle cx="53" cy="59" r="3" fill="#112A2A" />
        <circle cx="79" cy="59" r="3" fill="#112A2A" />

        {/* Coral Lips */}
        <ellipse
          cx="66"
          cy="76"
          rx="14"
          ry="6"
          fill="#E3979E"
          stroke="#112A2A"
          strokeWidth="1.75"
        />
        <path
          d="M54 76h24"
          stroke="#112A2A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Head Slot: Sakura Pin */}
        {equippedHead === "sakura_pin" && (
          <g transform="translate(82, 40)">
            <circle
              cx="8"
              cy="8"
              r="6"
              fill="#F4B6C2"
              stroke="#112A2A"
              strokeWidth="1.5"
            />
            <circle cx="8" cy="8" r="2" fill="#B84A54" />
          </g>
        )}

        {/* Head Slot: Golden Crown */}
        {equippedHead === "golden_crown" && (
          <path
            d="M50 40l4-12 12 7 12-7 4 12H50z"
            fill="#E9C46A"
            stroke="#112A2A"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        )}

        {/* Face Slot: Cool Sunglasses */}
        {equippedFace === "cool_sunglasses" && (
          <g>
            <rect
              x="42"
              y="52"
              width="19"
              height="12"
              rx="3"
              fill="#112A2A"
            />
            <rect
              x="71"
              y="52"
              width="19"
              height="12"
              rx="3"
              fill="#112A2A"
            />
            <path
              d="M61 57h10"
              stroke="#112A2A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Hand Slot: Sparkle Mic */}
        {equippedHand === "sparkle_mic" && (
          <g transform="translate(26, 86)">
            <rect
              x="6"
              y="10"
              width="4"
              height="14"
              rx="2"
              fill="#466362"
              stroke="#112A2A"
              strokeWidth="1.5"
            />
            <circle
              cx="8"
              cy="8"
              r="5"
              fill="#D3E4E3"
              stroke="#112A2A"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>
    </button>
  );
}
