"use client";

import React from "react";

interface HangyodonAvatarProps {
  equippedHead: string | null;
  equippedFace: string | null;
  equippedHand: string | null;
  onPet: () => void;
}

interface AccessoryPreviewProps {
  itemId: string;
}

export function AccessoryPreview({ itemId }: AccessoryPreviewProps) {
  return (
    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sub-surface border border-border shrink-0">
      <svg viewBox="0 0 36 36" className="w-7 h-7" fill="none">
        {itemId === "sakura_pin" && (
          <g>
            <circle
              cx="18"
              cy="18"
              r="9"
              fill="#F4B6C2"
              stroke="#112A2A"
              strokeWidth="1.75"
            />
            <circle cx="18" cy="18" r="3" fill="#B84A54" />
          </g>
        )}
        {itemId === "golden_crown" && (
          <path
            d="M7 25l3-13 8 6 8-6 3 13H7z"
            fill="#E9C46A"
            stroke="#112A2A"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        )}
        {itemId === "cool_sunglasses" && (
          <g>
            <rect x="4" y="13" width="12" height="9" rx="2.5" fill="#112A2A" />
            <rect x="20" y="13" width="12" height="9" rx="2.5" fill="#112A2A" />
            <path
              d="M16 17h4"
              stroke="#112A2A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
        {itemId === "sparkle_mic" && (
          <g>
            <rect
              x="15.5"
              y="17"
              width="5"
              height="13"
              rx="2.5"
              fill="#466362"
              stroke="#112A2A"
              strokeWidth="1.6"
            />
            <circle
              cx="18"
              cy="13"
              r="6"
              fill="#D3E4E3"
              stroke="#112A2A"
              strokeWidth="1.6"
            />
          </g>
        )}
      </svg>
    </div>
  );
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
        {/* Top Dorsal Fin (Blue) */}
        <path
          d="M66 29c-2-10 8-15 14-8 6-3 12 4 6 13"
          fill="#19A0E6"
          stroke="#112A2A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="74" cy="24" r="1.2" fill="#112A2A" />
        <circle cx="80" cy="27" r="1.2" fill="#112A2A" />

        {/* Left & Right Ear Fins (Blue) */}
        <path
          d="M39 54c-9 0-11 16-2 18"
          fill="#19A0E6"
          stroke="#112A2A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M33 60h4M33 65h4"
          stroke="#112A2A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M101 54c9 0 11 16 2 18"
          fill="#19A0E6"
          stroke="#112A2A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M103 60h4M103 65h4"
          stroke="#112A2A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Body & Head Silhouette */}
        <path
          d="M44 82c-5-5-7-14-6-23 1-18 14-31 32-31s31 13 32 31c1 9-1 18-6 23l8 8c4 3 3 9-2 10-3 1-5-1-6-3v12c4 2 5 7 1 9-4 2-10 1-14-1-3 2-7 2-10 0v-6h-6v6c-3 2-7 2-10 0-4 2-10 3-14 1-4-2-3-7 1-9V97c-1 2-3 4-6 3-5-1-6-7-2-10l8-8z"
          fill="#4EC4C6"
          stroke="#112A2A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Belly Scale Marks */}
        <path
          d="M55 88c2 3 6 3 8 0M66 88c2 3 6 3 8 0M77 88c2 3 6 3 8 0M60 96c2 3 6 3 8 0M72 96c2 3 6 3 8 0"
          stroke="#112A2A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Big Round Eyes */}
        <circle
          cx="58"
          cy="58"
          r="11.5"
          fill="#FFFFFF"
          stroke="#112A2A"
          strokeWidth="2.2"
        />
        <circle
          cx="82"
          cy="58"
          r="11.5"
          fill="#FFFFFF"
          stroke="#112A2A"
          strokeWidth="2.2"
        />
        <circle cx="60" cy="59" r="2.6" fill="#112A2A" />
        <circle cx="80" cy="59" r="2.6" fill="#112A2A" />

        {/* Wide Pink Lips */}
        <path
          d="M42 75c0-4 12-5 28-5s28 1 28 5-12 5-28 5-28-1-28-5z"
          fill="#F4A7B9"
          stroke="#112A2A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M46 75c10 1 18 2 24 0 6 2 14 1 24 0"
          stroke="#112A2A"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Head Slot: Sakura Pin */}
        {equippedHead === "sakura_pin" && (
          <g transform="translate(86, 33)">
            <circle
              cx="8"
              cy="8"
              r="6"
              fill="#F4B6C2"
              stroke="#112A2A"
              strokeWidth="1.6"
            />
            <circle cx="8" cy="8" r="2" fill="#B84A54" />
          </g>
        )}

        {/* Head Slot: Golden Crown */}
        {equippedHead === "golden_crown" && (
          <path
            d="M54 31l4-12 12 7 12-7 4 12H54z"
            fill="#E9C46A"
            stroke="#112A2A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}

        {/* Face Slot: Cool Sunglasses */}
        {equippedFace === "cool_sunglasses" && (
          <g>
            <rect
              x="45"
              y="50"
              width="22"
              height="14"
              rx="4"
              fill="#112A2A"
            />
            <rect
              x="73"
              y="50"
              width="22"
              height="14"
              rx="4"
              fill="#112A2A"
            />
            <path
              d="M67 56h6"
              stroke="#112A2A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Hand Slot: Sparkle Mic */}
        {equippedHand === "sparkle_mic" && (
          <g transform="translate(23, 80)">
            <rect
              x="6"
              y="10"
              width="4"
              height="14"
              rx="2"
              fill="#466362"
              stroke="#112A2A"
              strokeWidth="1.6"
            />
            <circle
              cx="8"
              cy="8"
              r="5"
              fill="#D3E4E3"
              stroke="#112A2A"
              strokeWidth="1.6"
            />
          </g>
        )}
      </svg>
    </button>
  );
}
