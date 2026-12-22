export const STUDIO_INFO = {
  name: 'Sridevi Classy & Stylish Boutique',
  brandName: 'Sridevi',
  brandIdentity: 'Classy & Stylish Boutique',
  tagline: 'Tailoring with Elegance',
  owner: 'Sridevi',
  businessType: 'Ladies Tailoring Services',
  phoneDisplay: '9491975113',
  phoneHref: 'tel:+919491975113',
  whatsappNumber: '919491975113',
  defaultWhatsAppMessage:
    'Hello Sridevi Garu, I am interested in your tailoring services. I would like to enquire about blouse/dress/frock stitching. Please share the details.',
  addressLines: [
    'Chinnababu Colony,',
    'Indira Gandhi Marg Street,',
    'Thummapala, Anakapalli,',
    'Andhra Pradesh – 531032, India.',
  ],
  addressShort: 'Chinnababu Colony, Thummapala, Anakapalli',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Chinnababu+Colony,+Indira+Gandhi+Marg+Street,+Thummapala,+Anakapalli,+Andhra+Pradesh+531032,+India',
} as const;

export function buildWhatsAppUrl(message: string = STUDIO_INFO.defaultWhatsAppMessage): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Centralized image assets for easy replacement.
 * To showcase real studio work, replace the files in /src/assets/images/
 * or update these paths directly.
 */
export const STUDIO_IMAGES = {
  heroAtelier: '/src/assets/images/hero_tailoring_atelier_1797848508845.jpg',
  aboutCraft: '/src/assets/images/about_stitching_craft_1797848511473.jpg',
  blouseService: '/src/assets/images/service_blouse_stitching_1797848510747.jpg',
  dressService: '/src/assets/images/service_ladies_dress_single.jpg',
  frockService: '/src/assets/images/service_girls_frock_1797848510245.jpg',
  embroideryDetail: '/src/assets/images/gallery_embroidery_sleeves_1797848511679.jpg',
  blouseNecklineDetail: '/src/assets/images/gallery_blouse_neckline.jpg',
  dressBorderDetail: '/src/assets/images/gallery_dress_border.jpg',
  frockBodiceDetail: '/src/assets/images/gallery_frock_bodice.jpg',
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  offerings: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'blouses',
    index: '01',
    title: 'Designer Blouse Stitching',
    subtitle: 'Ladies Blouse Stitching',
    description:
      'Carefully fitted saree blouses tailored to your preferred neckline, sleeve length, and lining for comfortable all-day wear.',
    offerings: [
      'Regular blouses',
      'Designer blouses',
      'Traditional blouses',
      'Custom blouse stitching',
    ],
    image: STUDIO_IMAGES.blouseService,
    imageAlt: 'Deep burgundy silk saree blouse with champagne gold piping and sleeve embroidery',
    imagePosition: 'object-[58%_center]',
    whatsappMessage:
      'Hello Sridevi Garu, I am interested in Ladies Blouse Stitching (regular, designer, traditional, or custom). Please share the details.',
  },
  {
    id: 'dresses',
    index: '02',
    title: 'Custom Ladies Dresses',
    subtitle: 'Ladies Dress Stitching',
    description:
      'Graceful silhouettes shaped to your measurements with neat inner finishing, crisp pleating, and balanced drape.',
    offerings: [
      'Custom ladies dresses',
      'Traditional dresses',
      'Custom-fit outfits',
    ],
    image: STUDIO_IMAGES.dressService,
    imageAlt: 'Custom-fit blush ivory silk ladies traditional dress displayed on a linen mannequin',
    imagePosition: 'object-top',
    whatsappMessage:
      'Hello Sridevi Garu, I would like to enquire about Custom Ladies Dress Stitching. Please share the details.',
  },
  {
    id: 'frocks',
    index: '03',
    title: 'Beautiful Frock Stitching',
    subtitle: 'Girls’ Frock Stitching',
    description:
      'Thoughtfully stitched frocks for girls combining soft inner linings, neat hems, and festive or everyday charm.',
    offerings: [
      "Girls' frocks",
      'Party wear frocks',
      'Traditional frocks',
      'Custom-designed frocks',
    ],
    image: STUDIO_IMAGES.frockService,
    imageAlt: 'Warm ivory brocade and burgundy silk girls festive frock hanging against cream wall',
    imagePosition: 'object-center',
    whatsappMessage:
      "Hello Sridevi Garu, I would like to enquire about Girls' Frock Stitching. Please share the details.",
  },
];

