import type {
  BackBlouseDesignId,
  BorderFinishId,
  FabricId,
  FrontBlouseDesignId,
  SleeveBorderPatternId,
  SleeveDesign3DId,
} from '../blouse3d/types';
import type { MeasureGarment } from '../data/measurementData';
import type { GalleryCategory } from '../data/studioData';
import type { TrendingCategory } from '../data/trendingBlouses';

export const HERO_SPECIALTIES_TE: { label: string; detail: string }[] = [
  { label: 'లేడీస్ బ్లౌజ్‌లు', detail: 'సాధారణ · డిజైనర్ · సంప్రదాయ' },
  { label: 'కస్టమ్ డ్రెస్సులు', detail: 'సంప్రదాయ · కస్టమ్-ఫిట్ దుస్తులు' },
  { label: 'బాలికల ఫ్రాక్‌లు', detail: 'పార్టీ వేర్ · సంప్రదాయ · కస్టమ్' },
  { label: 'మహిళలకు మాత్రమే', detail: 'పురుషుల టైలరింగ్ చేయము' },
];

export const SERVICES_TE: Record<
  string,
  {
    title: string;
    subtitle: string;
    description: string;
    offerings: string[];
    imageAlt: string;
    whatsappMessage: string;
  }
> = {
  blouses: {
    title: 'డిజైనర్ బ్లౌజ్ కుట్టు',
    subtitle: 'లేడీస్ బ్లౌజ్ స్టిచింగ్',
    description:
      'రోజంతా సౌకర్యంగా ఉండేలా మీకు ఇష్టమైన నెక్‌లైన్, చేతి పొడవు మరియు లైనింగ్‌తో చీర బ్లౌజ్‌లను శ్రద్ధగా కుడతాము.',
    offerings: [
      'సాధారణ బ్లౌజ్‌లు',
      'డిజైనర్ బ్లౌజ్‌లు',
      'సంప్రదాయ బ్లౌజ్‌లు',
      'కస్టమ్ బ్లౌజ్ కుట్టు',
    ],
    imageAlt: 'బంగారు పైపింగ్ మరియు స్లీవ్ ఎంబ్రాయిడరీతో డీప్ వైన్ పట్టు చీర బ్లౌజ్',
    whatsappMessage:
      'నమస్కారం శ్రీదేవి గారు, లేడీస్ బ్లౌజ్ కుట్టు (సాధారణ, డిజైనర్, సంప్రదాయ లేదా కస్టమ్) గురించి తెలుసుకోవాలనుకుంటున్నాను. వివరాలు తెలియజేయగలరు.',
  },
  dresses: {
    title: 'కస్టమ్ లేడీస్ డ్రెస్సులు',
    subtitle: 'లేడీస్ డ్రెస్ స్టిచింగ్',
    description:
      'నీటైన ఇన్నర్ ఫినిషింగ్, చక్కని ప్లీట్లతో మరియు అందమైన ఫాల్‌తో మీ కొలతలకు సరిపోయే డ్రెస్సులను కుడతాము.',
    offerings: [
      'కస్టమ్ లేడీస్ డ్రెస్సులు',
      'సంప్రదాయ డ్రెస్సులు',
      'కస్టమ్-ఫిట్ అవుట్‌ఫిట్లు',
    ],
    imageAlt: 'మానెక్విన్‌పై ఉంచిన కస్టమ్-ఫిట్ బ్లష్ ఐవరీ పట్టు సంప్రదాయ డ్రెస్',
    whatsappMessage:
      'నమస్కారం శ్రీదేవి గారు, కస్టమ్ లేడీస్ డ్రెస్ కుట్టు గురించి వివరాలు తెలుసుకోవాలనుకుంటున్నాను.',
  },
  frocks: {
    title: 'అందమైన ఫ్రాక్ కుట్టు',
    subtitle: 'బాలికల ఫ్రాక్ స్టిచింగ్',
    description:
      'మృదువైన లైనింగ్, నీటైన అంచులు మరియు పండుగ లేదా రోజువారీ అందంతో బాలికల ఫ్రాక్‌లను ప్రేమగా కుడతాము.',
    offerings: [
      'బాలికల ఫ్రాక్‌లు',
      'పార్టీ వేర్ ఫ్రాక్‌లు',
      'సంప్రదాయ ఫ్రాక్‌లు',
      'కస్టమ్-డిజైన్ ఫ్రాక్‌లు',
    ],
    imageAlt: 'ఐవరీ బ్రొకేడ్ మరియు వైన్ పట్టు బాలికల పండుగ ఫ్రాక్',
    whatsappMessage:
      'నమస్కారం శ్రీదేవి గారు, బాలికల ఫ్రాక్ కుట్టు గురించి వివరాలు తెలుసుకోవాలనుకుంటున్నాను.',
  },
};

export const GALLERY_CATEGORIES_TE: Record<GalleryCategory, string> = {
  all: 'అన్నీ',
  blouses: 'బ్లౌజ్‌లు',
  dresses: 'లేడీస్ డ్రెస్సులు',
  frocks: 'ఫ్రాక్‌లు',
  embroidery: 'ఎంబ్రాయిడరీ & స్లీవ్స్',
};

export const GALLERY_ITEMS_TE: Record<
  string,
  {
    title: string;
    categoryLabel: string;
    description: string;
    details: string;
    imageAlt: string;
  }
