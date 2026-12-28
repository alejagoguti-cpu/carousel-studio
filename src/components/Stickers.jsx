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
  accentInk,
  accent,
  secondary = '#F9D448',
  slide = null,
}) {
  const mainAccent = accentInk || accent || '#6B2D46';
  const rawText = `${slide?.headline || ''} ${slide?.body || ''} ${slide?.tag || ''}`.toLowerCase();
  const looksLikeLighting = /\b(luz|iluminaci|45°|45 grados|cámara|estudio|lámpara)\b/.test(rawText);
  const diagramType = slide?.diagramType || (looksLikeLighting ? 'lighting' : 'flowchart');

  const truncate = (str, max = 20) => {
    const clean = String(str || '').trim();
    if (!clean) return '';
    return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
  };

  const derivedNodes = (() => {
    if (Array.isArray(slide?.diagramNodes) && slide.diagramNodes.some((n) => n && n.trim())) {
      return [
        truncate(slide.diagramNodes[0] || 'Paso 1: Base'),
        truncate(slide.diagramNodes[1] || 'Paso 2: Técnica'),
        truncate(slide.diagramNodes[2] || 'Resultado Final'),
      ];
    }
    if (Array.isArray(slide?.bullets) && slide.bullets.length >= 2) {
      return [
        truncate(slide.bullets[0]),
        truncate(slide.bullets[1]),
        truncate(slide.bullets[2] || slide.pillLabel || 'Acabado Pro'),
      ];
    }
    const parts = String(slide?.body || '')
      .split(/[.,•\n]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 2);
    if (parts.length >= 2) {
      return [
        truncate(parts[0]),
        truncate(parts[1]),
        truncate(parts[2] || slide?.tag || 'Resultado'),
      ];
    }
    return [
      truncate(slide?.label1 || '1. Preparación'),
      truncate(slide?.label2 || '2. Aplicación'),
      truncate(slide?.pillLabel || slide?.tag || '3. Acabado'),
    ];
  })();

  if (diagramType === 'flowchart') {
    return (
      <svg width="100%" height="190" viewBox="0 0 420 190" fill="none" aria-label="Diagrama de flujo">
        {/* Connecting arrows */}
        <path d="M126 88 L152 88" stroke={mainAccent} strokeWidth="2.4" strokeDasharray="4 3" />
        <polygon points="154,88 146,83 146,93" fill={mainAccent} />
        <path d="M266 88 L292 88" stroke={mainAccent} strokeWidth="2.4" strokeDasharray="4 3" />
        <polygon points="294,88 286,83 286,93" fill={mainAccent} />

        {[
          { x: 14, num: '01', label: derivedNodes[0], fill: '#FFFFFF' },
          { x: 154, num: '02', label: derivedNodes[1], fill: accentBg },
          { x: 294, num: '03', label: derivedNodes[2], fill: secondary },
        ].map((node, i) => (
          <g key={i} transform={`translate(${node.x}, 42)`}>
            <rect x="0" y="0" width="112" height="92" rx="14" fill={node.fill} stroke={ink} strokeWidth="2.2" />
            <circle cx="22" cy="22" r="11" fill={mainAccent} />
            <text x="22" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              {node.num}
            </text>
            <text x="56" y="56" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              {node.label.slice(0, 14)}
            </text>
            {node.label.length > 14 && (
              <text x="56" y="72" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="600" fontFamily="'Plus Jakarta Sans', sans-serif">
                {node.label.slice(14)}
              </text>
            )}
          </g>
        ))}

        {/* Bottom caption bar */}
        <rect x="85" y="152" width="250" height="24" rx="12" fill={accentBg} stroke={mainAccent} strokeWidth="1.4" />
        <text x="210" y="168" textAnchor="middle" fill={mainAccent} fontSize="11" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
          {truncate(slide?.tag || slide?.headline || 'MÉTODO PASO A PASO', 30)}
        </text>
      </svg>
    );
  }

  if (diagramType === 'pyramid') {
    return (
      <svg width="100%" height="190" viewBox="0 0 420 190" fill="none" aria-label="Diagrama pirámide">
        {/* Top tier */}
        <polygon points="210,16 156,66 264,66" fill={secondary} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        <text x="210" y="54" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
          {derivedNodes[2].slice(0, 12)}
        </text>
        {/* Middle tier */}
        <polygon points="148,74 272,74 308,118 112,118" fill={accentBg} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        <text x="210" y="101" textAnchor="middle" fill={mainAccent} fontSize="12" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
          {derivedNodes[1]}
        </text>
        {/* Base tier */}
        <polygon points="104,126 316,126 352,170 68,170" fill="#FFFFFF" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        <text x="210" y="153" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
          {derivedNodes[0]}
        </text>
      </svg>
    );
  }

  if (diagramType === 'venn') {
    return (
      <svg width="100%" height="190" viewBox="0 0 420 190" fill="none" aria-label="Diagrama de Venn">
        <circle cx="155" cy="95" r="70" fill={accentBg} fillOpacity="0.72" stroke={ink} strokeWidth="2.2" />
        <circle cx="265" cy="95" r="70" fill={secondary} fillOpacity="0.65" stroke={ink} strokeWidth="2.2" />
        <text x="122" y="98" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
          {derivedNodes[0].slice(0, 13)}
        </text>
        <text x="298" y="98" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
          {derivedNodes[1].slice(0, 13)}
        </text>
        <rect x="164" y="76" width="92" height="36" rx="18" fill={mainAccent} stroke="#FFFFFF" strokeWidth="2" />
        <text x="210" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
          {derivedNodes[2].slice(0, 12)}
        </text>
      </svg>
    );
  }

  if (diagramType === 'matrix') {
    return (
      <svg width="100%" height="190" viewBox="0 0 420 190" fill="none" aria-label="Matriz visual">
        <line x1="210" y1="14" x2="210" y2="176" stroke={ink} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="24" y1="95" x2="396" y2="95" stroke={ink} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="5 4" />
        {[
          { x: 24, y: 16, fill: '#FFFFFF', badge: '01', txt: derivedNodes[0] },
          { x: 222, y: 16, fill: accentBg, badge: '02', txt: derivedNodes[1] },
          { x: 24, y: 104, fill: secondary, badge: '03', txt: derivedNodes[2] },
          { x: 222, y: 104, fill: '#FFFFFF', badge: '★', txt: truncate(slide?.tag || 'Clave Pro') },
        ].map((q, idx) => (
          <g key={idx} transform={`translate(${q.x}, ${q.y})`}>
            <rect x="0" y="0" width="174" height="70" rx="12" fill={q.fill} stroke={ink} strokeWidth="2" />
            <circle cx="22" cy="22" r="11" fill={mainAccent} />
            <text x="22" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
              {q.badge}
            </text>
            <text x="42" y="42" fill={ink} fontSize="11.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
              {q.txt.slice(0, 17)}
            </text>
          </g>
        ))}
      </svg>
    );
  }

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
        <path
          d="M12 120C12 96 28 84 52 84C72 84 86 96 88 120"
          fill={accentBg}
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="40" y="66" width="18" height="20" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.2" />
        <path
          d="M32 36C32 18 46 8 62 10C75 12 83 22 83 34L89 43L82 47C82 58 73 68 58 68C43 68 32 56 32 36Z"
          fill="#FFFFFF"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M31 38C28 20 42 5 60 7C66 8 72 11 76 15C65 13 52 17 45 27C40 34 39 45 41 55C34 51 31 44 31 38Z"
          fill={ink}
        />
        <circle cx="71" cy="34" r="2.2" fill={ink} />
      </g>

      {/* Dashed 45 degree beam */}
      <path
        d="M278 62L168 102"
        stroke={mainAccent}
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <polygon points="164,104 176,94 179,106" fill={mainAccent} />

      {/* 45 degree badge */}
      <g transform="translate(208, 60)">
        <rect x="0" y="0" width="48" height="24" rx="12" fill={accentBg} stroke={mainAccent} strokeWidth="1.5" />
        <text
          x="24"
          y="16"
          textAnchor="middle"
          fill={mainAccent}
          fontSize="12"
          fontWeight="700"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          45°
        </text>
      </g>

      {/* Tripod + Studio LED Light */}
      <g transform="translate(286, 36)">
        <line x1="32" y1="45" x2="10" y2="132" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="45" x2="32" y2="132" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="45" x2="54" y2="132" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        <g transform="rotate(-22, 32, 30)">
          <rect x="10" y="12" width="44" height="30" rx="6" fill="#FFFFFF" stroke={ink} strokeWidth="2.5" />
          <rect x="6" y="16" width="8" height="22" rx="2" fill={secondary} stroke={ink} strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

export function WebPortfolioBrowserIllustration({
  ink = '#1E1E1E',
  accentBg = '#F5C7D8',
  accentInk = '#6B2D46',
  secondary = '#F9D448',
}) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 420 260" fill="none" aria-label="Ilustración de portafolio web">
      {/* Soft backdrop */}
      <rect width="420" height="260" fill="#FAF8F5" />
      <circle cx="48" cy="48" r="22" fill={accentBg} fillOpacity="0.45" />
      <circle cx="378" cy="212" r="28" fill={secondary} fillOpacity="0.3" />

      {/* Browser Window */}
      <rect x="34" y="24" width="352" height="212" rx="12" fill="#FFFFFF" stroke={ink} strokeWidth="2.4" />
      {/* Top Bar */}
      <path d="M34 36C34 29.373 39.373 24 46 24H374C380.627 24 386 29.373 386 36V56H34V36Z" fill={accentBg} stroke={ink} strokeWidth="2.4" />
      <circle cx="52" cy="40" r="4.5" fill="#FFFFFF" stroke={ink} strokeWidth="1.6" />
      <circle cx="67" cy="40" r="4.5" fill={secondary} stroke={ink} strokeWidth="1.6" />
      <circle cx="82" cy="40" r="4.5" fill="#FFFFFF" stroke={ink} strokeWidth="1.6" />

      {/* URL bar */}
      <rect x="102" y="31" width="216" height="18" rx="9" fill="#FFFFFF" stroke={ink} strokeWidth="1.6" />
      <text x="210" y="43.5" textAnchor="middle" fill={accentInk} fontSize="10" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
        alejita-makeup.com
      </text>

      {/* Hero inside browser */}
      <rect x="52" y="70" width="196" height="62" rx="8" fill="#FDF5F8" stroke={ink} strokeWidth="1.8" />
      <rect x="64" y="82" width="110" height="10" rx="5" fill={ink} />
      <rect x="64" y="98" width="84" height="7" rx="3.5" fill={accentInk} fillOpacity="0.45" />
      <rect x="64" y="111" width="66" height="13" rx="6.5" fill={accentBg} stroke={ink} strokeWidth="1.4" />

      {/* Avatar card right */}
      <rect x="260" y="70" width="108" height="62" rx="8" fill={accentBg} stroke={ink} strokeWidth="1.8" />
      <circle cx="314" cy="95" r="14" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
      <path d="M294 126C294 116 303 111 314 111C325 111 334 116 334 126" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />

      {/* 3 Portfolio Look Cards */}
      <rect x="52" y="144" width="96" height="76" rx="8" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
      <rect x="60" y="152" width="80" height="42" rx="5" fill={accentBg} fillOpacity="0.7" />
      <rect x="60" y="201" width="56" height="6" rx="3" fill={ink} />
      <rect x="60" y="210" width="38" height="4" rx="2" fill={ink} fillOpacity="0.35" />

      <rect x="162" y="144" width="96" height="76" rx="8" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
      <rect x="170" y="152" width="80" height="42" rx="5" fill={secondary} fillOpacity="0.55" />
      <rect x="170" y="201" width="62" height="6" rx="3" fill={ink} />
      <rect x="170" y="210" width="42" height="4" rx="2" fill={ink} fillOpacity="0.35" />

      <rect x="272" y="144" width="96" height="76" rx="8" fill="#FFFFFF" stroke={ink} strokeWidth="1.8" />
      <rect x="280" y="152" width="80" height="42" rx="5" fill={accentBg} fillOpacity="0.9" />
      <rect x="280" y="201" width="52" height="6" rx="3" fill={ink} />
      <rect x="280" y="210" width="34" height="4" rx="2" fill={ink} fillOpacity="0.35" />

      {/* Cursor click */}
      <path d="M236 120L244 144L250 135L260 137L236 120Z" fill={secondary} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function BoringPdfIllustration({ ink = '#1E1E1E' }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 220 320" fill="none" aria-label="Ilustración de PDF estático">
      <rect width="220" height="320" fill="#F2F0EC" />

      {/* Paper Sheet */}
      <path
        d="M34 32H154L186 64V286C186 290.418 182.418 294 178 294H34C29.582 294 26 290.418 26 286V40C26 35.582 29.582 32 34 32Z"
        fill="#FFFFFF"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Folded corner */}
      <path d="M154 32V64H186" fill="#E4E0D8" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />

      {/* PDF Red/Gray Badge */}
      <rect x="42" y="52" width="54" height="24" rx="5" fill="#D9534F" stroke={ink} strokeWidth="1.8" />
      <text x="69" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="'Plus Jakarta Sans', sans-serif">
        .PDF
      </text>

      {/* Heavy file size pill */}
      <rect x="104" y="54" width="62" height="20" rx="10" fill="#ECEAE4" stroke={ink} strokeOpacity="0.35" strokeWidth="1.4" />
      <text x="135" y="67.5" textAnchor="middle" fill={ink} fontSize="9.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
        28.4 MB
      </text>

      {/* Tiny cramped unreadable text lines */}
      <rect x="42" y="96" width="124" height="8" rx="4" fill="#B8B4AC" />
      <rect x="42" y="114" width="110" height="5" rx="2.5" fill="#D5D2CA" />
      <rect x="42" y="125" width="126" height="5" rx="2.5" fill="#D5D2CA" />
      <rect x="42" y="136" width="98" height="5" rx="2.5" fill="#D5D2CA" />

      <rect x="42" y="158" width="128" height="44" rx="4" fill="#ECEAE4" stroke="#C5C1B8" strokeWidth="1.5" />
      <line x1="42" y1="158" x2="170" y2="202" stroke="#C5C1B8" strokeWidth="1.4" />
      <line x1="170" y1="158" x2="42" y2="202" stroke="#C5C1B8" strokeWidth="1.4" />

      <rect x="42" y="216" width="118" height="5" rx="2.5" fill="#D5D2CA" />
      <rect x="42" y="227" width="126" height="5" rx="2.5" fill="#D5D2CA" />
      <rect x="42" y="238" width="92" height="5" rx="2.5" fill="#D5D2CA" />
      <rect x="42" y="249" width="114" height="5" rx="2.5" fill="#D5D2CA" />

      {/* Sleepy / dull cross */}
      <circle cx="156" cy="244" r="18" fill="#FAF8F5" stroke={ink} strokeWidth="2" />
      <path d="M149 237L163 251M163 237L149 251" stroke="#D9534F" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function InteractiveWebMobileIllustration({
  ink = '#1E1E1E',
  accentBg = '#F5C7D8',
  accentInk = '#6B2D46',
  secondary = '#F9D448',
}) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 220 320" fill="none" aria-label="Ilustración de portafolio web móvil">
      <rect width="220" height="320" fill="#FDF7F9" />
      <circle cx="36" cy="54" r="18" fill={accentBg} fillOpacity="0.65" />
      <circle cx="186" cy="268" r="22" fill={secondary} fillOpacity="0.4" />

      {/* Phone Body */}
      <rect x="34" y="20" width="152" height="280" rx="24" fill="#FFFFFF" stroke={ink} strokeWidth="2.8" />
      {/* Dynamic Island */}
      <rect x="86" y="30" width="48" height="10" rx="5" fill={ink} />

      {/* Header */}
      <rect x="46" y="50" width="128" height="44" rx="10" fill={accentBg} stroke={ink} strokeWidth="1.8" />
      <circle cx="68" cy="72" r="12" fill="#FFFFFF" stroke={ink} strokeWidth="1.6" />
      <rect x="88" y="63" width="70" height="8" rx="4" fill={accentInk} />
      <rect x="88" y="76" width="48" height="6" rx="3" fill={accentInk} fillOpacity="0.5" />

      {/* 2x2 Visual Makeup Cards */}
      <rect x="46" y="104" width="60" height="66" rx="10" fill="#FAF8F5" stroke={ink} strokeWidth="1.8" />
      <circle cx="76" cy="130" r="14" fill={accentBg} stroke={ink} strokeWidth="1.5" />
      <rect x="56" y="152" width="40" height="6" rx="3" fill={ink} />

      <rect x="114" y="104" width="60" height="66" rx="10" fill="#FAF8F5" stroke={ink} strokeWidth="1.8" />
      <circle cx="144" cy="130" r="14" fill={secondary} fillOpacity="0.7" stroke={ink} strokeWidth="1.5" />
      <rect x="124" y="152" width="40" height="6" rx="3" fill={ink} />

      <rect x="46" y="178" width="60" height="58" rx="10" fill="#FAF8F5" stroke={ink} strokeWidth="1.8" />
      <rect x="56" y="190" width="40" height="24" rx="5" fill={accentBg} />
      <rect x="56" y="220" width="32" height="5" rx="2.5" fill={ink} />

      <rect x="114" y="178" width="60" height="58" rx="10" fill="#FAF8F5" stroke={ink} strokeWidth="1.8" />
      <rect x="124" y="190" width="40" height="24" rx="5" fill={accentBg} fillOpacity="0.65" />
      <rect x="124" y="220" width="32" height="5" rx="2.5" fill={ink} />

      {/* Interactive CTA Button */}
      <rect x="54" y="248" width="112" height="28" rx="14" fill={accentInk} />
      <text x="110" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
        Ver Portafolio ✨
      </text>
    </svg>
  );
}

