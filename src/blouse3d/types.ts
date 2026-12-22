export type BackBlouseDesignId =
  | 'deep-u'
  | 'v-back'
  | 'square-back'
  | 'keyhole-back'
  | 'dori-back'
  | 'diamond-cutout'
  | 'pot-neck'
  | 'button-back'
  | 'floral-cutout'
  | 'sheer-embroidered-back';

export type FrontBlouseDesignId =
  | 'round-front'
  | 'sweetheart'
  | 'boat-front'
  | 'square-front'
  | 'v-front'
  | 'u-front'
  | 'high-neck'
  | 'collar-neck'
  | 'princess-cut'
  | 'angrakha-front';

export type SleeveDesign3DId =
  | 'short'
  | 'elbow'
  | 'puff'
  | 'full'
  | 'bishop'
  | 'bell'
  | 'maggam'
  | 'zari-border'
  | 'ruffle';

export type FabricId =
  | 'kanchipuram-silk'
  | 'soft-silk'
  | 'raw-silk'
  | 'banarasi-silk'
  | 'velvet'
  | 'cotton-silk'
  | 'organza';

export type BorderFinishId = 'none' | 'gold' | 'silver' | 'temple-gold';
export type SleeveBorderPatternId = 'plain' | 'zari-line' | 'floral' | 'temple';

export interface DesignOptionMeta<T extends string> {
  id: T;
  name: string;
  subtitle: string;
}

export interface FabricMeta {
  id: FabricId;
  name: string;
  description: string;
  finish: string;
  roughness: number;
  metalness: number;
  sheen: number;
  sheenRoughness: number;
  sheenTintAmount: number;
  clearcoat: number;
  clearcoatRoughness: number;
  bumpScale: number;
  foldAmplitude: number;
  zariTint: string;
  isTranslucent?: boolean;
  opacity?: number;
}

export interface FabricColorSwatch {
  id: string;
  name: string;
  hex: string;
  sheenHex: string;
}

export interface BlouseDesignConfig {
  backDesign: BackBlouseDesignId;
  frontDesign: FrontBlouseDesignId;
  sleeveDesign: SleeveDesign3DId;
  fabric: FabricId;
  colorHex: string;
  colorName: string;
  border: BorderFinishId;
  sleeveBorderPattern: SleeveBorderPatternId;
  embroidery: boolean;
  maggamWork: boolean;
  zariWork: boolean;
  beads: boolean;
  tassels: boolean;
  dori: boolean;
}

export type CameraPreset = 'front' | 'back' | 'left' | 'right' | 'reset';

export const BACK_DESIGN_CATALOG: DesignOptionMeta<BackBlouseDesignId>[] = [
  { id: 'deep-u', name: 'Deep U Back', subtitle: 'Sculpted deep U-shaped scoop' },
  { id: 'v-back', name: 'V Back', subtitle: 'Clean tapered triangular back' },
  { id: 'square-back', name: 'Square Back', subtitle: 'Crisp structured flat-bottom cut' },
  { id: 'keyhole-back', name: 'Keyhole Back', subtitle: 'Nape button with teardrop opening' },
  { id: 'dori-back', name: 'Dori Back', subtitle: 'Deep curve with braided tie & tassels' },
  { id: 'diamond-cutout', name: 'Diamond Cut-Out', subtitle: 'Geometric diamond window opening' },
  { id: 'pot-neck', name: 'Pot Neck', subtitle: 'Classic Indian curved matka neck' },
  { id: 'button-back', name: 'Button Back', subtitle: 'High back with potli button row' },
  { id: 'floral-cutout', name: 'Floral Cut-Out', subtitle: 'Scalloped lotus petal back window' },
  { id: 'sheer-embroidered-back', name: 'Sheer Embroidered Back', subtitle: 'Translucent organza panel & zari' },
];

export const FRONT_DESIGN_CATALOG: DesignOptionMeta<FrontBlouseDesignId>[] = [
  { id: 'round-front', name: 'Round Neck', subtitle: 'Timeless balanced front curve' },
  { id: 'sweetheart', name: 'Sweetheart Neck', subtitle: 'Sculpted double-arched festive cut' },
  { id: 'boat-front', name: 'Boat Neck', subtitle: 'Wide graceful collarbone opening' },
  { id: 'square-front', name: 'Square Neck', subtitle: 'Clean architectural front corners' },
  { id: 'v-front', name: 'V Neck', subtitle: 'Elongated refined angled cut' },
  { id: 'u-front', name: 'U Neck', subtitle: 'Classic deeper oval drape' },
  { id: 'high-neck', name: 'High Neck', subtitle: 'Tailored raised mock collar band' },
  { id: 'collar-neck', name: 'Collar Neck', subtitle: 'Folded Mandarin collar with notch' },
  { id: 'princess-cut', name: 'Princess Cut', subtitle: 'Contoured vertical seam paneling' },
  { id: 'angrakha-front', name: 'Angrakha Front', subtitle: 'Overlapping diagonal wrap tie' },
];

