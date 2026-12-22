import type {
  BackBlouseDesignId,
  BlouseDesignConfig,
  BorderFinishId,
  FabricId,
  FrontBlouseDesignId,
  SleeveDesign3DId,
} from './types';

export interface FabricCompatibilityRule {
  summary: string;
  recommendedBacks: BackBlouseDesignId[];
  cautionBacks: Partial<Record<BackBlouseDesignId, string>>;
  recommendedFronts: FrontBlouseDesignId[];
  cautionFronts: Partial<Record<FrontBlouseDesignId, string>>;
  recommendedSleeves: SleeveDesign3DId[];
  cautionSleeves: Partial<Record<SleeveDesign3DId, string>>;
  recommendedBorder: BorderFinishId;
  recommendedFlags: Partial<
    Pick<BlouseDesignConfig, 'embroidery' | 'maggamWork' | 'zariWork' | 'beads' | 'dori' | 'tassels'>
  >;
}

export const FABRIC_COMPATIBILITY: Record<FabricId, FabricCompatibilityRule> = {
  'kanchipuram-silk': {
    summary: 'Best with structured necklines, elbow/zari-border sleeves, and antique gold zari borders.',
    recommendedBacks: ['pot-neck', 'deep-u', 'square-back', 'dori-back', 'floral-cutout'],
    cautionBacks: {
      'sheer-embroidered-back': 'Heavy Kanchipuram silk pairs better with solid structured backs rather than delicate sheer panels.',
    },
    recommendedFronts: ['princess-cut', 'round-front', 'square-front', 'u-front', 'sweetheart'],
    cautionFronts: {
      'angrakha-front': 'Stiff Kanchipuram zari weave can feel bulky in an overlapping Angrakha wrap.',
    },
    recommendedSleeves: ['elbow', 'zari-border', 'short', 'maggam', 'puff'],
    cautionSleeves: {
      ruffle: 'Heavy Kanchipuram silk holds stiffly and does not cascade softly like ruffles.',
      bishop: 'Stiff pattu silk lacks the airy drape needed for flowing bishop sleeves.',
    },
    recommendedBorder: 'temple-gold',
    recommendedFlags: { zariWork: true, maggamWork: false, beads: true },
  },
  'soft-silk': {
    summary: 'Best with sweetheart or boat necklines, soft puff or elbow sleeves, and light piping.',
    recommendedBacks: ['deep-u', 'pot-neck', 'dori-back', 'keyhole-back', 'v-back'],
    cautionBacks: {},
    recommendedFronts: ['sweetheart', 'boat-front', 'round-front', 'princess-cut', 'u-front'],
    cautionFronts: {},
    recommendedSleeves: ['puff', 'elbow', 'short', 'bell', 'full'],
    cautionSleeves: {},
    recommendedBorder: 'gold',
    recommendedFlags: { zariWork: true, beads: true, embroidery: false },
  },
  'raw-silk': {
    summary: 'Best with geometric cut-outs, structured square/collar necklines, and crisp tailored sleeves.',
    recommendedBacks: ['diamond-cutout', 'keyhole-back', 'square-back', 'button-back', 'v-back'],
    cautionBacks: {},
    recommendedFronts: ['collar-neck', 'high-neck', 'boat-front', 'square-front', 'princess-cut'],
    cautionFronts: {},
    recommendedSleeves: ['elbow', 'short', 'full', 'maggam', 'zari-border'],
    cautionSleeves: {
      ruffle: 'Crisp matte raw silk edges are best kept clean and structured instead of ruffled.',
    },
    recommendedBorder: 'gold',
    recommendedFlags: { embroidery: true, zariWork: false, beads: true },
  },
  'banarasi-silk': {
    summary: 'Ornate gold jaal shines with clean classic cuts, princess seams, Angrakha wraps, and elbow sleeves.',
    recommendedBacks: ['deep-u', 'square-back', 'pot-neck', 'button-back', 'dori-back'],
    cautionBacks: {
      'floral-cutout': 'Intricate cut-outs break up the woven Banarasi floral jaal pattern.',
    },
    recommendedFronts: ['angrakha-front', 'princess-cut', 'round-front', 'square-front', 'boat-front'],
    cautionFronts: {},
    recommendedSleeves: ['elbow', 'short', 'full', 'zari-border', 'puff'],
    cautionSleeves: {
      ruffle: 'Banarasi weave carries best with structured hems rather than gathered ruffles.',
    },
    recommendedBorder: 'gold',
    recommendedFlags: { zariWork: true, maggamWork: false, beads: false },
  },
  velvet: {
    summary: 'Rich plush pile suits structured necklines, elbow or full sleeves, and heavy maggam/zari embroidery.',
    recommendedBacks: ['deep-u', 'v-back', 'square-back', 'keyhole-back', 'floral-cutout'],
    cautionBacks: {
      'sheer-embroidered-back': 'Weight contrast between plush velvet and sheer net needs reinforced internal piping.',
    },
    recommendedFronts: ['sweetheart', 'v-front', 'square-front', 'princess-cut', 'high-neck'],
    cautionFronts: {
      'angrakha-front': 'Double velvet overlap creates bulk at the front waist.',
    },
    recommendedSleeves: ['elbow', 'full', 'maggam', 'short', 'zari-border'],
    cautionSleeves: {
      ruffle: 'Thick velvet pile does not form light fluttering ruffles.',
      bishop: 'Plush velvet is too heavy to drape softly in a bishop balloon.',
    },
    recommendedBorder: 'gold',
    recommendedFlags: { maggamWork: true, embroidery: true, beads: true, zariWork: true },
  },
  'cotton-silk': {
    summary: 'Breathable handloom finish pairs gracefully with collars, button backs, boat necks, and neat sleeves.',
    recommendedBacks: ['button-back', 'keyhole-back', 'square-back', 'diamond-cutout', 'deep-u'],
    cautionBacks: {
      'sheer-embroidered-back': 'Handloom cotton silk pairs more naturally with solid structured back panels.',
    },
    recommendedFronts: ['collar-neck', 'boat-front', 'round-front', 'princess-cut', 'square-front'],
    cautionFronts: {},
    recommendedSleeves: ['elbow', 'short', 'puff', 'zari-border', 'full'],
    cautionSleeves: {
      maggam: 'Dense metallic beadwork can weigh down lighter cotton silk fabric.',
    },
    recommendedBorder: 'temple-gold',
    recommendedFlags: { maggamWork: false, zariWork: true, embroidery: false },
  },
  organza: {
    summary: 'Airy translucent weave excels with bishop, bell, or ruffle sleeves, sheer embroidered backs, and light trim.',
    recommendedBacks: ['sheer-embroidered-back', 'keyhole-back', 'button-back', 'dori-back', 'deep-u'],
    cautionBacks: {},
    recommendedFronts: ['sweetheart', 'boat-front', 'high-neck', 'v-front', 'round-front'],
    cautionFronts: {},
    recommendedSleeves: ['bishop', 'bell', 'ruffle', 'puff', 'full'],
    cautionSleeves: {
      maggam: 'Heavy maggam stonework can sag on delicate sheer organza — choose light embroidery instead.',
      'zari-border': 'Very broad heavy zari bands can pull translucent organza downwards.',
    },
    recommendedBorder: 'silver',
    recommendedFlags: { embroidery: true, maggamWork: false, beads: true, zariWork: false },
  },
};