> = {
  'designer-wine-blouse': {
    title: 'వైన్ సిల్క్ డిజైనర్ బ్లౌజ్',
    categoryLabel: 'డిజైనర్ బ్లౌజ్',
    description:
      'సన్నని షాంపైన్ పైపింగ్, క్లాత్ బటన్లు మరియు ఎంబ్రాయిడరీ ఎల్బో స్లీవ్స్‌తో ప్రిన్సెస్ కట్ వైన్ సిల్క్ బ్లౌజ్.',
    details: 'స్టైల్ నమూనా · స్ట్రక్చర్డ్ నెక్‌లైన్ · ఎంబ్రాయిడరీ స్లీవ్ బోర్డర్',
    imageAlt: 'పైపింగ్ మరియు ఎంబ్రాయిడరీ స్లీవ్‌తో బర్గండీ సిల్క్ డిజైనర్ బ్లౌజ్',
  },
  'traditional-piped-blouse': {
    title: 'సంప్రదాయ గోల్డ్-పైప్డ్ నెక్‌లైన్',
    categoryLabel: 'సంప్రదాయ ప్యాటర్న్',
    description:
      'క్లాసిక్ లుక్ కోసం చేతితో చేసిన కాంట్రాస్ట్ పైపింగ్ మరియు సమాన దూరంలో ఉంచిన పోట్లీ బటన్లతో చక్కని నెక్‌లైన్.',
    details: 'స్టైల్ నమూనా · సన్నని కుట్టుపని · క్లాసిక్ ఫ్రంట్ ప్లాకెట్',
    imageAlt: 'గోల్డ్ పైపింగ్ మరియు కవర్డ్ బటన్లతో సంప్రదాయ వైన్ సిల్క్ బ్లౌజ్ నెక్‌లైన్',
  },
  'custom-blush-dress': {
    title: 'బ్లష్ ఐవరీ సిల్క్ డ్రెస్',
    categoryLabel: 'లేడీస్ డ్రెస్',
    description:
      'బ్లష్ ఐవరీ సిల్క్‌లో మృదువైన ప్లీటెడ్ ఫ్లేర్, కఫ్స్ మరియు అంచు వద్ద నేయ్‌కట్టు బంగారు బోర్డర్లతో అందమైన డ్రెస్.',
    details: 'స్టైల్ నమూనా · కస్టమ్ నడుము ఫిట్ · సంప్రదాయ బోర్డర్',
    imageAlt: 'గోల్డ్ బోర్డర్‌తో కూడిన బ్లష్ ఐవరీ సిల్క్ సంప్రదాయ డ్రెస్',
  },
  'party-pleated-skirt': {
    title: 'ప్లీటెడ్ పండుగ బోర్డర్ ఫినిష్',
    categoryLabel: 'పార్టీ వేర్ డ్రెస్',
    description:
      'నడుము వద్ద సమతుల్యంగా ఉండేలా, జరీ అంచుపై అందంగా పడేలా వేసిన బాక్స్-స్టైల్ నైఫ్ ప్లీట్లు.',
    details: 'స్టైల్ నమూనా · క్రిస్ప్ ప్లీటింగ్ · మృదువైన లైనింగ్',
    imageAlt: 'బంగారు బోర్డర్ చూపుతున్న ప్లీటెడ్ బ్లష్ ఐవరీ సిల్క్ స్కర్ట్',
  },
  'festive-brocade-frock': {
    title: 'ఐవరీ బ్రొకేడ్ పార్టీ ఫ్రాక్',
    categoryLabel: 'బాలికల ఫ్రాక్',
    description:
      'పఫ్ స్లీవ్స్, వైన్ సాటిన్ నడుము పట్టీ, బో టై మరియు ప్లీటెడ్ సిల్క్ స్కర్ట్‌తో క్లాసిక్ పండుగ ఫ్రాక్.',
    details: 'స్టైల్ నమూనా · సౌకర్యవంతమైన కాటన్ లైనింగ్ · నీటైన ప్లీట్లు',
    imageAlt: 'బర్గండీ బో మరియు ప్లీటెడ్ స్కర్ట్‌తో ఐవరీ సిల్క్ బ్రొకేడ్ బాలికల ఫ్రాక్',
  },
  'zari-sleeve-embroidery': {
    title: 'జరీ పూల స్లీవ్ డిటైలింగ్',
    categoryLabel: 'ఎంబ్రాయిడరీ & స్లీవ్స్',
    description:
      'అలంకరణ బోర్డర్లు చేతిపై సమానంగా, అందంగా కూర్చునేలా నీటైన స్లీవ్ ఎడ్జింగ్ మరియు మోటిఫ్ సమన్వయం.',
    details: 'స్టైల్ నమూనా · స్కాలప్డ్ అంచు · జాగ్రత్తైన ఫినిషింగ్',
    imageAlt: 'డీప్ వైన్ వెల్వెట్ స్లీవ్‌పై ఆంటిక్ గోల్డ్ జరీ పూల ఎంబ్రాయిడరీ',
  },
};

export const WHY_CHOOSE_ITEMS_TE: Record<string, { title: string; description: string }> = {
  '01': {
    title: 'వ్యక్తిగత శ్రద్ధ',
    description:
      'ప్రతి దుస్తు కోసం శ్రీదేవి గారు స్వయంగా మీతో మాట్లాడి, మీ అభిరుచుల ప్రకారం జాగ్రత్తగా కొలతలు తీసుకుంటారు.',
  },
  '02': {
    title: 'కస్టమ్ ఫిటింగ్',
    description:
      'సాధారణ సైజులపై ఆధారపడకుండా మీ వ్యక్తిగత కొలతల ప్రకారం సౌకర్యంగా, అందంగా సరిపోయేలా కుడతాము.',
  },
  '03': {
    title: 'నీటైన కుట్టుపని',
    description:
      'శుభ్రమైన సీమ్స్, చక్కని పైపింగ్, సరిగ్గా అమర్చిన లైనింగ్‌లు మరియు సమాన అంచులతో లోపల-బయట అందంగా కనిపిస్తాయి.',
  },
  '04': {
    title: 'డిజైన్ సౌలభ్యం',
    description:
      'మీ స్వంత ఫాబ్రిక్, స్కెచ్ లేదా రిఫరెన్స్ ఫోటో తీసుకురండి — మీ సందర్భానికి తగినట్లు నెక్‌లైన్, స్లీవ్స్, ప్లీట్లు మరియు బోర్డర్లు రూపొందిస్తాము.',
  },
  '05': {
    title: 'మహిళల దుస్తుల ప్రత్యేకత',
    description:
      'కేవలం మహిళలు మరియు బాలికల టైలరింగ్ కోసమే అంకితం — బ్లౌజ్‌లు, సంప్రదాయ & కస్టమ్ డ్రెస్సులు మరియు ఫ్రాక్‌లు.',
  },
};

