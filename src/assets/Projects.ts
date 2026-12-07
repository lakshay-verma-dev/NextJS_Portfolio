export type GridSpan = {
  colSpan: 4 | 5 | 7 | 8 | 12;
  rowSpan: 1 | 2;
  tabletColSpan: 1 | 2;
  variant: "featured" | "medium" | "tall" | "compact" | "wide";
};

export type ProjectDetail = {
  overview: string;
  category: string;
  role: string;
  duration: string;
  problemObjective: string;
  contributions: string[];
  features: string[];
  technicalImplementation: string[];
  challenges?: string[];
  learnings?: string[];
  impact?: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  thumbnail?: string;
  featured: boolean;
  grid: GridSpan;
  detailedInfo: ProjectDetail;
  tech: string[];
  live?: string;
  status: string;
  type: "client" | "company" | "production";
  highlights: string[];
  previewTheme: {
    badge: string;
    accent: string;
    tagline: string;
  };
};

export const featuredProjects: Project[] = [
  {
    id: "project-tsl",
    title: "Taekwondo Super League (TSL)",
    slug: "taekwondo-super-league",
    category: "Sports Management Platform",
    shortDescription:
      "Full-stack league platform with face detection, Cashfree Aadhaar KYC, and online payments.",
    description:
      "A comprehensive sports league management platform designed to manage athlete registrations, club operations, and competition workflows with face detection, Cashfree Aadhaar verification, and Cashfree Payment Gateway.",
    featured: true,
    grid: {
      colSpan: 7,
      rowSpan: 2,
      tabletColSpan: 2,
      variant: "featured",
    },
    detailedInfo: {
      category: "Full Stack Sports Management Platform",
      overview:
        "Taekwondo Super League (TSL) is a production full-stack sports platform engineered to orchestrate end-to-end competition operations, multi-role registrations, and verified participant workflows. The platform incorporates automated face detection for profile photo validation, Cashfree Aadhaar verification for participant identity confirmation, and Cashfree Payment Gateway for online registration payments, alongside dynamic administrative dashboards, Cloudinary media processing, and production deployment on Railway with Cloudflare DNS.",
      problemObjective:
        "Managing national-scale league registrations manually across athletes, coaches, referees, and sponsors creates identity verification bottlenecks, inconsistent photo submissions, and payment reconciliation errors. TSL needed a unified digital system to verify participants, automate registration payments, and centralize tournament operations.",
      contributions: [
        "Engineered full-stack registration flows supporting athletes, coaches, referees, team managers, and sponsors.",
        "Integrated face detection for profile photo verification to assess photo suitability and visibility before submission.",
        "Implemented Cashfree Aadhaar verification and Cashfree Payment Gateway checkout workflows.",
        "Built dynamic administrative dashboards with Cloudinary media management and REST API integrations.",
        "Configured production deployment on Railway with Cloudflare DNS management.",
      ],
      features: [
        "Face Detection: Integrated face detection functionality for profile photo verification, assessing uploaded photos for suitability, visibility, and quality.",
        "Aadhaar Verification (Cashfree): Integrated Cashfree Aadhaar verification functionality to confirm participant identity seamlessly within the registration workflow.",
        "Payment Gateway (Cashfree): Integrated Cashfree Payment Gateway for secure online registration fee collection and automated transaction reconciliation.",
        "Multi-role registration workflows for athletes, coaches, referees, team managers, and sponsors.",
        "Dynamic administrative dashboard for real-time tournament operations and participant roster validation.",
        "Cloudinary media asset pipeline for athlete photos, club documentation, and official league assets.",
      ],
      technicalImplementation: [
        "Architected with Next.js, React.js, TypeScript, and Node.js backed by MongoDB.",
        "Connected client-side photo validation with MediaPipe/face detection checks prior to Cloudinary upload.",
        "Integrated Cashfree KYC and Payment Gateway REST APIs with transaction status verification.",
        "Deployed production infrastructure on Railway behind Cloudflare DNS.",
      ],
      challenges: [
        "Implementing separate and distinct verification steps for photo suitability (face detection) and legal identity (Cashfree Aadhaar) without adding excessive friction to the user registration funnel.",
        "Integrating Cashfree payment webhooks with automated registration status updates and invoice generation.",
        "Designing responsive administrative dashboards to manage tournament rosters and verify athlete credentials in real time during competitions.",
      ],
      learnings: [
        "Integrating biometric assessment tools (face detection) into frontend registration flows with immediate feedback.",
        "Configuring Cashfree Aadhaar KYC and Payment Gateway APIs with webhook idempotency and signature validation.",
        "Full-stack sports platform architecture using Next.js, Node.js, Cloudinary, and MongoDB.",
      ],
      role: "Full Stack Developer",
      duration: "Client / Production Platform",
      impact:
        "Live and operational at tslind.com, serving athletes, coaches, and administrators with verified registrations and payment automation.",
    },
    tech: [
      "Next.js",
      "React.js",
      "Node.js",
      "TypeScript",
      "Cashfree API",
      "Face Detection API",
      "Cloudinary",
      "MongoDB",
      "Railway",
      "Cloudflare DNS",
    ],
    live: "https://tslind.com",
    status: "Production",
    type: "production",
    highlights: [
      "Face detection photo verification",
      "Cashfree Aadhaar verification",
      "Cashfree Payment Gateway integration",
      "Dynamic administrative dashboards",
    ],
    previewTheme: {
      badge: "League Operations & Verification",
      accent: "#637545",
      tagline: "Face Detection • Cashfree Aadhaar & Payments",
    },
  },
  {
    id: "project-goldcash",
    title: "GoldCash",
    slug: "goldcash",
    category: "Jewellery E-commerce / FinTech",
    shortDescription:
      "Unified digital gold investment and jewellery shopping platform built with Next.js & React.",
    description:
      "A complete jewellery e-commerce and digital gold platform enabling users to explore and purchase jewellery, buy and sell digital gold, and access gold-related services in one place.",
    featured: true,
    grid: {
      colSpan: 5,
      rowSpan: 1,
      tabletColSpan: 1,
      variant: "medium",
    },
    detailedInfo: {
      category: "Jewellery E-commerce / FinTech",
      overview:
        "GoldCash is a complete jewellery e-commerce platform that provides users with a comprehensive digital gold and jewellery shopping experience. Users can explore and purchase jewellery, buy and sell digital gold, and access multiple gold-related services through a single platform. The platform combines traditional jewellery e-commerce functionality with modern digital gold investment and transaction features.",
      problemObjective:
        "Traditional jewellery shopping and digital gold investment services are typically split across disconnected interfaces. The objective of GoldCash was to bring jewellery discovery and purchasing together with digital gold buying, selling, and gold-related services inside one responsive, cohesive frontend experience.",
      contributions: [
        "Worked primarily on the frontend development of the platform.",
        "Developed responsive and interactive user interfaces using Next.js and React.",
        "Implemented frontend state management using Context API.",
        "Integrated and managed multiple backend APIs directly from the frontend.",
        "Developed reusable UI components and interactive frontend functionality.",
        "Worked on creating a seamless user experience across different platform features.",
        "Focused on responsive layouts, component architecture, and frontend performance.",
      ],
      features: [
        "Jewellery e-commerce browsing and purchasing flows for exploring curated collections online.",
        "Digital gold buy and sell workflows integrated directly into the customer journey.",
        "Unified access to multiple gold-related services within a single platform interface.",
        "Consistent, responsive navigation across desktop, tablet, and mobile viewports.",
      ],
      technicalImplementation: [
        "Built modular, reusable UI components with Next.js and React.js to maintain consistency across e-commerce and digital gold screens.",
        "Implemented shared application state management using React Context API to coordinate user flows across platform features.",
        "Integrated and managed multiple backend REST APIs directly from the frontend layer.",
        "Structured responsive layouts and frontend performance optimizations for smooth rendering and interactive responsiveness.",
      ],
      role: "Frontend Developer",
      duration: "Frontend Engineering",
    },
    tech: [
      "Next.js",
      "React.js",
      "Context API",
      "REST APIs",
      "JavaScript",
      "Responsive Design",
    ],
    live: "https://goldcash.io",
    status: "Production",
    type: "client",
    highlights: [
      "Jewellery e-commerce & digital gold",
      "Buy & sell digital gold flows",
      "Context API state management",
      "Multi-API frontend integration",
    ],
    previewTheme: {
      badge: "Jewellery & Digital Gold",
      accent: "#9BA685",
      tagline: "Next.js • React.js • Context API",
    },
  },
  {
    id: "project-trading-analytics",
    title: "Trading Analytics Platform",
    slug: "trading-analytics-platform",
    category: "FinTech / Options Analytics",
    shortDescription:
      "Real-time options market tracking with Dhan API live feeds and Telegram trade alerts.",
    description:
      "A robust trading analytics platform designed to monitor real-time market data for options trading, integrating Dhan API for live market prices and Telegram Bot API for instant trade alerts.",
    featured: true,
    grid: {
      colSpan: 5,
      rowSpan: 1,
      tabletColSpan: 1,
      variant: "medium",
    },
    detailedInfo: {
      category: "Real-Time Options & Trading Platform",
      overview:
        "The Trading Analytics Platform is a specialized financial monitoring software engineered to track real-time options market data, calculate live risk metrics, and automate trade notifications. Built with a high-performance React and Redux frontend backed by FastAPI (Python), DuckDB, and PostgreSQL, the platform integrates the Dhan API for low-latency live tick streaming and the Telegram Bot API for automated trade alerts, stop-loss triggers, and target updates.",
      problemObjective:
        "Options analysts and traders require instantaneous price visibility alongside immediate distribution of entry, stop-loss, and target updates. The platform aimed to centralize live LTP monitoring, analyst trade publishing, and automated Telegram notifications in one role-controlled system.",
      contributions: [
        "Developed responsive role-based analytics dashboards using React.js, Redux, and Bootstrap.",
        "Integrated Dhan API for live LTP tracking and options market data monitoring.",
        "Connected Telegram Bot API to automate trade alerts, stop-loss triggers, and target notifications.",
        "Built FastAPI (Python) backend endpoints backed by DuckDB for analytical queries and PostgreSQL for transactional trade records.",
        "Managed production deployment on AWS EC2.",
      ],
      features: [
        "Real-time options market data tracking with low-latency price updates via Dhan API.",
        "Automated trade notifications and instant alert dispatch via Telegram Bot API.",
        "Real-time stop-loss and target price update notifications for active trading strategies.",
        "Role-based operational dashboards for analysts to post trades and administrators to manage permissions.",
        "Trading performance monitoring, historical trade log analytics, and risk management tracking.",
        "Trade execution capabilities and real-time LTP tracking across multiple option strikes.",
      ],
      technicalImplementation: [
        "Frontend state synchronized with Redux for high-frequency market updates across dashboard views.",
        "Python FastAPI service orchestrating live Dhan API market feeds and Telegram Bot dispatch pipelines.",
        "Hybrid database architecture pairing DuckDB for rapid analytical aggregation with PostgreSQL for persistent trade logs.",
        "Hosted and tuned on AWS EC2 instances for reliable market-hours uptime.",
      ],
      challenges: [
        "Handling high-frequency live market data streams without lagging or degrading browser responsiveness.",
        "Structuring automated Telegram Bot alert queues with zero dropped messages during volatile market swings.",
        "Architecting dual database queries using DuckDB for instant option chain aggregation alongside persistent PostgreSQL trade histories.",
      ],
      learnings: [
        "Real-time market data streaming patterns using WebSocket and RESTful Dhan API endpoints.",
        "Asynchronous backend development and concurrency optimization with Python FastAPI.",
        "State management for rapid price fluctuations using Redux and React component memoization.",
      ],
      role: "Full Stack Developer",
      duration: "6 months",
      impact:
        "Empowered analysts and traders with real-time options insights, automated Telegram alerts, and unified role-based dashboards.",
    },
    tech: [
      "React.js",
      "Redux",
      "Python",
      "FastAPI",
      "Bootstrap",
      "PostgreSQL",
      "DuckDB",
      "Dhan API",
      "Telegram Bot API",
      "AWS EC2",
    ],
    live: "https://trade.dilsetrader.in/",
    status: "Production Platform",
    type: "production",
    highlights: [
      "Real-time options market tracking",
      "Dhan API live data integration",
      "Telegram Bot automated trade alerts",
      "Role-based analyst & admin dashboards",
    ],
    previewTheme: {
      badge: "Financial Analytics & Execution",
      accent: "#9BA685",
      tagline: "Dhan API • Telegram Bot • FastAPI",
    },
  },
  {
    id: "project-kenzari",
    title: "Kenzari Jewellery E-Commerce",
    slug: "kenzari",
    category: "Luxury Jewellery eCommerce",
    shortDescription:
      "Multi-role UK jewellery storefront with Stripe payments and dynamic catalogue filtering.",
    description:
      "A modern jewellery eCommerce platform featuring dedicated role-based portals for administrators, retailers, and affiliates with Stripe payments, dynamic multi-attribute filtering, and real-time analytics.",
    featured: false,
    grid: {
      colSpan: 4,
      rowSpan: 2,
      tabletColSpan: 1,
      variant: "tall",
    },
    detailedInfo: {
      category: "eCommerce Platform",
      overview:
        "Kenzari is a sophisticated UK-based jewellery eCommerce platform architected with Next.js and Node.js. It features curated product catalogues, dynamic multi-attribute filtering (by category, price, gemstone, and precious material), and a comprehensive role-based operational dashboard for Super Admins, Retailers, and Affiliates to manage inventory, wholesale pricing, and affiliate commissions with real-time analytics.",
      problemObjective:
        "Luxury jewellery brands selling across direct consumers, wholesale retailers, and affiliate partners need tailored pricing, permissions, and inventory workflows. Kenzari was built to unify storefront discovery with dedicated operational portals for each stakeholder group.",
      contributions: [
        "Developed the customer storefront and multi-role operational portals with Next.js, TypeScript, and Tailwind CSS.",
        "Built dynamic multi-attribute catalogue filtering across category, price, gemstone, and material.",
        "Implemented Node.js REST APIs and role-based access flows for Super Admins, Retailers, and Affiliates.",
        "Integrated Stripe checkout and real-time sales, order, and inventory analytics views.",
      ],
      features: [
        "Dedicated role-based portals for Super Admins, Retailers, and Affiliate partners.",
        "Dynamic catalogue filtering by category, gemstone type, metal material, and pricing tiers.",
        "Secure Stripe payment processing with multi-currency checkout support.",
        "Retailer wholesale ordering workflows and commission tracking for affiliates.",
        "Real-time sales, inventory, and order analytics dashboard.",
        "Responsive, high-aesthetic storefront built with Next.js and Tailwind CSS.",
      ],
      technicalImplementation: [
        "Full-stack architecture built on Next.js, TypeScript, Tailwind CSS, and Node.js REST APIs.",
        "Role-segregated portal routing and state handling for Super Admin, Retailer, and Affiliate views.",
        "Integrated Stripe payment gateway with server-side checkout and confirmation handling.",
      ],
      challenges: [
        "Building a unified multi-role dashboard while keeping permissions strictly segregated.",
        "Structuring complex jewellery variant hierarchies with distinct pricing matrices.",
        "Optimizing high-resolution gemstone imagery without compromising page speed.",
      ],
      learnings: [
        "Role-based access control (RBAC) patterns in Next.js and Node.js backend services.",
        "Stripe payment gateway integration with webhook confirmation workflows.",
        "State synchronization and server-side filtering patterns for premium eCommerce.",
      ],
      role: "Full Stack Developer",
      duration: "Client Project",
      impact:
        "Delivered a complete, scalable jewellery platform enabling retailers and affiliates to operate seamlessly.",
    },
    tech: [
      "Next.js",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Stripe",
    ],
    status: "Client Project",
    type: "client",
    highlights: [
      "Role-based multi-portal dashboard",
      "Stripe checkout integration",
      "Dynamic catalogue filtering",
      "Real-time analytics engine",
    ],
    previewTheme: {
      badge: "Multi-Role eCommerce",
      accent: "#637545",
      tagline: "Admins, Retailers & Affiliates",
    },
  },
  {
    id: "project-skor",
    title: "Skor – Safe Rental Platform",
    slug: "skor",
    category: "Rental Transparency Platform",
    shortDescription:
      "Bilingual (ES/EN) tenant and landlord portals with interactive onboarding walkthroughs.",
    description:
      "A bilingual English and Spanish platform connecting tenants and landlords through dedicated portals and transparent rental workflows, interactive onboarding walkthroughs, and real-time dashboards.",
    featured: false,
    grid: {
      colSpan: 4,
      rowSpan: 1,
      tabletColSpan: 1,
      variant: "compact",
    },
    detailedInfo: {
      category: "Rental Transparency Platform",
      overview:
        "Skor is a bilingual (ES/EN) rental platform designed to bring fairness, accountability, and transparency to the rental housing ecosystem. The application provides dedicated, intuitive portals for both tenants and landlords, seamless authentication flows, interactive feature walkthroughs, and real-time dashboards to track leases, rental histories, and payment verifications.",
      problemObjective:
        "Renters and property owners frequently lack a shared, trustworthy workspace to track rental history and lease status across bilingual markets. Skor set out to provide transparent, guided dual-sided portals accessible in both English and Spanish.",
      contributions: [
        "Built dedicated tenant and landlord frontend portals using React.js and JavaScript.",
        "Implemented bilingual (Spanish / English) interface support across core workflows.",
        "Created interactive onboarding feature walkthroughs to guide first-time users.",
        "Integrated REST APIs for authentication, lease tracking, and real-time dashboard updates.",
      ],
      features: [
        "Dedicated tenant and landlord portals with verified authentication.",
        "Bilingual architecture supporting seamless Spanish and English user experiences.",
        "Interactive onboarding walkthroughs guiding first-time users through the verification flow.",
        "Real-time property dashboards showing lease statuses, requests, and score metrics.",
        "Mobile-first responsive frontend built with React.js and modern component systems.",
      ],
      technicalImplementation: [
        "React.js component system engineered for dual-audience views with shared UI primitives.",
        "Bilingual state and string switching across English and Spanish layouts without overflow.",
        "REST API integration driving authenticated portal state and onboarding progress.",
      ],
      challenges: [
        "Designing clear user journeys that cater to two distinct audiences (landlords and tenants).",
        "Maintaining parity across bilingual UI states without text overflow or layout breakages.",
        "Structuring interactive product onboarding guides without frustrating experienced users.",
      ],
      learnings: [
        "Bilingual application architectures and internationalization best practices.",
        "Feature walkthrough patterns and user onboarding state management.",
        "Designing intuitive real-estate data visualization dashboards.",
      ],
      role: "Frontend Developer",
      duration: "Company Project",
      impact:
        "Helped improve transparency and trust between tenants and property owners with dedicated bilingual portals.",
    },
    tech: [
      "React.js",
      "JavaScript",
      "REST APIs",
      "Responsive Design",
      "Feature Walkthroughs",
    ],
    status: "Production",
    type: "production",
    highlights: [
      "Bilingual (ES/EN) UI support",
      "Dual tenant & landlord portals",
      "Interactive onboarding walkthrough",
      "Real-time rental dashboards",
    ],
    previewTheme: {
      badge: "Bilingual Platform",
      accent: "#9BA685",
      tagline: "Tenant & Landlord Verification",
    },
  },
  {
    id: "project-equicare",
    title: "EquiCare – Horse Management",
    slug: "equicare",
    category: "Equestrian SaaS Platform",
    shortDescription:
      "Australian stable operations app with horse profiles, feed tracking, and custom calendars.",
    description:
      "A specialized horse stable management platform engineered to manage horse profiles, nutritional feed tracking, and custom manual calendar-based event operations.",
    featured: false,
    grid: {
      colSpan: 4,
      rowSpan: 1,
      tabletColSpan: 1,
      variant: "compact",
    },
    detailedInfo: {
      category: "Horse Management Platform",
      overview:
        "EquiCare is an Australian equestrian management platform created for horse owners, trainers, and stable managers. Developed using Next.js and TypeScript, the platform streamlines daily barn operations through detailed horse health and identity profiles, granular daily feed tracking, and a custom manual calendar-based event management system built specifically for stable schedules and veterinary appointments.",
      problemObjective:
        "Stable managers and trainers often coordinate feeding schedules, veterinary checkups, and horse health records across spreadsheets and whiteboards. EquiCare digitized these workflows into a mobile-friendly operational platform tailored to equestrian schedules.",
      contributions: [
        "Developed responsive frontend modules for stable management, horse profiles, and daily feed tracking using Next.js and TypeScript.",
        "Built a custom manual calendar-based event scheduling interface tailored to veterinary, farrier, and training workflows.",
        "Integrated REST APIs for real-time stable records and mobile-ready field updates.",
        "Styled a clean, accessible UI system using Tailwind CSS.",
      ],
      features: [
        "Comprehensive horse profile records (pedigree, medical notes, training logs).",
        "Nutritional feed tracking with morning, noon, and evening feeding schedules.",
        "Custom manual calendar-based event scheduling (veterinary visits, farrier checkups, training sessions).",
        "Stable manager dashboards with occupancy metrics and daily task boards.",
        "Type-safe component architecture built with Next.js and Tailwind CSS.",
      ],
      technicalImplementation: [
        "Next.js and TypeScript frontend with strongly typed domain models for horses, feeds, and events.",
        "Custom-built manual calendar scheduling UI without heavy third-party calendar library bloat.",
        "REST API integration optimized for responsive field usage on tablets and phones.",
      ],
      challenges: [
        "Modeling complex multi-feed schedules across dozens of horses in a single stable.",
        "Building a custom calendar interface from scratch tailored to equestrian schedules rather than generic calendar templates.",
        "Ensuring mobile responsiveness so stable hands can update records directly in the field.",
      ],
      learnings: [
        "Designing custom calendar views and recurring event logic without heavy third-party dependencies.",
        "Domain-driven frontend design for specialized operational industries.",
        "Type-safe form workflows using TypeScript and Next.js.",
      ],
      role: "Frontend Developer",
      duration: "Company Project",
      impact:
        "Successfully deployed at app.equicare.com.au to streamline daily operations and feed monitoring across Australian stables.",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    live: "https://app.equicare.com.au",
    status: "Production",
    type: "production",
    highlights: [
      "Custom calendar-style scheduling",
      "Granular feed tracking system",
      "Horse identity & health profiles",
      "Stable operations dashboard",
    ],
    previewTheme: {
      badge: "Stable Operations",
      accent: "#637545",
      tagline: "Custom Calendar & Feed Tracking",
    },
  },
  {
    id: "project-liquid-of-life",
    title: "Liquid of Life Shopify Store",
    slug: "liquid-of-life",
    category: "Shopify eCommerce",
    shortDescription:
      "Bespoke UAE water filtration storefront with custom Liquid sections and cart enhancements.",
    description:
      "A high-performance Shopify eCommerce store for eco-friendly water filtration systems serving residential and corporate clients across Dubai and Abu Dhabi, featuring custom Liquid sections and cart enhancements.",
    featured: false,
    grid: {
      colSpan: 8,
      rowSpan: 1,
      tabletColSpan: 1,
      variant: "wide",
    },
    detailedInfo: {
      category: "Shopify eCommerce Development",
      overview:
        "Liquid of Life is an established UAE-based sustainable water filtration brand. I developed a complete Shopify eCommerce storefront utilizing custom Liquid templates, modular reusable sections, responsive product pages, and dynamic filter controls. The project entailed bespoke theme customization, cart drawer conversion enhancements, and comprehensive performance optimization to serve clients across Dubai and Abu Dhabi.",
      problemObjective:
        "Eco-conscious residential and corporate buyers in the UAE needed clear technical specifications and a fast, trustworthy online purchasing journey, while store administrators required flexible sections editable without developer intervention.",
      contributions: [
        "Built a complete bespoke Shopify storefront using custom Liquid templates and theme customization.",
        "Authored modular, reusable Liquid sections and schema-driven blocks configurable via Shopify Theme Editor.",
        "Developed dynamic product templates with specification sheets and filter replacement guides.",
        "Implemented custom cart drawer enhancements and storefront performance optimizations.",
      ],
      features: [
        "Complete bespoke Shopify store and theme architecture using Liquid.",
        "Modular, reusable Liquid sections and blocks customizable from Shopify Theme Editor.",
        "Dynamic product templates with specification sheets, filter replacement guides, and variant selectors.",
        "Custom cart drawer and checkout enhancements optimized for UAE customer preferences.",
        "Performance optimization including lazy loading, asset minification, and responsive image sizing.",
      ],
      technicalImplementation: [
        "Custom Shopify Liquid templating with structured JSON section schemas for merchant flexibility.",
        "Lightweight vanilla JavaScript and CSS3 storefront interactivity for cart drawer and variant updates.",
        "Optimized image loading and asset delivery for fast mobile and desktop storefront rendering.",
      ],
      challenges: [
        "Constructing highly flexible Liquid sections that non-technical store managers could configure effortlessly.",
        "Adhering to strict Shopify Liquid performance standards without bloat.",
        "Delivering a luxury, clean aesthetic that communicates eco-conscious water purity.",
      ],
      learnings: [
        "Advanced Shopify Liquid templating, schema definitions, and block architecture.",
        "Storefront performance optimization techniques for high Lighthouse scores.",
        "Conversion rate optimization (CRO) strategies tailored to regional eCommerce.",
      ],
      role: "Shopify & Frontend Developer",
      duration: "Company Project",
      impact:
        "Live and operating at liquidoflife.net, driving online product sales and commercial water filtration inquiries.",
    },
    tech: [
      "Shopify",
      "Liquid",
      "Theme Customization",
      "JavaScript",
      "HTML5 / CSS3",
      "Responsive UI",
    ],
    live: "https://liquidoflife.net",
    status: "Production",
    type: "production",
    highlights: [
      "Custom Liquid theme & sections",
      "Dynamic product specification templates",
      "Cart drawer & checkout enhancements",
      "Serving Dubai & Abu Dhabi markets",
    ],
    previewTheme: {
      badge: "Shopify Storefront",
      accent: "#9BA685",
      tagline: "Custom Liquid Architecture",
    },
  },
];