export type GalleryCategory = 'all' | 'blouses' | 'dresses' | 'frocks' | 'embroidery';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'blouses', label: 'Blouses' },
  { id: 'dresses', label: "Ladies' Dresses" },
  { id: 'frocks', label: 'Frocks' },
  { id: 'embroidery', label: 'Embroidery & Sleeves' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'designer-wine-blouse',
    title: 'Wine Silk Designer Blouse',
    category: 'blouses',
    categoryLabel: 'Designer Blouse',
    description:
      'Princess-cut burgundy silk blouse accented with slim champagne piping, fabric-covered buttons, and embroidered elbow sleeves.',
    details: 'Style reference · Structured neckline · Embroidered sleeve border',
    image: STUDIO_IMAGES.blouseService,
    imageAlt: 'Burgundy silk designer blouse flat-lay on cream linen showing piping and embroidered sleeve',
    imagePosition: 'object-center',
  },
  {
    id: 'traditional-piped-blouse',
    title: 'Traditional Gold-Piped Neckline',
    category: 'blouses',
    categoryLabel: 'Traditional Pattern',
    description:
      'Clean classic neckline finished with crisp hand-turned contrast piping and evenly spaced potli-style buttons for a timeless drape.',
    details: 'Style reference · Fine seam work · Classic front placket',
    image: STUDIO_IMAGES.blouseNecklineDetail,
    imageAlt: 'Close-up of traditional wine silk blouse neckline with fine gold piping and covered buttons',
    imagePosition: 'object-center',
  },
  {
    id: 'custom-blush-dress',
    title: 'Blush Ivory Silk Ensemble',
    category: 'dresses',
    categoryLabel: 'Ladies Dress',
    description:
      'Fitted bodice paired with a softly pleated flare in blush-ivory silk, framed with subtle woven golden borders at the cuffs and hem.',
    details: 'Style reference · Custom waist fit · Traditional woven border',
    image: STUDIO_IMAGES.dressService,
    imageAlt: 'Blush ivory silk traditional dress with woven gold border on tailor mannequin',
    imagePosition: 'object-top',
  },
  {
    id: 'party-pleated-skirt',
    title: 'Pleated Festive Border Finish',
    category: 'dresses',
    categoryLabel: 'Party Wear Dress',
    description:
      'Even box-style knife pleats that keep volume balanced around the waist and fall gracefully across the zari hem border.',
    details: 'Style reference · Crisp pleating · Soft lining comfort',
    image: STUDIO_IMAGES.dressBorderDetail,
    imageAlt: 'Detail view of pleated blush ivory silk skirt showing broad champagne gold border',
    imagePosition: 'object-center',
  },
  {
    id: 'festive-brocade-frock',
    title: 'Ivory Brocade Party Frock',
    category: 'frocks',
    categoryLabel: "Girls' Frock",
    description:
      'Classic festive frock pairing a warm brocade bodice with puff sleeves, burgundy satin waistband, bow tie, and pleated silk skirt.',
    details: 'Style reference · Comfortable cotton lining · Neat pleat fall',
    image: STUDIO_IMAGES.frockService,
    imageAlt: 'Ivory silk brocade girls frock with burgundy bow sash and pleated skirt',
    imagePosition: 'object-center',
  },
  {
    id: 'zari-sleeve-embroidery',
    title: 'Zari Floral Sleeve Detailing',
    category: 'embroidery',
    categoryLabel: 'Embroidery & Sleeves',
    description:
      'Close attention to neat sleeve edging and balanced motif alignment so decorative borders sit flat and crisp around the arm.',
    details: 'Style reference · Scalloped edge alignment · Careful finishing',
    image: STUDIO_IMAGES.embroideryDetail,
    imageAlt: 'Macro photograph of antique gold zari floral embroidery on deep wine velvet sleeve',
    imagePosition: 'object-center',
  },
];

export interface StrengthItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: StrengthItem[] = [
  {
    number: '01',
    title: 'Personal Attention',
    description:
      'Every garment is discussed and measured carefully with Sridevi so your exact preferences are heard from start to finish.',
  },
  {
    number: '02',
    title: 'Custom Fitting',
    description:
      'Outfits are cut and stitched to individual measurements rather than standard sizes, focusing on comfort and graceful shape.',
  },
  {
    number: '03',
    title: 'Neat Stitching',
    description:
      'Clean seams, tidy piping, properly finished linings, and even hems ensure every blouse, dress, and frock looks refined inside and out.',
  },
  {
    number: '04',
    title: 'Design Flexibility',
    description:
      'Bring your own fabric, sketch, or style reference — necklines, sleeves, pleats, and borders can be tailored to suit your occasion.',
  },
  {
    number: '05',
    title: "Ladies' Clothing Specialization",
    description:
      "Dedicated exclusively to ladies' and girls' tailoring — blouses, traditional and custom dresses, and festive or everyday frocks.",
  },
];

export const HERO_SPECIALTIES = [
  { label: 'Ladies Blouses', detail: 'Regular · Designer · Traditional' },
  { label: 'Custom Dresses', detail: 'Traditional · Custom-Fit Outfits' },
  { label: "Girls' Frocks", detail: 'Party Wear · Traditional · Custom' },
  { label: 'Exclusively Ladies', detail: 'No Men’s Tailoring Undertaken' },
];