export const HOW_IT_WORKS_TE: Record<string, { title: string; description: string }> = {
  '01': {
    title: 'డిజైన్లను చూడండి',
    description: 'గ్యాలరీలోని స్టైల్స్‌ను చూస్తూ నెక్‌లైన్, స్లీవ్స్ మరియు బ్యాక్ ప్యాటర్న్లను ఎంచుకోండి.',
  },
  '02': {
    title: 'మీకు నచ్చిన స్టైల్ ఎంచుకోండి',
    description: 'ఇక్కడి ప్యాటర్న్ ఎంచుకోండి లేదా మీ ఫాబ్రిక్, స్కెచ్ లేదా రిఫరెన్స్ ఫోటో తీసుకురండి.',
  },
  '03': {
    title: 'WhatsApp‌లో శ్రీదేవిని సంప్రదించండి',
    description: 'మీరు ఎంచుకున్న డిజైన్ వివరాలను WhatsApp‌లో పంపండి లేదా 9491975113 కు కాల్ చేయండి.',
  },
  '04': {
    title: 'కొలతలు & కుట్టు వివరాలు చర్చించండి',
    description: 'ఫిటింగ్, లైనింగ్, పైపింగ్, బోర్డర్లు మరియు డెలివరీ సమయం గురించి శ్రీదేవి గారితో నేరుగా మాట్లాడండి.',
  },
  '05': {
    title: 'మీ ఆర్డర్ నిర్ధారించండి',
    description: 'అన్ని వివరాలు మరియు ఫాబ్రిక్ ఖరారైన తర్వాత శ్రీదేవి గారు మీ ఆర్డర్‌ను నిర్ధారిస్తారు.',
  },
};

export const TRENDING_CATEGORIES_TE: Record<TrendingCategory, string> = {
  All: 'అన్ని డిజైన్లు',
  'Royal Pattu Collection': 'రాయల్ పట్టు కలెక్షన్',
  'Designer Back Neck Collection': 'డిజైనర్ బ్యాక్ నెక్',
  'Modern Front Neck Collection': 'మోడ్రన్ ఫ్రంట్ నెక్',
  'Maggam Work Collection': 'మగ్గం వర్క్ కలెక్షన్',
  'Puff & Bishop Sleeves': 'పఫ్ & బిషప్ స్లీవ్స్',
  'Corset Blouse Collection': 'కార్సెట్ బ్లౌజ్ కలెక్షన్',
  'Geometric Cut-out Designs': 'జ్యామితీయ కట్-అవుట్లు',
  'Traditional Silk Blouses': 'సంప్రదాయ పట్టు బ్లౌజ్‌లు',
};

export const TRENDING_BLOUSES_TE: Record<
  string,
  { name: string; fabricCompatibility: string; imageAlt: string }
