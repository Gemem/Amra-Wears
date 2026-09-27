export type SupportedLanguage = 'en' | 'fr' | 'ar' | 'am';

export interface LanguageMeta {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', dir: 'ltr' },
];

export interface TranslationSchema {
  announcement: {
    banner: string;
    delivering: string;
  };
  nav: {
    home: string;
    collection: string;
    customOrders: string;
    lookbook: string;
    about: string;
    contact: string;
    customOrderBtn: string;
    chatWhatsapp: string;
  };
  hero: {
    badge: string;
    atelier: string;
    headlinePart1: string;
    headlinePart2: string;
    headlinePart3: string;
    explore: string;
    customOrder: string;
    scrollDiscover: string;
  };
  featured: {
    tag: string;
    title: string;
    viewAll: string;
    inHouseCut: string;
    inspect: string;
    quote: string;
    exploreCategories: string;
  };
  bespoke: {
    tag: string;
    titlePart1: string;
    titlePart2: string;
    description: string;
    requestBtn: string;
    pillars: {
      measurementsTitle: string;
      measurementsDesc: string;
      fabricsTitle: string;
      fabricsDesc: string;
      silhouetteTitle: string;
      silhouetteDesc: string;
      draftingTitle: string;
      draftingDesc: string;
    };
  };
  story: {
    tag: string;
    titlePart1: string;
    titlePart2: string;
    quote: string;
    author: string;
    readMore: string;
  };
  howItWorks: {
    tag: string;
    title: string;
    subtitle: string;
    beginBtn: string;
    steps: {
      s1Title: string;
      s1Desc: string;
      s2Title: string;
      s2Desc: string;
      s3Title: string;
      s3Desc: string;
      s4Title: string;
      s4Desc: string;
      s5Title: string;
      s5Desc: string;
    };
  };
  social: {
    tag: string;
    title: string;
    subtitle: string;
  };
  collection: {
    tag: string;
    title: string;
    subtitle: string;
    filterLabel: string;
    all: string;
    dresses: string;
    sets: string;
    tops: string;
    skirts: string;
    customDesigns: string;
    viewDetails: string;
    customFitAvailable: string;
    customCalloutTitle: string;
    customCalloutDesc: string;
    customCalloutBtn: string;
  };
  customOrderPage: {
    tag: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directDesc: string;
    chatBtn: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    phoneLabel: string;
    clothingTypeLabel: string;
    colorLabel: string;
    fabricLabel: string;
    sizingLabel: string;
    standardSizing: string;
    exactMeasurements: string;
    bust: string;
    waist: string;
    hips: string;
    height: string;
    descLabel: string;
    deliveryDateLabel: string;
    inspirationLabel: string;
    uploadPlaceholder: string;
    submitBtn: string;
  };
  productDetail: {
    backBtn: string;
    narrativeTitle: string;
    fabricTitle: string;
    selectSize: string;
    colorway: string;
    customCapabilities: string;
    requestWhatsapp: string;
    commissionMeasurements: string;
    directInquiry: string;
    consultationNote: string;
    completeLook: string;
    appreciateTitle: string;
  };
  lookbook: {
    tag: string;
    title: string;
    subtitle: string;
    editorialQuote: string;
    exploreCollection: string;
    commissionPiece: string;
  };
  about: {
    tag: string;
    title: string;
    subtitle: string;
    chapter1Tag: string;
    chapter1Title: string;
    chapter2Tag: string;
    chapter2Title: string;
    quote: string;
    principlesTag: string;
    principlesTitle: string;
    discoverTitle: string;
    discoverSubtitle: string;
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    fastestResponse: string;
    whatsappTitle: string;
    whatsappDesc: string;
    directLine: string;
    studioLocation: string;
    emailLabel: string;
    sendMsgTitle: string;
    sendMsgSubtitle: string;
    nameLabel: string;
    emailInputLabel: string;
    messageLabel: string;
    sendBtn: string;
    faqTag: string;
    faqTitle: string;
  };
  footer: {
    tagline: string;
    desc: string;
    navHeading: string;
    connectHeading: string;
    circleHeading: string;
    circleDesc: string;
    circleThanks: string;
    rights: string;
    tailoredWith: string;
  };
  whatsappMessages: {
    productInquiry: string;
    customInquiry: string;
    generalInquiry: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationSchema> = {
  // ================= ENGLISH =================
  en: {
    announcement: {
      banner: 'In-House Tailoring & Custom Made to Measure',
      delivering: 'Delivering Worldwide from [LOCATION]',
    },
    nav: {
      home: 'Home',
      collection: 'Collection',
      customOrders: 'Custom Orders',
      lookbook: 'Lookbook',
      about: 'About',
      contact: 'Contact',
      customOrderBtn: 'Custom Order',
      chatWhatsapp: 'WhatsApp',
    },
    hero: {
      badge: 'In-House Design & Bespoke Tailoring',
      atelier: '[BRAND NAME] Atelier',
      headlinePart1: 'Modern.',
      headlinePart2: 'Elegant.',
      headlinePart3: 'Made For You.',
      explore: 'Explore Collection',
      customOrder: 'Custom Order',
      scrollDiscover: 'Scroll to Discover',
    },
    featured: {
      tag: 'Curated Selection',
      title: 'Featured Designs',
      viewAll: 'View Full Collection',
      inHouseCut: 'In-House Cut',
      inspect: 'Inspect',
      quote: '"Every garment is drafted, cut, and sewn in our studio with devoted craftsmanship."',
      exploreCategories: 'Explore All Categories',
    },
    bespoke: {
      tag: 'Bespoke Commissioning',
      titlePart1: 'Your Vision.',
      titlePart2: 'Our Craft.',
      description: 'Because every piece is designed and sewn in our own atelier, you are not limited to off-the-rack sizing. Bring an original concept or adapt any design from our collection to your exact personal preferences.',
      requestBtn: 'Request a Custom Order',
      pillars: {
        measurementsTitle: 'Precision Measurements',
        measurementsDesc: 'Garments crafted to your exact proportions for an empowering, bespoke fit.',
        fabricsTitle: 'Curated Fabrics & Color Palette',
        fabricsDesc: 'Choose from pure silks, organic linens, virgin wools, or request custom colorways.',
        silhouetteTitle: 'Tailored Silhouette & Details',
        silhouetteDesc: 'Adapt hemlines, necklines, sleeves, buttons, and linings to your distinct personal aesthetic.',
        draftingTitle: 'In-House Pattern Drafting',
        draftingDesc: 'Individual pattern cuts drafted by hand in our studio, never mass factory produced.',
      },
    },
    story: {
      tag: 'Atelier Philosophy',
      titlePart1: 'Made With',
      titlePart2: 'Intention.',
      quote: '"When a garment is cut for your body alone, the way you carry yourself shifts. That quiet confidence is the entire purpose of our craft."',
      author: '— [BRAND NAME] Designer & Tailor',
      readMore: 'Read Full Atelier Story',
    },
    howItWorks: {
      tag: 'The Bespoke Experience',
      title: 'How It Works',
      subtitle: 'From initial inspiration to final delivery — a seamless, personal journey crafted around you.',
      beginBtn: 'Begin Your Custom Order',
      steps: {
        s1Title: 'CHOOSE YOUR STYLE',
        s1Desc: 'Browse our existing collection designs or bring your own personal inspiration photos, sketches, or ideas.',
        s2Title: 'TELL US WHAT YOU WANT',
        s2Desc: 'Discuss your preferred silhouette, exact measurements, chosen fabrics, colors, and specific customization details.',
        s3Title: 'WE CRAFT YOUR PIECE',
        s3Desc: 'The pattern is drafted and the garment is carefully cut, assembled, and sewn in our studio with devoted craftsmanship.',
        s4Title: 'QUALITY CHECK',
        s4Desc: 'The finished garment undergoes rigorous review: structural seams, hemlines, pressings, and fit verification.',
        s5Title: 'DELIVERY',
        s5Desc: 'Your bespoke garment is packaged securely and delivered to your doorstep, ready to wear.',
      },
    },
    social: {
      tag: 'Social Community',
      title: 'Follow Our Atelier Journey',
      subtitle: 'Watch behind-the-scenes sewing, garment drafting, and client fittings on TikTok and Instagram.',
    },
    collection: {
      tag: 'Atelier Catalogue',
      title: 'The Collection',
      subtitle: 'Every garment is crafted in-house with fine materials, tailored to standard sizing or custom client measurements.',
      filterLabel: 'Filter:',
      all: 'All',
      dresses: 'Dresses',
      sets: 'Sets',
      tops: 'Tops',
      skirts: 'Skirts',
      customDesigns: 'Custom Designs',
      viewDetails: 'View Design Details',
      customFitAvailable: 'Custom Fit Available',
      customCalloutTitle: "Don't see the exact silhouette you envision?",
      customCalloutDesc: 'We design and construct original one-of-a-kind garments tailored to your exact measurements, fabric choices, and occasion.',
      customCalloutBtn: 'Request Custom Order',
    },
    customOrderPage: {
      tag: 'Bespoke Atelier Service',
      title: 'Custom Orders',
      subtitle: 'Your vision, meticulously brought to life. Tell us what you desire, share your measurements, or bring your personal inspiration.',
      directTitle: 'Prefer to talk directly?',
      directDesc: 'Send voice notes, reference photos, or quick questions directly to our designer on WhatsApp.',
      chatBtn: 'Chat on WhatsApp',
      formTitle: 'Custom Commission Details',
      formSubtitle: 'Fill in as much detail as you currently have. We will refine all specifics with you during our consultation.',
      nameLabel: 'Your Name *',
      phoneLabel: 'Phone / WhatsApp *',
      clothingTypeLabel: 'Clothing Type *',
      colorLabel: 'Preferred Color / Shade',
      fabricLabel: 'Preferred Fabric / Material',
      sizingLabel: 'Sizing Preference',
      standardSizing: 'Standard Sizing',
      exactMeasurements: 'Exact Measurements',
      bust: 'Bust (cm/in)',
      waist: 'Waist (cm/in)',
      hips: 'Hips (cm/in)',
      height: 'Height (cm/in)',
      descLabel: 'Description of Desired Design *',
      deliveryDateLabel: 'Preferred Delivery Date',
      inspirationLabel: 'Inspiration Photo (Optional)',
      uploadPlaceholder: 'Choose image from device',
      submitBtn: 'Submit Custom Order Request',
    },
    productDetail: {
      backBtn: 'Back to Collection',
      narrativeTitle: 'Design Narrative',
      fabricTitle: 'Fabric & Composition',
      selectSize: 'Select Size',
      colorway: 'Colorway:',
      customCapabilities: 'Atelier Customization Capabilities',
      requestWhatsapp: 'Request This Design on WhatsApp',
      commissionMeasurements: 'Commission with Custom Measurements',
      directInquiry: 'Or submit a direct atelier message',
      consultationNote: 'Because all pieces are individually crafted and customized to your requirements, exact pricing, fabric availability, and delivery schedules will be provided during your WhatsApp consultation.',
      completeLook: 'Complete The Look',
      appreciateTitle: 'You May Also Appreciate',
    },
    lookbook: {
      tag: 'Editorial Visual Archive',
      title: 'The Lookbook',
      subtitle: 'An artistic exploration of silhouette, movement, and material poetry. Click any editorial plate to inspect in full-screen.',
      editorialQuote: '"Clothing as a quiet statement of composure, sculpted by hands that understand the weight of silk and the honesty of linen."',
      exploreCollection: 'Explore Collection',
      commissionPiece: 'Commission Custom Piece',
    },
    about: {
      tag: 'Atelier Heritage & Craft',
      title: 'About [BRAND NAME]',
      subtitle: 'An independent fashion atelier dedicated to refined tailoring, contemporary silhouettes, and in-house craftsmanship.',
      chapter1Tag: 'Chapter 01',
      chapter1Title: 'The Atelier Genesis',
      chapter2Tag: 'Chapter 02',
      chapter2Title: 'The Designer & Tailor',
      quote: '"A true tailor doesn\'t ask the body to conform to the clothing; the clothing must honor the body."',
      principlesTag: 'Our Principles',
      principlesTitle: 'The Craftsmanship Standard',
      discoverTitle: 'Discover Our Garments First-Hand',
      discoverSubtitle: 'Explore our seasonal collection or inquire about a custom-made creation tailored just for you.',
    },
    contact: {
      tag: 'Direct Inquiries & Consultations',
      title: 'Contact The Atelier',
      subtitle: 'We are always delighted to discuss custom projects, sizing questions, or styling consultations.',
      fastestResponse: 'Fastest Response',
      whatsappTitle: 'WhatsApp Consultation',
      whatsappDesc: 'Chat directly with our designer. Send inspiration photos, voice notes, and discuss measurements in real-time.',
      directLine: 'Direct Line:',
      studioLocation: 'Studio & Atelier Location',
      emailLabel: 'Electronic Mail',
      sendMsgTitle: 'Send a Message',
      sendMsgSubtitle: 'For general inquiries, collaborations, or bespoke design questions.',
      nameLabel: 'Your Name *',
      emailInputLabel: 'Email Address *',
      messageLabel: 'Your Message *',
      sendBtn: 'Send Atelier Message',
      faqTag: 'Atelier Information',
      faqTitle: 'Frequently Asked Questions',
    },
    footer: {
      tagline: 'Modern Fashion & Bespoke Tailoring',
      desc: 'Contemporary garments designed and sewn in-house. Crafting modern silhouettes, customized measurements, and timeless pieces.',
      navHeading: 'Navigation',
      connectHeading: 'Connect',
      circleHeading: 'The Atelier Circle',
      circleDesc: 'Receive private previews of new seasonal capsules, fabric releases, and bespoke commission openings.',
      circleThanks: 'Thank you for joining our private circle.',
      rights: 'In-house craftsmanship & design. All rights reserved.',
      tailoredWith: 'Tailored With Intention',
    },
    whatsappMessages: {
      productInquiry: "Hello, I'm interested in {design}. I'd like to know more about availability, customization and pricing.",
      customInquiry: 'Hello, I would like to inquire about a custom clothing order. I have specific design and measurement preferences to discuss.',
      generalInquiry: "Hello, I'm visiting the [BRAND NAME] website and would like to learn more about your designs and custom orders.",
    },
  },

  // ================= FRENCH =================
  fr: {
    announcement: {
      banner: 'Confection Sur-Mesure & Atelier Artisanal',
      delivering: 'Livraison Internationale depuis [LOCATION]',
    },
    nav: {
      home: 'Accueil',
      collection: 'Collection',
      customOrders: 'Sur Mesure',
      lookbook: 'Lookbook',
      about: 'Maison',
      contact: 'Contact',
      customOrderBtn: 'Sur Mesure',
      chatWhatsapp: 'WhatsApp',
    },
    hero: {
      badge: 'Création & Haute Confection en Atelier',
      atelier: 'Maison [BRAND NAME]',
      headlinePart1: 'Moderne.',
      headlinePart2: 'Élégant.',
      headlinePart3: 'Fait Pour Vous.',
      explore: 'Découvrir la Collection',
      customOrder: 'Commander Sur Mesure',
      scrollDiscover: 'Défiler pour Explorer',
    },
    featured: {
      tag: 'Sélection Exclusive',
      title: 'Créations Vedettes',
      viewAll: 'Voir Toute la Collection',
      inHouseCut: 'Coupé en Atelier',
      inspect: 'Examiner',
      quote: '"Chaque pièce est dessinée, coupée et cousue dans notre atelier avec un dévouement absolu."',
      exploreCategories: 'Explorer Toutes les Catégories',
    },
    bespoke: {
      tag: 'Commande Personnalisée',
      titlePart1: 'Votre Vision.',
      titlePart2: 'Notre Savoir-Faire.',
      description: 'Chaque vêtement étant imaginé et confectionné dans notre propre atelier, vous n\'êtes pas limité aux tailles standard. Apportez votre inspiration originale ou personnalisez nos modèles selon vos mesures exactes.',
      requestBtn: 'Demander une Confection Sur Mesure',
      pillars: {
        measurementsTitle: 'Prise de Mesures Précise',
        measurementsDesc: 'Vêtements ajustés à votre morphologie exacte pour une allure souveraine.',
        fabricsTitle: 'Tissus & Nuanciers Raffinés',
        fabricsDesc: 'Soies pures, lins lavés, lainages vierges ou teintes personnalisées sur demande.',
        silhouetteTitle: 'Coupes & Finitions Personnalisées',
        silhouetteDesc: 'Ajustement des ourlets, décolletés, manches et doublures selon votre sensibilité.',
        draftingTitle: 'Patronage Manuel',
        draftingDesc: 'Chaque patron est tracé à la main dans notre atelier, loin de la production de masse.',
      },
    },
    story: {
      tag: 'Philosophie de l\'Atelier',
      titlePart1: 'Créé Avec',
      titlePart2: 'Intention.',
      quote: '"Quand un vêtement est coupé pour votre corps seul, votre démarche se transforme. Cette assurance tranquille est la raison d\'être de notre métier."',
      author: '— Créateur & Tailleur de [BRAND NAME]',
      readMore: 'Lire l\'Histoire de l\'Atelier',
    },
    howItWorks: {
      tag: 'L\'Expérience Sur-Mesure',
      title: 'Comment Ça Fonctionne',
      subtitle: 'De l\'inspiration initiale à la livraison finale — un parcours intime pensé pour vous.',
      beginBtn: 'Commencer Votre Commande',
      steps: {
        s1Title: '01 — CHOISISSEZ VOTRE STYLE',
        s1Desc: 'Parcourez notre collection ou partagez vos propres photos d\'inspiration, croquis ou envies.',
        s2Title: '02 — EXPRIMEZ VOS SOUHAITS',
        s2Desc: 'Définissons ensemble la coupe, vos mesures, les tissus, les coloris et les finitions.',
        s3Title: '03 — FAÇONNAGE EN ATELIER',
        s3Desc: 'Le patron est tracé et le vêtement est soigneusement assemblé et cousu dans notre studio.',
        s4Title: '04 — CONTRÔLE QUALITÉ',
        s4Desc: 'Vérification méticuleuse des coutures anglaises, des ourlets invisibles et du tombé.',
        s5Title: '05 — LIVRAISON SOIGNÉE',
        s5Desc: 'Votre création est emballée avec précaution et livrée à votre porte, prête à être portée.',
      },
    },
    social: {
      tag: 'Communauté',
      title: 'Suivez la Vie de l\'Atelier',
      subtitle: 'Découvrez les coulisses de la couture, du patronage et des essayages sur TikTok et Instagram.',
    },
    collection: {
      tag: 'Catalogue Atelier',
      title: 'La Collection',
      subtitle: 'Chaque pièce est cousue en atelier à partir de matières nobles, disponible en tailles standard ou sur vos mesures personnelles.',
      filterLabel: 'Filtrer :',
      all: 'Tout',
      dresses: 'Robes',
      sets: 'Ensembles',
      tops: 'Hauts',
      skirts: 'Jupes',
      customDesigns: 'Sur Mesure',
      viewDetails: 'Détails du Modèle',
      customFitAvailable: 'Ajustement Sur Mesure',
      customCalloutTitle: 'Vous recherchez une silhouette sur mesure ?',
      customCalloutDesc: 'Nous imaginons et confectionnons des pièces uniques selon vos mesures, votre choix d\'étoffes et votre événement.',
      customCalloutBtn: 'Commander Sur Mesure',
    },
    customOrderPage: {
      tag: 'Service Haute Confection',
      title: 'Commandes Sur Mesure',
      subtitle: 'Votre vision sublimée. Décrivez votre projet, renseignez vos mensurations ou transmettez vos inspirations.',
      directTitle: 'Vous préférez échanger directement ?',
      directDesc: 'Envoyez des messages vocaux, des photos ou vos questions directement à notre créateur sur WhatsApp.',
      chatBtn: 'Discuter sur WhatsApp',
      formTitle: 'Détails de Votre Commande',
      formSubtitle: 'Indiquez les détails souhaités. Nous affinerons l\'ensemble lors de notre consultation personnalisée.',
      nameLabel: 'Votre Nom *',
      phoneLabel: 'Téléphone / WhatsApp *',
      clothingTypeLabel: 'Type de Pièce *',
      colorLabel: 'Teinte Souhaitée',
      fabricLabel: 'Matière / Tissu Souhaité',
      sizingLabel: 'Mode de Tailles',
      standardSizing: 'Taille Standard',
      exactMeasurements: 'Mesures Exactes',
      bust: 'Tour de Poitrine',
      waist: 'Tour de Taille',
      hips: 'Tour de Bassin',
      height: 'Stature / Hauteur',
      descLabel: 'Description du Modèle Souhaité *',
      deliveryDateLabel: 'Date de Livraison Souhaitée',
      inspirationLabel: 'Photo d\'Inspiration (Optionnel)',
      uploadPlaceholder: 'Choisir une photo sur votre appareil',
      submitBtn: 'Envoyer la Demande Sur Mesure',
    },
    productDetail: {
      backBtn: 'Retour à la Collection',
      narrativeTitle: 'Récit de Conception',
      fabricTitle: 'Matières & Composition',
      selectSize: 'Choisir la Taille',
      colorway: 'Coloris :',
      customCapabilities: 'Possibilités de Personnalisation',
      requestWhatsapp: 'Demander cette Pièce sur WhatsApp',
      commissionMeasurements: 'Commander à Mes Mesures',
      directInquiry: 'Ou envoyer un message à l\'atelier',
      consultationNote: 'Chaque pièce étant confectionnée individuellement, les tarifs précis, disponibilités des matières et délais vous seront détaillés lors de votre consultation WhatsApp.',
      completeLook: 'Compléter la Silhouette',
      appreciateTitle: 'Vous Aimerez Aussi',
    },
    lookbook: {
      tag: 'Archives Visuelles',
      title: 'Le Lookbook',
      subtitle: 'Une exploration poétique des lignes, de la fluidité et des matières. Cliquez sur une planche pour l\'agrandir.',
      editorialQuote: '"Le vêtement comme une affirmation sereine d\'élégance, sculpté par des mains attentives au poids de la soie."',
      exploreCollection: 'Explorer la Collection',
      commissionPiece: 'Commander une Pièce Unique',
    },
    about: {
      tag: 'Héritage & Métier',
      title: 'Maison [BRAND NAME]',
      subtitle: 'Un atelier de création indépendant consacré au tombé impeccable, aux coupes modernes et à la confection artisanale.',
      chapter1Tag: 'Chapitre 01',
      chapter1Title: 'La Genèse de l\'Atelier',
      chapter2Tag: 'Chapitre 02',
      chapter2Title: 'Le Créateur & Tailleur',
      quote: '"Un véritable tailleur ne demande pas au corps de s\'adapter au tissu ; le tissu doit sublimer le corps."',
      principlesTag: 'Nos Valeurs',
      principlesTitle: 'L\'Exigence de l\'Atelier',
      discoverTitle: 'Découvrez Nos Pièces',
      discoverSubtitle: 'Explorez nos silhouettes de saison ou imaginez une création personnalisée conçue pour vous.',
    },
    contact: {
      tag: 'Échanges & Rendez-Vous',
      title: 'Contacter l\'Atelier',
      subtitle: 'Nous serons enchantés d\'échanger au sujet de vos créations personnalisées ou de vos questions de taille.',
      fastestResponse: 'Réponse Rapide',
      whatsappTitle: 'Consultation WhatsApp',
      whatsappDesc: 'Échangez directement avec notre tailleur. Partagez vos photos d\'inspiration et échangez en direct.',
      directLine: 'Ligne Directe :',
      studioLocation: 'Localisation de l\'Atelier',
      emailLabel: 'Courrier Électronique',
      sendMsgTitle: 'Laisser un Message',
      sendMsgSubtitle: 'Pour toute demande générale, collaboration ou projet sur mesure.',
      nameLabel: 'Votre Nom *',
      emailInputLabel: 'Adresse E-mail *',
      messageLabel: 'Votre Message *',
      sendBtn: 'Transmettre le Message',
      faqTag: 'Renseignements',
      faqTitle: 'Questions Fréquentes',
    },
    footer: {
      tagline: 'Mode Contemporaine & Confection Sur Mesure',
      desc: 'Pièces modernes pensées et cousues au sein de notre atelier. Lignes pures, coupes adaptées et finitions intemporelles.',
      navHeading: 'Navigation',
      connectHeading: 'Nous Suivre',
      circleHeading: 'Le Cercle Privé',
      circleDesc: 'Recevez les avant-premières de nos capsules, arrivages d\'étoffes et ouvertures de carnets de commande.',
      circleThanks: 'Merci d\'avoir rejoint notre cercle privé.',
      rights: 'Création et confection en atelier. Tous droits réservés.',
      tailoredWith: 'Cousu Avec Intention',
    },
    whatsappMessages: {
      productInquiry: "Bonjour, je suis intéressé(e) par {design}. J'aimerais en savoir plus sur les disponibilités, la personnalisation et les tarifs.",
      customInquiry: "Bonjour, j'aimerais me renseigner pour une commande de vêtement sur mesure. J'ai des préférences de coupe et de mesures à vous soumettre.",
      generalInquiry: "Bonjour, je visite le site [BRAND NAME] et souhaite en savoir plus sur vos collections et créations sur mesure.",
    },
  },

  // ================= ARABIC =================
  ar: {
    announcement: {
      banner: 'تصميم وحياكة راقية في مشغلنا الخاص • تفصيل مخصص حسب القياس',
      delivering: 'توصيل لجميع أنحاء العالم من [LOCATION]',
    },
    nav: {
      home: 'الرئيسية',
      collection: 'المجموعة',
      customOrders: 'تفصيل خاص',
      lookbook: 'كتالوج الإطلالات',
      about: 'عن الدار',
      contact: 'تواصل معنا',
      customOrderBtn: 'طلب تفصيل',
      chatWhatsapp: 'واتساب',
    },
    hero: {
      badge: 'تصميم وحياكة يدوية خاصة داخل المشغل',
      atelier: 'دار [BRAND NAME] للأزياء',
      headlinePart1: 'عصرية.',
      headlinePart2: 'أنيقة.',
      headlinePart3: 'صُممت لأجلك.',
      explore: 'استكشف المجموعة',
      customOrder: 'طلب تفصيل خاص',
      scrollDiscover: 'مرر للأسفل للاكتشاف',
    },
    featured: {
      tag: 'مختارات مميزة',
      title: 'تصاميم مختارة',
      viewAll: 'عرض كامل المجموعة',
      inHouseCut: 'قص وحياكة يدوية',
      inspect: 'معاينة',
      quote: '"كل قطعة تُرسم وتُقص وتُحاك في مشغلنا بعناية حرفية فائقة."',
      exploreCategories: 'استكشاف جميع الأقسام',
    },
    bespoke: {
      tag: 'خدمة التفصيل المخصص',
      titlePart1: 'رؤيتك الخاصة.',
      titlePart2: 'وحرفيتنا المتقنة.',
      description: 'نظراً لأن جميع القطع تُصمم وتُحاك داخل مشغلنا الخاص، فلست مقيداً بالمقاسات الجاهزة. يمكنك ابتكار فكرة جديدة كلياً أو تعديل أي تصميم من مجموعتنا وفقاً لقياساتك واختياراتك المفضلة.',
      requestBtn: 'طلب تفصيل قطعة خاصة',
      pillars: {
        measurementsTitle: 'دقة المقاسات',
        measurementsDesc: 'قطع مصممة ومحاكة خصيصاً لتناسب تفاصيل قوامك بدقة وثقة.',
        fabricsTitle: 'أقمشة وألوان منتقاة',
        fabricsDesc: 'حرير خالص، كتان طبيعي مغسول، صوف فاخر أو درجات ألوان مخصصة.',
        silhouetteTitle: 'قصات وتفاصيل مخصصة',
        silhouetteDesc: 'إمكانية تعديل الأطوال، الياقات، الأكمام والبطانات وفق ذوقك الشخصي.',
        draftingTitle: 'رسم الباترون يدوياً',
        draftingDesc: 'كل باترون يُرسم ويُقص يدوياً في مشغلنا بعيداً عن الإنتاج التجاري السريع.',
      },
    },
    story: {
      tag: 'فلسفة المشغل',
      titlePart1: 'صُنعت بحرفية',
      titlePart2: 'وشغف حقيقي.',
      quote: '"عندما تُحاك القطعة لقوامك تحديداً، تكتسب حضوراً وهيبة فريدة. هذه الثقة الهادئة هي جوهر عملنا."',
      author: '— مصمم ومفصل دار [BRAND NAME]',
      readMore: 'قراءة قصة المشغل كاملة',
    },
    howItWorks: {
      tag: 'تجربة التفصيل الراقي',
      title: 'كيف نعمل',
      subtitle: 'من الفكرة الأولى وحتى استلام القطعة — تجربة شخصية مصممة خصيصاً لك.',
      beginBtn: 'ابدأ طلبك الخاص',
      steps: {
        s1Title: '٠١ — اختر أسلوبك',
        s1Desc: 'تصفح تصاميم مجموعتنا أو شاركنا صور إلهامك وتطلعاتك الخاصة.',
        s2Title: '٠٢ — شاركنا تفاصيلك',
        s2Desc: 'نناقش معاً القصة، القياسات الدقيقة، خامات الأقمشة، والألوان المرغوبة.',
        s3Title: '٠٣ — الحياكة في المشغل',
        s3Desc: 'يتم رسم الباترون وقص القماش وحياكة القطعة بعناية حرفية متقنة.',
        s4Title: '٠٤ — تدقيق الجودة',
        s4Desc: 'مراجعة دقيقة لدرزات الخياطة، الأطراف، الكي النهائي وسلامة المظهر العام.',
        s5Title: '٠٥ — التسليم والتوصيل',
        s5Desc: 'تغليف راقٍ وتوصيل آمن إلى باب منزلك جاهزة للارتداء.',
      },
    },
    social: {
      tag: 'مجتمعنا',
      title: 'تابع كواليس المشغل',
      subtitle: 'شاهد مراحل القص والخياطة وتجارب القياس على تيك توك وإنستغرام.',
    },
    collection: {
      tag: 'كتالوج التصاميم',
      title: 'المجموعة',
      subtitle: 'كل قطعة محاكة يدوياً في مشغلنا من أجود الخامات، متوفرة بمقاسات جاهزة أو بتفصيل حسب مقاساتك.',
      filterLabel: 'تصفية:',
      all: 'الكل',
      dresses: 'فساتين',
      sets: 'أطقم',
      tops: 'بلوزات وتوبات',
      skirts: 'تنانير',
      customDesigns: 'تصاميم مخصصة',
      viewDetails: 'عرض تفاصيل القطعة',
      customFitAvailable: 'إمكانية التفصيل على المقاس',
      customCalloutTitle: 'هل تبحثين عن تصميم خاص لم تجديه؟',
      customCalloutDesc: 'نصمم ونفصل قطعاً فريدة من نوعها تلائم مناسباتك وقياساتك وخيارات الأقمشة المفضلة لديك.',
      customCalloutBtn: 'طلب تفصيل خاص',
    },
    customOrderPage: {
      tag: 'خدمة المشغل الخاصة',
      title: 'الطلبات الخاصة',
      subtitle: 'رؤيتك للأناقة تتحول إلى واقع. شاركنا أفكارك، قياساتك، أو صور إلهامك.',
      directTitle: 'تفضلين التحدث مباشرة؟',
      directDesc: 'أرسلي رسائل صوتية أو صور أو استفسارات فورية مباشرة إلى المصمم عبر واتساب.',
      chatBtn: 'محادثة عبر واتساب',
      formTitle: 'تفاصيل طلب التفصيل',
      formSubtitle: 'املأي التفاصيل المتاحة لديك، وسنقوم بتنسيق وتأكيد كافة النقاط خلال الاستشارة الشخصية.',
      nameLabel: 'الاسم الكريم *',
      phoneLabel: 'رقم الهاتف / واتساب *',
      clothingTypeLabel: 'نوع القطعة *',
      colorLabel: 'اللون أو الدرجة المفضلة',
      fabricLabel: 'القماش أو الخامة المرغوبة',
      sizingLabel: 'طريقة تحديد القياس',
      standardSizing: 'مقاس قياسي',
      exactMeasurements: 'قياسات تفصيلية دقيقة',
      bust: 'محيط الصدر',
      waist: 'محيط الخصر',
      hips: 'محيط الأرداف',
      height: 'الطول الكلي',
      descLabel: 'وصف التصميم المرغوب *',
      deliveryDateLabel: 'تاريخ التسليم المفضل',
      inspirationLabel: 'صورة مرجعية أو تصميم (اختياري)',
      uploadPlaceholder: 'اختيار صورة من جهازك',
      submitBtn: 'إرسال طلب التفصيل',
    },
    productDetail: {
      backBtn: 'العودة إلى المجموعة',
      narrativeTitle: 'فلسفة التصميم',
      fabricTitle: 'الخامة والمكونات',
      selectSize: 'اختيار المقاس',
      colorway: 'اللون:',
      customCapabilities: 'خيارات التعديل والتخصيص',
      requestWhatsapp: 'طلب هذه القطعة عبر واتساب',
      commissionMeasurements: 'تفصيل القطعة بقياساتي الخاصة',
      directInquiry: 'أو إرسال رسالة مباشرة للمشغل',
      consultationNote: 'نظراً لأن جميع القطع تُحاك يدوياً وتُفصل خصيصاً لك، سيتم تأكيد السعر الدقيق وتوفر الأقمشة وموعد التسليم خلال استشارة واتساب.',
      completeLook: 'تنسيق الإطلالة',
      appreciateTitle: 'قد ينال إعجابك أيضاً',
    },
    lookbook: {
      tag: 'الأرشيف المصور',
      title: 'كتالوج الإطلالات',
      subtitle: 'استكشاف فني للقصات، والانسيابية وسحر الأقمشة. انقر على أي لوحة لمعاينتها بحجم الشاشة الكامل.',
      editorialQuote: '"الملابس كتعبير هادئ عن الاتزان، تُصاغ بأيدي تُدرك ثقل الحرير ونقاء الكتان."',
      exploreCollection: 'استكشف المجموعة',
      commissionPiece: 'طلب تصميم قطعة حصرية',
    },
    about: {
      tag: 'تاريخ الدار وأصول الحرفة',
      title: 'عن دار [BRAND NAME]',
      subtitle: 'مشغل أزياء مستقل مكرس للقصات الراقية، والحياكة العصرية المتقنة.',
      chapter1Tag: 'الفصل الأول',
      chapter1Title: 'انطلاقة المشغل',
      chapter2Tag: 'الفصل الثاني',
      chapter2Title: 'المصمم والترزي المحترف',
      quote: '"المفصل الحقيقي لا يطلب من الجسد أن يتطابق مع الثوب؛ بل يجب على الثوب أن يحتفي بالجسد."',
      principlesTag: 'مبادئنا',
      principlesTitle: 'معايير الإتقان في الحياكة',
      discoverTitle: 'تعرف على تصاميمنا عن قرب',
      discoverSubtitle: 'اكتشف مجموعتنا الموسمية أو اطلب تصميماً فخماً صُمم خصيصاً لك.',
    },
    contact: {
      tag: 'الاستفسارات والاستشارات',
      title: 'تواصل مع المشغل',
      subtitle: 'يسعدنا دائماً استقبال استفساراتكم بخصوص التصاميم المخصصة، القياسات، أو الاستشارات التنسيقية.',
      fastestResponse: 'الرد الأسرع',
      whatsappTitle: 'استشارة فورية عبر واتساب',
      whatsappDesc: 'تحدث مباشرة مع المصمم، شارك الصور والملاحظات الصوتية وناقش القياسات في الوقت الفعلي.',
      directLine: 'الخط المباشر:',
      studioLocation: 'موقع المشغل والاستوديو',
      emailLabel: 'البريد الإلكتروني',
      sendMsgTitle: 'إرسال رسالة',
      sendMsgSubtitle: 'للاستفسارات العامة أو التعاون أو الأسئلة حول التصاميم.',
      nameLabel: 'الاسم *',
      emailInputLabel: 'البريد الإلكتروني *',
      messageLabel: 'نص الرسالة *',
      sendBtn: 'إرسال الرسالة إلى المشغل',
      faqTag: 'معلومات عامة',
      faqTitle: 'الأسئلة الشائعة',
    },
    footer: {
      tagline: 'أزياء عصرية وخياطة راقية حسب الطلب',
      desc: 'تصاميم حديثة تُحاك وتُفصل داخل مشغلنا. قصات مريحة وقياسات مخصصة تمنحك إطلالة فريدة ودائمة.',
      navHeading: 'أقسام الموقع',
      connectHeading: 'تابعنا',
      circleHeading: 'دائرة المشغل الخاصة',
      circleDesc: 'احصل على معاينات حصرية للمجموعات الجديدة وتوفر الأقمشة وإتاحة مواعيد التفصيل.',
      circleThanks: 'شكراً لانضمامك إلى دائرتنا الخاصة.',
      rights: 'تصميم وحياكة داخل المشغل. جميع الحقوق محفوظة.',
      tailoredWith: 'حِيكت بشغف وإتقان',
    },
    whatsappMessages: {
      productInquiry: 'مرحباً، أنا مهتم بـ {design}. أود معرفة المزيد عن التوفر والتفصيل المخصص والأسعار.',
      customInquiry: 'مرحباً، أود الاستفسار عن طلب ملابس بتفصيل خاص. لدي تفضيلات معينة بشأن التصميم والقياسات أود مناقشتها.',
      generalInquiry: 'مرحباً، أقوم بزيارة موقع [BRAND NAME] وأود معرفة المزيد عن تصاميمكم وخدمات التفصيل الخاص.',
    },
  },

  // ================= AMHARIC =================
  am: {
    announcement: {
      banner: 'በቤት ውስጥ የተሰፋ የፋሽን ዲዛይን እና በልክ የሚዘጋጅ ልብስ',
      delivering: 'ከ [LOCATION] በመላው ዓለም እናደርሳለን',
    },
    nav: {
      home: 'ዋና ገጽ',
      collection: 'ስብስቦች',
      customOrders: 'በትዕዛዝ የሚሰፋ',
      lookbook: 'ሉክቡክ',
      about: 'ስለ እኛ',
      contact: 'አግኙን',
      customOrderBtn: 'በትዕዛዝ ማሰፋት',
      chatWhatsapp: 'ዋትስአፕ',
    },
    hero: {
      badge: 'በስቱዲዮ ውስጥ የሚዘጋጅ የጥበብ ዲዛይን እና ስፌት',
      atelier: '[BRAND NAME] አቴሌየር',
      headlinePart1: 'ዘመናዊ።',
      headlinePart2: 'ውብ።',
      headlinePart3: 'ለእርስዎ የተሰራ።',
      explore: 'ስብስቦችን ይመልከቱ',
      customOrder: 'በትዕዛዝ ማዘዝ',
      scrollDiscover: 'ለማየት ወደ ታች ይሸብልሉ',
    },
    featured: {
      tag: 'ምርጥ ምርጫዎች',
      title: 'ተወዳጅ ዲዛይኖች',
      viewAll: 'ሙሉ ስብስቡን ይመልከቱ',
      inHouseCut: 'በእጅ የተቆረጠና የተሰፋ',
      inspect: 'ይመርምሩ',
      quote: '"እያንዳንዱ ልብስ በስቱዲዮአችን ውስጥ በከፍተኛ ጥንቃቄ እና ጥበብ የተሰራ ነው።"',
      exploreCategories: 'ሁሉንም ምድቦች ይመልከቱ',
    },
    bespoke: {
      tag: 'የልዩ ትዕዛዝ አገልግሎት',
      titlePart1: 'የእርስዎ ምርጫ።',
      titlePart2: 'የእኛ ጥበብ።',
      description: 'እያንዳንዱ ልብስ በራሳችን ስቱዲዮ ውስጥ ስለሚዘጋጅ እና ስለሚሰፋ፣ ዝግጁ በሆኑ መደበኛ ልኬቶች ብቻ አይገደቡም። የራስዎን አዲስ ንድፍ ይዘው ይምጡ ወይም ከስብስቦቻችን መካከል እንደ ፍላጎትዎ አስተካክለን እንሰራለን።',
      requestBtn: 'የልዩ ትዕዛዝ ጥያቄ ያቅርቡ',
      pillars: {
        measurementsTitle: 'ትክክለኛ ልኬት',
        measurementsDesc: 'ለእርስዎ ቁመና በትክክል የተስተካከለ እና ምቾት የሚሰጥ ስፌት።',
        fabricsTitle: 'ምርጥ ጨርቆች እና ቀለሞች',
        fabricsDesc: 'ከንጹሕ ሐር፣ የተመረጠ ከታን፣ የበግ ሱፍ ወይም በፍላጎትዎ የተመረጡ ቀለሞች።',
        silhouetteTitle: 'የቅርጽ እና የሞዴል ማስተካከያ',
        silhouetteDesc: 'የቀሚስ ርዝመት፣ አንገት፣ እጅጌ እና የውስጥ ልባስ እንደ ፍላጎትዎ ይስተካከላል።',
        draftingTitle: 'በእጅ የሚዘጋጅ ንድፍ',
        draftingDesc: 'እያንዳንዱ ዲዛይን በስቱዲዮአችን በእጅ የሚቀረጽ እንጂ በብዛት በፋብሪካ የሚመረት አይደለም።',
      },
    },
    story: {
      tag: 'የስቱዲዮአችን ፍልስፍና',
      titlePart1: 'በጥንቃቄ እና',
      titlePart2: 'በፍቅር የተሰራ።',
      quote: '"አንድ ልብስ ለእርስዎ ቁመና ብቻ ሲሰፋ ሙሉ በሙሉ በራስ መተማመን ያጎናጽፋል። ይህ የረጋ ኩራት የእኛ የስፌት ጥበብ ዋና ዓላማ ነው።"',
      author: '— [BRAND NAME] ዲዛይነር እና ሰፊ',
      readMore: 'ሙሉውን ታሪክ ያንብቡ',
    },
    howItWorks: {
      tag: 'የትዕዛዝ ሂደት',
      title: 'እንዴት እንደሚሰራ',
      subtitle: 'ከመጀመሪያው ውይይት እስከ ማድረሻው ድረስ — ለእርስዎ የተመቻቸ ፈጣን እና አስተማማኝ ጉዞ።',
      beginBtn: 'ትዕዛዝዎን ይጀምሩ',
      steps: {
        s1Title: '01 — ዘይቤዎን ይምረጡ',
        s1Desc: 'ያሉንን ዲዛይኖች ይመልከቱ ወይም የራስዎን ፎቶ፣ ንድፍ እና ሃሳብ ይዘው ይምጡ።',
        s2Title: '02 — ፍላጎትዎን ይንገሩን',
        s2Desc: 'የሚፈልጉትን የልብስ አይነት፣ ትክክለኛ ልኬት፣ የጨርቅ ምርጫ እና ቀለሞችን እንወያያለን።',
        s3Title: '03 — በስቱዲዮ መስፋት',
        s3Desc: 'ንድፉ ተዘጋጅቶ ልብሱ በጥንቃቄ ተቆርጦ እና ተሰፍቶ ይዘጋጃል።',
        s4Title: '04 — የጥራት ቁጥጥር',
        s4Desc: 'የስፌት ጥራት፣ ርዝመት እና አጠቃላይ ውበት በጥንቃቄ ይመረመራል።',
        s5Title: '05 — ማድረስ',
        s5Desc: 'የተጠናቀቀው ልብስ በሚያምር ማሸጊያ ተጠቅልሎ እስከ ደጃፍዎ ይደርሳል።',
      },
    },
    social: {
      tag: 'የማህበረሰብ ገጽ',
      title: 'የስራችንን ሂደት ይከታተሉ',
      subtitle: 'የስፌት ሂደትን፣ የጨርቅ አቆራረጥን እና የደንበኞችን አልባሳት በቲክቶክ እና ኢንስታግራም ይመልከቱ።',
    },
    collection: {
      tag: 'የዲዛይን ካታሎግ',
      title: 'የልብስ ስብስቦች',
      subtitle: 'እያንዳንዱ ልብስ ከጥራት ባላቸው ጨርቆች በስቱዲዮአችን የሚሰፋ ሲሆን በመደበኛ ልኬት ወይም በራስዎ ልክ ይዘጋጃል።',
      filterLabel: 'ማጣሪያ:',
      all: 'ሁሉም',
      dresses: 'ቀሚሶች',
      sets: 'ሱፍ እና ስብስቦች',
      tops: 'ሸሚዞች እና ቶፖች',
      skirts: 'ጉርዶች',
      customDesigns: 'የልዩ ትዕዛዝ ዲዛይኖች',
      viewDetails: 'ዝርዝሩን ይመልከቱ',
      customFitAvailable: 'በልክ የሚሰፋ ዝግጁ ነው',
      customCalloutTitle: 'የሚፈልጉትን ዓይነት ልብስ አላገኙም?',
      customCalloutDesc: 'ለእርስዎ ልዩ ዝግጅት ወይም ቀን የሚስማማ፣ በእርስዎ ልክ እና ምርጫ የተዘጋጀ አዲስ ዲዛይን እንሰራለን።',
      customCalloutBtn: 'በትዕዛዝ ማዘዝ',
    },
    customOrderPage: {
      tag: 'የልዩ ትዕዛዝ ስቱዲዮ',
      title: 'በትዕዛዝ ማሰፋት',
      subtitle: 'የህልምዎን ልብስ እውን እናደርጋለን። ፍላጎትዎን ይንገሩን፣ ልኬትዎን ያጋሩን ወይም ምሳሌ ፎቶ ይላኩልን።',
      directTitle: 'በቀጥታ መወያየት ይፈልጋሉ?',
      directDesc: 'በዋትስአፕ የድምጽ መልዕክት፣ የፎቶ ምሳሌ ወይም ፈጣን ጥያቄ በቀጥታ ለዲዛይነራችን ይላኩ።',
      chatBtn: 'በዋትስአፕ ያውሩ',
      formTitle: 'የትዕዛዝ ዝርዝር መረጃ',
      formSubtitle: 'ያለዎትን መረጃ ይሙሉ፤ በቀጣይ በሚኖረን ውይይት ሙሉ ዝርዝሩን አብረን እናስተካክላለን።',
      nameLabel: 'ሙሉ ስምዎ *',
      phoneLabel: 'ስልክ / ዋትስአፕ *',
      clothingTypeLabel: 'የልብስ ዓይነት *',
      colorLabel: 'የሚመርጡት ቀለም',
      fabricLabel: 'የሚመርጡት ጨርቅ',
      sizingLabel: 'የልኬት ምርጫ',
      standardSizing: 'መደበኛ ልኬት',
      exactMeasurements: 'ትክክለኛ የሰውነት ልኬት',
      bust: 'የደረረት ልክ',
      waist: 'የወገብ ልክ',
      hips: 'የዳሌ ልክ',
      height: 'ቁመት',
      descLabel: 'የሚፈልጉት የልብስ ዲዛይን ገለጻ *',
      deliveryDateLabel: 'የሚፈለግበት ቀን',
      inspirationLabel: 'የልብስ ፎቶ ምሳሌ (አስፈላጊ ከሆነ)',
      uploadPlaceholder: 'ፎቶ ከስልክዎ ወይም ከኮምፒውተርዎ ይምረጡ',
      submitBtn: 'የትዕዛዝ ጥያቄውን ይላኩ',
    },
    productDetail: {
      backBtn: 'ወደ ስብስቦች ይመለሱ',
      narrativeTitle: 'የዲዛይን ታሪክ',
      fabricTitle: 'የጨርቅ ዓይነት እና ዝርዝር',
      selectSize: 'መጠን ይምረጡ',
      colorway: 'ቀለም:',
      customCapabilities: 'የማስተካከያ አማራጮች',
      requestWhatsapp: 'ይህንን ዲዛይን በዋትስአፕ ይጠይቁ',
      commissionMeasurements: 'በራስዎ ልኬት ያሰፉ',
      directInquiry: 'ወይም መልዕክት በቀጥታ ለስቱዲዮው ይላኩ',
      consultationNote: 'ሁሉም ልብሶች በተናጠል በእጅ ስለሚሰፉ፣ ትክክለኛው ዋጋ፣ የጨርቅ ዝግጁነት እና የማድረሻ ጊዜ በዋትስአፕ ውይይት ወቅት ይገለጻል።',
      completeLook: 'የሚያምሩ ተጨማሪዎች',
      appreciateTitle: 'ሊወዱት የሚችሉት',
    },
    lookbook: {
      tag: 'የፎቶ ማህደር',
      title: 'ሉክቡክ',
      subtitle: 'የቅርጽ፣ የእንቅስቃሴ እና የጥበብ ውህደት። ፎቶዎችን በትልቅ መጠን ለማየት ይጫኑ።',
      editorialQuote: '"ልብስ የሰከነ ውበት እና ግርማ መገለጫ ነው፤ በሐር እና በከታን የተዋበ ጥበብ።"',
      exploreCollection: 'ስብስቦችን ይመልከቱ',
      commissionPiece: 'የራስዎን ልዩ ልብስ ያሰፉ',
    },
    about: {
      tag: 'የእኛ ታሪክ እና ጥበብ',
      title: 'ስለ [BRAND NAME]',
      subtitle: 'ለጥራት ስፌት፣ ለዘመናዊ ቅርጽ እና ለእጅ ጥበብ የተሰጠ ገለልተኛ የፋሽን ስቱዲዮ።',
      chapter1Tag: 'ምዕራፍ 01',
      chapter1Title: 'የስቱዲዮው አጀማመር',
      chapter2Tag: 'ምዕራፍ 02',
      chapter2Title: 'ዲዛይነሩ እና ባለሙያው',
      quote: '"እውነተኛ ሰፊ ሰውነት ከልብሱ ጋር እንዲስማማ አይጠይቅም፤ ልብሱ የሰውን ቁመና ማድነቅ አለበት።"',
      principlesTag: 'መርሆዎቻችን',
      principlesTitle: 'የጥራት ደረጃዎቻችን',
      discoverTitle: 'ስራዎቻችንን ይመልከቱ',
      discoverSubtitle: 'የዘመኑን ስብስቦች ይመልከቱ ወይም ለእርስዎ ብቻ የሚሆን ልብስ ያሰፉ።',
    },
    contact: {
      tag: 'ቀጥታ ግንኙነት እና ማማከር',
      title: 'ስቱዲዮአችንን ያግኙ',
      subtitle: 'ስለ ልዩ ትዕዛዝ፣ ስለ ልኬት ወይም ስለ አሰራር ለመወያየት ሁልጊዜ ዝግጁ ነን።',
      fastestResponse: 'ፈጣን ምላሽ',
      whatsappTitle: 'የዋትስአፕ ቀጥታ ግንኙነት',
      whatsappDesc: 'ከዲዛይነራችን ጋር በቀጥታ ይነጋገሩ። ፎቶዎችን፣ የድምፅ መልዕክቶችን ይላኩ እና ልኬቶችን በቅጽበት ይወያዩ።',
      directLine: 'ቀጥታ ስልክ:',
      studioLocation: 'የስቱዲዮው አድራሻ',
      emailLabel: 'ኢሜይል',
      sendMsgTitle: 'መልዕክት ይላኩ',
      sendMsgSubtitle: 'ለአጠቃላይ ጥያቄዎች ወይም ለትብብር።',
      nameLabel: 'ስምዎ *',
      emailInputLabel: 'ኢሜይል አድራሻ *',
      messageLabel: 'መልዕክትዎ *',
      sendBtn: 'መልዕክቱን ይላኩ',
      faqTag: 'ተደጋጋሚ ጥያቄዎች',
      faqTitle: 'የተለመዱ ጥያቄዎች እና መልሶች',
    },
    footer: {
      tagline: 'ዘመናዊ ፋሽን እና በልክ የሚሰፋ የጥበብ ልብስ',
      desc: 'በራሳችን ስቱዲዮ ውስጥ የሚቀረጹ እና የሚሰፉ ዘመናዊ አልባሳት። ፍጹም ልኬት እና ዘላቂ ውበት።',
      navHeading: 'ገጾች',
      connectHeading: 'ይከተሉን',
      circleHeading: 'የስቱዲዮው ማህበረሰብ',
      circleDesc: 'አዳዲስ ስብስቦችን፣ የጨርቅ አይነቶችን እና የትዕዛዝ መክፈቻዎችን በቅድሚያ ያግኙ።',
      circleThanks: 'ማህበረሰባችንን ስለተቀላቀሉ እናመሰግናለን።',
      rights: 'በስቱዲዮ ውስጥ የተዘጋጀ እና የተሰፋ። መብቱ በህግ የተጠበቀ ነው።',
      tailoredWith: 'በጥንቃቄ የተሰፋ',
    },
    whatsappMessages: {
      productInquiry: 'ሰላም፣ በ {design} ላይ ፍላጎት አለኝ። ስለምርቱ ዝግጁነት፣ ስለ ልኬት ማስተካከያ እና ዋጋ ተጨማሪ መረጃ ማግኘት እፈልጋለሁ።',
      customInquiry: 'ሰላም፣ በልክ ስለሚሰፋ የልዩ ልብስ ትዕዛዝ መጠየቅ እፈልጋለሁ። ልንወያይበት የምፈልገው የዲዛይን እና የልኬት ሃሳብ አለኝ።',
      generalInquiry: 'ሰላም፣ የ [BRAND NAME] ድረ-ገጽን እየጎበኘሁ ነው፤ ስለ ዲዛይኖቻችሁ እና ስለ ስፌት አገልግሎታችሁ ማወቅ እፈልጋለሁ።',
    },
  },
};
