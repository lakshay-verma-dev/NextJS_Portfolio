export type ProjectDetail = {
  overview: string;
  category: string;
  role: string;
  duration: string;
  features: string[];
  challenges: string[];
  learnings: string[];
  impact?: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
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
    category: "Full Stack Sports Management Platform",
    description:
      "A comprehensive sports league management platform designed to manage athlete registrations, club operations, and competition workflows. Implemented face detection for profile photo verification, Cashfree-powered Aadhaar verification, and Cashfree Payment Gateway integration for online registration payments. Also includes administrative dashboards, Cloudinary media management, and REST API integrations.",
    detailedInfo: {
      category: "Full Stack Sports Management Platform",
      overview:
        "Taekwondo Super League (TSL) is a production full-stack sports platform engineered to orchestrate end-to-end competition operations, multi-role registrations, and verified participant workflows. The platform incorporates automated face detection for profile photo validation, Cashfree Aadhaar verification for participant identity confirmation, and Cashfree Payment Gateway for online registration payments, alongside dynamic administrative dashboards, Cloudinary media processing, and production deployment on Railway with Cloudflare DNS.",
      features: [
        "Face Detection: Integrated face detection functionality for profile photo verification, assessing uploaded photos for suitability, visibility, and quality",
        "Aadhaar Verification (Cashfree): Integrated Cashfree Aadhaar verification functionality to confirm participant identity seamlessly within the registration workflow",
        "Payment Gateway (Cashfree): Integrated Cashfree Payment Gateway for secure online registration fee collection and automated transaction reconciliation",
        "Multi-role registration workflows for athletes, coaches, referees, team managers, and sponsors",
        "Dynamic administrative dashboard for real-time tournament operations and participant roster validation",
        "Cloudinary media asset pipeline for athlete photos, club documentation, and official league assets",
        "Production deployment orchestrated on Railway with Cloudflare DNS and edge security"
      ],
      challenges: [
        "Implementing separate and distinct verification steps for photo suitability (face detection) and legal identity (Cashfree Aadhaar) without adding excessive friction to the user registration funnel",
        "Integrating Cashfree payment webhooks with automated registration status updates and invoice generation",
        "Designing responsive administrative dashboards to manage tournament brackets and verify athlete credentials in real time during competitions"
      ],
      learnings: [
        "Integrating biometric assessment tools (face detection) into frontend registration flows with immediate feedback",
        "Configuring Cashfree Aadhaar KYC and Payment Gateway APIs with webhook idempotency and signature validation",
        "Full-stack sports platform architecture using Next.js, Node.js, Cloudinary, and MongoDB",
        "Production deployment management using Railway and Cloudflare edge network configurations"
      ],
      role: "Full Stack Developer",
      duration: "Client / Production Platform",
      impact:
        "Live and operational at tslind.com, serving athletes, coaches, and administrators with verified registrations and payment automation."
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
      "Cloudflare DNS"
    ],
    live: "https://tslind.com",
    status: "Production",
    type: "production",
    highlights: [
      "Face detection photo verification",
      "Cashfree Aadhaar verification",
      "Cashfree Payment Gateway integration",
      "Dynamic administrative dashboards"
    ],
    previewTheme: {
      badge: "League Operations & Verification",
      accent: "#637545",
      tagline: "Face Detection • Cashfree Aadhaar & Payments"
    }
  },
  {
    id: "project-trading-analytics",
    title: "Trading Analytics Platform",
    slug: "trading-analytics-platform",
    category: "Real-Time Options & Market Analytics",
    description:
      "A robust trading analytics platform designed to monitor real-time market data for options trading. Integrated Dhan API for live market prices and Telegram Bot API for instant trade alerts, including stop-loss and target updates. Features role-based dashboards for analysts and administrators, performance monitoring, and trade execution capabilities.",
    detailedInfo: {
      category: "Real-Time Options & Trading Platform",
      overview:
        "The Trading Analytics Platform is a specialized financial monitoring software engineered to track real-time options market data, calculate live risk metrics, and automate trade notifications. Built with a high-performance React and Redux frontend backed by FastAPI (Python), DuckDB, and PostgreSQL, the platform integrates the Dhan API for low-latency live tick streaming and the Telegram Bot API for automated trade alerts, stop-loss triggers, and target updates.",
      features: [
        "Real-time options market data tracking with low-latency price updates via Dhan API",
        "Automated trade notifications and instant alert dispatch via Telegram Bot API",
        "Real-time stop-loss and target price update notifications for active trading strategies",
        "Role-based operational dashboards for analysts to post trades and administrators to manage permissions",
        "Trading performance monitoring, historical trade log analytics, and risk management tracking",
        "Trade execution capabilities and real-time LTP tracking across multiple option strikes",
        "Hybrid database architecture utilizing DuckDB for rapid analytical aggregation and PostgreSQL for transactional records"
      ],
      challenges: [
        "Handling high-frequency live market data streams without lagging or degrading browser responsiveness",
        "Structuring automated Telegram Bot alert queues with zero dropped messages during volatile market swings",
        "Architecting dual database queries using DuckDB for instant option chain aggregation alongside persistent PostgreSQL trade histories",
        "Deploying and tuning high-availability backend services on AWS EC2 instances"
      ],
      learnings: [
        "Real-time market data streaming patterns using WebSocket and RESTful Dhan API endpoints",
        "Asynchronous backend development and concurrency optimization with Python FastAPI",
        "Automating trading alerts, multi-group notifications, and status broadcasts using Telegram Bot API",
        "State management for rapid price fluctuations using Redux and React component memoization",
        "Cloud infrastructure deployment and performance monitoring on AWS EC2"
      ],
      role: "Full Stack Developer",
      duration: "6 months",
      impact:
        "Empowered analysts and traders with real-time options insights, automated Telegram alerts, and unified role-based dashboards."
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
      "AWS EC2"
    ],
    live: "https://trade.dilsetrader.in/",
    status: "Production Platform",
    type: "production",
    highlights: [
      "Real-time options market tracking",
      "Dhan API live data integration",
      "Telegram Bot automated trade alerts",
      "Role-based analyst & admin dashboards"
    ],
    previewTheme: {
      badge: "Financial Analytics & Execution",
      accent: "#9BA685",
      tagline: "Dhan API • Telegram Bot • FastAPI"
    }
  },
  {
    id: "project-kenzari",
    title: "Kenzari Jewellery E-Commerce",
    slug: "kenzari",
    category: "Luxury Jewellery eCommerce Platform",
    description:
      "A modern jewellery eCommerce platform featuring dedicated role-based portals for administrators, retailers, and affiliates with Stripe payments, dynamic multi-attribute filtering, and real-time analytics.",
    detailedInfo: {
      category: "eCommerce Platform",
      overview:
        "Kenzari is a sophisticated UK-based jewellery eCommerce platform architected with Next.js and Node.js. It features curated product catalogues, dynamic multi-attribute filtering (by category, price, gemstone, and precious material), and a comprehensive role-based operational dashboard for Super Admins, Retailers, and Affiliates to manage inventory, wholesale pricing, and affiliate commissions with real-time analytics.",
      features: [
        "Dedicated role-based portals for Super Admins, Retailers, and Affiliate partners",
        "Dynamic catalogue filtering by category, gemstone type, metal material, and pricing tiers",
        "Secure Stripe payment processing with multi-currency checkout support",
        "Retailer wholesale ordering workflows and commission tracking for affiliates",
        "Real-time sales, inventory, and order analytics dashboard",
        "Responsive, high-aesthetic storefront built with Next.js and Tailwind CSS"
      ],
      challenges: [
        "Building a unified multi-role dashboard while keeping permissions strictly segregated",
        "Structuring complex jewellery variant hierarchies with distinct pricing matrices",
        "Optimizing high-resolution gemstone imagery without compromising page speed"
      ],
      learnings: [
        "Role-based access control (RBAC) patterns in Next.js and Node.js backend services",
        "Stripe payment gateway integration with webhook confirmation workflows",
        "State synchronization and server-side filtering patterns for premium eCommerce"
      ],
      role: "Full Stack Developer",
      duration: "Client Project",
      impact:
        "Delivered a complete, scalable jewellery platform enabling retailers and affiliates to operate seamlessly."
    },
    tech: [
      "Next.js",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Stripe"
    ],
    status: "Client Project",
    type: "client",
    highlights: [
      "Role-based multi-portal dashboard",
      "Stripe checkout integration",
      "Dynamic catalogue filtering",
      "Real-time analytics engine"
    ],
    previewTheme: {
      badge: "Multi-Role eCommerce",
      accent: "#637545",
      tagline: "Admins, Retailers & Affiliates"
    }
  },
  {
    id: "project-skor",
    title: "Skor – Safe Rental Platform",
    slug: "skor",
    category: "Rental Transparency Platform",
    description:
      "A bilingual English and Spanish platform connecting tenants and landlords through dedicated portals and transparent rental workflows, interactive onboarding walkthroughs, and real-time dashboards.",
    detailedInfo: {
      category: "Rental Transparency Platform",
      overview:
        "Skor is a bilingual (ES/EN) rental platform designed to bring fairness, accountability, and transparency to the rental housing ecosystem. The application provides dedicated, intuitive portals for both tenants and landlords, seamless authentication flows, interactive feature walkthroughs, and real-time dashboards to track leases, rental histories, and payment verifications.",
      features: [
        "Dedicated tenant and landlord portals with verified authentication",
        "Bilingual architecture supporting seamless Spanish and English user experiences",
        "Interactive onboarding walkthroughs guiding first-time users through the verification flow",
        "Real-time property dashboards showing lease statuses, requests, and score metrics",
        "Mobile-first responsive frontend built with React.js and modern component systems"
      ],
      challenges: [
        "Designing clear user journeys that cater to two distinct audiences (landlords and tenants)",
        "Maintaining parity across bilingual UI states without text overflow or layout breakages",
        "Structuring interactive product onboarding guides without frustrating experienced users"
      ],
      learnings: [
        "Bilingual application architectures and internationalization best practices",
        "Feature walkthrough patterns and user onboarding state management",
        "Designing intuitive real-estate data visualization dashboards"
      ],
      role: "Frontend Developer",
      duration: "Company Project",
      impact:
        "Shipped in production at app.skortorent.com, helping improve transparency and trust between tenants and property owners."
    },
    tech: [
      "React.js",
      "JavaScript",
      "REST APIs",
      "Responsive Design",
      "Feature Walkthroughs"
    ],
    live: "https://app.skortorent.com",
    status: "Production",
    type: "production",
    highlights: [
      "Bilingual (ES/EN) UI support",
      "Dual tenant & landlord portals",
      "Interactive onboarding walkthrough",
      "Real-time rental dashboards"
    ],
    previewTheme: {
      badge: "Bilingual Platform",
      accent: "#9BA685",
      tagline: "Tenant & Landlord Verification"
    }
  },
  {
    id: "project-equicare",
    title: "EquiCare – Horse Management Platform",
    slug: "equicare",
    category: "Equestrian & Stable Management Platform",
    description:
      "A specialized horse stable management platform engineered to manage horse profiles, nutritional feed tracking, and custom manual calendar-based event operations.",
    detailedInfo: {
      category: "Horse Management Platform",
      overview:
        "EquiCare is an Australian equestrian management platform created for horse owners, trainers, and stable managers. Developed using Next.js and TypeScript, the platform streamlines daily barn operations through detailed horse health and identity profiles, granular daily feed tracking, and a custom manual calendar-based event management system built specifically for stable schedules and veterinary appointments.",
      features: [
        "Comprehensive horse profile records (pedigree, medical notes, training logs)",
        "Nutritional feed tracking with morning, noon, and evening feeding schedules",
        "Custom manual calendar-based event scheduling (veterinary visits, farrier checkups, training sessions)",
        "Stable manager dashboards with occupancy metrics and daily task boards",
        "Type-safe component architecture built with Next.js and Tailwind CSS"
      ],
      challenges: [
        "Modeling complex multi-feed schedules across dozens of horses in a single stable",
        "Building a custom calendar interface from scratch tailored to equestrian schedules rather than generic calendar templates",
        "Ensuring mobile responsiveness so stable hands can update records directly in the field"
      ],
      learnings: [
        "Designing custom calendar views and recurring event logic without heavy third-party dependencies",
        "Domain-driven frontend design for specialized operational industries",
        "Type-safe form workflows using TypeScript and Next.js"
      ],
      role: "Frontend Developer",
      duration: "Company Project",
      impact:
        "Successfully deployed at app.equicare.com.au to streamline daily operations and feed monitoring across Australian stables."
    },
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs"
    ],
    live: "https://app.equicare.com.au",
    status: "Production",
    type: "production",
    highlights: [
      "Custom calendar-style scheduling",
      "Granular feed tracking system",
      "Horse identity & health profiles",
      "Stable operations dashboard"
    ],
    previewTheme: {
      badge: "Stable Operations",
      accent: "#637545",
      tagline: "Custom Calendar & Feed Tracking"
    }
  },
  {
    id: "project-liquid-of-life",
    title: "Liquid of Life Shopify Store",
    slug: "liquid-of-life",
    category: "Shopify eCommerce Development",
    description:
      "A high-performance Shopify eCommerce store for eco-friendly water filtration systems serving residential and corporate clients across Dubai and Abu Dhabi, featuring custom Liquid sections and cart enhancements.",
    detailedInfo: {
      category: "Shopify eCommerce Development",
      overview:
        "Liquid of Life is an established UAE-based sustainable water filtration brand. I developed a complete Shopify eCommerce storefront utilizing custom Liquid templates, modular reusable sections, responsive product pages, and dynamic filter controls. The project entailed bespoke theme customization, cart drawer conversion enhancements, and comprehensive performance optimization to serve clients across Dubai and Abu Dhabi.",
      features: [
        "Complete bespoke Shopify store and theme architecture using Liquid",
        "Modular, reusable Liquid sections and blocks customizable from Shopify Theme Editor",
        "Dynamic product templates with specification sheets, filter replacement guides, and variant selectors",
        "Custom cart drawer and checkout enhancements optimized for UAE customer preferences",
        "Performance optimization including lazy loading, asset minification, and responsive image sizing"
      ],
      challenges: [
        "Constructing highly flexible Liquid sections that non-technical store managers could configure effortlessly",
        "Adhering to strict Shopify Liquid performance standards without bloat",
        "Delivering a luxury, clean aesthetic that communicates eco-conscious water purity"
      ],
      learnings: [
        "Advanced Shopify Liquid templating, schema definitions, and block architecture",
        "Storefront performance optimization techniques for high Lighthouse scores",
        "Conversion rate optimization (CRO) strategies tailored to Middle Eastern eCommerce"
      ],
      role: "Shopify & Frontend Developer",
      duration: "Company Project",
      impact:
        "Live and operating at liquidoflife.net, driving online product sales and commercial water filtration inquiries."
    },
    tech: [
      "Shopify",
      "Liquid",
      "Theme Customization",
      "JavaScript",
      "HTML5 / CSS3",
      "Responsive UI"
    ],
    live: "https://liquidoflife.net",
    status: "Production",
    type: "production",
    highlights: [
      "Custom Liquid theme & sections",
      "Dynamic product specification templates",
      "Cart drawer & checkout enhancements",
      "Serving Dubai & Abu Dhabi markets"
    ],
    previewTheme: {
      badge: "Shopify Storefront",
      accent: "#9BA685",
      tagline: "Custom Liquid Architecture"
    }
  }
];
