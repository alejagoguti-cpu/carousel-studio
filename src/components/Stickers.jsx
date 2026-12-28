import React from 'react';

export function PinkStarDoodle({ color = '#F5C7D8', stroke = '#D99CB3', size = 44, style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M32 4L39.8 21.8L59 24.1L44.6 37.3L48.4 56.5L32 47L15.6 56.5L19.4 37.3L5 24.1L24.2 21.8L32 4Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M27 18L32 10L35 18"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FavsFolderSticker({
  accentBg = '#F5C7D8',
  accentInk = '#6B2D46',
  label = 'favs',
  style = {},
}) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', ...style }}>
      <svg width="70" height="58" viewBox="0 0 70 58" fill="none" aria-hidden="true">
        <path
          d="M4 12C4 8.686 6.686 6 10 6H25.5C27.4 6 29.18 6.9 30.3 8.43L33.2 12.4H60C63.314 12.4 66 15.086 66 18.4V48C66 51.314 63.314 54 60 54H10C6.686 54 4 51.314 4 48V12Z"
          fill={accentBg}
          stroke={accentInk}
          strokeOpacity="0.35"
          strokeWidth="1.8"
        />
        <rect
          x="4"
          y="16"
          width="62"
          height="38"
          rx="6"
          fill={accentBg}
          stroke={accentInk}
          strokeOpacity="0.4"
          strokeWidth="1.8"
        />
        <path
          d="M12 24H58"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        style={{
          marginTop: '-26px',
          fontSize: '13px',
          fontWeight: 700,
          color: accentInk,
          letterSpacing: '-0.01em',
        }}
      >
        {label}
      </span>
    </div>
  );
}

export function RetroCameraSticker({
  ink = '#1E1E1E',
  burstColor = '#F9D448',
  accentBg = '#F5C7D8',
  style = {},
}) {
  return (
    <svg width="94" height="82" viewBox="0 0 94 82" fill="none" style={style} aria-hidden="true">
      {/* Comic burst lines */}
      <path d="M12 22L3 13" stroke={burstColor} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M22 12L18 2" stroke={burstColor} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M80 18L90 10" stroke={burstColor} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M84 35L92 36" stroke={burstColor} strokeWidth="3.5" strokeLinecap="round" />

      {/* Camera body */}
      <rect
        x="16"
        y="24"
        width="62"
        height="44"
        rx="10"
        fill="#FFFFFF"
        stroke={ink}
        strokeWidth="2.5"
      />
      {/* Top viewfinder bump */}
      <path
        d="M32 24L36 16H58L62 24"
        fill={accentBg}
        stroke={ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Flash */}
      <rect x="62" y="31" width="10" height="6" rx="2" fill={burstColor} stroke={ink} strokeWidth="1.8" />
      {/* Lens */}
      <circle cx="47" cy="46" r="14" fill={accentBg} stroke={ink} strokeWidth="2.5" />
      <circle cx="47" cy="46" r="7.5" fill={ink} />
      <circle cx="44" cy="43" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function LightingDiagramSVG({
  ink = '#1E1E1E',
  accentBg = '#F5C7D8',
  accentInk = '#6B2D46',
  secondary = '#F9D448',
}) {
  return (
    <svg
      width="100%"
      height="190"
      viewBox="0 0 420 190"
      fill="none"
      aria-label="Esquema de iluminación con una sola luz a 45 grados"
    >
      {/* Floor line */}
      <line x1="30" y1="168" x2="390" y2="168" stroke={ink} strokeOpacity="0.22" strokeWidth="2" strokeDasharray="5 5" />

      {/* Person side profile facing right */}
      <g transform="translate(80, 48)">
        {/* Shoulders / torso */}
        <path
          d="M12 120C12 96 28 84 52 84C72 84 86 96 88 120"
          fill={accentBg}
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Neck */}
        <rect x="40" y="66" width="18" height="20" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.2" />
        {/* Head profile */}
        <path
          d="M32 36C32 18 46 8 62 10C75 12 83 22 83 34L89 43L82 47C82 58 73 68 58 68C43 68 32 56 32 36Z"
          fill="#FFFFFF"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Hair accent */}
        <path
          d="M31 38C28 20 42 5 60 7C66 8 72 11 76 15C65 13 52 17 45 27C40 34 39 45 41 55C34 51 31 44 31 38Z"
          fill={ink}
        />
        {/* Eye */}
        <circle cx="71" cy="34" r="2.2" fill={ink} />
      </g>

      {/* Dashed 45 degree beam */}
      <path
        d="M278 62L168 102"
        stroke={accentInk}
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <polygon points="164,104 176,94 179,106" fill={accentInk} />

      {/* 45 degree badge */}
      <g transform="translate(208, 60)">
        <rect x="0" y="0" width="48" height="24" rx="12" fill={accentBg} stroke={accentInk} strokeWidth="1.5" />
        <text
          x="24"
          y="16"
          textAnchor="middle"
          fill={accentInk}
          fontSize="12"
          fontWeight="700"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          45°
        </text>
      </g>

      {/* Tripod + Studio LED Light */}
      <g transform="translate(286, 36)">
        {/* Tripod legs */}
        <line x1="32" y1="45" x2="10" y2="132" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="45" x2="32" y2="132" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="45" x2="54" y2="132" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        {/* Light head */}
        <g transform="rotate(-22, 32, 30)">
          <rect x="10" y="12" width="44" height="30" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
          <rect x="6" y="16" width="8" height="22" rx="2" fill={secondary} stroke={ink} strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}
