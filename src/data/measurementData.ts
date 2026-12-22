export type MeasureGarment = 'blouse' | 'dress' | 'frock';
export type MeasureUnit = 'in' | 'cm';

export interface MeasureGuideStep {
  num: string;
  label: string;
  tip: string;
}

export interface CustomMeasureField {
  key: string;
  label: string;
  placeholderIn: string;
  note: string;
}

export interface SizeTableConfig {
  caption: string;
  columns: { key: string; label: string }[];
  rows: Record<string, string | number>[];
}

export function formatDimension(
  value: string | number,
  unit: MeasureUnit
): string {
  if (typeof value === 'string') return value;
  if (unit === 'in') return `${value}"`;
  const cm = Math.round(value * 2.54 * 2) / 2; // round to nearest 0.5 cm
  return `${cm} cm`;
}

export const MEASURE_STEPS: Record<MeasureGarment, MeasureGuideStep[]> = {
  blouse: [
    { num: '1', label: 'Bust', tip: 'Wrap tape around the fullest part of the chest, keeping it level across the back.' },
    { num: '2', label: 'Under-Bust / Waist', tip: 'Measure right below the bust line where the blouse band will sit comfortably.' },
    { num: '3', label: 'Shoulder', tip: 'Measure across the back from one shoulder seam edge to the other.' },
    { num: '4', label: 'Blouse Length', tip: 'Measure from the highest point of the shoulder straight down to your desired hem.' },
    { num: '5', label: 'Sleeve Length', tip: 'Measure from the shoulder bone downward to your preferred sleeve end.' },
    { num: '6', label: 'Arm Round (Bicep)', tip: 'Measure around the arm where the sleeve cuff will rest, leaving gentle finger ease.' },
  ],
  dress: [
    { num: '1', label: 'Bust', tip: 'Measure comfortably around the fullest part of the chest with tape level.' },
    { num: '2', label: 'Natural Waist', tip: 'Measure around the narrowest part of the waist without pulling tight.' },
    { num: '3', label: 'Hip', tip: 'Measure around the fullest part of the hips while standing relaxed.' },
    { num: '4', label: 'Shoulder', tip: 'Measure straight across the upper back between the shoulder tips.' },
    { num: '5', label: 'Dress Length', tip: 'Measure from the shoulder top down to the preferred hem or ankle length.' },
    { num: '6', label: 'Sleeve Length', tip: 'Measure from the shoulder edge along the outer arm to the chosen sleeve end.' },
  ],
  frock: [
    { num: '1', label: 'Chest', tip: 'Measure gently around the fullest part of the chest while standing straight.' },
    { num: '2', label: 'Waist', tip: 'Measure softly around the middle where the frock waistband or sash will sit.' },
    { num: '3', label: 'Shoulder', tip: 'Measure across the back from one shoulder edge to the other.' },
    { num: '4', label: 'Bodice Length', tip: 'Measure from the shoulder down to the waistline for proper skirt balance.' },
    { num: '5', label: 'Total Frock Length', tip: 'Measure from the shoulder down to knee, calf, or ankle length as preferred.' },
    { num: '6', label: 'Sleeve Length', tip: 'Measure from the shoulder tip down to the desired sleeve cuff length.' },
  ],
};

export const STANDARD_SIZE_TABLES: Record<MeasureGarment, SizeTableConfig> = {
  blouse: {
    caption: 'General Indian Ladies’ Blouse Reference Sizes',
    columns: [
      { key: 'size', label: 'Size' },
      { key: 'bust', label: 'Bust' },
      { key: 'waist', label: 'Waist' },
      { key: 'shoulder', label: 'Shoulder' },
      { key: 'length', label: 'Length' },
      { key: 'frontNeck', label: 'Front Neck' },
      { key: 'backNeck', label: 'Back Neck' },
      { key: 'armRound', label: 'Arm Round' },
    ],
    rows: [
      { size: '30', bust: 30, waist: 24, shoulder: 13.5, length: 13.5, frontNeck: 6, backNeck: 8.5, armRound: 10.5 },
      { size: '32', bust: 32, waist: 26, shoulder: 14, length: 14, frontNeck: 6.5, backNeck: 9, armRound: 11 },
      { size: '34', bust: 34, waist: 28, shoulder: 14.5, length: 14, frontNeck: 6.5, backNeck: 9.5, armRound: 11.5 },
      { size: '36', bust: 36, waist: 30, shoulder: 15, length: 14.5, frontNeck: 7, backNeck: 9.5, armRound: 12 },
      { size: '38', bust: 38, waist: 32, shoulder: 15.5, length: 15, frontNeck: 7, backNeck: 10, armRound: 13 },
      { size: '40', bust: 40, waist: 34, shoulder: 16, length: 15.5, frontNeck: 7.5, backNeck: 10, armRound: 13.5 },
      { size: '42', bust: 42, waist: 36, shoulder: 16.5, length: 16, frontNeck: 7.5, backNeck: 10.5, armRound: 14.5 },
    ],
  },
  dress: {
    caption: 'General Ladies’ Dress / Suit Reference Sizes',
    columns: [
      { key: 'size', label: 'Size' },
      { key: 'bust', label: 'Bust' },
      { key: 'waist', label: 'Waist' },
      { key: 'hip', label: 'Hip' },
      { key: 'shoulder', label: 'Shoulder' },
      { key: 'topLength', label: 'Length' },
      { key: 'armhole', label: 'Armhole' },
    ],
    rows: [
      { size: 'XS (32)', bust: 32, waist: 26, hip: 35, shoulder: 13.5, topLength: 42, armhole: 15 },
      { size: 'S (34)', bust: 34, waist: 28, hip: 37, shoulder: 14, topLength: 43, armhole: 15.5 },
      { size: 'M (36)', bust: 36, waist: 30, hip: 39, shoulder: 14.5, topLength: 44, armhole: 16.5 },
      { size: 'L (38)', bust: 38, waist: 32, hip: 41, shoulder: 15, topLength: 45, armhole: 17.5 },
      { size: 'XL (40)', bust: 40, waist: 35, hip: 44, shoulder: 15.5, topLength: 45, armhole: 18.5 },
      { size: 'XXL (42)', bust: 42, waist: 38, hip: 46, shoulder: 16, topLength: 46, armhole: 19.5 },
    ],
  },
  frock: {
    caption: 'General Girls’ Frock Reference Ranges (Always Measure First)',
    columns: [
      { key: 'size', label: 'Age Guide' },
      { key: 'chest', label: 'Chest' },
      { key: 'waist', label: 'Waist' },
      { key: 'shoulder', label: 'Shoulder' },
      { key: 'bodice', label: 'Bodice' },
      { key: 'length', label: 'Frock Length' },
    ],
    rows: [
      { size: '2–3 Yrs', chest: 21, waist: 20, shoulder: 9.5, bodice: 9, length: 22 },
      { size: '4–5 Yrs', chest: 23, waist: 21.5, shoulder: 10.5, bodice: 10, length: 25 },
      { size: '6–7 Yrs', chest: 25, waist: 23, shoulder: 11, bodice: 11, length: 28 },
      { size: '8–9 Yrs', chest: 27, waist: 24.5, shoulder: 12, bodice: 12, length: 32 },
      { size: '10–11 Yrs', chest: 29, waist: 26, shoulder: 13, bodice: 13, length: 36 },
      { size: '12–13 Yrs', chest: 31, waist: 27.5, shoulder: 13.5, bodice: 14, length: 40 },
    ],
  },
};