> = {
  'royal-crimson-pattu': {
    name: 'క్రిమ్సన్ టెంపుల్ జరీ పట్టు',
    fabricCompatibility: 'కంచిపట్టు సిల్క్ · రా సిల్క్',
    imageAlt: 'ఆంటిక్ గోల్డ్ టెంపుల్ బోర్డర్ ఎల్బో స్లీవ్స్‌తో క్రిమ్సన్ రెడ్ కంచిపట్టు బ్లౌజ్',
  },
  'emerald-checks-pattu': {
    name: 'ఎమరాల్డ్ గోల్డ్-చెక్ పట్టు',
    fabricCompatibility: 'కంచిపట్టు సిల్క్ · బెనారసి సిల్క్',
    imageAlt: 'గోల్డ్ చెక్స్ మరియు స్క్వేర్ ఫ్రంట్ నెక్‌లైన్‌తో ఎమరాల్డ్ గ్రీన్ కంచిపట్టు బ్లౌజ్',
  },
  'wine-matka-dori': {
    name: 'వైన్ సిల్క్ మట్కా డోరీ బ్యాక్',
    fabricCompatibility: 'కంచిపట్టు · సాఫ్ట్ సిల్క్ · వెల్వెట్',
    imageAlt: 'గోల్డ్ డోరీ టాసెల్స్‌తో మట్కా పాట్ నెక్ బ్యాక్ కటౌట్ ఉన్న డీప్ వైన్ సిల్క్ బ్లౌజ్',
  },
  'peacock-keyhole-back': {
    name: 'పీకాక్ టీల్ కీహోల్ బ్యాక్',
    fabricCompatibility: 'రా సిల్క్ · సాఫ్ట్ సిల్క్ · ఆర్గంజా',
    imageAlt: 'గోల్డ్ బీడ్‌వర్క్‌తో కీహోల్ కటౌట్ ఉన్న పీకాక్ టీల్ రా సిల్క్ బ్లౌజ్',
  },
  'dusty-rose-sweetheart': {
    name: 'డస్టీ రోజ్ స్వీట్‌హార్ట్ కట్',
    fabricCompatibility: 'సాఫ్ట్ సిల్క్ · ఆర్గంజా · వెల్వెట్',
    imageAlt: 'ముత్యాల పైపింగ్ మరియు స్వీట్‌హార్ట్ ఫ్రంట్ నెక్‌లైన్‌తో డస్టీ రోజ్ సాఫ్ట్ సిల్క్ బ్లౌజ్',
  },
  'ivory-angrakha-wrap': {
    name: 'ఐవరీ బెనారసి అంగరఖా',
    fabricCompatibility: 'బెనారసి · సాఫ్ట్ సిల్క్ · కాటన్ సిల్క్',
    imageAlt: 'సైడ్ టాసెల్ టైతో వార్మ్ ఐవరీ బెనారసి సిల్క్ అంగరఖా బ్లౌజ్',
  },
  'velvet-maroon-maggam': {
    name: 'బ్రైడల్ వెల్వెట్ మగ్గం బ్లౌజ్',
    fabricCompatibility: 'వెల్వెట్ · రా సిల్క్ · కంచిపట్టు',
    imageAlt: 'ఆంటిక్ గోల్డ్ మగ్గం జర్దోసీ కఫ్ ఎంబ్రాయిడరీతో మెరూన్ వెల్వెట్ బ్రైడల్ బ్లౌజ్',
  },
  'navy-peacock-maggam': {
    name: 'రాయల్ నేవీ పీకాక్ మగ్గం',
    fabricCompatibility: 'రా సిల్క్ · కంచిపట్టు · వెల్వెట్',
    imageAlt: 'నెమలి మోటిఫ్ గోల్డ్ మగ్గం స్లీవ్ ఎంబ్రాయిడరీతో రాయల్ నేవీ బ్లూ సిల్క్ బ్లౌజ్',
  },
  'mustard-puff-sleeves': {
    name: 'హల్దీ మస్టర్డ్ పఫ్ స్లీవ్',
    fabricCompatibility: 'సాఫ్ట్ సిల్క్ · కాటన్ సిల్క్ · ఆర్గంజా',
    imageAlt: 'జరీ కఫ్స్ మరియు పఫ్ స్లీవ్స్‌తో హల్దీ మస్టర్డ్ సాఫ్ట్ సిల్క్ బ్లౌజ్',
  },
  'organza-bishop-sleeves': {
    name: 'షీర్ ఆర్గంజా బిషప్ స్లీవ్',
    fabricCompatibility: 'ఆర్గంజా · సాఫ్ట్ సిల్క్',
    imageAlt: 'ఎంబ్రాయిడరీ కఫ్స్ మరియు బిషప్ స్లీవ్స్‌తో బ్లష్ ఆర్గంజా బ్లౌజ్',
  },
  'wine-corset-bodice': {
    name: 'వైన్ సాటిన్ కార్సెట్ బ్లౌజ్',
    fabricCompatibility: 'సాఫ్ట్ సిల్క్ · రా సిల్క్ · వెల్వెట్',
    imageAlt: 'స్వీట్‌హార్ట్ నెక్‌లైన్‌తో డీప్ వైన్ సాటిన్ సిల్క్ కార్సెట్ బ్లౌజ్',
  },
  'champagne-corset-square': {
    name: 'షాంపైన్ గోల్డ్ కార్సెట్ కట్',
    fabricCompatibility: 'బెనారసి · రా సిల్క్ · కంచిపట్టు',
    imageAlt: 'స్క్వేర్ నెక్‌తో షాంపైన్ గోల్డ్ బెనారసి బ్రొకేడ్ కార్సెట్ బ్లౌజ్',
  },
  'copper-diamond-cutout': {
    name: 'కాపర్ డైమండ్ కట్-అవుట్ బ్యాక్',
    fabricCompatibility: 'రా సిల్క్ · కాటన్ సిల్క్ · సాఫ్ట్ సిల్క్',
    imageAlt: 'డైమండ్ కట్-అవుట్ బ్యాక్‌తో ఆంటిక్ కాపర్ రా సిల్క్ బ్లౌజ్',
  },
  'rani-floral-cutout': {
    name: 'రాణి మెజెంటా లోటస్ కట్-అవుట్',
    fabricCompatibility: 'రా సిల్క్ · కంచిపట్టు · వెల్వెట్',
    imageAlt: 'స్కాలప్డ్ లోటస్ కట్-అవుట్ బ్యాక్‌తో రాణి మెజెంటా సిల్క్ బ్లౌజ్',
  },
  'plum-banarasi-classic': {
    name: 'రాయల్ ప్లమ్ బెనారసి జాల్',
    fabricCompatibility: 'బెనారసి సిల్క్ · కంచిపట్టు సిల్క్',
    imageAlt: 'బంగారు పూల జాల్ మోటిఫ్స్‌తో రాయల్ ప్లమ్ బెనారసి పట్టు బ్లౌజ్',
  },
  'ivory-temple-cottonsilk': {
    name: 'ఐవరీ టెంపుల్ కాలర్ బ్లౌజ్',
    fabricCompatibility: 'కాటన్ సిల్క్ · రా సిల్క్',
    imageAlt: 'కాలర్ నెక్ మరియు మెరూన్ గోల్డ్ బోర్డర్ స్లీవ్స్‌తో ఐవరీ కాటన్ సిల్క్ బ్లౌజ్',
  },
};

export const MEASURE_STEPS_TE: Record<
  MeasureGarment,
  Record<string, { label: string; tip: string }>
