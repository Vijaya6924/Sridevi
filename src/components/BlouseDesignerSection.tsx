import { useState, useRef, useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Edit3,
  MessageCircle,
  RotateCcw,
  RotateCw,
  Share2,
} from 'lucide-react';
import {
  BACK_DESIGN_CATALOG,
  BORDER_FINISH_OPTIONS,
  DEFAULT_BLOUSE_CONFIG,
  FABRIC_CATALOG,
  FABRIC_COLORS,
  FRONT_DESIGN_CATALOG,
  SLEEVE_BORDER_PATTERNS,
  SLEEVE_DESIGN_CATALOG,
  type BlouseDesignConfig,
  type CameraPreset,
} from '../blouse3d/types';
import {
  BlouseScene3D,
  type BlouseScene3DHandle,
} from '../blouse3d/BlouseScene3D';
import {
  BackBlouseCardPreview,
  FrontBlouseCardPreview,
  SleeveCardPreview,
} from './DesignCardPreview';
import {
  evaluateCompatibility,
  getOptionCompatibilityStatus,
} from '../blouse3d/compatibility';
import { buildWhatsAppUrl } from '../data/studioData';

export type DesignerStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface ExternalBlousePreset {
  config: BlouseDesignConfig;
  title: string;
  timestamp: number;
}

interface BlouseDesignerSectionProps {
  onUseDesignInEnquiry: (designSummary: string) => void;
  externalPreset?: ExternalBlousePreset | null;
}

const STEPS: { id: DesignerStep; short: string; title: string; subtitle: string }[] = [
  {
    id: 1,
    short: 'Back',
    title: 'Choose Back Design',
    subtitle: 'Select an Indian blouse back neckline. The 3D model turns to the back automatically.',
  },
  {
    id: 2,
    short: 'Front',
    title: 'Choose Front Design',
    subtitle: 'Pick your preferred front neckline and tailoring cut.',
  },
  {
    id: 3,
    short: 'Sleeves',
    title: 'Choose Sleeve Pattern',
    subtitle: 'Explore classic, puffed, embroidered, cutwork, and sheer organza sleeves.',
  },
  {
    id: 4,
    short: 'Fabric',
    title: 'Select Fabric & Colour',
    subtitle: 'Each silk, matte raw silk, plush velvet, and translucent organza renders with its own weave and light response.',
  },
  {
    id: 5,
    short: 'Details',
    title: 'Optional Borders & Work',
    subtitle: 'Personalise your blouse with zari borders, beads, embroidery, dori, and tassels.',
  },
  {
    id: 6,
    short: 'Summary',
    title: 'Final 3D Preview & Summary',
    subtitle: 'Rotate your completed blouse in 360°, download a preview image, or send it to Sridevi on WhatsApp.',
  },
];

