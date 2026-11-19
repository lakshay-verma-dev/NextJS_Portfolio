export type Experience = {
  id: number;
  role: string;
  company: string;
  location: string;
  workMode: string;
  duration: string;
  status: "Present" | "Completed";
  technologies: string[];
  projects: string[];
  highlights: string[];
  summary: string;
};

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Software Developer",
    company: "Seraphic Infolutions Pvt. Ltd.",
    location: "Mohali, India",
    workMode: "On Site",
    duration: "June 2025 - Present",
    status: "Present",
    summary:
      "Developing scalable web applications, reusable frontend components, and custom Shopify eCommerce stores with Next.js, React, and Liquid.",
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "TypeScript",
      "Shopify",
      "Liquid",
      "REST APIs",
      "Tailwind CSS",
      "Cloudflare"
    ],
    projects: [
      "Skor – Safe Rental Platform",
      "EquiCare – Stable Management",
      "Liquid of Life – Shopify Store",
      "ChampsBase – Multi-market Guide"
    ],
    highlights: [
      "Developing scalable web applications using Next.js, React.js, and TypeScript.",
      "Building reusable frontend components and responsive interfaces.",
      "Integrating REST APIs and third-party services.",
      "Developing custom Shopify themes, Liquid sections, templates, and storefront functionality.",
      "Improving application performance through lazy loading, code splitting, and image optimization.",
      "Collaborating with backend and design teams to deliver responsive, SEO-friendly web applications."
    ]
  },
  {
    id: 2,
    role: "Software Developer",
    company: "DST Technology Pvt. Ltd.",
    location: "Saharanpur, India",
    workMode: "On Site",
    duration: "Nov 2024 - Apr 2025",
    status: "Completed",
    summary:
      "Engineered trade monitoring software and role-based analytics dashboards tracking real-time options market data with Dhan API and Telegram bots.",
    technologies: [
      "React",
      "Redux",
      "FastAPI (Python)",
      "DuckDB",
      "PostgreSQL",
      "Dhan API",
      "Telegram Bot API",
      "Bootstrap",
      "AWS EC2"
    ],
    projects: [
      "Trade Monitoring Software",
      "Options Market Analytics Dashboard",
      "Automated Trade Alert System"
    ],
    highlights: [
      "Worked on trade monitoring software to track real-time options market data and automate trade notifications.",
      "Integrated Dhan API & Telegram Bot API for live LTP tracking, trade alerts, and stop-loss/target updates.",
      "Built a role-based dashboard for analysts to post trades and admins to manage permissions and monitor trades.",
      "Designed a responsive UI with React, Redux, Bootstrap, and a FastAPI (Python) backend using DuckDB & PostgreSQL."
    ]
  }
];

export const educationAndCertifications = [
  {
    type: "degree",
    title: "Master of Computer Application (MCA)",
    institution: "Lovely Professional University",
    duration: "Dec 2025 - Present",
    tag: "In Progress"
  },
  {
    type: "degree",
    title: "Bachelor of Computer Application (BCA)",
    institution: "Kurukshetra University",
    duration: "Aug 2022 - July 2025",
    tag: "Completed"
  },
  {
    type: "certification",
    title: "Web Designing & Multimedia",
    institution: "Haryana State Electronics Development Corp. (HARTRON)",
    duration: "2024",
    tag: "Certified"
  }
];