> = {
  blouse: {
    '1': { label: 'ఛాతీ / బస్ట్', tip: 'టేప్‌ను వీపు చుట్టూ సమాంతరంగా ఉంచి ఛాతీ పూర్తి భాగంపై కొలవండి.' },
    '2': { label: 'అండర్-బస్ట్ / నడుము', tip: 'బ్లౌజ్ పట్టీ కూర్చునే బస్ట్ క్రింది భాగాన్ని సౌకర్యవంతంగా కొలవండి.' },
    '3': { label: 'భుజం (షోల్డర్)', tip: 'వీపుపై ఒక భుజం అంచు నుండి మరో భుజం అంచు వరకు కొలవండి.' },
    '4': { label: 'బ్లౌజ్ పొడవు', tip: 'భుజం పైభాగం నుండి మీకు కావలసిన క్రింది అంచు వరకు నేరుగా కొలవండి.' },
    '5': { label: 'చేతి పొడవు (స్లీవ్)', tip: 'భుజం ఎముక నుండి మీకు కావలసిన చేతి అంచు వరకు కొలవండి.' },
    '6': { label: 'చేతి చుట్టుకొలత', tip: 'స్లీవ్ కఫ్ ఆగే చోట కొంచెం సౌకర్యంతో చేతి చుట్టూ కొలవండి.' },
  },
  dress: {
    '1': { label: 'ఛాతీ / బస్ట్', tip: 'టేప్‌ను సమాంతరంగా ఉంచి ఛాతీ పూర్తి భాగాన్ని కొలవండి.' },
    '2': { label: 'నడుము (వేయిస్ట్)', tip: 'గట్టిగా లాగకుండా నడుము సన్నని భాగం చుట్టూ కొలవండి.' },
    '3': { label: 'హిప్ చుట్టుకొలత', tip: 'సహజంగా నిలబడి హిప్ పూర్తి భాగం చుట్టూ కొలవండి.' },
    '4': { label: 'భుజం (షోల్డర్)', tip: 'వీపు పైభాగంలో రెండు భుజాల అంచుల మధ్య కొలవండి.' },
    '5': { label: 'డ్రెస్ పొడవు', tip: 'భుజం పైభాగం నుండి మీకు కావలసిన అంచు లేదా చీలమండ వరకు కొలవండి.' },
    '6': { label: 'చేతి పొడవు', tip: 'భుజం అంచు నుండి చేతి బయటి భాగంగా కావలసిన పొడవు వరకు కొలవండి.' },
  },
  frock: {
    '1': { label: 'ఛాతీ (చెస్ట్)', tip: 'నేరుగా నిలబడి ఛాతీ పూర్తి భాగం చుట్టూ సున్నితంగా కొలవండి.' },
    '2': { label: 'నడుము', tip: 'ఫ్రాక్ నడుము పట్టీ లేదా బో కూర్చునే చోట మృదువుగా కొలవండి.' },
    '3': { label: 'భుజం', tip: 'వీపుపై ఒక భుజం అంచు నుండి మరో భుజం అంచు వరకు కొలవండి.' },
    '4': { label: 'బాడీస్ పొడవు', tip: 'స్కర్ట్ సమతుల్యత కోసం భుజం నుండి నడుము వరకు కొలవండి.' },
    '5': { label: 'పూర్తి ఫ్రాక్ పొడవు', tip: 'భుజం నుండి మోకాలు లేదా చీలమండ వరకు కావలసిన పొడవు కొలవండి.' },
    '6': { label: 'చేతి పొడవు', tip: 'భుజం చివర నుండి స్లీవ్ కఫ్ వరకు కావలసిన పొడవు కొలవండి.' },
  },
};

export const SIZE_TABLE_CAPTIONS_TE: Record<MeasureGarment, string> = {
  blouse: 'సాధారణ భారతీయ మహిళల బ్లౌజ్ సూచన సైజులు',
  dress: 'సాధారణ లేడీస్ డ్రెస్ / సూట్ సూచన సైజులు',
  frock: 'సాధారణ బాలికల ఫ్రాక్ సూచన కొలతలు (ముందుగా కొలిచి చూడండి)',
};

export const SIZE_TABLE_COLUMNS_TE: Record<string, string> = {
  size: 'సైజు / వయస్సు',
  bust: 'బస్ట్',
  chest: 'ఛాతీ',
  waist: 'నడుము',
  hip: 'హిప్',
  shoulder: 'భుజం',
  length: 'పొడవు',
  topLength: 'పొడవు',
  frontNeck: 'ఫ్రంట్ నెక్',
  backNeck: 'బ్యాక్ నెక్',
  armRound: 'చేతి చుట్టు',
  armhole: 'ఆర్మ్‌హోల్',
  bodice: 'బాడీస్',
};

export const AGE_RANGE_TE: Record<string, string> = {
  '2–3 Yrs': '2–3 సం.',
  '4–5 Yrs': '4–5 సం.',
  '6–7 Yrs': '6–7 సం.',
  '8–9 Yrs': '8–9 సం.',
  '10–11 Yrs': '10–11 సం.',
  '12–13 Yrs': '12–13 సం.',
};

export const CUSTOM_MEASURE_FIELDS_TE: Record<
  MeasureGarment,
  Record<string, { label: string; placeholderIn: string; note: string }>
> = {
  blouse: {
    bust: { label: 'బస్ట్ చుట్టుకొలత', placeholderIn: 'ఉదా. 34', note: 'ఛాతీ పూర్తి భాగం' },
    underBust: { label: 'అండర్-బస్ట్ / నడుము', placeholderIn: 'ఉదా. 28', note: 'క్రింది పట్టీ ఫిట్' },
    shoulder: { label: 'భుజం వెడల్పు', placeholderIn: 'ఉదా. 14.5', note: 'అంచు నుండి అంచు వరకు' },
    blouseLength: { label: 'బ్లౌజ్ పొడవు', placeholderIn: 'ఉదా. 14', note: 'భుజం నుండి అంచు వరకు' },
    frontNeckDepth: { label: 'ఫ్రంట్ నెక్ లోతు', placeholderIn: 'ఉదా. 6.5', note: 'ఏటవాలుగా లేదా నేరుగా' },
    backNeckDepth: { label: 'బ్యాక్ నెక్ లోతు', placeholderIn: 'ఉదా. 9.5', note: 'భుజం నుండి బ్యాక్ కట్' },
    sleeveLength: { label: 'చేతి పొడవు', placeholderIn: 'ఉదా. 10', note: 'షార్ట్, ఎల్బో లేదా ఫుల్' },
    armRound: { label: 'చేతి చుట్టుకొలత', placeholderIn: 'ఉదా. 11.5', note: 'స్లీవ్ కఫ్ అంచు వద్ద' },
    armhole: { label: 'ఆర్మ్‌హోల్ చుట్టు', placeholderIn: 'ఉదా. 15.5', note: 'ఐచ్ఛిక సౌకర్య తనిఖీ' },
  },
  dress: {
    bust: { label: 'బస్ట్ చుట్టుకొలత', placeholderIn: 'ఉదా. 36', note: 'ఛాతీ పూర్తి లైన్' },
    waist: { label: 'నడుము చుట్టుకొలత', placeholderIn: 'ఉదా. 30', note: 'సౌకర్యవంతమైన ఫిట్' },
    hip: { label: 'హిప్ చుట్టుకొలత', placeholderIn: 'ఉదా. 39', note: 'హిప్ పూర్తి లైన్' },
    shoulder: { label: 'భుజం వెడల్పు', placeholderIn: 'ఉదా. 14.5', note: 'వీపు పైభాగం' },
    dressLength: { label: 'పూర్తి డ్రెస్ పొడవు', placeholderIn: 'ఉదా. 44', note: 'భుజం నుండి అంచు వరకు' },
    neckDepth: { label: 'ఫ్రంట్ / బ్యాక్ నెక్ లోతు', placeholderIn: 'ఉదా. 6.5 / 4', note: 'కావలసిన లోతులు' },
    sleeveLength: { label: 'చేతి పొడవు', placeholderIn: 'ఉదా. 15', note: 'స్లీవ్స్ ఉంటే' },
    armRound: { label: 'చేతి చుట్టుకొలత', placeholderIn: 'ఉదా. 12', note: 'కఫ్ అంచు వద్ద' },
  },
  frock: {
    chest: { label: 'ఛాతీ చుట్టుకొలత', placeholderIn: 'ఉదా. 25', note: 'ఛాతీ పూర్తి భాగం' },
    waist: { label: 'నడుము చుట్టుకొలత', placeholderIn: 'ఉదా. 23', note: 'నడుము పట్టీ / బో వద్ద' },
    shoulder: { label: 'భుజం వెడల్పు', placeholderIn: 'ఉదా. 11', note: 'వీపు పైభాగం' },
    bodiceLength: { label: 'భుజం నుండి నడుము వరకు', placeholderIn: 'ఉదా. 11', note: 'పై బాడీస్ ఎత్తు' },
    frockLength: { label: 'పూర్తి ఫ్రాక్ పొడవు', placeholderIn: 'ఉదా. 28', note: 'భుజం నుండి అంచు వరకు' },
    sleeveLength: { label: 'చేతి పొడవు', placeholderIn: 'ఉదా. 5', note: 'షార్ట్, పఫ్ లేదా ఎల్బో' },
  },
};