export function BlouseDesignerSection({
  onUseDesignInEnquiry,
  externalPreset,
}: BlouseDesignerSectionProps) {
  const [step, setStep] = useState<DesignerStep>(1);
  const [config, setConfig] = useState<BlouseDesignConfig>(DEFAULT_BLOUSE_CONFIG);
  const [autoRotate, setAutoRotate] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [extraNotes, setExtraNotes] = useState('');
  const [snapshotStatus, setSnapshotStatus] = useState<string | null>(null);
  const [loadedPresetTitle, setLoadedPresetTitle] = useState<string | null>(null);
  const sceneRef = useRef<BlouseScene3DHandle>(null);

  useEffect(() => {
    if (!externalPreset) return;
    setConfig(externalPreset.config);
    setLoadedPresetTitle(externalPreset.title);
    setSnapshotStatus(null);
    setStep(6);
    setAutoRotate(false);
    sceneRef.current?.setCameraPreset('reset');
  }, [externalPreset]);

  const compatibility = evaluateCompatibility(config);

  const handleResetDesign = () => {
    setConfig(DEFAULT_BLOUSE_CONFIG);
    setLoadedPresetTitle(null);
    setSnapshotStatus('Design reset to Sridevi Signature classic Kanchipuram styling.');
    goToStep(1);
  };

  const handleApplyCompatiblePairing = () => {
    setConfig((prev) => ({ ...prev, ...compatibility.recommendedPatch }));
    setSnapshotStatus('Updated to a tailor-recommended compatible pairing for your selected fabric.');
  };

  const currentStepMeta = STEPS[step - 1];
  const backMeta =
    BACK_DESIGN_CATALOG.find((item) => item.id === config.backDesign) ??
    BACK_DESIGN_CATALOG[0];
  const frontMeta =
    FRONT_DESIGN_CATALOG.find((item) => item.id === config.frontDesign) ??
    FRONT_DESIGN_CATALOG[0];
  const sleeveMeta =
    SLEEVE_DESIGN_CATALOG.find((item) => item.id === config.sleeveDesign) ??
    SLEEVE_DESIGN_CATALOG[0];
  const fabricMeta =
    FABRIC_CATALOG.find((item) => item.id === config.fabric) ?? FABRIC_CATALOG[0];
  const borderMeta =
    BORDER_FINISH_OPTIONS.find((item) => item.id === config.border) ??
    BORDER_FINISH_OPTIONS[0];
  const sleeveBorderMeta =
    SLEEVE_BORDER_PATTERNS.find((item) => item.id === config.sleeveBorderPattern) ??
    SLEEVE_BORDER_PATTERNS[0];

  const zariPreviewHex =
    config.border === 'silver'
      ? '#CFD5DD'
      : config.border === 'none'
        ? config.colorHex
        : '#DFB962';

  const activeDetailsList = [
    config.embroidery ? 'Embroidery' : null,
    config.maggamWork ? 'Maggam Work' : null,
    config.zariWork ? 'Zari Work' : null,
    config.beads ? 'Beads' : null,
    config.tassels ? 'Tassels' : null,
    config.dori ? 'Back Dori' : null,
  ].filter(Boolean) as string[];

  const designSummaryText = `${frontMeta.name} front, ${backMeta.name}, ${sleeveMeta.name}, ${fabricMeta.name} (${config.colorName})`;

  const focusCamera = (preset: CameraPreset) => {
    setAutoRotate(false);
    sceneRef.current?.setCameraPreset(preset);
  };

  const goToStep = (next: DesignerStep) => {
    setStep(next);
    if (next === 1) focusCamera('back');
    else if (next === 2) focusCamera('front');
    else if (next === 3) focusCamera('right');
    else if (next === 6) {
      setAutoRotate(false);
      sceneRef.current?.setCameraPreset('reset');
    }
  };

  const buildWhatsAppDesignMessage = (): string => {
    return [
      'Hello Sridevi Garu, I created a blouse design in Sridevi Classy & Stylish Boutique – 3D Blouse Designer.',
      '',
      `Customer Name: ${customerName.trim() || '(To share on chat)'}`,
      `Selected Back Design: ${backMeta.name}`,
      `Selected Front Design: ${frontMeta.name}`,
      `Selected Sleeve Design: ${sleeveMeta.name}`,
      `Fabric Type: ${fabricMeta.name}`,
      `Fabric Colour: ${config.colorName} (${config.colorHex})`,
      `Border: ${borderMeta.label} (${sleeveBorderMeta.label})`,
      `Embroidery & Details: ${
        activeDetailsList.length > 0 ? activeDetailsList.join(', ') : 'None selected'
      }`,
      `Additional Requirements: ${extraNotes.trim() || 'Will discuss during measurement call.'}`,
      '',
      'Please share stitching availability and let me know when I can visit or call.',
    ].join('\n');
  };

  const handleDownloadPreview = () => {
    const dataUrl = sceneRef.current?.captureSnapshot();
    if (!dataUrl) {
      setSnapshotStatus('Unable to capture the 3D preview right now.');
      return;
    }
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `sridevi-blouse-${config.colorName.toLowerCase().replace(/\s+/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSnapshotStatus(
      'Preview PNG downloaded. You can attach it manually inside your WhatsApp chat.'
    );
  };

  const handleNativeShare = async () => {
    const dataUrl = sceneRef.current?.captureSnapshot();
    const summaryText = buildWhatsAppDesignMessage();

    if (!dataUrl || typeof navigator.share !== 'function') {
      handleDownloadPreview();
      return;
    }

    try {
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const file = new File([blob], 'sridevi-3d-blouse-design.png', {
        type: 'image/png',
      });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Sridevi Classy & Stylish Boutique – 3D Blouse Design',
          text: summaryText,
          files: [file],
        });
        setSnapshotStatus('Preview shared successfully.');
        return;
      }
    } catch {
      // User cancelled or share failed silently; fallback cleanly to download message
    }
    handleDownloadPreview();
  };

  const isSummaryStep = step === 6;

  return (
    <section
      id="design-blouse"
      className="bg-[#FFF5F8] py-16 md:py-24 border-t border-[#E8C6D3]/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-[13px] tracking-[0.06em] text-[#8B652B] font-medium mb-2.5">
              Sridevi Classy & Stylish Boutique <span aria-hidden="true" className="mx-1.5">·</span> Interactive 3D Atelier
            </p>
            <h2 className="font-display text-4xl md:text-[3rem] leading-[1.08] font-semibold text-[#C94F7C] text-balance">
              3D Blouse Designer
            </h2>
            <p className="text-sm sm:text-base text-[#633A4C] leading-relaxed mt-3">
              Customize your blouse step by step — back neck, front cut, sleeves, authentic
              Indian fabrics, colours, and borders — and inspect the complete garment in 360°.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={handleResetDesign}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/30 hover:bg-[#FCE8EF] rounded-xl transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Design
            </button>
            <p className="text-xs text-[#7D5366] whitespace-nowrap tabular-nums">
              Step {step} of {STEPS.length}
            </p>
          </div>
        </div>

        {loadedPresetTitle && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#FCE8EF] border border-[#E8A0B5] rounded-xl text-xs text-[#C94F7C]">
            <span>
              Loaded trending style: <strong className="font-semibold">{loadedPresetTitle}</strong> — rotate in 360° or customize any option below.
            </span>
            <button
              type="button"
              onClick={() => setLoadedPresetTitle(null)}
              className="underline underline-offset-2 text-[#7D5366] hover:text-[#C94F7C]"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Design Compatibility Advisory */}
        {!compatibility.isCompatible && (
          <div
            role="status"
            className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-[#FFF8EB] border border-[#D4B06A] rounded-xl text-xs text-[#4F3711]"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#A27423] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#5B3E10]">Tailoring Compatibility Note</p>
                <ul className="mt-0.5 space-y-0.5 list-disc list-inside">
                  {compatibility.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              type="button"
              onClick={handleApplyCompatiblePairing}
              className="shrink-0 px-3.5 py-2 text-xs font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors whitespace-nowrap"
            >
              Apply Compatible Pairing
            </button>
          </div>
        )}

        {/* Step-by-Step Progress Indicator */}
        <nav
          aria-label="Blouse customization steps"
          className="mb-8 overflow-x-auto pb-1"
        >
          <ol className="flex items-center gap-2 min-w-max">
            {STEPS.map((s) => {
              const isActive = step === s.id;
              const isCompleted = step > s.id;
              return (
                <li key={s.id} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => goToStep(s.id)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                      isActive
                        ? 'bg-[#B53F6A] text-white border-[#B53F6A]'
                        : isCompleted
                          ? 'bg-[#FCE8EF] text-[#C94F7C] border-[#E8A0B5]'
                          : 'bg-[#FFFFFF] text-[#7D5366] border-[#E8C6D3] hover:border-[#D8B477] hover:text-[#C94F7C]'
                    }`}
                  >
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-semibold tabular-nums border border-current/35">
                      {isCompleted ? <Check className="w-3 h-3" /> : s.id}
                    </span>
                    {s.short}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 3D Blouse Viewport (right on desktop for steps 1-5, prominent on step 6) */}
          <div
            className={`${
              isSummaryStep ? 'lg:col-span-6' : 'lg:col-span-5 lg:order-2 lg:sticky lg:top-24'
            } flex flex-col`}
          >
            <BlouseScene3D
              ref={sceneRef}
              config={config}
              autoRotate={autoRotate}
              onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D5366]">
              <span>Drag to rotate 360° · Scroll or pinch to zoom</span>
              <span className="text-[#8B652B] font-medium">
                {fabricMeta.name} · {config.colorName}
              </span>
            </div>

            <p className="mt-2 text-[11px] text-[#7D5366] leading-relaxed">
              Interactive procedural 3D preview for visual planning (not a physics-based
              cloth simulation). Final neckline depth, fit, and handwork are confirmed
              directly with Sridevi.
            </p>
          </div>

          {/* Step Controls / Summary Column */}
          <div
            className={`${
              isSummaryStep ? 'lg:col-span-6' : 'lg:col-span-7 lg:order-1'
            } bg-[#FFFFFF] border border-[#E8C6D3] rounded-xl p-5 sm:p-7`}
          >
            <div className="mb-6 pb-4 border-b border-dashed border-[#D8B477]/45">
              <p className="text-xs tracking-[0.06em] text-[#8B652B] font-medium tabular-nums">
                Step {currentStepMeta.id} of {STEPS.length}
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#C94F7C] mt-1 leading-tight">
                {currentStepMeta.title}
              </h3>
              <p className="text-sm text-[#633A4C] mt-1.5 leading-relaxed">
                {currentStepMeta.subtitle}
              </p>
            </div>

            {/* STEP 1: BACK DESIGNS */}
            {step === 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 animate-soft-fade">
                {BACK_DESIGN_CATALOG.map((item) => {
                  const selected = config.backDesign === item.id;
                  const compat = getOptionCompatibilityStatus(config.fabric, 'back', item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setConfig((prev) => ({ ...prev, backDesign: item.id }));
                        focusCamera('back');
                      }}
                      aria-pressed={selected}
                      className={`relative text-left p-3 rounded-xl border transition-[border-color,background-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                        selected
                          ? 'bg-[#FFF5F8] border-[#B53F6A] shadow-[0_10px_22px_-14px_rgba(91,24,41,0.35)] -translate-y-0.5'
                          : compat === 'caution'
                            ? 'bg-[#FFFBF2] border-[#DEC48C] hover:border-[#A27423]'
                            : 'bg-[#FFF5F8]/60 border-[#E8C6D3] hover:border-[#D8B477]'
                      }`}
                    >
                      {selected && (
                        <span
                          className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#B53F6A] text-white inline-flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                      <BackBlouseCardPreview
                        id={item.id}
                        colorHex={config.colorHex}
                        zariHex={zariPreviewHex}
                      />
                      <p className="font-display text-base font-semibold text-[#C94F7C] mt-2 leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#7D5366] mt-0.5 leading-snug">
                        {item.subtitle}
                      </p>
                      {compat === 'caution' && (
                        <p className="text-[10px] font-medium text-[#8C6118] mt-1">
                          Caution with {fabricMeta.name}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 2: FRONT DESIGNS */}
            {step === 2 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 animate-soft-fade">
                {FRONT_DESIGN_CATALOG.map((item) => {
                  const selected = config.frontDesign === item.id;
                  const compat = getOptionCompatibilityStatus(config.fabric, 'front', item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setConfig((prev) => ({ ...prev, frontDesign: item.id }));
                        focusCamera('front');
                      }}
                      aria-pressed={selected}
                      className={`relative text-left p-3 rounded-xl border transition-[border-color,background-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                        selected
                          ? 'bg-[#FFF5F8] border-[#B53F6A] shadow-[0_10px_22px_-14px_rgba(91,24,41,0.35)] -translate-y-0.5'
                          : compat === 'caution'
                            ? 'bg-[#FFFBF2] border-[#DEC48C] hover:border-[#A27423]'
                            : 'bg-[#FFF5F8]/60 border-[#E8C6D3] hover:border-[#D8B477]'
                      }`}
                    >
                      {selected && (
                        <span
                          className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#B53F6A] text-white inline-flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                      <FrontBlouseCardPreview
                        id={item.id}
                        colorHex={config.colorHex}
                        zariHex={zariPreviewHex}
                      />
                      <p className="font-display text-base font-semibold text-[#C94F7C] mt-2 leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#7D5366] mt-0.5 leading-snug">
                        {item.subtitle}
                      </p>
                      {compat === 'caution' && (
                        <p className="text-[10px] font-medium text-[#8C6118] mt-1">
                          Caution with {fabricMeta.name}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 3: SLEEVE DESIGNS */}
            {step === 3 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 animate-soft-fade">
                {SLEEVE_DESIGN_CATALOG.map((item) => {
                  const selected = config.sleeveDesign === item.id;
                  const compat = getOptionCompatibilityStatus(config.fabric, 'sleeve', item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setConfig((prev) => ({ ...prev, sleeveDesign: item.id }));
                        focusCamera('right');
                      }}
                      aria-pressed={selected}
                      className={`relative text-left p-3 rounded-xl border transition-[border-color,background-color,box-shadow,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                        selected
                          ? 'bg-[#FFF5F8] border-[#B53F6A] shadow-[0_10px_22px_-14px_rgba(91,24,41,0.35)] -translate-y-0.5'
                          : compat === 'caution'
                            ? 'bg-[#FFFBF2] border-[#DEC48C] hover:border-[#A27423]'
                            : 'bg-[#FFF5F8]/60 border-[#E8C6D3] hover:border-[#D8B477]'
                      }`}
                    >
                      {selected && (
                        <span
                          className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#B53F6A] text-white inline-flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                      <SleeveCardPreview
                        id={item.id}
                        colorHex={config.colorHex}
                        zariHex={zariPreviewHex}
                      />
                      <p className="font-display text-base font-semibold text-[#C94F7C] mt-2 leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#7D5366] mt-0.5 leading-snug">
                        {item.subtitle}
                      </p>
                      {compat === 'caution' && (
                        <p className="text-[10px] font-medium text-[#8C6118] mt-1">
                          Caution with {fabricMeta.name}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 4: FABRIC & COLOUR */}
            {step === 4 && (
              <div className="space-y-7 animate-soft-fade">
                <div>
                  <p className="text-xs font-semibold text-[#C94F7C] tracking-[0.04em] mb-3">
                    Fabric Material
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {FABRIC_CATALOG.map((fab) => {
                      const selected = config.fabric === fab.id;
                      return (
                        <button
                          key={fab.id}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({ ...prev, fabric: fab.id }))
                          }
                          aria-pressed={selected}
                          className={`text-left p-4 rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] ${
                            selected
                              ? 'bg-[#FFF5F8] border-[#B53F6A]'
                              : 'bg-[#FFF5F8]/60 border-[#E8C6D3] hover:border-[#D8B477]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-lg font-semibold text-[#C94F7C] leading-snug">
                                {fab.name}
                              </p>
                              <p className="text-[11px] text-[#8B652B] font-medium mt-0.5">
                                {fab.finish}
                              </p>
                            </div>
                            {selected && (
                              <span
                                className="w-5 h-5 rounded-full bg-[#B53F6A] text-white inline-flex items-center justify-center shrink-0 mt-0.5"
                                aria-hidden="true"
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#7D5366] mt-2 leading-relaxed">
                            {fab.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-[#C94F7C] tracking-[0.04em]">
                      Fabric Colour
                    </p>
                    <p className="text-xs text-[#7D5366]">
                      Selected: <span className="font-medium text-[#4A2334]">{config.colorName}</span>
                    </p>
                  </div>
                  <div className="grid grid-cols-7 sm:grid-cols-7 gap-2.5">
                    {FABRIC_COLORS.map((swatch) => {
                      const selected = config.colorHex === swatch.hex;
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({
                              ...prev,
                              colorHex: swatch.hex,
                              colorName: swatch.name,
                            }))
                          }
                          aria-label={`${swatch.name} colour`}
                          aria-pressed={selected}
                          title={swatch.name}
                          className={`relative aspect-square rounded-full border-2 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C94F7C] focus-visible:ring-offset-2 ${
                            selected
                              ? 'border-[#B53F6A] scale-110 ring-2 ring-[#D8B477]/70 ring-offset-1'
                              : 'border-[#E8C6D3] hover:scale-105'
                          }`}
                          style={{
                            background: `radial-gradient(circle at 32% 30%, ${swatch.sheenHex}, ${swatch.hex} 72%)`,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: OPTIONAL DESIGN DETAILS */}
            {step === 5 && (
              <div className="space-y-6 animate-soft-fade">
                <div>
                  <p className="text-xs font-semibold text-[#C94F7C] tracking-[0.04em] mb-3">
                    Neckline, Hem &amp; Sleeve Border Finish
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {BORDER_FINISH_OPTIONS.map((opt) => {
                      const selected = config.border === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({ ...prev, border: opt.id }))
                          }
                          aria-pressed={selected}
                          className={`flex flex-col items-center gap-2 p-3 text-center rounded-xl border transition-colors ${
                            selected
                              ? 'bg-[#FFF5F8] border-[#B53F6A] text-[#C94F7C]'
                              : 'bg-[#FFF5F8]/60 border-[#E8C6D3] text-[#633A4C] hover:border-[#D8B477]'
                          }`}
                        >
                          <span
                            className="w-8 h-3 rounded-xl border border-[#D9CBBA]"
                            style={{
                              backgroundColor:
                                opt.swatch === 'transparent' ? '#FFF5F8' : opt.swatch,
                            }}
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium leading-tight">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#C94F7C] tracking-[0.04em] mb-3">
                    Sleeve Border Pattern
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {SLEEVE_BORDER_PATTERNS.map((pat) => {
                      const selected = config.sleeveBorderPattern === pat.id;
                      return (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => {
                            setConfig((prev) => ({
                              ...prev,
                              sleeveBorderPattern: pat.id,
                            }));
                            focusCamera('right');
                          }}
                          aria-pressed={selected}
                          className={`px-3 py-2.5 text-xs font-medium rounded-xl border transition-colors ${
                            selected
                              ? 'bg-[#B53F6A] text-white border-[#B53F6A]'
                              : 'bg-[#FFF5F8] text-[#633A4C] border-[#E8C6D3] hover:border-[#D8B477]'
                          }`}
                        >
                          {pat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#C94F7C] tracking-[0.04em] mb-3">
                    Handwork &amp; Finishing Accents
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {(
                      [
                        { key: 'embroidery', label: 'Embroidery', note: 'Floral back & trim' },
                        { key: 'maggamWork', label: 'Maggam Work', note: 'Cuff & neck richness' },
                        { key: 'zariWork', label: 'Zari Work', note: 'Gold/silver piping' },
                        { key: 'beads', label: 'Beads', note: 'Pearl/gold edge dots' },
                        { key: 'tassels', label: 'Tassels', note: 'Latkan bell drops' },
                        { key: 'dori', label: 'Back Dori', note: 'Braided back tie cord' },
                      ] as {
                        key:
                          | 'embroidery'
                          | 'maggamWork'
                          | 'zariWork'
                          | 'beads'
                          | 'tassels'
                          | 'dori';
                        label: string;
                        note: string;
                      }[]
                    ).map((toggle) => {
                      const active = config[toggle.key];
                      return (
                        <button
                          key={toggle.key}
                          type="button"
                          onClick={() => {
                            setConfig((prev) => ({
                              ...prev,
                              [toggle.key]: !prev[toggle.key],
                            }));
                            if (toggle.key === 'dori' || toggle.key === 'tassels') {
                              focusCamera('back');
                            }
                          }}
                          aria-pressed={active}
                          className={`text-left p-3.5 rounded-xl border transition-colors ${
                            active
                              ? 'bg-[#FCE8EF] border-[#B53F6A]'
                              : 'bg-[#FFF5F8]/60 border-[#E8C6D3] hover:border-[#D8B477]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[#C94F7C]">
                              {toggle.label}
                            </span>
                            <span
                              className={`w-4 h-4 rounded-xl border inline-flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-[#C94F7C] border-[#B53F6A] text-[#FFF5F8]'
                                  : 'border-[#D8B477]'
                              }`}
                              aria-hidden="true"
                            >
                              {active && <Check className="w-3 h-3" />}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#7D5366] mt-1">{toggle.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: FINAL SUMMARY & WHATSAPP */}
            {step === 6 && (
              <div className="space-y-6 animate-soft-fade">
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm bg-[#FFF5F8] p-4 rounded-xl border border-[#E8C6D3]">
                  <div>
                    <dt className="text-xs text-[#8B652B]">Back Design</dt>
                    <dd className="font-medium text-[#4A2334]">{backMeta.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8B652B]">Front Design</dt>
                    <dd className="font-medium text-[#4A2334]">{frontMeta.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8B652B]">Sleeve Design</dt>
                    <dd className="font-medium text-[#4A2334]">{sleeveMeta.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8B652B]">Fabric Type</dt>
                    <dd className="font-medium text-[#4A2334]">{fabricMeta.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8B652B]">Fabric Colour</dt>
                    <dd className="font-medium text-[#4A2334] inline-flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#D8B477]/60 inline-block"
                        style={{ backgroundColor: config.colorHex }}
                        aria-hidden="true"
                      />
                      {config.colorName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8B652B]">Border</dt>
                    <dd className="font-medium text-[#4A2334]">
                      {borderMeta.label} · {sleeveBorderMeta.label}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#8B652B]">Embroidery &amp; Details</dt>
                    <dd className="font-medium text-[#4A2334]">
                      {activeDetailsList.length > 0
                        ? activeDetailsList.join(' · ')
                        : 'No extra accents selected'}
                    </dd>
                  </div>
                </dl>

                {/* Quick 3D Camera Buttons */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => focusCamera('front')}
                    className="px-3.5 py-2 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/30 hover:bg-[#FCE8EF] rounded-xl transition-colors"
                  >
                    View Front
                  </button>
                  <button
                    type="button"
                    onClick={() => focusCamera('back')}
                    className="px-3.5 py-2 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/30 hover:bg-[#FCE8EF] rounded-xl transition-colors"
                  >
                    View Back
                  </button>
                  <button
                    type="button"
                    onClick={() => focusCamera('right')}
                    className="px-3.5 py-2 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/30 hover:bg-[#FCE8EF] rounded-xl transition-colors"
                  >
                    Side View
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoRotate((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-xl border transition-colors ${
                      autoRotate
                        ? 'bg-[#B53F6A] text-white border-[#B53F6A]'
                        : 'text-[#C94F7C] border-[#B53F6A]/30 hover:bg-[#FCE8EF]'
                    }`}
                  >
                    <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                    {autoRotate ? 'Stop Rotation' : 'Rotate 3D'}
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#633A4C] border border-[#D9CBBA] hover:border-[#B53F6A] rounded-xl transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    Edit Design
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDesign}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/30 hover:bg-[#FCE8EF] rounded-xl transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset Design
                  </button>
                </div>

                {/* Optional Customer Details for WhatsApp Message */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="designer-customer-name"
                      className="block text-xs font-medium text-[#4A2334] mb-1"
                    >
                      Customer Name
                    </label>
                    <input
                      id="designer-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="designer-extra-notes"
                      className="block text-xs font-medium text-[#4A2334] mb-1"
                    >
                      Additional Requirements
                    </label>
                    <input
                      id="designer-extra-notes"
                      type="text"
                      value={extraNotes}
                      onChange={(e) => setExtraNotes(e.target.value)}
                      placeholder="Lining, padding, sleeve length notes"
                      className="w-full px-3 py-2 text-sm bg-[#FFF5F8] border border-[#D9CBBA] rounded-xl focus:outline-none focus:border-[#B53F6A]"
                    />
                  </div>
                </div>

                {/* Final Actions */}
                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(buildWhatsAppDesignMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Send Design to WhatsApp
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadPreview}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:bg-[#FCE8EF] rounded-xl transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Download Preview PNG
                    </button>
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#C94F7C] border border-[#B53F6A]/35 hover:bg-[#FCE8EF] rounded-xl transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Share Image &amp; Summary
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onUseDesignInEnquiry(designSummaryText)}
                    className="w-full text-xs font-medium text-[#7D5366] hover:text-[#C94F7C] underline underline-offset-4 py-1.5"
                  >
                    Also copy this design into the Stitching Enquiry form below
                  </button>
                </div>

                {snapshotStatus && (
                  <p role="status" className="text-xs text-[#C94F7C] bg-[#FCE8EF] border border-[#E8A0B5] rounded-xl p-3">
                    {snapshotStatus}
                  </p>
                )}

                <p className="text-[11px] text-[#7D5366] leading-relaxed">
                  Note: WhatsApp links pre-fill your text summary only and cannot attach
                  images automatically. Please download the preview PNG above and attach it
                  inside your WhatsApp chat if you would like Sridevi to see the visual.
                </p>
              </div>
            )}

            {/* Back / Next Step Navigation Footer */}
            <div className="mt-7 pt-5 border-t border-dashed border-[#D8B477]/45 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToStep(Math.max(1, step - 1) as DesignerStep)}
                disabled={step === 1}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#C94F7C] border border-[#B53F6A]/30 hover:bg-[#FCE8EF] rounded-xl transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back
              </button>

              {step < 6 ? (
                <button
                  type="button"
                  onClick={() => goToStep(Math.min(6, step + 1) as DesignerStep)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#B53F6A] text-white hover:bg-[#9D325A] rounded-xl transition-colors"
                >
                  {step === 5 ? 'View Final 3D Blouse' : 'Next'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToStep(1)}
                  className="text-xs font-medium text-[#7D5366] hover:text-[#C94F7C] underline underline-offset-4"
                >
                  Start a new design
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
