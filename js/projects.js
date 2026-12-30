/* ─────────────────────────────────────────────────────────
   Projects Data — Easy to edit or append new projects!
   Each project supports: en, fr, it, ar.
   Categories: "fullstack", "mobile", "web", "systems"
   ───────────────────────────────────────────────────────── */
window.PORTFOLIO_PROJECTS = [
  {
    id: "blood-connect",
    category: "fullstack",
    featured: true,
    themeClass: "project-media--crimson",
    year: "2026",
    repoUrl: "https://github.com/abdelghani0906/Blood-Connect-Algeria",
    tags: ["React 18", "TypeScript", "Vite", "Supabase", "Leaflet Maps", "Gemini AI", "Tailwind CSS", "shadcn/ui"],
    diagram: [
      { label: "React + Leaflet", alt: false },
      { label: "Supabase DB", alt: true },
      { label: "Gemini AI", alt: false },
      { label: "Live Alerts", alt: true },
    ],
    badge: {
      en: "Flagship · HealthTech",
      fr: "Projet Phare · HealthTech",
      it: "Principale · HealthTech",
      ar: "مشروع رئيسي · HealthTech",
    },
    title: {
      en: "BloodConnect Algeria — Blood Donation Platform",
      fr: "BloodConnect Algeria — Plateforme de Don de Sang",
      it: "BloodConnect Algeria — Piattaforma Donazione Sangue",
      ar: "BloodConnect Algeria — منصّة التبرع بالدم",
    },
    summary: {
      en: "Digital healthcare platform bridging blood donors with patients and hospitals across Algeria, featuring interactive geolocation maps, urgent request matching, real-time notifications, and a Gemini AI assistant.",
      fr: "Plateforme santé reliant donneurs de sang, patients et hôpitaux en Algérie, avec cartes interactives de géolocalisation, demandes urgentes, notifications temps réel et assistant IA Gemini.",
      it: "Piattaforma sanitaria che collega donatori di sangue, pazienti e ospedali in Algeria, con mappe interattive, richieste urgenti, notifiche in tempo reale e assistente IA Gemini.",
      ar: "منصّة صحية رقمية تربط المتبرعين بالدم مع المرضى والمستشفيات في الجزائر، مع خرائط تفاعلية لتحديد الموقع، طلبات عاجلة، إشعارات فورية، ومساعد ذكي مدعوم بـ Gemini AI.",
    },
    highlights: {
      en: [
        "Interactive donor map and routing across Algeria built with Leaflet, React Leaflet, and Geolocation API.",
        "Donor registration, availability tracking, urgent blood requests, and smart blood-type proximity matching.",
        "Admin dashboard with donor verification, request oversight, and analytics charts using Recharts.",
        "Integrated Google Gemini AI chatbot assistant for 24/7 donor and patient support.",
        "Powered by Supabase (PostgreSQL, Auth, Realtime), TanStack Query, React Hook Form, Zod, and Vitest.",
      ],
      fr: [
        "Carte interactive des donneurs et itinéraires en Algérie avec Leaflet, React Leaflet et Geolocation API.",
        "Inscription des donneurs, suivi de disponibilité, demandes urgentes et mise en relation par groupe sanguin.",
        "Tableau de bord admin avec vérification des donneurs, suivi des demandes et graphiques Recharts.",
        "Assistant chatbot IA Google Gemini intégré pour accompagner donneurs et patients 24h/24.",
        "Propulsé par Supabase (PostgreSQL, Auth, Realtime), TanStack Query, React Hook Form, Zod et Vitest.",
      ],
      it: [
        "Mappa interattiva dei donatori e percorsi in Algeria con Leaflet, React Leaflet e Geolocation API.",
        "Registrazione donatori, stato disponibilità, richieste urgenti e matching per gruppo sanguigno e vicinanza.",
        "Dashboard admin con verifica donatori, gestione richieste e grafici statistici con Recharts.",
        "Assistente chatbot IA Google Gemini integrato per supporto continuo a donatori e pazienti.",
        "Basato su Supabase (PostgreSQL, Auth, Realtime), TanStack Query, React Hook Form, Zod e Vitest.",
      ],
      ar: [
        "خريطة تفاعلية للمتبرعين مع تحديد المسارات عبر الجزائر باستخدام Leaflet و Geolocation API.",
        "تسجيل المتبرعين، تتبع الجاهزية، إرسال الطلبات العاجلة، ومطابقة ذكية حسب الزمرة الدموية والقرب الجغرافي.",
        "لوحة تحكم إدارية لتوثيق المتبرعين ومتابعة الطلبات مع إحصائيات ورسوم بيانية بـ Recharts.",
        "دمج مساعد ذكي (Chatbot) مدعوم بـ Google Gemini AI لدعم المتبرعين والمرضى على مدار الساعة.",
        "مبنية باستخدام Supabase (PostgreSQL و Auth و Realtime)، و TanStack Query و Zod و Vitest.",
      ],
    },
  },
  {
    id: "fret-dz",
    category: "fullstack",
    featured: false,
    themeClass: "project-media--teal",
    year: "2026",
    repoUrl: "https://github.com/abdelghani0906/fret-dz",
    tags: ["Full-Stack", "Real-Time Tracking", "Fleet Management", "QR Codes", "Logistics"],
    diagram: [
      { label: "Merchants", alt: false },
      { label: "Drivers / Fleet", alt: true },
      { label: "QR Parcels", alt: false },
      { label: "Clients", alt: true },
    ],
    badge: {
      en: "Logistics · Full-Stack",
      fr: "Logistique · Full-Stack",
      it: "Logistica · Full-Stack",
      ar: "لوجستيك · Full-Stack",
    },
    title: {
      en: "Fret-DZ — Freight & Logistics Platform",
      fr: "Fret-DZ — Plateforme de Transport & Logistique",
      it: "Fret-DZ — Piattaforma Trasporto & Logistica",
      ar: "Fret-DZ — منصّة شحن ونقل البضائع",
    },
    summary: {
      en: "Goods transport platform in Algeria connecting merchants, drivers, and clients/suppliers with real-time shipment tracking, truck fleet management, and parcel QR codes.",
      fr: "Plateforme de transport de marchandises en Algérie reliant commerçants, chauffeurs et clients/fournisseurs avec suivi temps réel, gestion de flotte de camions et QR codes colis.",
      it: "Piattaforma di trasporto merci in Algeria che collega commercianti, autisti e clienti/fornitori con tracciamento spedizioni in tempo reale, gestione flotta e QR code per i pacchi.",
      ar: "منصّة لنقل وشحن البضائع في الجزائر تربط بين التجار، السائقين، والعملاء/الموردين مع تتبع فوري للشحنات، إدارة أسطول الشاحنات، وتوليد رموز QR للطرود.",
    },
    highlights: {
      en: [
        "Connects three core roles: merchants, drivers, and clients/suppliers in one workflow.",
        "Real-time shipment tracking for full delivery transparency and status visibility.",
        "Truck fleet management tools to organize vehicles and dispatch logistics efficiently.",
        "Automated QR code generation for parcels to improve security and tracking accuracy.",
      ],
      fr: [
        "Connecte trois acteurs clés : commerçants, chauffeurs et clients/fournisseurs.",
        "Suivi en temps réel des expéditions pour plus de transparence sur les livraisons.",
        "Gestion complète de la flotte de camions pour optimiser les opérations logistiques.",
        "Génération de QR codes pour les colis afin de renforcer la sécurité et la traçabilité.",
      ],
      it: [
        "Collega tre attori principali: commercianti, autisti e clienti/fornitori in un unico sistema.",
        "Tracciamento delle spedizioni in tempo reale per la massima trasparenza sulle consegne.",
        "Gestione della flotta di camion per ottimizzare veicoli e operazioni logistiche.",
        "Generazione automatica di QR code per i pacchi per aumentare sicurezza e tracciabilità.",
      ],
      ar: [
        "تربط المنصّة ثلاثة أطراف رئيسية: التجار، السائقين، والعملاء/الموردين ضمن نظام واحد.",
        "تتبّع فوري للشحنات لتعزيز الشفافية ومتابعة حالة التسليم.",
        "إدارة أسطول الشاحنات لتنظيم المركبات وتحسين العمليات اللوجستية.",
        "توليد رموز QR للطرود لرفع مستوى الأمان ودقة تتبّع الشحنات.",
      ],
    },
  },
  {
    id: "livraison-dz",
    category: "fullstack",
    featured: false,
    themeClass: "",
    year: "2026",
    repoUrl: "", // TODO: paste your GitHub repo URL here (e.g. https://github.com/USERNAME/livraison-dz)
    tags: ["NestJS", "PostgreSQL", "PostGIS", "Socket.IO", "Next.js 14", "Flutter", "Docker"],
    diagram: [
      { label: "Flutter App", alt: false },
      { label: "NestJS API + WS", alt: true },
      { label: "Next.js Admin", alt: false },
      { label: "PostGIS DB", alt: true },
    ],
    badge: {
      en: "Full-Stack · Real-Time",
      fr: "Full-Stack · Temps Réel",
      it: "Full-Stack · Real-Time",
      ar: "Full-Stack · فوري",
    },
    title: {
      en: "Livraison DZ — On-Demand Delivery Platform",
      fr: "Livraison DZ — Plateforme de Livraison à la Demande",
      it: "Livraison DZ — Piattaforma di Consegne On-Demand",
      ar: "Livraison DZ — منصّة توصيل حسب الطلب",
    },
    summary: {
      en: "Complete 3-tier delivery ecosystem for Algeria featuring a NestJS geospatial API with real-time order dispatch, a Next.js 14 admin dashboard, and a Flutter mobile app.",
      fr: "Écosystème complet de livraison en 3 couches pour l'Algérie : API géospatiale NestJS avec dispatch temps réel, tableau de bord Next.js 14 et application mobile Flutter.",
      it: "Ecosistema completo di consegna a 3 livelli per l'Algeria: API geospaziale NestJS con dispatch in tempo reale, dashboard Next.js 14 e app mobile Flutter.",
      ar: "منظومة توصيل متكاملة من ثلاث طبقات مخصصة للجزائر، تضم خادم NestJS جغرافي مع توزيع فوري للطلبات، لوحة تحكم Next.js 14، وتطبيق موبايل Flutter.",
    },
    highlights: {
      en: [
        "Modular NestJS backend with JWT & OTP authentication, Swagger docs, and rate throttling.",
        "Real-time driver tracking & automatic order dispatching powered by Socket.IO gateways.",
        "PostgreSQL + PostGIS database containerized with Docker Compose for geolocation queries.",
        "Next.js 14 + Tailwind CSS admin panel to monitor active drivers and orders.",
        "Flutter mobile app (Riverpod, GoRouter, Secure Storage) for customers and drivers.",
      ],
      fr: [
        "Backend NestJS modulaire avec auth JWT & OTP, documentation Swagger et limitation de requêtes.",
        "Suivi en temps réel des livreurs et dispatch automatique des commandes via Socket.IO.",
        "Base PostgreSQL + PostGIS conteneurisée avec Docker Compose pour la géolocalisation.",
        "Tableau de bord admin Next.js 14 + Tailwind CSS pour gérer livreurs et commandes.",
        "Application mobile Flutter (Riverpod, GoRouter, Secure Storage) pour clients et livreurs.",
      ],
      it: [
        "Backend NestJS modulare con autenticazione JWT & OTP, documentazione Swagger e rate limiting.",
        "Tracciamento live dei corrieri e assegnazione automatica degli ordini tramite Socket.IO.",
        "Database PostgreSQL + PostGIS in container Docker Compose per query geospaziali.",
        "Pannello admin Next.js 14 + Tailwind CSS per monitorare corrieri e ordini.",
        "App mobile Flutter (Riverpod, GoRouter, Secure Storage) per clienti e corrieri.",
      ],
      ar: [
        "خادم NestJS منظم مع توثيق JWT و OTP، وتوثيق Swagger وحماية ضد الضغط.",
        "تتبّع مباشر للموصّلين وتوزيع آلي للطلبات عبر Socket.IO.",
        "قاعدة بيانات PostgreSQL + PostGIS ضمن Docker Compose للاستعلامات الجغرافية.",
        "لوحة تحكم إدارية بـ Next.js 14 و Tailwind CSS لمراقبة السائقين والطلبات.",
        "تطبيق Flutter للموبايل (Riverpod و GoRouter وتخزين آمن) للزبائن والسائقين.",
      ],
    },
  },
  {
    id: "livraison-mobile",
    category: "mobile",
    featured: false,
    themeClass: "project-media--emerald",
    year: "2026",
    repoUrl: "", // TODO: paste your GitHub repo URL here
    tags: ["Flutter", "Dart", "Riverpod", "GoRouter", "REST API", "Secure Storage"],
    diagram: [
      { label: "Auth Flow", alt: true },
      { label: "Orders Feature", alt: false },
      { label: "Driver Mode", alt: true },
    ],
    badge: {
      en: "Mobile App",
      fr: "Application Mobile",
      it: "App Mobile",
      ar: "تطبيق موبايل",
    },
    title: {
      en: "Livraison DZ — Flutter Client & Driver App",
      fr: "Livraison DZ — App Mobile Client & Livreur",
      it: "Livraison DZ — App Mobile Cliente & Corriere",
      ar: "Livraison DZ — تطبيق الموبايل للزبون والسائق",
    },
    summary: {
      en: "Cross-platform Flutter mobile architecture structured by feature modules (auth, orders, driver) with encrypted JWT session persistence and clean HTTP integration.",
      fr: "Architecture mobile Flutter modulaire (auth, commandes, livreur) avec persistance JWT sécurisée et intégration HTTP propre.",
      it: "Architettura mobile Flutter modulare (auth, ordini, corriere) con salvataggio JWT sicuro e integrazione HTTP pulita.",
      ar: "تطبيق Flutter متعدد المنصات منظم حسب الوحدات (المصادقة، الطلبات، السائق) مع حفظ آمن لرمز JWT وربط مباشر بـ API.",
    },
    highlights: {
      en: [
        "Feature-first folder architecture separating core API services and UI modules.",
        "Declarative navigation powered by GoRouter for smooth screen transitions.",
        "Encrypted token storage using Keychain/Keystore via flutter_secure_storage.",
        "Connected seamlessly to the NestJS backend for live order flows.",
      ],
      fr: [
        "Architecture orientée fonctionnalités séparant services API et interfaces.",
        "Navigation déclarative via GoRouter pour des transitions fluides.",
        "Stockage chiffré des tokens dans le Keychain/Keystore avec flutter_secure_storage.",
        "Connexion fluide au backend NestJS pour la gestion des commandes.",
      ],
      it: [
        "Architettura orientata alle funzionalità che separa servizi API e UI.",
        "Navigazione dichiarativa con GoRouter per transizioni fluide.",
        "Archiviazione crittografata dei token nel Keychain/Keystore tramite flutter_secure_storage.",
        "Collegamento diretto al backend NestJS per gestire gli ordini.",
      ],
      ar: [
        "بنية معمارية منظمة تفصل بين طبقة الاتصال بالـ API وواجهات المستخدم.",
        "تنقل سلس بين الشاشات باستخدام GoRouter.",
        "تخزين مشفّر لرمز الجلسة باستخدام flutter_secure_storage.",
        "ربط متكامل مع خادم NestJS لإدارة الطلبات.",
      ],
    },
  },
  {
    id: "admin-dashboard",
    category: "web",
    featured: false,
    themeClass: "project-media--indigo",
    year: "2026",
    repoUrl: "", // TODO: paste your GitHub repo URL here
    tags: ["Next.js 14", "React", "TypeScript", "Tailwind CSS"],
    diagram: [
      { label: "Drivers View", alt: false },
      { label: "Orders Board", alt: true },
      { label: "API Client", alt: false },
    ],
    badge: {
      en: "Web Dashboard",
      fr: "Dashboard Web",
      it: "Dashboard Web",
      ar: "لوحة تحكم ويب",
    },
    title: {
      en: "Delivery Operations Admin Panel",
      fr: "Interface d'Administration des Livraisons",
      it: "Pannello Admin Operazioni Consegna",
      ar: "لوحة إدارة عمليات التوصيل",
    },
    summary: {
      en: "Type-safe Next.js 14 App Router dashboard built with Tailwind CSS to manage drivers, oversee active orders, and communicate with the REST API.",
      fr: "Tableau de bord Next.js 14 App Router typé en TypeScript avec Tailwind CSS pour gérer les livreurs et suivre les commandes.",
      it: "Dashboard Next.js 14 App Router tipizzata in TypeScript con Tailwind CSS per gestire corrieri e ordini attivi.",
      ar: "لوحة تحكم مبنية بـ Next.js 14 و TypeScript و Tailwind CSS لإدارة الموصّلين ومتابعة الطلبات النشطة.",
    },
    highlights: {
      en: [
        "Built with Next.js 14 App Router and dedicated routes for drivers and orders.",
        "Reusable typed API helper layer for consistent backend communication.",
        "Responsive, utility-first interface styled with Tailwind CSS.",
      ],
      fr: [
        "Développé avec Next.js 14 App Router et des vues dédiées aux livreurs et commandes.",
        "Couche client API typée pour des échanges fiables avec le backend.",
        "Interface responsive conçue avec Tailwind CSS.",
      ],
      it: [
        "Realizzato con Next.js 14 App Router e rotte dedicate a corrieri e ordini.",
        "Livello client API tipizzato per comunicare in modo affidabile col backend.",
        "Interfaccia responsive stilizzata con Tailwind CSS.",
      ],
      ar: [
        "مبنية باستخدام Next.js 14 App Router مع صفحات مخصصة للسائقين والطلبات.",
        "طبقة اتصال API موثّقة بـ TypeScript لضمان دقة البيانات.",
        "واجهة متجاوبة وأنيقة باستخدام Tailwind CSS.",
      ],
    },
  },
  {
    id: "c-algorithms",
    category: "systems",
    featured: false,
    themeClass: "project-media--amber",
    year: "2024 — 2025",
    repoUrl: "", // TODO: paste your GitHub repo URL here
    tags: ["C Language", "Algorithms", "Data Structures", "Problem Solving"],
    diagram: [
      { label: "Linked Lists", alt: true },
      { label: "Trees / Sorting", alt: false },
      { label: "Memory Mgmt", alt: true },
    ],
    badge: {
      en: "Academic · ESTIN",
      fr: "Académique · ESTIN",
      it: "Accademico · ESTIN",
      ar: "أكاديمي · ESTIN",
    },
    title: {
      en: "Algorithms & Data Structures in C",
      fr: "Algorithmique & Structures de Données en C",
      it: "Algoritmi e Strutture Dati in C",
      ar: "مشاريع الخوارزميات وبنى المعطيات بلغة C",
    },
    summary: {
      en: "Engineering coursework developed during preparatory classes at ESTIN Béjaïa focusing on algorithmic complexity, custom data structures, and low-level memory control.",
      fr: "Projets réalisés en classe préparatoire à l'ESTIN Béjaïa axés sur la complexité algorithmique, les structures de données et la gestion mémoire en C.",
      it: "Progetti accademici sviluppati presso ESTIN Béjaïa su complessità algoritmica, strutture dati e gestione della memoria in C.",
      ar: "أعمال تطبيقية ومشاريع أُنجزت خلال القسم التحضيري بمدرسة ESTIN ببجاية حول تعقيد الخوارزميات وبنى المعطيات وإدارة الذاكرة بلغة C.",
    },
    highlights: {
      en: [
        "Implemented core data structures and sorting/searching algorithms from scratch.",
        "Strong emphasis on pointer safety, dynamic memory management, and edge-case testing.",
        "Built a solid engineering foundation that carries over into backend and mobile systems.",
      ],
      fr: [
        "Implémentation de structures de données et d'algorithmes de tri/recherche from scratch.",
        "Attention particulière aux pointeurs, à l'allocation dynamique et aux cas limites.",
        "Base rigoureuse qui renforce la qualité de mon code web, mobile et API.",
      ],
      it: [
        "Implementazione da zero di strutture dati fondamentali e algoritmi di ordinamento/ricerca.",
        "Forte attenzione a puntatori, memoria dinamica e casi limite.",
        "Solida base ingegneristica utile nello sviluppo backend e mobile.",
      ],
      ar: [
        "بناء بنى المعطيات وخوارزميات الترتيب والبحث الأساسية من الصفر.",
        "تركيز عالٍ على المؤشرات وإدارة الذاكرة الديناميكية واختبار الحالات الخاصة.",
        "أساس هندسي متين ينعكس مباشرة على جودة تطوير الأنظمة الخلفية والموبايل.",
      ],
    },
  },
];