export const BACK_DESIGNS_TE: Record<BackBlouseDesignId, { name: string; subtitle: string }> = {
  'deep-u': { name: 'డీప్ U బ్యాక్', subtitle: 'లోతైన U ఆకారపు బ్యాక్ కట్' },
  'v-back': { name: 'V బ్యాక్', subtitle: 'శుభ్రమైన త్రిభుజాకార బ్యాక్ కట్' },
  'square-back': { name: 'స్క్వేర్ బ్యాక్', subtitle: 'స్పష్టమైన చతురస్ర బ్యాక్ డిజైన్' },
  'keyhole-back': { name: 'కీహోల్ బ్యాక్', subtitle: 'బటన్‌తో కన్నీటి బిందువు ఆకారపు కట్' },
  'dori-back': { name: 'డోరీ బ్యాక్', subtitle: 'అల్లిన తాడు మరియు టాసెల్స్‌తో లోతైన కట్' },
  'diamond-cutout': { name: 'డైమండ్ కట్-అవుట్', subtitle: 'జ్యామితీయ డైమండ్ ఆకారపు బ్యాక్ ఓపెనింగ్' },
  'pot-neck': { name: 'పాట్ నెక్ (మట్కా)', subtitle: 'సంప్రదాయ భారతీయ మట్కా ఆకారపు నెక్' },
  'button-back': { name: 'బటన్ బ్యాక్', subtitle: 'పోట్లీ బటన్ల వరుసతో హై బ్యాక్' },
  'floral-cutout': { name: 'ఫ్లోరల్ కట్-అవుట్', subtitle: 'తామర రేకుల ఆకారపు బ్యాక్ విండో' },
  'sheer-embroidered-back': { name: 'షీర్ ఎంబ్రాయిడరీ బ్యాక్', subtitle: 'ట్రాన్స్‌లుసెంట్ ఆర్గంజా ప్యానెల్ & జరీ' },
};

export const FRONT_DESIGNS_TE: Record<FrontBlouseDesignId, { name: string; subtitle: string }> = {
  'round-front': { name: 'రౌండ్ నెక్', subtitle: 'ఎప్పటికీ నప్పే సమతుల్య గుండ్రని నెక్' },
  sweetheart: { name: 'స్వీట్‌హార్ట్ నెక్', subtitle: 'పండుగలకు అందమైన హృదయాకారపు కట్' },
  'boat-front': { name: 'బోట్ నెక్', subtitle: 'భుజం దగ్గర వెడల్పాటి సొగసైన కట్' },
  'square-front': { name: 'స్క్వేర్ నెక్', subtitle: 'నీటైన మూలలతో చతురస్ర ఫ్రంట్ కట్' },
  'v-front': { name: 'V నెక్', subtitle: 'పొడవాటి సొగసైన కోణీయ కట్' },
  'u-front': { name: 'U నెక్', subtitle: 'క్లాసిక్ లోతైన ఓవల్ డ్రేప్' },
  'high-neck': { name: 'హై నెక్', subtitle: 'అందమైన హై మాక్ కాలర్ బ్యాండ్' },
  'collar-neck': { name: 'కాలర్ నెక్', subtitle: 'మండారిన్ స్టైల్ ఫోల్డెడ్ కాలర్' },
  'princess-cut': { name: 'ప్రిన్సెస్ కట్', subtitle: 'ఆకర్షణీయమైన నిలువు సీమ్ ఫిటింగ్' },
  'angrakha-front': { name: 'అంగరఖా ఫ్రంట్', subtitle: 'ఒకదానిపై ఒకటి వేసే క్రాస్ టై డిజైన్' },
};