export const SLEEVE_DESIGN_CATALOG: DesignOptionMeta<SleeveDesign3DId>[] = [
  { id: 'short', name: 'Short Sleeves', subtitle: 'Neat classic bicep-length fit' },
  { id: 'elbow', name: 'Elbow Sleeves', subtitle: 'Tailored silk saree elbow length' },
  { id: 'puff', name: 'Puff Sleeves', subtitle: 'Gathered balloon crown & cuff band' },
  { id: 'full', name: 'Full Sleeves', subtitle: 'Tapered wrist-length elegance' },
  { id: 'bishop', name: 'Bishop Sleeves', subtitle: 'Billowing forearm into snug cuff' },
  { id: 'bell', name: 'Bell Sleeves', subtitle: 'Fitted shoulder with flared bell hem' },
  { id: 'maggam', name: 'Maggam Work Sleeves', subtitle: 'Heavy beaded antique cuff & trim' },
  { id: 'zari-border', name: 'Zari Border Sleeves', subtitle: 'Broad gleaming woven zari edge' },
  { id: 'ruffle', name: 'Ruffle Sleeves', subtitle: 'Layered pleated cascading tiers' },
];

export const FABRIC_CATALOG: FabricMeta[] = [
  {
    id: 'kanchipuram-silk',
    name: 'Kanchipuram Silk',
    description: 'Rich lustrous silk twill with crisp structure, bright sheen, and woven zari buttis.',
    finish: 'Lustrous & structured',
    roughness: 0.30,
    metalness: 0.14,
    sheen: 0.95,
    sheenRoughness: 0.28,
    sheenTintAmount: 0.62,
    clearcoat: 0.20,
    clearcoatRoughness: 0.30,
    bumpScale: 0.011,
    foldAmplitude: 0.010,
    zariTint: '#DFB962',
  },
  {
    id: 'soft-silk',
    name: 'Soft Silk',
    description: 'Smooth fluid satin weave with graceful drape and gentle luminous highlights.',
    finish: 'Smooth & fluid',
    roughness: 0.38,
    metalness: 0.04,
    sheen: 0.88,
    sheenRoughness: 0.36,
    sheenTintAmount: 0.56,
    clearcoat: 0.12,
    clearcoatRoughness: 0.42,
    bumpScale: 0.005,
    foldAmplitude: 0.016,
    zariTint: '#E5CA8B',
  },
  {
    id: 'raw-silk',
    name: 'Raw Silk',
    description: 'Tactile horizontal Tussar slub texture with calm matte character and crisp shape.',
    finish: 'Matte & textured',
    roughness: 0.86,
    metalness: 0.0,
    sheen: 0.22,
    sheenRoughness: 0.78,
    sheenTintAmount: 0.25,
    clearcoat: 0.0,
    clearcoatRoughness: 0.95,
    bumpScale: 0.032,
    foldAmplitude: 0.012,
    zariTint: '#C8A565',
  },
  {
    id: 'banarasi-silk',
    name: 'Banarasi Silk',
    description: 'Ornate gold zari floral jaal woven across rich lustrous silk ground.',
    finish: 'Ornate metallic weave',
    roughness: 0.34,
    metalness: 0.38,
    sheen: 0.82,
    sheenRoughness: 0.32,
    sheenTintAmount: 0.65,
    clearcoat: 0.16,
    clearcoatRoughness: 0.34,
    bumpScale: 0.022,
    foldAmplitude: 0.010,
    zariTint: '#E3BE66',
  },
  {
    id: 'velvet',
    name: 'Velvet',
    description: 'Deep light-absorbing plush pile with saturated depth and soft rim sheen.',
    finish: 'Deep & plush',
    roughness: 0.95,
    metalness: 0.0,
    sheen: 1.0,
    sheenRoughness: 0.55,
    sheenTintAmount: 0.22,
    clearcoat: 0.0,
    clearcoatRoughness: 1.0,
    bumpScale: 0.018,
    foldAmplitude: 0.014,
    zariTint: '#D8B464',
  },
  {
    id: 'cotton-silk',
    name: 'Cotton Silk',
    description: 'Balanced handloom warp-and-weft cross-weave with comfortable everyday crispness.',
    finish: 'Crisp & natural',
    roughness: 0.72,
    metalness: 0.02,
    sheen: 0.36,
    sheenRoughness: 0.62,
    sheenTintAmount: 0.32,
    clearcoat: 0.0,
    clearcoatRoughness: 0.85,
    bumpScale: 0.020,
    foldAmplitude: 0.013,
    zariTint: '#D0AE6E',
  },
  {
    id: 'organza',
    name: 'Organza',
    description: 'Airy crisp sheer weave with subtle translucency and delicate iridescent glow.',
    finish: 'Translucent & crisp',
    roughness: 0.44,
    metalness: 0.04,
    sheen: 0.78,
    sheenRoughness: 0.34,
    sheenTintAmount: 0.68,
    clearcoat: 0.08,
    clearcoatRoughness: 0.35,
    bumpScale: 0.008,
    foldAmplitude: 0.015,
    zariTint: '#E6CB90',
    isTranslucent: true,
    opacity: 0.58,
  },
];