export interface CompatibilityReport {
  isCompatible: boolean;
  warnings: string[];
  recommendedSummary: string;
  recommendedPatch: Partial<BlouseDesignConfig>;
}

export function evaluateCompatibility(config: BlouseDesignConfig): CompatibilityReport {
  const rule = FABRIC_COMPATIBILITY[config.fabric];
  const warnings: string[] = [];
  const recommendedPatch: Partial<BlouseDesignConfig> = {};

  const backMsg = rule.cautionBacks[config.backDesign];
  if (backMsg) {
    warnings.push(backMsg);
    recommendedPatch.backDesign = rule.recommendedBacks[0];
  }

  const frontMsg = rule.cautionFronts[config.frontDesign];
  if (frontMsg) {
    warnings.push(frontMsg);
    recommendedPatch.frontDesign = rule.recommendedFronts[0];
  }

  const sleeveMsg = rule.cautionSleeves[config.sleeveDesign];
  if (sleeveMsg) {
    warnings.push(sleeveMsg);
    recommendedPatch.sleeveDesign = rule.recommendedSleeves[0];
  }

  if (warnings.length > 0) {
    recommendedPatch.border = rule.recommendedBorder;
    Object.assign(recommendedPatch, rule.recommendedFlags);
  }

  return {
    isCompatible: warnings.length === 0,
    warnings,
    recommendedSummary: rule.summary,
    recommendedPatch,
  };
}

export function getOptionCompatibilityStatus(
  fabric: FabricId,
  kind: 'back' | 'front' | 'sleeve',
  id: string
): 'recommended' | 'neutral' | 'caution' {
  const rule = FABRIC_COMPATIBILITY[fabric];
  if (kind === 'back') {
    if (rule.cautionBacks[id as BackBlouseDesignId]) return 'caution';
    if (rule.recommendedBacks.includes(id as BackBlouseDesignId)) return 'recommended';
    return 'neutral';
  }
  if (kind === 'front') {
    if (rule.cautionFronts[id as FrontBlouseDesignId]) return 'caution';
    if (rule.recommendedFronts.includes(id as FrontBlouseDesignId)) return 'recommended';
    return 'neutral';
  }
  if (rule.cautionSleeves[id as SleeveDesign3DId]) return 'caution';
  if (rule.recommendedSleeves.includes(id as SleeveDesign3DId)) return 'recommended';
  return 'neutral';
}