export const SLEEVE_DESIGNS_TE: Record<SleeveDesign3DId, { name: string; subtitle: string }> = {
  short: { name: 'షార్ట్ స్లీవ్స్', subtitle: 'నీటైన క్లాసిక్ పొట్టి చేతులు' },
  elbow: { name: 'ఎల్బో స్లీవ్స్', subtitle: 'పట్టు చీరలకు తగిన మోచేతి పొడవు' },
  puff: { name: 'పఫ్ స్లీవ్స్', subtitle: 'కుచ్చులు మరియు కఫ్ బ్యాండ్‌తో పఫ్ స్టైల్' },
  full: { name: 'ఫుల్ స్లీవ్స్', subtitle: 'మణికట్టు వరకు సొగసైన నిండు చేతులు' },
  bishop: { name: 'బిషప్ స్లీవ్స్', subtitle: 'వదులుగా ఉండి కఫ్ వద్ద కలిసే స్టైల్' },
  bell: { name: 'బెల్ స్లీవ్స్', subtitle: 'భుజం వద్ద ఫిట్, అంచు వద్ద గంట ఆకారం' },
  maggam: { name: 'మగ్గం వర్క్ స్లీవ్స్', subtitle: 'పూసలు & ఆంటిక్ వర్క్ కఫ్ డిజైన్' },
  'zari-border': { name: 'జరీ బోర్డర్ స్లీవ్స్', subtitle: 'వెడల్పాటి మెరిసే నేయ్‌కట్టు జరీ అంచు' },
  ruffle: { name: 'రఫిల్ స్లీవ్స్', subtitle: 'లేయర్డ్ కుచ్చుల అందమైన డిజైన్' },
};

export const FABRICS_TE: Record<
  FabricId,
  { name: string; finish: string; description: string }
> = {
  'kanchipuram-silk': {
    name: 'కంచిపట్టు సిల్క్',
    finish: 'మెరుపు & స్ట్రక్చర్డ్',
    description: 'మృదువైన మెరుపు, గట్టి నిర్మాణం మరియు జరీ బుట్టీలతో సంప్రదాయ పట్టు వస్త్రం.',
  },
  'soft-silk': {
    name: 'సాఫ్ట్ సిల్క్',
    finish: 'మృదువుగా & తేలికగా',
    description: 'సొగసైన డ్రేప్ మరియు సున్నితమైన మెరుపుతో కూడిన మృదువైన సాటిన్ పట్టు.',
  },
  'raw-silk': {
    name: 'రా సిల్క్',
    finish: 'మ్యాట్ & టెక్స్‌చర్డ్',
    description: 'నిశ్శబ్ద మ్యాట్ లుక్ మరియు టస్సర్ స్లబ్ టెక్స్‌చర్‌తో చక్కని ఫిట్.',
  },
  'banarasi-silk': {
    name: 'బెనారసి సిల్క్',
    finish: 'మెటాలిక్ జరీ నేయ్‌కట్టు',
    description: 'బంగారు జరీ పూల జాల్ మోటిఫ్స్‌తో అలంకరించిన రిచ్ బెనారసి పట్టు.',
  },
  velvet: {
    name: 'వెల్వెట్',
    finish: 'లోతైన & ప్లష్ ఫినిష్',
    description: 'గాఢమైన రంగు లోతు మరియు మృదువైన అంచు మెరుపుతో విలాసవంతమైన వెల్వెట్.',
  },
  'cotton-silk': {
    name: 'కాటన్ సిల్క్',
    finish: 'క్రిస్ప్ & సహజమైనది',
    description: 'రోజువారీ సౌకర్యానికి తగిన చేనేత కాటన్-సిల్క్ మిశ్రమ వస్త్రం.',
  },
  organza: {
    name: 'ఆర్గంజా',
    finish: 'పారదర్శక & క్రిస్ప్',
    description: 'తేలికపాటి పారదర్శకత మరియు సున్నితమైన కాంతితో ఆధునిక ఆర్గంజా వస్త్రం.',
  },
};

export const COLORS_TE: Record<string, string> = {
  'deep-wine': 'డీప్ వైన్',
  'Deep Wine': 'డీప్ వైన్',
  'bridal-maroon': 'బ్రైడల్ మెరూన్',
  'Bridal Maroon': 'బ్రైడల్ మెరూన్',
  'royal-crimson': 'కంచిపట్టు రెడ్',
  'Kanchipuram Red': 'కంచిపట్టు రెడ్',
  'peacock-teal': 'పీకాక్ టీల్',
  'Peacock Teal': 'పీకాక్ టీల్',
  'emerald-green': 'ఎమరాల్డ్ గ్రీన్',
  'Emerald Green': 'ఎమరాల్డ్ గ్రీన్',
  'navy-indigo': 'రాయల్ నేవీ',
  'Royal Navy': 'రాయల్ నేవీ',
  'champagne-gold': 'షాంపైన్ గోల్డ్',
  'Champagne Gold': 'షాంపైన్ గోల్డ్',
  'antique-mustard': 'హల్దీ మస్టర్డ్',
  'Haldi Mustard': 'హల్దీ మస్టర్డ్',
  'warm-ivory': 'వార్మ్ ఐవరీ',
  'Warm Ivory': 'వార్మ్ ఐవరీ',
  'blush-rose': 'డస్టీ రోజ్',
  'Dusty Rose': 'డస్టీ రోజ్',
  'magenta-rani': 'రాణి మెజెంటా',
  'Rani Magenta': 'రాణి మెజెంటా',
  'plum-purple': 'రాయల్ ప్లమ్',
  'Royal Plum': 'రాయల్ ప్లమ్',
  'burnt-copper': 'ఆంటిక్ కాపర్',
  'Antique Copper': 'ఆంటిక్ కాపర్',
  'obsidian-black': 'జెట్ బ్లాక్',
  'Jet Black': 'జెట్ బ్లాక్',
};

export const BORDER_FINISH_TE: Record<BorderFinishId, string> = {
  none: 'బోర్డర్ లేదు',
  gold: 'ఆంటిక్ గోల్డ్ జరీ',
  silver: 'సిల్వర్ జరీ',
  'temple-gold': 'టెంపుల్ గోల్డ్ బోర్డర్',
};

export const SLEEVE_BORDER_TE: Record<SleeveBorderPatternId, string> = {
  plain: 'ప్లెయిన్ పైపింగ్',
  'zari-line': 'క్లాసిక్ జరీ లైన్',
  floral: 'పూల మోటిఫ్ బ్యాండ్',
  temple: 'టెంపుల్ ట్రయాంగిల్',
};

