export type Language = 'en' | 'te';

export interface SiteTranslations {
  skipToMain: string;
  pageTitle: string;
  brandHomeAria: string;
  imageUnavailable: string;
  nav: {
    about: string;
    services: string;
    designer: string;
    trending: string;
    gallery: string;
    contact: string;
    whatsappEnquiry: string;
    callPrefix: string;
    openMenuAria: string;
    closeMenuAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    switchLangAria: string;
  };
  whatsapp: {
    defaultMessage: string;
    floatingLabel: string;
    floatingAria: string;
  };
  hero: {
    locationLine: string;
    tagline: string;
    subhead: string;
    introPrefix: string;
    introMid: string;
    introSuffix: string;
    ctaDesign3D: string;
    ctaTrending: string;
    ownerLabel: string;
    logoAlt: string;
    logoCaption: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    p1: string;
    p2: string;
    p3: string;
    imageAlt: string;
    imageCaptionLead: string;
    imageCaptionTail: string;
    fallbackTitle: string;
    ownerRole: string;
    city: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    description: string;
    enquireCta: string;
    disclaimer: string;
  };
  trending: {
    eyebrow: string;
    heading: string;
    descriptionPrefix: string;
    descriptionButtonRef: string;
    descriptionSuffix: string;
    viewAllCount: string;
    viewAll: string;
    filterAria: string;
    compatiblePrefix: string;
    selectCta: string;
    disclaimer: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    descriptionPrefix: string;
    descriptionHighlight: string;
    descriptionSuffix: string;
    filterAria: string;
    localPreviewBadge: string;
    styleRefBadge: string;
    clickToView: string;
    localPreviewAltPrefix: string;
    closeModalAria: string;
    prevAria: string;
    nextAria: string;
    localPreviewNote: string;
    useInEnquiry: string;
    enquireStyle: string;
    previewOwnPhoto: string;
    reset: string;
    whatsappMessage: (title: string, categoryLabel: string) => string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  measurements: {
    eyebrow: string;
    heading: string;
    description: string;
    unitsAria: string;
    inchesBtn: string;
    cmBtn: string;
    unitWordIn: string;
    unitWordCm: string;
    garmentTabAria: string;
    modeTabAria: string;
    tabBlouse: string;
    tabDress: string;
    tabFrock: string;
    displayBlouse: string;
    displayDress: string;
    displayFrock: string;
    modeStandard: string;
    modeCustom: string;
    howToMeasurePrefix: string;
    valuesShownPrefix: string;
    standardNote: string;
    enterCustomBtn: string;
    customHeading: (garment: string) => string;
    customIntroPrefix: string;
    customIntroSuffix: string;
    clearBtn: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    measuredFromLabel: string;
    sourceBody: string;
    sourceGarment: string;
    fitPreferenceLabel: string;
    fitSnug: string;
    fitComfortable: string;
    fitSlightlyLoose: string;
    enterCmPlaceholder: string;
    extraNotesLabel: string;
    extraNotesPlaceholder: string;
    errorAtLeastOne: string;
    submitBtn: string;
    privacyNote: string;
    preparedStatus: string;
    openWhatsApp: string;
    tip1Title: string;
    tip1Body: string;
    tip2Title: string;
    tip2Body: string;
    tip3Title: string;
    tip3Body: string;
    diagramAltBlouse: string;
    diagramAltDress: string;
    diagramAltFrock: string;
    whatsappMessage: (params: {
      customerName: string;
      garment: string;
      unitLabel: string;
      source: string;
      fit: string;
      items: { label: string; value: string }[];
      notes: string;
    }) => string;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    ownerLabel: string;
    phoneLabel: string;
    addressLabel: string;
    enquireWhatsApp: string;
    callPrefix: string;
    viewOnMaps: string;
    formTitle: string;
    formSubtitle: string;
    addedFromSelection: string;
    nameLabel: string;
    namePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    garmentTypeLabel: string;
    garmentBlouse: string;
    garmentDress: string;
    garmentFrock: string;
    preferredDateLabel: string;
    preferredDateHint: string;
    selectedDesignLabel: string;
    selectedDesignPlaceholder: string;
    preferredContactLabel: string;
    methodWhatsApp: string;
    methodPhone: string;
    requirementsLabel: string;
    requirementsPlaceholder: string;
    previewToggleShow: string;
    previewToggleHide: string;
    submitBtn: string;
    formDisclaimer: string;
    readyTitle: string;
    readySubtitle: string;
    openWhatsApp: string;
    errName: string;
    errMobile: string;
    errRequirements: string;
    addressLines: string[];
    whatsappMessage: (params: {
      name: string;
      mobile: string;
      garment: string;
      selectedDesign: string;
      preferredDate: string;
      preferredContact: string;
      requirements: string;
    }) => string;
  };
  designer: {
    eyebrow: string;
    heading: string;
    description: string;
    resetDesign: string;
    stepOf: (current: number, total: number) => string;
    loadedPresetPrefix: string;
    loadedPresetSuffix: string;
    dismiss: string;
    compatibilityTitle: string;
    applyPairing: string;
    stepsNavAria: string;
    dragHint: string;
    previewDisclaimer: string;
    cautionWithPrefix: string;
    fabricMaterialHeading: string;
    fabricColourHeading: string;
    selectedPrefix: string;
    colourAriaSuffix: string;
    borderFinishHeading: string;
    sleeveBorderHeading: string;
    handworkHeading: string;
    handworkToggles: {
      key: 'embroidery' | 'maggamWork' | 'zariWork' | 'beads' | 'tassels' | 'dori';
      label: string;
      note: string;
    }[];
    summaryBack: string;
    summaryFront: string;
    summarySleeve: string;
    summaryFabric: string;
    summaryColour: string;
    summaryBorder: string;
    summaryDetails: string;
    noExtraAccents: string;
    viewFront: string;
    viewBack: string;
    sideView: string;
    rotate3D: string;
    stopRotation: string;
    editDesign: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    extraNotesLabel: string;
    extraNotesPlaceholder: string;
    sendWhatsApp: string;
    downloadPng: string;
    shareImage: string;
    copyToEnquiry: string;
    whatsappAttachmentNote: string;
    backBtn: string;
    nextBtn: string;
    viewFinalBtn: string;
    startNewDesign: string;
    statusReset: string;
    statusPaired: string;
    statusCaptureFail: string;
    statusPngDownloaded: string;
    statusShared: string;
    shareTitle: string;
    steps: { id: 1 | 2 | 3 | 4 | 5 | 6; short: string; title: string; subtitle: string }[];
    whatsappMessage: (params: {
      customerName: string;
      back: string;
      front: string;
      sleeve: string;
      fabric: string;
      colorName: string;
      colorHex: string;
      border: string;
      sleeveBorder: string;
      details: string[];
      extraNotes: string;
    }) => string;
  };
  scene3d: {
    unavailableTitle: string;
    unavailableDesc: (fabric: string, colour: string) => string;
    front: string;
    back: string;
    left: string;
    right: string;
    zoomIn: string;
    zoomOut: string;
    autoRotate: string;
    stopRotate: string;
    resetCamera: string;
    resetViewTitle: string;
  };
  footer: {
    tagline: string;
    ownerPrefix: string;
    description: string;
    quickLinksHeading: string;
    linkAbout: string;
    linkServices: string;
    linkDesigner: string;
    linkTrending: string;
    linkGallery: string;
    linkHowItWorks: string;
    linkMeasurements: string;
    linkContact: string;
    visitContactHeading: string;
    copyrightSuffix: string;
    exclusivelyLine: string;
  };
  infomits: {
    creditLabel: string;
    tagline: string;
    buildLink: string;
    leadHeading: string;
    leadDescription: string;
    contactButton: string;
    mailSubject: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    skipToMain: 'Skip to main content',
    pageTitle: 'Sridevi Classy & Stylish Boutique – Tailoring with Elegance',
    brandHomeAria: 'Sridevi Classy & Stylish Boutique Home',
    imageUnavailable: 'Image preview unavailable',
    nav: {
      about: 'About',
      services: 'Services',
      designer: 'Designer',
      trending: 'Trending',
      gallery: 'Gallery',
      contact: 'Contact',
      whatsappEnquiry: 'WhatsApp Enquiry',
      callPrefix: 'Call',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      switchLangAria: 'Switch language between English and Telugu',
    },
    whatsapp: {
      defaultMessage:
        'Hello Sridevi Garu, I am interested in your tailoring services. I would like to enquire about blouse/dress/frock stitching. Please share the details.',
      floatingLabel: 'WhatsApp',
      floatingAria: 'Chat with Sridevi on WhatsApp',
    },
    hero: {
      locationLine: 'Thummapala, Anakapalli',
      tagline: 'Tailoring with Elegance',
      subhead: 'Bespoke Ladies’ & Girls’ Tailoring Crafted with Care.',
      introPrefix: 'Welcome to',
      introMid: '— personally run by',
      introSuffix:
        ', offering thoughtful, custom-fitted stitching exclusively for ladies’ blouses, dresses, and girls’ frocks.',
      ctaDesign3D: 'Design Blouse in 3D',
      ctaTrending: 'Trending 2026 Designs',
      ownerLabel: 'Owner:',
      logoAlt: 'Sridevi Classy & Stylish Boutique – Tailoring with Elegance',
      logoCaption: 'Bespoke custom tailoring for ladies’ blouses, dresses & girls’ frocks',
    },
    about: {
      eyebrow: 'About the Studio',
      heading: 'Meet Sridevi',
      p1: 'At Sridevi Classy & Stylish Boutique in Thummapala, Anakapalli, every garment receives personal attention from the very first measurement to the final pressed seam.',
      p2: 'Sridevi specializes exclusively in ladies’ and girls’ tailoring — regular and designer saree blouses, custom-fit traditional dresses, and thoughtfully styled frocks for girls. Each piece is cut and stitched with patience so that the neckline sits comfortably, the fit feels natural, and every stitch looks neat.',
      p3: 'Whether you are bringing silk for a festive blouse or fabric for a simple everyday dress, you can discuss your ideas directly with Sridevi and get tailoring shaped to your preference.',
      imageAlt:
        'Careful hand pinning and measuring blush ivory silk fabric on a wooden tailoring table',
      imageCaptionLead: 'Illustrative studio image',
      imageCaptionTail: 'Hand-measuring and pinning silk fabric',
      fallbackTitle: 'Tailoring Craft Reference',
      ownerRole: 'Owner & Ladies Tailor',
      city: 'Anakapalli',
    },
    services: {
      eyebrow: 'Our Services',
      heading: 'Tailored Exclusively for Ladies & Girls',
      description:
        'We focus solely on women’s and girls’ stitching — carefully cut, neatly finished, and customised to your measurements. Men’s tailoring is not offered.',
      enquireCta: 'Enquire on WhatsApp',
      disclaimer:
        'Note: Service photographs shown above are illustrative style references. Actual garment photographs can be updated anytime by Sridevi.',
    },
    trending: {
      eyebrow: 'Curated Style Reference · 8 Collections',
      heading: 'Trending Blouse Designs – 2026',
      descriptionPrefix:
        'Browse 16 distinct blouse silhouettes across bridal pattu, geometric cut-outs, maggam work, puff & bishop sleeves, and corsets. Click',
      descriptionButtonRef: 'Select This Design',
      descriptionSuffix: 'to load any style directly into the 3D Blouse Designer above.',
      viewAllCount: 'View All Designs (16)',
      viewAll: 'View All Designs',
      filterAria: 'Filter trending blouse designs by collection',
      compatiblePrefix: 'Compatible:',
      selectCta: 'Select This Design',
      disclaimer:
        'Style reference gallery — images illustrate trending blouse patterns until actual customer garments are photographed and uploaded. Selecting any design loads its matching necklines, sleeves, fabric, and colour into the interactive 3D preview.',
    },
    gallery: {
      eyebrow: 'Design Inspiration',
      heading: 'Style Inspiration Gallery',
      descriptionPrefix:
        'Filter sample patterns for blouses, ladies’ dresses, frocks, and sleeve details. These are',
      descriptionHighlight: 'illustrative style inspiration images',
      descriptionSuffix: '— not completed customer orders.',
      filterAria: 'Filter design categories',
      localPreviewBadge: 'Local Preview',
      styleRefBadge: 'Style Reference',
      clickToView: 'Click to view details & enquire',
      localPreviewAltPrefix: 'Local preview photo for',
      closeModalAria: 'Close design viewer',
      prevAria: 'Previous design',
      nextAria: 'Next design',
      localPreviewNote:
        'Showing a temporary local photo preview. Refreshing the page restores the default reference image.',
      useInEnquiry: 'Use in Stitching Enquiry',
      enquireStyle: 'Enquire About This Style',
      previewOwnPhoto: 'Preview own photo here',
      reset: 'Reset',
      whatsappMessage: (title, categoryLabel) =>
        `Hello Sridevi Garu, I am interested in a style similar to "${title}" (${categoryLabel}). Please share stitching details.`,
    },
    howItWorks: {
      eyebrow: 'How It Works',
      heading: 'Simple Steps to Your Custom Fit',
      description:
        'Ordering custom stitching is personal and straightforward — every detail is confirmed directly with Sridevi before work begins.',
    },
    measurements: {
      eyebrow: 'Fit & Sizing Reference',
      heading: 'Standard & Custom Measurement Guide',
      description:
        'Check general reference sizes or submit your exact blouse, dress, or girls’ frock measurements directly to Sridevi on WhatsApp.',
      unitsAria: 'Measurement units',
      inchesBtn: 'Inches (in)',
      cmBtn: 'Centimetres (cm)',
      unitWordIn: 'inches',
      unitWordCm: 'centimetres',
      garmentTabAria: 'Select garment type',
      modeTabAria: 'Measurement view mode',
      tabBlouse: 'Blouse',
      tabDress: "Ladies' Dress",
      tabFrock: "Girls' Frock",
      displayBlouse: 'Ladies Blouse',
      displayDress: "Ladies' Dress",
      displayFrock: "Girls' Frock",
      modeStandard: 'Standard Size Chart',
      modeCustom: 'Custom Measurement Sheet',
      howToMeasurePrefix: 'How to Measure ·',
      valuesShownPrefix: 'Values shown in',
      standardNote:
        'Note: Standard sizes are general reference ranges only and vary by brand and fabric. For the most comfortable custom fit, Sridevi recommends submitting custom measurements or sharing a well-fitting sample garment.',
      enterCustomBtn: 'Enter Custom Measurements',
      customHeading: (garment) => `Custom ${garment} Measurements`,
      customIntroPrefix: 'Enter the measurements you have in',
      customIntroSuffix: '— blank fields are fine if you want to confirm them with Sridevi.',
      clearBtn: 'Clear',
      customerNameLabel: 'Customer Name',
      customerNamePlaceholder: 'Your name',
      measuredFromLabel: 'Measured From',
      sourceBody: 'Body measurements',
      sourceGarment: 'Sample garment laid flat',
      fitPreferenceLabel: 'Fit Preference',
      fitSnug: 'Snug',
      fitComfortable: 'Comfortable',
      fitSlightlyLoose: 'Slightly Loose',
      enterCmPlaceholder: 'Enter cm',
      extraNotesLabel: 'Extra Notes',
      extraNotesPlaceholder:
        'Example: Prefer extra seam margin, padded cups, side zip, or bringing fabric tomorrow.',
      errorAtLeastOne: 'Please enter at least one measurement before sending on WhatsApp.',
      submitBtn: 'Send Measurements on WhatsApp',
      privacyNote:
        'Opens WhatsApp directly with your measurements — nothing is stored on this website.',
      preparedStatus: 'Measurement sheet prepared for WhatsApp.',
      openWhatsApp: 'Open in WhatsApp',
      tip1Title: '1. Keep Tape Level',
      tip1Body:
        'Use a soft cloth tape held flat and parallel to the floor without pulling tight.',
      tip2Title: '2. Measure Your Favourite Fit',
      tip2Body:
        'You can also lay a comfortable stitched blouse or dress flat to take widths and lengths.',
      tip3Title: '3. Unsure? Ask Sridevi',
      tip3Body:
        'Leave uncertain boxes blank or bring a sample garment during measurement discussion.',
      diagramAltBlouse:
        'Numbered blouse measuring diagram showing bust, under-bust waist, shoulder, length, sleeve length, and arm round',
      diagramAltDress:
        'Numbered ladies dress measuring diagram showing bust, waist, hip, shoulder, length, and sleeve',
      diagramAltFrock:
        'Numbered girls frock measuring diagram showing chest, waist, shoulder, bodice length, total frock length, and sleeve length',
      whatsappMessage: ({ customerName, garment, unitLabel, source, fit, items, notes }) => {
        const lines = [
          `Hello Sridevi Garu, here are my custom ${garment} measurements for Sridevi Classy & Stylish Boutique.`,
          '',
          `Customer Name: ${customerName || '(To share on chat)'}`,
          `Garment: ${garment}`,
          `Units: ${unitLabel}`,
          `Measured From: ${source}`,
          `Fit Preference: ${fit}`,
          '',
          'Measurements:',
          ...items.map((item) => `- ${item.label}: ${item.value} ${unitLabel}`),
        ];
        if (notes) {
          lines.push('', `Notes: ${notes}`);
        }
        lines.push('', 'Please confirm if any extra measurement is needed.');
        return lines.join('\n');
      },
    },
    whyChoose: {
      eyebrow: 'Our Promise',
      heading: 'Why Choose Sridevi Classy & Stylish Boutique',
      description:
        'Every garment is handled personally from measurement to finishing, giving each customer calm, reliable attention.',
    },
    contact: {
      eyebrow: 'Contact & Enquiry',
      heading: 'Visit or Message Sridevi',
      description:
        'Call directly, message on WhatsApp, or prepare your custom stitching enquiry using the form beside this section.',
      ownerLabel: 'Owner',
      phoneLabel: 'Phone / WhatsApp',
      addressLabel: 'Studio Address',
      enquireWhatsApp: 'Enquire on WhatsApp',
      callPrefix: 'Call',
      viewOnMaps: 'View Location on Google Maps',
      formTitle: 'Create Your Stitching Enquiry',
      formSubtitle:
        'Choose your garment, review the selected design, and generate a ready-to-send WhatsApp message for Sridevi.',
      addedFromSelection: 'Added from website selection:',
      nameLabel: 'Customer Name',
      namePlaceholder: 'Your full name',
      mobileLabel: 'Mobile Number',
      mobilePlaceholder: '10-digit mobile number',
      garmentTypeLabel: 'Garment Type',
      garmentBlouse: 'Blouse',
      garmentDress: "Ladies' Dress",
      garmentFrock: "Girls' Frock",
      preferredDateLabel: 'Preferred Delivery Date',
      preferredDateHint: 'Optional preference — availability is confirmed on WhatsApp.',
      selectedDesignLabel: 'Selected Design',
      selectedDesignPlaceholder: 'Pick from Design Your Blouse or Gallery, or type here',
      preferredContactLabel: 'Preferred Contact Method',
      methodWhatsApp: 'WhatsApp',
      methodPhone: 'Phone Call',
      requirementsLabel: 'Additional Requirements',
      requirementsPlaceholder:
        'Fabric type, lining preference, piping colour, sleeve notes, or any questions.',
      previewToggleShow: 'Preview generated WhatsApp message',
      previewToggleHide: 'Hide message preview',
      submitBtn: 'Generate & Open WhatsApp Enquiry',
      formDisclaimer:
        'This form opens WhatsApp directly with your details pre-filled. Enquiries are not saved to a website database or sent by email.',
      readyTitle: 'Your WhatsApp enquiry is ready.',
      readySubtitle: 'If WhatsApp did not open automatically, tap the button below.',
      openWhatsApp: 'Open in WhatsApp',
      errName: 'Please enter your name.',
      errMobile: 'Please enter a valid 10-digit mobile number.',
      errRequirements:
        'Please select a design above or share a brief note about your stitching need.',
      addressLines: [
        'Chinnababu Colony,',
        'Indira Gandhi Marg Street,',
        'Thummapala, Anakapalli,',
        'Andhra Pradesh – 531032, India.',
      ],
      whatsappMessage: ({
        name,
        mobile,
        garment,
        selectedDesign,
        preferredDate,
        preferredContact,
        requirements,
      }) => {
        const lines = [
          'Hello Sridevi Garu, I would like to enquire about custom tailoring services.',
          '',
          `Customer Name: ${name || '(Not entered yet)'}`,
          `Mobile Number: ${mobile || '(Not entered yet)'}`,
          `Garment Type: ${garment}`,
        ];
        if (selectedDesign) {
          lines.push(`Selected Design: ${selectedDesign}`);
        }
        if (preferredDate) {
          lines.push(`Preferred Delivery Date (to confirm): ${preferredDate}`);
        }
        lines.push(`Preferred Contact Method: ${preferredContact}`);
        if (requirements) {
          lines.push(`Additional Requirements: ${requirements}`);
        }
        lines.push('', 'Please let me know availability and how we can discuss measurements.');
        return lines.join('\n');
      },
    },
    designer: {
      eyebrow: 'Sridevi Classy & Stylish Boutique · Interactive 3D Atelier',
      heading: '3D Blouse Designer',
      description:
        'Customize your blouse step by step — back neck, front cut, sleeves, authentic Indian fabrics, colours, and borders — and inspect the complete garment in 360°.',
      resetDesign: 'Reset Design',
      stepOf: (current, total) => `Step ${current} of ${total}`,
      loadedPresetPrefix: 'Loaded trending style:',
      loadedPresetSuffix: '— rotate in 360° or customize any option below.',
      dismiss: 'Dismiss',
      compatibilityTitle: 'Tailoring Compatibility Note',
      applyPairing: 'Apply Compatible Pairing',
      stepsNavAria: 'Blouse customization steps',
      dragHint: 'Drag to rotate 360° · Scroll or pinch to zoom',
      previewDisclaimer:
        'Interactive procedural 3D preview for visual planning (not a physics-based cloth simulation). Final neckline depth, fit, and handwork are confirmed directly with Sridevi.',
      cautionWithPrefix: 'Caution with',
      fabricMaterialHeading: 'Fabric Material',
      fabricColourHeading: 'Fabric Colour',
      selectedPrefix: 'Selected:',
      colourAriaSuffix: 'colour',
      borderFinishHeading: 'Neckline, Hem & Sleeve Border Finish',
      sleeveBorderHeading: 'Sleeve Border Pattern',
      handworkHeading: 'Handwork & Finishing Accents',
      handworkToggles: [
        { key: 'embroidery', label: 'Embroidery', note: 'Floral back & trim' },
        { key: 'maggamWork', label: 'Maggam Work', note: 'Cuff & neck richness' },
        { key: 'zariWork', label: 'Zari Work', note: 'Gold/silver piping' },
        { key: 'beads', label: 'Beads', note: 'Pearl/gold edge dots' },
        { key: 'tassels', label: 'Tassels', note: 'Latkan bell drops' },
        { key: 'dori', label: 'Back Dori', note: 'Braided back tie cord' },
      ],
      summaryBack: 'Back Design',
      summaryFront: 'Front Design',
      summarySleeve: 'Sleeve Design',
      summaryFabric: 'Fabric Type',
      summaryColour: 'Fabric Colour',
      summaryBorder: 'Border',
      summaryDetails: 'Embroidery & Details',
      noExtraAccents: 'No extra accents selected',
      viewFront: 'View Front',
      viewBack: 'View Back',
      sideView: 'Side View',
      rotate3D: 'Rotate 3D',
      stopRotation: 'Stop Rotation',
      editDesign: 'Edit Design',
      customerNameLabel: 'Customer Name',
      customerNamePlaceholder: 'Your name',
      extraNotesLabel: 'Additional Requirements',
      extraNotesPlaceholder: 'Lining, padding, sleeve length notes',
      sendWhatsApp: 'Send Design to WhatsApp',
      downloadPng: 'Download Preview PNG',
      shareImage: 'Share Image & Summary',
      copyToEnquiry: 'Also copy this design into the Stitching Enquiry form below',
      whatsappAttachmentNote:
        'Note: WhatsApp links pre-fill your text summary only and cannot attach images automatically. Please download the preview PNG above and attach it inside your WhatsApp chat if you would like Sridevi to see the visual.',
      backBtn: 'Back',
      nextBtn: 'Next',
      viewFinalBtn: 'View Final 3D Blouse',
      startNewDesign: 'Start a new design',
      statusReset: 'Design reset to Sridevi Signature classic Kanchipuram styling.',
      statusPaired: 'Updated to a tailor-recommended compatible pairing for your selected fabric.',
      statusCaptureFail: 'Unable to capture the 3D preview right now.',
      statusPngDownloaded:
        'Preview PNG downloaded. You can attach it manually inside your WhatsApp chat.',
      statusShared: 'Preview shared successfully.',
      shareTitle: 'Sridevi Classy & Stylish Boutique – 3D Blouse Design',
      steps: [
        {
          id: 1,
          short: 'Back',
          title: 'Choose Back Design',
          subtitle:
            'Select an Indian blouse back neckline. The 3D model turns to the back automatically.',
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
          subtitle:
            'Explore classic, puffed, embroidered, cutwork, and sheer organza sleeves.',
        },
        {
          id: 4,
          short: 'Fabric',
          title: 'Select Fabric & Colour',
          subtitle:
            'Each silk, matte raw silk, plush velvet, and translucent organza renders with its own weave and light response.',
        },
        {
          id: 5,
          short: 'Details',
          title: 'Optional Borders & Work',
          subtitle:
            'Personalise your blouse with zari borders, beads, embroidery, dori, and tassels.',
        },
        {
          id: 6,
          short: 'Summary',
          title: 'Final 3D Preview & Summary',
          subtitle:
            'Rotate your completed blouse in 360°, download a preview image, or send it to Sridevi on WhatsApp.',
        },
      ],
      whatsappMessage: ({
        customerName,
        back,
        front,
        sleeve,
        fabric,
        colorName,
        colorHex,
        border,
        sleeveBorder,
        details,
        extraNotes,
      }) =>
        [
          'Hello Sridevi Garu, I created a blouse design in Sridevi Classy & Stylish Boutique – 3D Blouse Designer.',
          '',
          `Customer Name: ${customerName || '(To share on chat)'}`,
          `Selected Back Design: ${back}`,
          `Selected Front Design: ${front}`,
          `Selected Sleeve Design: ${sleeve}`,
          `Fabric Type: ${fabric}`,
          `Fabric Colour: ${colorName} (${colorHex})`,
          `Border: ${border} (${sleeveBorder})`,
          `Embroidery & Details: ${details.length > 0 ? details.join(', ') : 'None selected'}`,
          `Additional Requirements: ${extraNotes || 'Will discuss during measurement call.'}`,
          '',
          'Please share stitching availability and let me know when I can visit or call.',
        ].join('\n'),
    },
    scene3d: {
      unavailableTitle: '3D Preview Unavailable',
      unavailableDesc: (fabric, colour) =>
        `${fabric} in ${colour}. Your browser does not currently support WebGL 3D rendering, so please review your chosen summary details below and send them on WhatsApp.`,
      front: 'Front',
      back: 'Back',
      left: 'Left',
      right: 'Right',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      autoRotate: 'Auto-rotate 360°',
      stopRotate: 'Stop 360° rotation',
      resetCamera: 'Reset camera',
      resetViewTitle: 'Reset view',
    },
    footer: {
      tagline: 'Tailoring with Elegance',
      ownerPrefix: 'Owner:',
      description:
        'Custom ladies’ blouse, dress, and girls’ frock stitching with personal care in Thummapala, Anakapalli.',
      quickLinksHeading: 'Quick Links',
      linkAbout: 'Meet Sridevi',
      linkServices: 'Our Services',
      linkDesigner: 'Design Your Blouse',
      linkTrending: 'Trending Designs',
      linkGallery: 'Style Inspiration Gallery',
      linkHowItWorks: 'How It Works',
      linkMeasurements: 'Measurement Guide',
      linkContact: 'Contact & Enquiry',
      visitContactHeading: 'Visit & Contact',
      copyrightSuffix: 'All rights reserved.',
      exclusivelyLine: 'Exclusively Ladies & Girls Tailoring Services',
    },
    infomits: {
      creditLabel: 'Designed & Developed by',
      tagline: 'Your Vision. Our Digital Expertise.',
      buildLink: 'Build Your Website',
      leadHeading: 'Want a professional website for your business?',
      leadDescription: 'INFOMITS TECHNOLOGIES can help bring your business online.',
      contactButton: 'Contact Infomits',
      mailSubject: 'Website Development Enquiry – INFOMITS TECHNOLOGIES',
    },
  },
  te: {
    skipToMain: 'ప్రధాన విషయానికి వెళ్ళండి',
    pageTitle: 'Sridevi Classy & Stylish Boutique – సొగసైన టైలరింగ్',
    brandHomeAria: 'Sridevi Classy & Stylish Boutique హోమ్ పేజీ',
    imageUnavailable: 'చిత్రం ప్రివ్యూ అందుబాటులో లేదు',
    nav: {
      about: 'మా గురించి',
      services: 'సేవలు',
      designer: 'డిజైనర్',
      trending: 'ట్రెండింగ్',
      gallery: 'గ్యాలరీ',
      contact: 'సంప్రదించండి',
      whatsappEnquiry: 'WhatsApp విచారణ',
      callPrefix: 'కాల్ చేయండి',
      openMenuAria: 'మెనూ తెరవండి',
      closeMenuAria: 'మెనూ మూసివేయండి',
      mainNavAria: 'ప్రధాన నావిగేషన్',
      mobileNavAria: 'మొబైల్ నావిగేషన్',
      switchLangAria: 'భాషను ఇంగ్లీష్ లేదా తెలుగులోకి మార్చండి',
    },
    whatsapp: {
      defaultMessage:
        'నమస్కారం శ్రీదేవి గారు, మీ టైలరింగ్ సేవల గురించి తెలుసుకోవాలనుకుంటున్నాను. బ్లౌజ్ / డ్రెస్ / ఫ్రాక్ కుట్టు గురించి వివరాలు తెలియజేయగలరు.',
      floatingLabel: 'WhatsApp',
      floatingAria: 'WhatsApp‌లో శ్రీదేవితో చాట్ చేయండి',
    },
    hero: {
      locationLine: 'తుమ్మపాల, అనకాపల్లి',
      tagline: 'సొగసైన కుట్టుపని, మీకు తగినట్లు',
      subhead: 'మహిళలు & బాలికల కోసం ప్రత్యేకంగా రూపొందించే టైలరింగ్.',
      introPrefix: 'స్వాగతం —',
      introMid: 'ను స్వయంగా నిర్వహిస్తున్నవారు',
      introSuffix:
        '. మహిళల బ్లౌజ్‌లు, డ్రెస్సులు మరియు బాలికల ఫ్రాక్‌లను మీ కొలతలకు సరిపోయేలా శ్రద్ధగా కుడతాము.',
      ctaDesign3D: '3D‌లో బ్లౌజ్ డిజైన్ చేయండి',
      ctaTrending: '2026 ట్రెండింగ్ డిజైన్లు',
      ownerLabel: 'యజమాని:',
      logoAlt: 'Sridevi Classy & Stylish Boutique – సొగసైన టైలరింగ్',
      logoCaption: 'మహిళల బ్లౌజ్‌లు, డ్రెస్సులు & బాలికల ఫ్రాక్‌లకు కస్టమ్ టైలరింగ్',
    },
    about: {
      eyebrow: 'బుటిక్ గురించి',
      heading: 'శ్రీదేవి గారిని కలుసుకోండి',
      p1: 'తుమ్మపాల, అనకాపల్లిలోని Sridevi Classy & Stylish Boutique‌లో మొదటి కొలత నుండి చివరి ఐరనింగ్ వరకు ప్రతి దుస్తుపై వ్యక్తిగత శ్రద్ధ తీసుకుంటాము.',
      p2: 'శ్రీదేవి గారు కేవలం మహిళలు మరియు బాలికల టైలరింగ్‌లోనే నిపుణులు — సాధారణ మరియు డిజైనర్ చీర బ్లౌజ్‌లు, కస్టమ్-ఫిట్ సంప్రదాయ డ్రెస్సులు మరియు బాలికల ఫ్రాక్‌లు. నెక్‌లైన్ సౌకర్యంగా ఉండేలా, ఫిటింగ్ సహజంగా కనిపించేలా, ప్రతి కుట్టు నీటుగా వచ్చేలా ఎంతో ఓర్పుతో కుడతారు.',
      p3: 'పండుగ బ్లౌజ్ కోసం పట్టు క్లాత్ తెచ్చినా లేదా రోజువారీ డ్రెస్ కోసం ఫాబ్రిక్ తెచ్చినా, మీ ఆలోచనలను నేరుగా శ్రీదేవి గారితో చర్చించి మీ అభిరుచికి తగినట్లు కుట్టించుకోవచ్చు.',
      imageAlt: 'చెక్క టైలరింగ్ బల్లపై పట్టు ఫాబ్రిక్‌ను జాగ్రత్తగా కొలవడం మరియు పిన్ చేయడం',
      imageCaptionLead: 'నమూనా స్టూడియో చిత్రం',
      imageCaptionTail: 'పట్టు ఫాబ్రిక్ కొలతలు మరియు పిన్నింగ్',
      fallbackTitle: 'టైలరింగ్ నమూనా చిత్రం',
      ownerRole: 'యజమాని & లేడీస్ టైలర్',
      city: 'అనకాపల్లి',
    },
    services: {
      eyebrow: 'మా సేవలు',
      heading: 'మహిళలు & బాలికల కోసం ప్రత్యేక టైలరింగ్',
      description:
        'మేము కేవలం మహిళలు మరియు బాలికల దుస్తులనే కుడతాము — మీ కొలతల ప్రకారం శ్రద్ధగా కటింగ్, నీటైన ఫినిషింగ్‌తో అందిస్తాము. పురుషుల టైలరింగ్ సేవలు అందుబాటులో లేవు.',
      enquireCta: 'WhatsApp‌లో విచారించండి',
      disclaimer:
        'గమనిక: పైన చూపిన సేవల ఫోటోలు నమూనా స్టైల్ చిత్రాలు మాత్రమే. అసలైన దుస్తుల ఫోటోలను ఎప్పుడైనా శ్రీదేవి గారు అప్‌లోడ్ చేయవచ్చు.',
    },
    trending: {
      eyebrow: 'ఎంపిక చేసిన స్టైల్ నమూనాలు · 8 కలెక్షన్లు',
      heading: 'ట్రెండింగ్ బ్లౌజ్ డిజైన్లు – 2026',
      descriptionPrefix:
        'బ్రైడల్ పట్టు, జ్యామితీయ కట్-అవుట్లు, మగ్గం వర్క్, పఫ్ & బిషప్ స్లీవ్స్, కార్సెట్ స్టైల్స్‌తో కూడిన 16 ప్రత్యేక బ్లౌజ్ డిజైన్లను చూడండి. ఏదైనా డిజైన్‌ను నేరుగా పైన ఉన్న 3D బ్లౌజ్ డిజైనర్‌లో చూడటానికి',
      descriptionButtonRef: 'ఈ డిజైన్ ఎంచుకోండి',
      descriptionSuffix: 'బటన్ నొక్కండి.',
      viewAllCount: 'అన్ని డిజైన్లు చూడండి (16)',
      viewAll: 'అన్ని డిజైన్లు',
      filterAria: 'కలెక్షన్ వారీగా ట్రెండింగ్ బ్లౌజ్ డిజైన్లను ఫిల్టర్ చేయండి',
      compatiblePrefix: 'సరిపోయే ఫాబ్రిక్:',
      selectCta: 'ఈ డిజైన్ ఎంచుకోండి',
      disclaimer:
        'స్టైల్ నమూనా గ్యాలరీ — అసలైన కస్టమర్ దుస్తుల ఫోటోలు అప్‌లోడ్ చేసే వరకు ఈ చిత్రాలు ట్రెండింగ్ బ్లౌజ్ ప్యాటర్న్లను సూచిస్తాయి. ఏదైనా డిజైన్ ఎంచుకుంటే దానికి సరిపోయే నెక్‌లైన్, స్లీవ్స్, ఫాబ్రిక్ మరియు రంగు 3D ప్రివ్యూలో వెంటనే లోడ్ అవుతాయి.',
    },
    gallery: {
      eyebrow: 'డిజైన్ ప్రేరణ',
      heading: 'స్టైల్ ఇన్‌స్పిరేషన్ గ్యాలరీ',
      descriptionPrefix:
        'బ్లౌజ్‌లు, మహిళల డ్రెస్సులు, ఫ్రాక్‌లు మరియు స్లీవ్ డిజైన్ల నమూనాలను ఫిల్టర్ చేసి చూడండి. ఇవి',
      descriptionHighlight: 'నమూనా స్టైల్ ప్రేరణ చిత్రాలు మాత్రమే',
      descriptionSuffix: '— పూర్తయిన కస్టమర్ ఆర్డర్లు కావు.',
      filterAria: 'డిజైన్ వర్గాలను ఫిల్టర్ చేయండి',
      localPreviewBadge: 'లోకల్ ప్రివ్యూ',
      styleRefBadge: 'స్టైల్ నమూనా',
      clickToView: 'వివరాలు చూడటానికి & విచారించడానికి క్లిక్ చేయండి',
      localPreviewAltPrefix: 'లోకల్ ప్రివ్యూ ఫోటో:',
      closeModalAria: 'డిజైన్ వ్యూయర్ మూసివేయండి',
      prevAria: 'మునుపటి డిజైన్',
      nextAria: 'తదుపరి డిజైన్',
      localPreviewNote:
        'మీరు ఎంచుకున్న తాత్కాలిక లోకల్ ఫోటో చూపబడుతోంది. పేజీ రిఫ్రెష్ చేస్తే అసలు నమూనా చిత్రం మళ్ళీ కనిపిస్తుంది.',
      useInEnquiry: 'కుట్టు విచారణలో ఉపయోగించండి',
      enquireStyle: 'ఈ స్టైల్ గురించి విచారించండి',
      previewOwnPhoto: 'మీ ఫోటోను ఇక్కడ ప్రివ్యూ చేయండి',
      reset: 'రీసెట్',
      whatsappMessage: (title, categoryLabel) =>
        `నమస్కారం శ్రీదేవి గారు, "${title}" (${categoryLabel}) లాంటి స్టైల్ గురించి నాకు ఆసక్తి ఉంది. కుట్టు వివరాలను తెలియజేయగలరు.`,
    },
    howItWorks: {
      eyebrow: 'ఆర్డర్ విధానం',
      heading: 'మీ కస్టమ్ ఫిట్‌కు సులభమైన దశలు',
      description:
        'కస్టమ్ కుట్టు ఆర్డర్ చేయడం చాలా సులభం మరియు వ్యక్తిగతమైనది — పని మొదలయ్యే ముందు ప్రతి వివరాన్ని శ్రీదేవి గారు మీతో నేరుగా నిర్ధారిస్తారు.',
    },
    measurements: {
      eyebrow: 'ఫిట్ & కొలతల మార్గదర్శి',
      heading: 'సాధారణ & కస్టమ్ కొలతల గైడ్',
      description:
        'సాధారణ సైజుల చార్టును చూడండి లేదా మీ బ్లౌజ్, డ్రెస్ లేదా బాలికల ఫ్రాక్ ఖచ్చితమైన కొలతలను నేరుగా WhatsApp ద్వారా శ్రీదేవి గారికి పంపండి.',
      unitsAria: 'కొలతల యూనిట్లు',
      inchesBtn: 'అంగుళాలు (in)',
      cmBtn: 'సెంటీమీటర్లు (cm)',
      unitWordIn: 'అంగుళాలు',
      unitWordCm: 'సెంటీమీటర్లు',
      garmentTabAria: 'దుస్తు రకాన్ని ఎంచుకోండి',
      modeTabAria: 'కొలతల విధానం',
      tabBlouse: 'బ్లౌజ్',
      tabDress: 'లేడీస్ డ్రెస్',
      tabFrock: 'బాలికల ఫ్రాక్',
      displayBlouse: 'లేడీస్ బ్లౌజ్',
      displayDress: 'లేడీస్ డ్రెస్',
      displayFrock: 'బాలికల ఫ్రాక్',
      modeStandard: 'సాధారణ సైజ్ చార్ట్',
      modeCustom: 'కస్టమ్ కొలతల ఫారమ్',
      howToMeasurePrefix: 'ఎలా కొలవాలి ·',
      valuesShownPrefix: 'కొలతలు చూపిన యూనిట్:',
      standardNote:
        'గమనిక: సాధారణ సైజులు కేవలం సూచన కోసం మాత్రమే; బ్రాండ్ మరియు ఫాబ్రిక్‌ను బట్టి మారుతాయి. అత్యుత్తమ ఫిటింగ్ కోసం మీ ఖచ్చితమైన కొలతలు ఇవ్వండి లేదా సరిపోయే నమూనా దుస్తును చూపించండి.',
      enterCustomBtn: 'కస్టమ్ కొలతలు నమోదు చేయండి',
      customHeading: (garment) => `కస్టమ్ ${garment} కొలతలు`,
      customIntroPrefix: 'మీకు తెలిసిన కొలతలను',
      customIntroSuffix: 'లో నమోదు చేయండి — తెలియని వాటిని ఖాళీగా వదిలి శ్రీదేవి గారితో నిర్ధారించుకోవచ్చు.',
      clearBtn: 'క్లియర్ చేయండి',
      customerNameLabel: 'కస్టమర్ పేరు',
      customerNamePlaceholder: 'మీ పేరు',
      measuredFromLabel: 'కొలతలు తీసుకున్న విధానం',
      sourceBody: 'శరీర కొలతలు',
      sourceGarment: 'నమూనా దుస్తు (సమతలంగా పరచి)',
      fitPreferenceLabel: 'ఫిటింగ్ అభిరుచి',
      fitSnug: 'టైట్‌గా (స్నగ్)',
      fitComfortable: 'సౌకర్యవంతంగా',
      fitSlightlyLoose: 'కొంచెం లూజ్‌గా',
      enterCmPlaceholder: 'cm నమోదు చేయండి',
      extraNotesLabel: 'అదనపు సూచనలు',
      extraNotesPlaceholder:
        'ఉదాహరణ: అదనపు కుట్టు మార్జిన్, ప్యాడెడ్ కప్స్, సైడ్ జిప్ లేదా రేపు ఫాబ్రిక్ తెస్తాను.',
      errorAtLeastOne: 'WhatsApp‌లో పంపే ముందు కనీసం ఒక కొలతనైనా నమోదు చేయండి.',
      submitBtn: 'WhatsApp‌లో కొలతలు పంపండి',
      privacyNote:
        'మీ కొలతలతో నేరుగా WhatsApp తెరుచుకుంటుంది — ఈ వెబ్‌సైట్‌లో ఏ సమాచారం సేవ్ చేయబడదు.',
      preparedStatus: 'కొలతల పట్టిక WhatsApp కోసం సిద్ధమైంది.',
      openWhatsApp: 'WhatsApp‌లో తెరవండి',
      tip1Title: '1. టేప్ సమాంతరంగా ఉంచండి',
      tip1Body:
        'మృదువైన క్లాత్ టేప్‌ను గట్టిగా లాగకుండా నేలకు సమాంతరంగా పట్టుకుని కొలవండి.',
      tip2Title: '2. మీకు ఇష్టమైన ఫిట్ కొలవండి',
      tip2Body:
        'సౌకర్యంగా సరిపోయే మీ పాత బ్లౌజ్ లేదా డ్రెస్‌ను సమతలంగా పరచి కూడా కొలతలు తీసుకోవచ్చు.',
      tip3Title: '3. సందేహం ఉంటే శ్రీదేవిని అడగండి',
      tip3Body:
        'తెలియని గడులను ఖాళీగా వదిలేయండి లేదా కొలతల సమయంలో నమూనా దుస్తును తీసుకురండి.',
      diagramAltBlouse:
        'ఛాతీ, నడుము, భుజం, బ్లౌజ్ పొడవు, చేతి పొడవు మరియు చేతి చుట్టుకొలత చూపే బ్లౌజ్ కొలతల చిత్రం',
      diagramAltDress:
        'ఛాతీ, నడుము, హిప్, భుజం, డ్రెస్ పొడవు మరియు చేతి పొడవు చూపే లేడీస్ డ్రెస్ కొలతల చిత్రం',
      diagramAltFrock:
        'ఛాతీ, నడుము, భుజం, బాడీస్ పొడవు, పూర్తి ఫ్రాక్ పొడవు మరియు చేతి పొడవు చూపే బాలికల ఫ్రాక్ కొలతల చిత్రం',
      whatsappMessage: ({ customerName, garment, unitLabel, source, fit, items, notes }) => {
        const lines = [
          `నమస్కారం శ్రీదేవి గారు, Sridevi Classy & Stylish Boutique కోసం నా కస్టమ్ ${garment} కొలతలు ఇక్కడ ఉన్నాయి.`,
          '',
          `కస్టమర్ పేరు: ${customerName || '(చాట్‌లో తెలియజేస్తాను)'}`,
          `దుస్తు రకం: ${garment}`,
          `యూనిట్: ${unitLabel}`,
          `కొలతలు తీసుకున్న విధానం: ${source}`,
          `ఫిటింగ్ అభిరుచి: ${fit}`,
          '',
          'కొలతలు:',
          ...items.map((item) => `- ${item.label}: ${item.value} ${unitLabel}`),
        ];
        if (notes) {
          lines.push('', `సూచనలు: ${notes}`);
        }
        lines.push('', 'అదనపు కొలతలు ఏవైనా అవసరమైతే తెలియజేయగలరు.');
        return lines.join('\n');
      },
    },
    whyChoose: {
      eyebrow: 'మా హామీ',
      heading: 'Sridevi Classy & Stylish Boutique‌ను ఎందుకు ఎంచుకోవాలి?',
      description:
        'కొలత నుండి చివరి ఫినిషింగ్ వరకు ప్రతి దుస్తును శ్రీదేవి గారు స్వయంగా పర్యవేక్షిస్తూ నమ్మకమైన సేవను అందిస్తారు.',
    },
    contact: {
      eyebrow: 'సంప్రదింపులు & విచారణ',
      heading: 'శ్రీదేవి గారిని కలుసుకోండి లేదా మెసేజ్ చేయండి',
      description:
        'నేరుగా కాల్ చేయండి, WhatsApp‌లో మెసేజ్ పంపండి లేదా పక్కన ఉన్న ఫారమ్‌తో మీ కస్టమ్ కుట్టు విచారణను సిద్ధం చేసుకోండి.',
      ownerLabel: 'యజమాని',
      phoneLabel: 'ఫోన్ / WhatsApp',
      addressLabel: 'స్టూడియో చిరునామా',
      enquireWhatsApp: 'WhatsApp‌లో విచారించండి',
      callPrefix: 'కాల్ చేయండి',
      viewOnMaps: 'Google Maps‌లో చిరునామా చూడండి',
      formTitle: 'మీ కుట్టు విచారణను సిద్ధం చేయండి',
      formSubtitle:
        'మీ దుస్తు రకాన్ని ఎంచుకుని, డిజైన్ వివరాలు పరిశీలించి, శ్రీదేవి గారికి పంపే WhatsApp మెసేజ్‌ను తయారు చేసుకోండి.',
      addedFromSelection: 'వెబ్‌సైట్ ఎంపిక నుండి జోడించబడింది:',
      nameLabel: 'కస్టమర్ పేరు',
      namePlaceholder: 'మీ పూర్తి పేరు',
      mobileLabel: 'మొబైల్ నంబర్',
      mobilePlaceholder: '10 అంకెల మొబైల్ నంబర్',
      garmentTypeLabel: 'దుస్తు రకం',
      garmentBlouse: 'బ్లౌజ్',
      garmentDress: 'లేడీస్ డ్రెస్',
      garmentFrock: 'బాలికల ఫ్రాక్',
      preferredDateLabel: 'కావలసిన డెలివరీ తేదీ',
      preferredDateHint: 'ఐచ్ఛికం — లభ్యతను WhatsApp‌లో నిర్ధారిస్తాము.',
      selectedDesignLabel: 'ఎంచుకున్న డిజైన్',
      selectedDesignPlaceholder: 'బ్లౌజ్ డిజైనర్ లేదా గ్యాలరీ నుండి ఎంచుకోండి, లేదా ఇక్కడ టైప్ చేయండి',
      preferredContactLabel: 'సంప్రదించేందుకు ఇష్టమైన పద్ధతి',
      methodWhatsApp: 'WhatsApp',
      methodPhone: 'ఫోన్ కాల్',
      requirementsLabel: 'అదనపు వివరాలు / అవసరాలు',
      requirementsPlaceholder:
        'ఫాబ్రిక్ రకం, లైనింగ్, పైపింగ్ రంగు, స్లీవ్ వివరాలు లేదా మీ సందేహాలు.',
      previewToggleShow: 'తయారైన WhatsApp మెసేజ్‌ను చూడండి',
      previewToggleHide: 'మెసేజ్ ప్రివ్యూ దాచండి',
      submitBtn: 'WhatsApp విచారణను తెరవండి',
      formDisclaimer:
        'ఈ ఫారమ్ మీ వివరాలతో నేరుగా WhatsApp‌ను తెరుస్తుంది. ఈ సమాచారం వెబ్‌సైట్ డేటాబేస్‌లో సేవ్ చేయబడదు లేదా ఇమెయిల్ చేయబడదు.',
      readyTitle: 'మీ WhatsApp విచారణ సిద్ధమైంది.',
      readySubtitle: 'WhatsApp ఆటోమేటిక్‌గా తెరుచుకోకపోతే క్రింది బటన్‌ను నొక్కండి.',
      openWhatsApp: 'WhatsApp‌లో తెరవండి',
      errName: 'దయచేసి మీ పేరును నమోదు చేయండి.',
      errMobile: 'దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.',
      errRequirements:
        'దయచేసి పైన ఒక డిజైన్‌ను ఎంచుకోండి లేదా మీ కుట్టు అవసరం గురించి చిన్న వివరణ ఇవ్వండి.',
      addressLines: [
        'చిన్నబాబు కాలనీ,',
        'ఇందిరా గాంధీ మార్గ్ వీధి,',
        'తుమ్మపాల, అనకాపల్లి,',
        'ఆంధ్రప్రదేశ్ – 531032, ఇండియా.',
      ],
      whatsappMessage: ({
        name,
        mobile,
        garment,
        selectedDesign,
        preferredDate,
        preferredContact,
        requirements,
      }) => {
        const lines = [
          'నమస్కారం శ్రీదేవి గారు, కస్టమ్ టైలరింగ్ సేవల గురించి విచారించాలనుకుంటున్నాను.',
          '',
          `కస్టమర్ పేరు: ${name || '(ఇంకా నమోదు చేయలేదు)'}`,
          `మొబైల్ నంబర్: ${mobile || '(ఇంకా నమోదు చేయలేదు)'}`,
          `దుస్తు రకం: ${garment}`,
        ];
        if (selectedDesign) {
          lines.push(`ఎంచుకున్న డిజైన్: ${selectedDesign}`);
        }
        if (preferredDate) {
          lines.push(`కావలసిన డెలివరీ తేదీ (నిర్ధారణ కోసం): ${preferredDate}`);
        }
        lines.push(`సంప్రదించే పద్ధతి: ${preferredContact}`);
        if (requirements) {
          lines.push(`అదనపు వివరాలు: ${requirements}`);
        }
        lines.push('', 'లభ్యత మరియు కొలతల కోసం ఎప్పుడు సంప్రదించవచ్చో తెలియజేయగలరు.');
        return lines.join('\n');
      },
    },
    designer: {
      eyebrow: 'Sridevi Classy & Stylish Boutique · ఇంటరాక్టివ్ 3D అటెలియర్',
      heading: '3D బ్లౌజ్ డిజైనర్',
      description:
        'మీ బ్లౌజ్‌ను దశలవారీగా డిజైన్ చేసుకోండి — బ్యాక్ నెక్, ఫ్రంట్ కట్, స్లీవ్స్, భారతీయ ఫాబ్రిక్‌లు, రంగులు మరియు బోర్డర్లు ఎంచుకుని 360° కోణంలో చూడండి.',
      resetDesign: 'డిజైన్ రీసెట్',
      stepOf: (current, total) => `దశ ${current} / ${total}`,
      loadedPresetPrefix: 'ఎంచుకున్న ట్రెండింగ్ స్టైల్:',
      loadedPresetSuffix: '— 360°లో తిప్పి చూడండి లేదా క్రింద ఏవైనా మార్పులు చేయండి.',
      dismiss: 'మూసివేయండి',
      compatibilityTitle: 'టైలరింగ్ అనుకూలత సూచన',
      applyPairing: 'సరిపోయే జోడింపును వర్తింపజేయండి',
      stepsNavAria: 'బ్లౌజ్ కస్టమైజేషన్ దశలు',
      dragHint: '360° తిప్పడానికి డ్రాగ్ చేయండి · జూమ్ చేయడానికి స్క్రోల్ లేదా పించ్ చేయండి',
      previewDisclaimer:
        'ఇది ఊహించుకోవడానికి రూపొందించిన ఇంటరాక్టివ్ 3D ప్రివ్యూ. తుది నెక్‌లైన్ లోతు, ఫిటింగ్ మరియు హ్యాండ్‌వర్క్‌ను శ్రీదేవి గారు నేరుగా నిర్ధారిస్తారు.',
      cautionWithPrefix: 'జాగ్రత్త:',
      fabricMaterialHeading: 'ఫాబ్రిక్ రకం',
      fabricColourHeading: 'ఫాబ్రిక్ రంగు',
      selectedPrefix: 'ఎంచుకున్నది:',
      colourAriaSuffix: 'రంగు',
      borderFinishHeading: 'నెక్‌లైన్, అంచు & స్లీవ్ బోర్డర్ ఫినిష్',
      sleeveBorderHeading: 'స్లీవ్ బోర్డర్ ప్యాటర్న్',
      handworkHeading: 'హ్యాండ్‌వర్క్ & ఫినిషింగ్ అంశాలు',
      handworkToggles: [
        { key: 'embroidery', label: 'ఎంబ్రాయిడరీ', note: 'పువ్వుల బ్యాక్ & ట్రిమ్ వర్క్' },
        { key: 'maggamWork', label: 'మగ్గం వర్క్', note: 'కఫ్ & నెక్‌పై రిచ్ వర్క్' },
        { key: 'zariWork', label: 'జరీ వర్క్', note: 'గోల్డ్ / సిల్వర్ పైపింగ్' },
        { key: 'beads', label: 'బీడ్స్ (పూసలు)', note: 'ముత్యం / గోల్డ్ అంచు పూసలు' },
        { key: 'tassels', label: 'టాసెల్స్ (లట్కన్‌లు)', note: 'అందమైన వెనుక వేలాడే బెల్స్' },
        { key: 'dori', label: 'బ్యాక్ డోరీ', note: 'వెనుక కట్టుకునే అల్లిన తాడు' },
      ],
      summaryBack: 'బ్యాక్ డిజైన్',
      summaryFront: 'ఫ్రంట్ డిజైన్',
      summarySleeve: 'స్లీవ్ డిజైన్',
      summaryFabric: 'ఫాబ్రిక్ రకం',
      summaryColour: 'ఫాబ్రిక్ రంగు',
      summaryBorder: 'బోర్డర్',
      summaryDetails: 'ఎంబ్రాయిడరీ & వివరాలు',
      noExtraAccents: 'అదనపు అలంకరణలు ఎంచుకోలేదు',
      viewFront: 'ముందు భాగం',
      viewBack: 'వెనుక భాగం',
      sideView: 'పక్క కోణం',
      rotate3D: '3D తిప్పండి',
      stopRotation: 'తిరగడం ఆపండి',
      editDesign: 'డిజైన్ మార్చండి',
      customerNameLabel: 'కస్టమర్ పేరు',
      customerNamePlaceholder: 'మీ పేరు',
      extraNotesLabel: 'అదనపు అవసరాలు',
      extraNotesPlaceholder: 'లైనింగ్, ప్యాడింగ్, స్లీవ్ పొడవు వివరాలు',
      sendWhatsApp: 'డిజైన్‌ను WhatsApp‌లో పంపండి',
      downloadPng: 'ప్రివ్యూ PNG డౌన్‌లోడ్ చేయండి',
      shareImage: 'చిత్రం & సారాంశం షేర్ చేయండి',
      copyToEnquiry: 'ఈ డిజైన్‌ను క్రింది కుట్టు విచారణ ఫారమ్‌లో కూడా జోడించండి',
      whatsappAttachmentNote:
        'గమనిక: WhatsApp లింక్ కేవలం టెక్స్ట్ సారాంశాన్ని మాత్రమే నింపుతుంది; చిత్రాన్ని ఆటోమేటిక్‌గా జోడించదు. శ్రీదేవి గారికి డిజైన్ చూపించాలంటే పైన PNG డౌన్‌లోడ్ చేసి WhatsApp చాట్‌లో జత చేయండి.',
      backBtn: 'వెనుకకు',
      nextBtn: 'తదుపరి',
      viewFinalBtn: 'తుది 3D బ్లౌజ్ చూడండి',
      startNewDesign: 'కొత్త డిజైన్ ప్రారంభించండి',
      statusReset: 'డిజైన్ శ్రీదేవి సిగ్నేచర్ కంచిపట్టు క్లాసిక్ స్టైల్‌కు రీసెట్ చేయబడింది.',
      statusPaired: 'ఎంచుకున్న ఫాబ్రిక్‌కు తగిన టైలర్ సూచనలతో అప్‌డేట్ చేయబడింది.',
      statusCaptureFail: 'ప్రస్తుతం 3D ప్రివ్యూ చిత్రాన్ని సేవ్ చేయలేకపోయాము.',
      statusPngDownloaded:
        'ప్రివ్యూ PNG డౌన్‌లోడ్ అయింది. మీరు దీన్ని మీ WhatsApp చాట్‌లో జత చేయవచ్చు.',
      statusShared: 'ప్రివ్యూ విజయవంతంగా షేర్ చేయబడింది.',
      shareTitle: 'Sridevi Classy & Stylish Boutique – 3D బ్లౌజ్ డిజైన్',
      steps: [
        {
          id: 1,
          short: 'బ్యాక్',
          title: 'బ్యాక్ డిజైన్ ఎంచుకోండి',
          subtitle:
            'భారతీయ బ్లౌజ్ బ్యాక్ నెక్‌లైన్ ఎంచుకోండి. 3D మోడల్ ఆటోమేటిక్‌గా వెనుకకు తిరుగుతుంది.',
        },
        {
          id: 2,
          short: 'ఫ్రంట్',
          title: 'ఫ్రంట్ డిజైన్ ఎంచుకోండి',
          subtitle: 'మీకు ఇష్టమైన ముందు నెక్‌లైన్ మరియు కటింగ్‌ను ఎంచుకోండి.',
        },
        {
          id: 3,
          short: 'స్లీవ్స్',
          title: 'స్లీవ్ ప్యాటర్న్ ఎంచుకోండి',
          subtitle:
            'క్లాసిక్, పఫ్, ఎంబ్రాయిడరీ, కట్‌వర్క్ మరియు ఆర్గంజా స్లీవ్స్ డిజైన్లను పరిశీలించండి.',
        },
        {
          id: 4,
          short: 'ఫాబ్రిక్',
          title: 'ఫాబ్రిక్ & రంగు ఎంచుకోండి',
          subtitle:
            'ప్రతి సిల్క్, రా సిల్క్, వెల్వెట్ మరియు ఆర్గంజా దాని స్వంత నేయ్‌కట్టు మరియు మెరుపుతో కనిపిస్తుంది.',
        },
        {
          id: 5,
          short: 'వివరాలు',
          title: 'బోర్డర్లు & హ్యాండ్‌వర్క్',
          subtitle:
            'జరీ బోర్డర్లు, పూసలు, ఎంబ్రాయిడరీ, డోరీ మరియు టాసెల్స్‌తో మీ బ్లౌజ్‌ను మరింత అందంగా తీర్చిదిద్దండి.',
        },
        {
          id: 6,
          short: 'సారాంశం',
          title: 'తుది 3D ప్రివ్యూ & సారాంశం',
          subtitle:
            'పూర్తయిన బ్లౌజ్‌ను 360°లో చూడండి, PNG డౌన్‌లోడ్ చేయండి లేదా WhatsApp‌లో శ్రీదేవి గారికి పంపండి.',
        },
      ],
      whatsappMessage: ({
        customerName,
        back,
        front,
        sleeve,
        fabric,
        colorName,
        colorHex,
        border,
        sleeveBorder,
        details,
        extraNotes,
      }) =>
        [
          'నమస్కారం శ్రీదేవి గారు, నేను Sridevi Classy & Stylish Boutique – 3D బ్లౌజ్ డిజైనర్‌లో ఒక డిజైన్‌ను రూపొందించాను.',
          '',
          `కస్టమర్ పేరు: ${customerName || '(చాట్‌లో తెలియజేస్తాను)'}`,
          `బ్యాక్ డిజైన్: ${back}`,
          `ఫ్రంట్ డిజైన్: ${front}`,
          `స్లీవ్ డిజైన్: ${sleeve}`,
          `ఫాబ్రిక్ రకం: ${fabric}`,
          `ఫాబ్రిక్ రంగు: ${colorName} (${colorHex})`,
          `బోర్డర్: ${border} (${sleeveBorder})`,
          `ఎంబ్రాయిడరీ & వివరాలు: ${details.length > 0 ? details.join(', ') : 'ఏవీ ఎంచుకోలేదు'}`,
          `అదనపు అవసరాలు: ${extraNotes || 'కొలతల సమయంలో చర్చిస్తాను.'}`,
          '',
          'కుట్టు లభ్యత మరియు ఎప్పుడు కలవవచ్చో / కాల్ చేయవచ్చో తెలియజేయగలరు.',
        ].join('\n'),
    },
    scene3d: {
      unavailableTitle: '3D ప్రివ్యూ అందుబాటులో లేదు',
      unavailableDesc: (fabric, colour) =>
        `${fabric} (${colour}). మీ బ్రౌజర్ ప్రస్తుతం WebGL 3D రెండరింగ్‌కు మద్దతు ఇవ్వడం లేదు. దయచేసి క్రింది సారాంశ వివరాలను చూసి WhatsApp‌లో పంపండి.`,
      front: 'ముందు',
      back: 'వెనుక',
      left: 'ఎడమ',
      right: 'కుడి',
      zoomIn: 'జూమ్ ఇన్',
      zoomOut: 'జూమ్ అవుట్',
      autoRotate: '360° ఆటో-రొటేట్',
      stopRotate: '360° తిరగడం ఆపండి',
      resetCamera: 'కెమెరా రీసెట్',
      resetViewTitle: 'వ్యూ రీసెట్',
    },
    footer: {
      tagline: 'సొగసైన కుట్టుపని, మీకు తగినట్లు',
      ownerPrefix: 'యజమాని:',
      description:
        'తుమ్మపాల, అనకాపల్లిలో వ్యక్తిగత శ్రద్ధతో మహిళల బ్లౌజ్‌లు, డ్రెస్సులు మరియు బాలికల ఫ్రాక్‌ల కస్టమ్ కుట్టు.',
      quickLinksHeading: 'త్వరిత లింక్‌లు',
      linkAbout: 'శ్రీదేవి గారి గురించి',
      linkServices: 'మా సేవలు',
      linkDesigner: 'బ్లౌజ్ డిజైన్ చేయండి',
      linkTrending: 'ట్రెండింగ్ డిజైన్లు',
      linkGallery: 'స్టైల్ ఇన్‌స్పిరేషన్ గ్యాలరీ',
      linkHowItWorks: 'ఆర్డర్ విధానం',
      linkMeasurements: 'కొలతల గైడ్',
      linkContact: 'సంప్రదింపులు & విచారణ',
      visitContactHeading: 'చిరునామా & సంప్రదింపులు',
      copyrightSuffix: 'అన్ని హక్కులు ప్రత్యేకించబడినవి.',
      exclusivelyLine: 'కేవలం మహిళలు & బాలికల టైలరింగ్ సేవలు మాత్రమే',
    },
    infomits: {
      creditLabel: 'డిజైన్ & అభివృద్ధి చేసినవారు',
      tagline: 'మీ ఆలోచన. మా డిజిటల్ నైపుణ్యం.',
      buildLink: 'మీ వెబ్‌సైట్ నిర్మించుకోండి',
      leadHeading: 'మీ వ్యాపారం కోసం ప్రొఫెషనల్ వెబ్‌సైట్ కావాలా?',
      leadDescription:
        'మీ వ్యాపారాన్ని ఆన్‌లైన్‌లోకి తీసుకురావడంలో INFOMITS TECHNOLOGIES సహాయపడుతుంది.',
      contactButton: 'Infomits‌ను సంప్రదించండి',
      mailSubject: 'వెబ్‌సైట్ అభివృద్ధి విచారణ – INFOMITS TECHNOLOGIES',
    },
  },
};