export const FABRIC_COLORS: FabricColorSwatch[] = [
  { id: 'deep-wine', name: 'Deep Wine', hex: '#5B1829', sheenHex: '#A6465C' },
  { id: 'bridal-maroon', name: 'Bridal Maroon', hex: '#6D141F', sheenHex: '#B83D4C' },
  { id: 'royal-crimson', name: 'Kanchipuram Red', hex: '#8F1D2C', sheenHex: '#D45764' },
  { id: 'peacock-teal', name: 'Peacock Teal', hex: '#0F4C54', sheenHex: '#2E8D97' },
  { id: 'emerald-green', name: 'Emerald Green', hex: '#164E37', sheenHex: '#358C68' },
  { id: 'navy-indigo', name: 'Royal Navy', hex: '#1D2951', sheenHex: '#4E63A6' },
  { id: 'champagne-gold', name: 'Champagne Gold', hex: '#C6A363', sheenHex: '#F0DAA8' },
  { id: 'antique-mustard', name: 'Haldi Mustard', hex: '#B9821E', sheenHex: '#EAC064' },
  { id: 'warm-ivory', name: 'Warm Ivory', hex: '#ECE2D0', sheenHex: '#FFFFFF' },
  { id: 'blush-rose', name: 'Dusty Rose', hex: '#B66F75', sheenHex: '#E5B0B5' },
  { id: 'magenta-rani', name: 'Rani Magenta', hex: '#8D1C5B', sheenHex: '#D65DA0' },
  { id: 'plum-purple', name: 'Royal Plum', hex: '#4B214A', sheenHex: '#8E538D' },
  { id: 'burnt-copper', name: 'Antique Copper', hex: '#8D492A', sheenHex: '#CE815D' },
  { id: 'obsidian-black', name: 'Jet Black', hex: '#1E1A1D', sheenHex: '#594D54' },
];

export const BORDER_FINISH_OPTIONS: { id: BorderFinishId; label: string; swatch: string }[] = [
  { id: 'none', label: 'No Border', swatch: 'transparent' },
  { id: 'gold', label: 'Antique Gold Zari', swatch: '#C9A24E' },
  { id: 'silver', label: 'Silver Zari', swatch: '#C4C8CE' },
  { id: 'temple-gold', label: 'Temple Gold Border', swatch: '#B88B35' },
];

export const SLEEVE_BORDER_PATTERNS: { id: SleeveBorderPatternId; label: string }[] = [
  { id: 'plain', label: 'Plain Piping' },
  { id: 'zari-line', label: 'Classic Zari Line' },
  { id: 'floral', label: 'Floral Motif Band' },
  { id: 'temple', label: 'Temple Triangle' },
];

export const DEFAULT_BLOUSE_CONFIG: BlouseDesignConfig = {
  backDesign: 'pot-neck',
  frontDesign: 'princess-cut',
  sleeveDesign: 'elbow',
  fabric: 'kanchipuram-silk',
  colorHex: '#5B1829',
  colorName: 'Deep Wine',
  border: 'gold',
  sleeveBorderPattern: 'temple',
  embroidery: false,
  maggamWork: true,
  zariWork: true,
  beads: true,
  tassels: true,
  dori: true,
};