export const CUSTOM_MEASURE_FIELDS: Record<MeasureGarment, CustomMeasureField[]> = {
  blouse: [
    { key: 'bust', label: 'Bust Round', placeholderIn: 'e.g. 34', note: 'Fullest part of chest' },
    { key: 'underBust', label: 'Under-Bust / Waist', placeholderIn: 'e.g. 28', note: 'Lower band fit' },
    { key: 'shoulder', label: 'Shoulder Width', placeholderIn: 'e.g. 14.5', note: 'Edge to edge' },
    { key: 'blouseLength', label: 'Blouse Length', placeholderIn: 'e.g. 14', note: 'Shoulder to hem' },
    { key: 'frontNeckDepth', label: 'Front Neck Depth', placeholderIn: 'e.g. 6.5', note: 'Diagonal or straight' },
    { key: 'backNeckDepth', label: 'Back Neck Depth', placeholderIn: 'e.g. 9.5', note: 'Shoulder to back cut' },
    { key: 'sleeveLength', label: 'Sleeve Length', placeholderIn: 'e.g. 10', note: 'Short, elbow, or full' },
    { key: 'armRound', label: 'Arm Round (Bicep)', placeholderIn: 'e.g. 11.5', note: 'At sleeve cuff edge' },
    { key: 'armhole', label: 'Armhole Round', placeholderIn: 'e.g. 15.5', note: 'Optional comfort check' },
  ],
  dress: [
    { key: 'bust', label: 'Bust Round', placeholderIn: 'e.g. 36', note: 'Fullest chest line' },
    { key: 'waist', label: 'Natural Waist', placeholderIn: 'e.g. 30', note: 'Snug but comfortable' },
    { key: 'hip', label: 'Hip Round', placeholderIn: 'e.g. 39', note: 'Fullest hip line' },
    { key: 'shoulder', label: 'Shoulder Width', placeholderIn: 'e.g. 14.5', note: 'Across upper back' },
    { key: 'dressLength', label: 'Full Dress Length', placeholderIn: 'e.g. 44', note: 'Shoulder to hem' },
    { key: 'neckDepth', label: 'Front / Back Neck Depth', placeholderIn: 'e.g. 6.5 / 4', note: 'Preferred depths' },
    { key: 'sleeveLength', label: 'Sleeve Length', placeholderIn: 'e.g. 15', note: 'If sleeved' },
    { key: 'armRound', label: 'Arm Round', placeholderIn: 'e.g. 12', note: 'Around cuff edge' },
  ],
  frock: [
    { key: 'chest', label: 'Chest Round', placeholderIn: 'e.g. 25', note: 'Around fullest chest' },
    { key: 'waist', label: 'Waist Round', placeholderIn: 'e.g. 23', note: 'At waistband / bow' },
    { key: 'shoulder', label: 'Shoulder Width', placeholderIn: 'e.g. 11', note: 'Across upper back' },
    { key: 'bodiceLength', label: 'Shoulder to Waist', placeholderIn: 'e.g. 11', note: 'Upper bodice height' },
    { key: 'frockLength', label: 'Total Frock Length', placeholderIn: 'e.g. 28', note: 'Shoulder to hem' },
    { key: 'sleeveLength', label: 'Sleeve Length', placeholderIn: 'e.g. 5', note: 'Short, puff, or elbow' },
  ],
};
