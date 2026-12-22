import { useId } from 'react';
import type {
  BackBlouseDesignId,
  FrontBlouseDesignId,
  SleeveDesign3DId,
} from '../blouse3d/types';

interface CardPreviewProps {
  colorHex: string;
  zariHex?: string;
}

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((num & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

export function BackBlouseCardPreview({
  id,
  colorHex,
  zariHex = '#DFB962',
}: CardPreviewProps & { id: BackBlouseDesignId }) {
  const uid = useId().replace(/:/g, '');
  const dark = shadeHex(colorHex, 0.56);
  const mid = shadeHex(colorHex, 0.94);
  const light = shadeHex(colorHex, 1.24);

  return (
    <svg viewBox="0 0 120 100" className="w-full h-24" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="48%" stopColor={mid} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`z-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shadeHex(zariHex, 0.72)} />
          <stop offset="50%" stopColor="#FFF0BD" />
          <stop offset="100%" stopColor={zariHex} />
        </linearGradient>
      </defs>

      <path
        d="M28 18 L12 34 L19 52 L28 45 L31 86 Q60 91 89 86 L92 45 L101 52 L108 34 L92 18 L77 14 Q60 22 43 14 Z"
        fill={`url(#bg-${uid})`}
        stroke={dark}
        strokeWidth="0.9"
      />
      <path d="M13 38 L20 50" stroke={`url(#z-${uid})`} strokeWidth="3.2" />
      <path d="M107 38 L100 50" stroke={`url(#z-${uid})`} strokeWidth="3.2" />
      <path d="M31 84 Q60 89 89 84" stroke={`url(#z-${uid})`} strokeWidth="3" fill="none" />

      {id === 'deep-u' && (
        <path d="M42 14 L42 46 Q42 70 60 70 Q78 70 78 46 L78 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2.4" />
      )}
      {id === 'v-back' && (
        <path d="M41 14 L60 66 L79 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2.4" />
      )}
      {id === 'square-back' && (
        <path d="M42 14 L42 58 L78 58 L78 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2.4" />
      )}
      {id === 'keyhole-back' && (
        <>
          <path d="M44 14 Q60 22 76 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="1.6" />
          <path d="M60 26 C46 33 45 61 60 66 C75 61 74 33 60 26 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2.4" />
          <circle cx="60" cy="21" r="2.3" fill={`url(#z-${uid})`} />
        </>
      )}
      {id === 'dori-back' && (
        <>
          <path d="M42 14 L42 48 Q42 70 60 70 Q78 70 78 48 L78 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2.2" />
          <path d="M42 29 Q60 35 78 29 M60 32 L54 49 M60 32 L66 49" stroke={`url(#z-${uid})`} strokeWidth="1.7" fill="none" />
          <polygon points="54,49 50,58 58,58" fill={`url(#z-${uid})`} />
          <polygon points="66,49 62,58 70,58" fill={`url(#z-${uid})`} />
        </>
      )}
      {id === 'diamond-cutout' && (
        <>
          <path d="M44 14 Q60 20 76 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="1.4" />
          <polygon points="60,25 81,48 60,71 39,48" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2.4" />
          <circle cx="60" cy="20" r="2.1" fill={`url(#z-${uid})`} />
        </>
      )}
      {id === 'pot-neck' && (
        <path
          d="M46 14 C46 25 38 35 39 50 C40 65 50 70 60 70 C70 70 80 65 81 50 C82 35 74 25 74 14 Z"
          fill="#EFE4D7"
          stroke={`url(#z-${uid})`}
          strokeWidth="2.5"
        />
      )}
      {id === 'button-back' && (
        <>
          <path d="M43 14 Q60 24 77 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="2" />
          <line x1="60" y1="20" x2="60" y2="84" stroke={dark} strokeWidth="1.4" />
          {[27, 36, 45, 54, 63, 72, 80].map((y) => (
            <circle key={y} cx="60" cy={y} r="2.2" fill={`url(#z-${uid})`} />
          ))}
        </>
      )}
      {id === 'floral-cutout' && (
        <>
          <path d="M44 14 Q60 20 76 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="1.5" />
          <path
            d="M60 24 Q72 28 73 39 Q83 47 73 57 Q70 69 60 69 Q50 69 47 57 Q37 47 47 39 Q48 28 60 24 Z"
            fill="#EFE4D7"
            stroke={`url(#z-${uid})`}
            strokeWidth="2.4"
          />
          <circle cx="60" cy="69" r="2.2" fill={`url(#z-${uid})`} />
        </>
      )}
      {id === 'sheer-embroidered-back' && (
        <>
          <path d="M44 14 Q60 20 76 14 Z" fill="#EFE4D7" stroke={`url(#z-${uid})`} strokeWidth="1.4" />
          <ellipse cx="60" cy="48" rx="22" ry="23" fill="#EFE4D7" fillOpacity="0.6" stroke={`url(#z-${uid})`} strokeWidth="2.3" />
          <ellipse cx="60" cy="48" rx="22" ry="23" fill={colorHex} fillOpacity="0.24" strokeDasharray="2 2" stroke={`url(#z-${uid})`} strokeWidth="1.2" />
          {[36, 48, 60].map((y) => (
            <circle key={y} cx="60" cy={y} r="1.8" fill={`url(#z-${uid})`} />
          ))}
          <circle cx="48" cy="48" r="1.6" fill={`url(#z-${uid})`} />
          <circle cx="72" cy="48" r="1.6" fill={`url(#z-${uid})`} />
        </>
      )}
    </svg>
  );
}

export function FrontBlouseCardPreview({
  id,
  colorHex,
  zariHex = '#DFB962',
}: CardPreviewProps & { id: FrontBlouseDesignId }) {
  const uid = useId().replace(/:/g, '');
  const dark = shadeHex(colorHex, 0.56);
  const mid = shadeHex(colorHex, 0.96);
  const light = shadeHex(colorHex, 1.3);

  return (
    <svg viewBox="0 0 120 100" className="w-full h-24" aria-hidden="true">
      <defs>
        <linearGradient id={`fg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="50%" stopColor={mid} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`bust-${uid}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </radialGradient>
        <linearGradient id={`fz-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shadeHex(zariHex, 0.72)} />
          <stop offset="50%" stopColor="#FFF0BD" />
          <stop offset="100%" stopColor={zariHex} />
        </linearGradient>
      </defs>

      <path
        d="M28 18 L12 34 L19 52 L28 45 L31 86 Q60 92 89 86 L92 45 L101 52 L108 34 L92 18 L77 14 Q60 22 43 14 Z"
        fill={`url(#fg-${uid})`}
        stroke={dark}
        strokeWidth="0.9"
      />
      <ellipse cx="47" cy="54" rx="11" ry="12" fill={`url(#bust-${uid})`} />
      <ellipse cx="73" cy="54" rx="11" ry="12" fill={`url(#bust-${uid})`} />

      <path d="M13 38 L20 50" stroke={`url(#fz-${uid})`} strokeWidth="3.2" />
      <path d="M107 38 L100 50" stroke={`url(#fz-${uid})`} strokeWidth="3.2" />
      <path d="M31 84 Q60 90 89 84" stroke={`url(#fz-${uid})`} strokeWidth="3" fill="none" />

      {id === 'round-front' && (
        <path d="M43 14 Q60 44 77 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
      )}
      {id === 'sweetheart' && (
        <path d="M43 14 L43 24 Q51 41 60 32 Q69 41 77 24 L77 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
      )}
      {id === 'boat-front' && (
        <path d="M35 17 Q60 32 85 17 L77 14 L43 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
      )}
      {id === 'square-front' && (
        <path d="M43 14 L43 38 L77 38 L77 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
      )}
      {id === 'v-front' && (
        <path d="M42 14 L60 49 L78 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
      )}
      {id === 'u-front' && (
        <path d="M43 14 L43 30 Q43 46 60 46 Q77 46 77 30 L77 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
      )}
      {id === 'high-neck' && (
        <>
          <path d="M45 9 L75 9 L76 19 Q60 25 44 19 Z" fill={`url(#fg-${uid})`} stroke={`url(#fz-${uid})`} strokeWidth="2" />
          <line x1="60" y1="22" x2="60" y2="85" stroke={`url(#fz-${uid})`} strokeWidth="1.2" />
        </>
      )}
      {id === 'collar-neck' && (
        <>
          <path d="M42 13 L50 22 L60 19 L55 8 Z" fill={`url(#fg-${uid})`} stroke={`url(#fz-${uid})`} strokeWidth="1.6" />
          <path d="M78 13 L70 22 L60 19 L65 8 Z" fill={`url(#fg-${uid})`} stroke={`url(#fz-${uid})`} strokeWidth="1.6" />
          <path d="M55 18 L60 28 L65 18 Z" fill="#EFE4D7" />
          {[36, 48, 60, 72].map((y) => (
            <circle key={y} cx="60" cy={y} r="1.8" fill={`url(#fz-${uid})`} />
          ))}
        </>
      )}
      {id === 'princess-cut' && (
        <>
          <path d="M43 14 Q60 42 77 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2.3" />
          <path d="M43 85 Q49 58 34 31 M77 85 Q71 58 86 31" stroke={`url(#fz-${uid})`} strokeWidth="1.5" fill="none" />
          {[46, 56, 66, 76].map((y) => (
            <circle key={y} cx="60" cy={y} r="1.8" fill={`url(#fz-${uid})`} />
          ))}
        </>
      )}
      {id === 'angrakha-front' && (
        <>
          <path d="M43 14 L60 40 L77 14 Z" fill="#EFE4D7" stroke={`url(#fz-${uid})`} strokeWidth="2" />
          <path d="M43 14 L82 78" stroke={`url(#fz-${uid})`} strokeWidth="2.4" fill="none" />
          <path d="M82 74 L89 83 M82 74 L78 86" stroke={`url(#fz-${uid})`} strokeWidth="1.5" />
          <circle cx="82" cy="74" r="2.2" fill={`url(#fz-${uid})`} />
        </>
      )}
    </svg>
  );
}

export function SleeveCardPreview({
  id,
  colorHex,
  zariHex = '#DFB962',
}: CardPreviewProps & { id: SleeveDesign3DId }) {
  const uid = useId().replace(/:/g, '');
  const dark = shadeHex(colorHex, 0.56);
  const mid = shadeHex(colorHex, 0.96);
  const light = shadeHex(colorHex, 1.3);

  return (
    <svg viewBox="0 0 120 100" className="w-full h-24" aria-hidden="true">
      <defs>
        <linearGradient id={`sg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="55%" stopColor={mid} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`sz-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shadeHex(zariHex, 0.72)} />
          <stop offset="50%" stopColor="#FFF0BD" />
          <stop offset="100%" stopColor={zariHex} />
        </linearGradient>
      </defs>

      <path d="M16 14 L40 16 L40 88 L16 86 Z" fill={dark} fillOpacity="0.88" />
      <path d="M16 84 L40 86" stroke={`url(#sz-${uid})`} strokeWidth="3" />

      {id === 'short' && (
        <>
          <path d="M40 16 L76 32 L68 54 L40 48 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M74 33 L67 53" stroke={`url(#sz-${uid})`} strokeWidth="4" />
        </>
      )}
      {id === 'elbow' && (
        <>
          <path d="M40 16 L90 42 L79 64 L40 50 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M87 42 L76 63" stroke={`url(#sz-${uid})`} strokeWidth="5.5" />
        </>
      )}
      {id === 'puff' && (
        <>
          <path d="M40 16 C64 4 86 24 76 50 L40 48 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M52 17 Q59 32 54 45 M66 20 Q67 34 64 47" stroke="#000" strokeOpacity="0.18" strokeWidth="1" fill="none" />
          <path d="M74 32 L67 51" stroke={`url(#sz-${uid})`} strokeWidth="5" />
        </>
      )}
      {id === 'full' && (
        <>
          <path d="M40 16 L108 62 L97 78 L40 50 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M105 61 L95 77" stroke={`url(#sz-${uid})`} strokeWidth="5.5" />
        </>
      )}
      {id === 'bishop' && (
        <>
          <path d="M40 16 L66 26 C92 34 108 58 98 71 L86 78 C72 68 58 58 40 48 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M102 65 L91 79" stroke={`url(#sz-${uid})`} strokeWidth="6.5" />
        </>
      )}
      {id === 'bell' && (
        <>
          <path d="M40 16 L72 30 Q94 34 108 56 Q96 74 74 74 Q64 56 40 48 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M106 56 Q94 72 74 72" stroke={`url(#sz-${uid})`} strokeWidth="3" fill="none" />
        </>
      )}
      {id === 'maggam' && (
        <>
          <path d="M40 16 L90 42 L79 64 L40 50 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M84 40 L73 61" stroke={`url(#sz-${uid})`} strokeWidth="10" />
          <circle cx="71" cy="40" r="2.6" fill="#FFF2C2" />
          <circle cx="66" cy="49" r="2.6" fill="#FFF2C2" />
          <circle cx="59" cy="43" r="2.2" fill="#FFF2C2" />
        </>
      )}
      {id === 'zari-border' && (
        <>
          <path d="M40 16 L90 42 L79 64 L40 50 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M80 38 L68 60" stroke={`url(#sz-${uid})`} strokeWidth="15" />
        </>
      )}
      {id === 'ruffle' && (
        <>
          <path d="M40 16 L70 30 L64 49 L40 48 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.9" />
          <path d="M70 30 C82 28 84 40 76 46 C82 52 72 60 64 54 L64 49 Z" fill={`url(#sg-${uid})`} stroke={dark} strokeWidth="0.8" />
          <path d="M76 34 C90 34 94 48 84 56 C90 64 78 72 68 62" fill={`url(#sg-${uid})`} fillOpacity="0.92" stroke={`url(#sz-${uid})`} strokeWidth="1.8" />
        </>
      )}
    </svg>
  );
}