export const COMPATIBILITY_TE: Record<
  FabricId,
  {
    summary: string;
    cautionBacks: Partial<Record<BackBlouseDesignId, string>>;
    cautionFronts: Partial<Record<FrontBlouseDesignId, string>>;
    cautionSleeves: Partial<Record<SleeveDesign3DId, string>>;
  }
> = {
  'kanchipuram-silk': {
    summary: 'స్ట్రక్చర్డ్ నెక్‌లైన్లు, ఎల్బో/జరీ-బోర్డర్ స్లీవ్స్ మరియు ఆంటిక్ గోల్డ్ జరీ బోర్డర్లతో బాగా కుదురుతుంది.',
    cautionBacks: {
      'sheer-embroidered-back':
        'బరువైన కంచిపట్టు సిల్క్‌కు షీర్ ప్యానెల్స్ కంటే గట్టిగా ఉండే బ్యాక్ డిజైన్లు బాగా నప్పుతాయి.',
    },
    cautionFronts: {
      'angrakha-front':
        'గట్టి కంచిపట్టు జరీ నేయ్‌కట్టు అంగరఖా క్రాస్ ఓవర్‌లాప్‌లో కాస్త బరువుగా అనిపించవచ్చు.',
    },
    cautionSleeves: {
      ruffle: 'బరువైన కంచిపట్టు రఫిల్స్ లాగా మృదువుగా జారదు.',
      bishop: 'గట్టి పట్టు వస్త్రం బిషప్ స్లీవ్స్ కోసం తగినంత వదులుగా పడదు.',
    },
  },
  'soft-silk': {
    summary: 'స్వీట్‌హార్ట్ లేదా బోట్ నెక్‌లైన్లు, మృదువైన పఫ్ లేదా ఎల్బో స్లీవ్స్ మరియు సన్నని పైపింగ్‌తో బాగా నప్పుతుంది.',
    cautionBacks: {},
    cautionFronts: {},
    cautionSleeves: {},
  },
  'raw-silk': {
    summary: 'జ్యామితీయ కట్-అవుట్లు, స్క్వేర్/కాలర్ నెక్‌లైన్లు మరియు చక్కని స్లీవ్స్‌తో బాగా కనిపిస్తుంది.',
    cautionBacks: {},
    cautionFronts: {},
    cautionSleeves: {
      ruffle: 'రా సిల్క్ అంచులను రఫిల్స్ కంటే శుభ్రంగా, స్ట్రక్చర్డ్‌గా ఉంచితే బాగుంటుంది.',
    },
  },
  'banarasi-silk': {
    summary: 'క్లాసిక్ కట్లు, ప్రిన్సెస్ సీమ్స్, అంగరఖా మరియు ఎల్బో స్లీవ్స్‌లో బెనారసి గోల్డ్ జాల్ అందంగా మెరుస్తుంది.',
    cautionBacks: {
      'floral-cutout': 'పెద్ద కట్-అవుట్లు బెనారసి పూల జాల్ ప్యాటర్న్‌ను విడదీస్తాయి.',
    },
    cautionFronts: {},
    cautionSleeves: {
      ruffle: 'బెనారసి నేయ్‌కట్టుకు కుచ్చుల కంటే స్పష్టమైన అంచులే అందంగా ఉంటాయి.',
    },
  },
  velvet: {
    summary: 'స్ట్రక్చర్డ్ నెక్‌లైన్లు, ఎల్బో లేదా ఫుల్ స్లీవ్స్ మరియు రిచ్ మగ్గం/జరీ వర్క్‌కు వెల్వెట్ అద్భుతంగా ఉంటుంది.',
    cautionBacks: {
      'sheer-embroidered-back':
        'బరువైన వెల్వెట్ మరియు సన్నని షీర్ నెట్ కలయికకు లోపల గట్టి పైపింగ్ అవసరం.',
    },
    cautionFronts: {
      'angrakha-front': 'వెల్వెట్ డబుల్ ఓవర్‌లాప్ నడుము ముందు భాగంలో బరువును పెంచుతుంది.',
    },
    cautionSleeves: {
      ruffle: 'మందమైన వెల్వెట్ తేలికపాటి రఫిల్స్‌కు అనుకూలం కాదు.',
      bishop: 'ప్లష్ వెల్వెట్ బిషప్ స్లీవ్స్ కోసం చాలా బరువుగా ఉంటుంది.',
    },
  },
  'cotton-silk': {
    summary: 'కాలర్లు, బటన్ బ్యాక్‌లు, బోట్ నెక్‌లు మరియు నీటైన స్లీవ్స్‌తో గాలి ఆడే కాటన్ సిల్క్ బాగా నప్పుతుంది.',
    cautionBacks: {
      'sheer-embroidered-back':
        'చేనేత కాటన్ సిల్క్‌కు పూర్తి బ్యాక్ ప్యానెల్స్ సహజంగా నప్పుతాయి.',
    },
    cautionFronts: {},
    cautionSleeves: {
      maggam: 'బరువైన మగ్గం వర్క్ తేలికపాటి కాటన్ సిల్క్‌పై భారం పడే అవకాశం ఉంది.',
    },
  },
  organza: {
    summary: 'బిషప్, బెల్ లేదా రఫిల్ స్లీవ్స్, షీర్ ఎంబ్రాయిడరీ బ్యాక్ మరియు తేలికపాటి ట్రిమ్‌తో ఆర్గంజా చాలా అందంగా ఉంటుంది.',
    cautionBacks: {},
    cautionFronts: {},
    cautionSleeves: {
      maggam: 'బరువైన మగ్గం స్టోన్‌వర్క్ సున్నితమైన ఆర్గంజాపై జారిపోవచ్చు — తేలికపాటి ఎంబ్రాయిడరీ ఎంచుకోండి.',
      'zari-border': 'చాలా వెడల్పాటి బరువైన జరీ బోర్డర్లు ఆర్గంజాను క్రిందికి లాగవచ్చు.',
    },
  },
};
