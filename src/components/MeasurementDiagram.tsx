import type { MeasureGarment } from '../data/measurementData';

function Pin({ x, y, n }: { x: number; y: number; n: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9" fill="#C94F7C" stroke="#FFF5F8" strokeWidth="1.4" />
      <text
        x={x}
        y={y + 3.5}
        textAnchor="middle"
        fill="#FFF5F8"
        style={{ fontSize: '9.5px', fontWeight: 600, fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        {n}
      </text>
    </g>
  );
}

export function MeasurementDiagram({ garment }: { garment: MeasureGarment }) {
  if (garment === 'blouse') {
    return (
      <svg
        viewBox="0 0 260 210"
        className="w-full max-w-[280px] mx-auto"
        role="img"
        aria-label="Numbered blouse measuring diagram showing bust, under-bust waist, shoulder, length, sleeve length, and arm round"
      >
        {/* Blouse silhouette */}
        <path
          d="M78 36 L34 68 L52 104 L76 86 L82 168 Q130 178 178 168 L184 86 L208 104 L226 68 L182 36 L154 28 Q130 72 106 28 Z"
          fill="#FCE8EF"
          stroke="#C94F7C"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Neckline cutout */}
        <path
          d="M106 28 Q130 72 154 28 Z"
          fill="#FFF5F8"
          stroke="#D8B477"
          strokeWidth="1.4"
        />
        {/* Dashed champagne measurement guide lines */}
        {/* 1. Bust */}
        <line x1="78" y1="106" x2="182" y2="106" stroke="#D8B477" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* 2. Under-bust / Waist */}
        <line x1="82" y1="158" x2="178" y2="158" stroke="#D8B477" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* 3. Shoulder */}
        <line x1="78" y1="30" x2="182" y2="30" stroke="#8B652B" strokeWidth="1.3" strokeDasharray="3 2.5" />
        {/* 4. Blouse Length */}
        <line x1="154" y1="34" x2="154" y2="169" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* 5. Sleeve Length */}
        <line x1="184" y1="38" x2="221" y2="66" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* 6. Arm Round */}
        <line x1="208" y1="102" x2="224" y2="69" stroke="#D8B477" strokeWidth="1.5" strokeDasharray="3 2" />

        <Pin x={130} y={106} n="1" />
        <Pin x={130} y={158} n="2" />
        <Pin x={130} y={24} n="3" />
        <Pin x={158} y={132} n="4" />
        <Pin x={204} y={48} n="5" />
        <Pin x={224} y={96} n="6" />
      </svg>
    );
  }

  if (garment === 'dress') {
    return (
      <svg
        viewBox="0 0 260 250"
        className="w-full max-w-[260px] mx-auto"
        role="img"
        aria-label="Numbered ladies dress measuring diagram showing bust, waist, hip, shoulder, length, and sleeve"
      >
        <path
          d="M84 30 L46 60 L60 88 L82 72 L86 112 Q64 172 52 228 Q130 238 208 228 Q196 172 174 112 L178 72 L200 88 L214 60 L176 30 L152 22 Q130 58 108 22 Z"
          fill="#FCE8EF"
          stroke="#C94F7C"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path d="M108 22 Q130 58 152 22 Z" fill="#FFF5F8" stroke="#D8B477" strokeWidth="1.4" />
        {/* 1. Bust */}
        <line x1="84" y1="76" x2="176" y2="76" stroke="#D8B477" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* 2. Waist */}
        <line x1="86" y1="112" x2="174" y2="112" stroke="#D8B477" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* 3. Hip */}
        <line x1="72" y1="154" x2="188" y2="154" stroke="#D8B477" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* 4. Shoulder */}
        <line x1="84" y1="24" x2="176" y2="24" stroke="#8B652B" strokeWidth="1.3" strokeDasharray="3 2.5" />
        {/* 5. Dress Length */}
        <line x1="156" y1="28" x2="156" y2="228" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* 6. Sleeve */}
        <line x1="180" y1="32" x2="210" y2="58" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />

        <Pin x={130} y={76} n="1" />
        <Pin x={130} y={112} n="2" />
        <Pin x={130} y={154} n="3" />
        <Pin x={130} y={18} n="4" />
        <Pin x={162} y={194} n="5" />
        <Pin x={208} y={46} n="6" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 230"
      className="w-full max-w-[260px] mx-auto"
      role="img"
      aria-label="Numbered girls frock measuring diagram showing chest, waist, shoulder, bodice length, total frock length, and sleeve length"
    >
      {/* Frock silhouette with puff sleeves and pleated flared skirt */}
      <path
        d="M90 36 C70 24 52 44 62 68 L84 66 L88 106 L52 204 Q130 218 208 204 L172 106 L176 66 L198 68 C208 44 190 24 170 36 L148 28 Q130 52 112 28 Z"
        fill="#FCE8EF"
        stroke="#C94F7C"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Waistband sash */}
      <rect x="86" y="100" width="88" height="10" fill="#D8B477" fillOpacity="0.45" stroke="#D8B477" strokeWidth="1" />
      {/* 1. Chest */}
      <line x1="86" y1="74" x2="174" y2="74" stroke="#D8B477" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* 2. Waist */}
      <line x1="86" y1="105" x2="174" y2="105" stroke="#8B652B" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* 3. Shoulder */}
      <line x1="90" y1="28" x2="170" y2="28" stroke="#8B652B" strokeWidth="1.3" strokeDasharray="3 2.5" />
      {/* 4. Bodice Length */}
      <line x1="112" y1="36" x2="112" y2="104" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* 5. Total Length */}
      <line x1="158" y1="36" x2="158" y2="206" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* 6. Sleeve */}
      <line x1="176" y1="38" x2="202" y2="62" stroke="#C94F7C" strokeWidth="1.2" strokeDasharray="3 3" />

      <Pin x={130} y={74} n="1" />
      <Pin x={130} y={105} n="2" />
      <Pin x={130} y={22} n="3" />
      <Pin x={102} y={88} n="4" />
      <Pin x={164} y={170} n="5" />
      <Pin x={202} y={50} n="6" />
    </svg>
  );
}