export type NeckDesignId =
  | 'boat'
  | 'round'
  | 'sweetheart'
  | 'square'
  | 'vneck'
  | 'collar';

export type SleevePatternId =
  | 'elbow'
  | 'puff'
  | 'short'
  | 'cap'
  | 'full'
  | 'frill';

export type BackDesignId =
  | 'classic-u'
  | 'potli'
  | 'dori'
  | 'keyhole'
  | 'deep-round'
  | 'covered';

export interface BlouseOption<T extends string> {
  id: T;
  name: string;
  note: string;
}

export const NECK_DESIGNS: BlouseOption<NeckDesignId>[] = [
  { id: 'boat', name: 'Boat Neck', note: 'Wide graceful curve along the collarbone' },
  { id: 'round', name: 'Round Neck', note: 'Timeless everyday & silk saree neckline' },
  { id: 'sweetheart', name: 'Sweetheart Neck', note: 'Soft curved shape for festive wear' },
  { id: 'square', name: 'Square Neck', note: 'Structured classic cut with crisp edges' },
  { id: 'vneck', name: 'Deep V-Neck', note: 'Elongating modern neckline with piping' },
  { id: 'collar', name: 'High Collar Neck', note: 'Neat mandarin-inspired stand collar' },
];

export const SLEEVE_PATTERNS: BlouseOption<SleevePatternId>[] = [
  { id: 'elbow', name: 'Elbow Sleeve', note: 'Balanced length for zari & border work' },
  { id: 'puff', name: 'Puff Sleeve', note: 'Softly gathered shoulder volume' },
  { id: 'short', name: 'Short Sleeve', note: 'Clean, comfortable classic sleeve' },
  { id: 'cap', name: 'Cap Sleeve', note: 'Minimal curved cover at the shoulder' },
  { id: 'full', name: 'Full Sleeve', note: 'Elegant wrist-length tailored silhouette' },
  { id: 'frill', name: 'Frill Sleeve', note: 'Gentle layered flare at the edge' },
];

export const BACK_DESIGNS: BlouseOption<BackDesignId>[] = [
  { id: 'classic-u', name: 'Classic U-Back', note: 'Smooth comfortable scoop with piping' },
  { id: 'potli', name: 'Potli Button Back', note: 'Neat fabric-covered button detailing' },
  { id: 'dori', name: 'Tie-Up Dori Back', note: 'Delicate drawstring with tassel finish' },
  { id: 'keyhole', name: 'Keyhole Back', note: 'Framed cutout with clean button closure' },
  { id: 'deep-round', name: 'Deep Round Back', note: 'Traditional deep festive back curve' },
  { id: 'covered', name: 'Covered Back', note: 'Full neat back for comfort & support' },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Explore designs',
    description:
      'Browse the style inspiration gallery and mix blouse necklines, sleeves, and back patterns.',
  },
  {
    number: '02',
    title: 'Select your favourite style',
    description:
      'Pick a pattern you like or bring your own fabric, sketch, or reference photo.',
  },
  {
    number: '03',
    title: 'Contact Sridevi on WhatsApp',
    description:
      'Send your chosen design details directly on WhatsApp or call 9491975113.',
  },
  {
    number: '04',
    title: 'Discuss measurements and stitching requirements',
    description:
      'Talk through exact fit, lining, piping, borders, and comfortable timing directly with Sridevi.',
  },
  {
    number: '05',
    title: 'Confirm your order',
    description:
      'Once details and fabric are finalised together, Sridevi confirms your order.',
  },
];

/**
 * Replace these empty slots with real finished stitching photographs
 * by setting `imageSrc` to a real file path in /src/assets/images/
 * and updating `caption`. Leave `imageSrc` empty until a real photo is ready.
 */
export interface CreationSlot {
  id: string;
  title: string;
  categoryLabel: string;
  imageSrc: string | null;
  caption: string;
}

export const INITIAL_CREATION_SLOTS: CreationSlot[] = [
  {
    id: 'creation-blouse-1',
    title: 'Completed Blouse Work',
    categoryLabel: 'Ladies Blouse',
    imageSrc: null,
    caption: 'Upload a finished saree blouse photo to display Sridevi’s stitching work.',
  },
  {
    id: 'creation-dress-1',
    title: 'Completed Dress Work',
    categoryLabel: 'Ladies Dress',
    imageSrc: null,
    caption: 'Upload a finished traditional or custom-fit dress photo here.',
  },
  {
    id: 'creation-frock-1',
    title: 'Completed Frock Work',
    categoryLabel: "Girls' Frock",
    imageSrc: null,
    caption: 'Upload a finished festive or party wear frock photo here.',
  },
  {
    id: 'creation-detail-1',
    title: 'Finished Sleeve & Piping Detail',
    categoryLabel: 'Finishing Detail',
    imageSrc: null,
    caption: 'Upload a close-up photo showing real stitching, piping, or border finish.',
  },
];