export function StarburstBackdrop({ color = '#FBE8A6', size = 340, style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      style={style}
      aria-hidden="true"
    >
      <path
        d="M100 4L118 54L168 24L142 74L196 78L150 108L188 152L134 140L138 194L100 154L62 194L66 140L12 152L50 108L4 78L58 74L32 24L82 54L100 4Z"
        fill={color}
      />
    </svg>
  );
}

export function SkyBlueBubble({ text = ':)', color = '#64B5E8', style = {} }) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        backgroundColor: color,
        color: '#FFFFFF',
        padding: '8px 16px',
        borderRadius: '18px',
        fontFamily: "'Caveat', cursive",
        fontSize: '22px',
        fontWeight: 700,
        lineHeight: 1.05,
        boxShadow: '0 3px 10px rgba(0,0,0,0.06)',
        ...style,
      }}
    >
      {text}
      <svg
        width="16"
        height="12"
        viewBox="0 0 16 12"
        fill="none"
        style={{ position: 'absolute', bottom: '-7px', left: '14px' }}
        aria-hidden="true"
      >
        <path d="M2 0L0 12L14 2Z" fill={color} />
      </svg>
    </div>
  );
}

export function ReceiptDoodle({ title = 'Makeup Log', ink = '#3A261E', style = {} }) {
  return (
    <svg width="78" height="96" viewBox="0 0 78 96" fill="none" style={style} aria-hidden="true">
      <path
        d="M8 6L15 2L22 6L29 2L36 6L43 2L50 6L57 2L64 6L70 3V90L63 94L56 90L49 94L42 90L35 94L28 90L21 94L14 90L8 94V6Z"
        fill="#FFFFFF"
        stroke={ink}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="39" cy="22" r="8" fill="#FBE8A6" stroke={ink} strokeWidth="1.5" />
      <circle cx="36.5" cy="20.5" r="1" fill={ink} />
      <circle cx="41.5" cy="20.5" r="1" fill={ink} />
      <path d="M36 24C37.5 26 40.5 26 42 24" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
      <text x="39" y="40" textAnchor="middle" fill={ink} fontSize="8" fontWeight="700" fontFamily="'Plus Jakarta Sans', sans-serif">
        {title}
      </text>
      <line x1="16" y1="48" x2="62" y2="48" stroke={ink} strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="56" x2="54" y2="56" stroke={ink} strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="64" x2="58" y2="64" stroke={ink} strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="74" x2="62" y2="74" stroke={ink} strokeWidth="2.5" strokeDasharray="2 2" />
    </svg>
  );
}
