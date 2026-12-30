export const profile = {
  name: "Abhay Sharma",
  role: "Frontend Developer",
  location: "Noida, Uttar Pradesh, India",
  email: "spyyderverse@gmail.com",
  phone: "+91 97563 96006",
  linkedin: "https://www.linkedin.com/in/abhay-sharma-8a4632299/",
  github: "https://github.com/kadiwalabhay01",
  leetcode: "https://leetcode.com/u/kadiwalAbhay/",
};

export type Project = {
  id: string;
  title: string;
  url: string;
  category: string;
  stack: string[];
  featured?: boolean;
  extra?: { label: string; url: string };
};
export const projects: Project[] = [
  {
    id: "inclen",
    title: "INCLEN Trust",
    url: "https://inclentrust.org/",
    category: "Healthcare & NGO",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    featured: true,
  },
  {
    id: "mpaicon",
    title: "MPAICON 2027",
    url: "https://mpaicon2027.com/",
    category: "Events",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "thalassemics",
    title: "Thalassemics India",
    url: "https://thalassemicsindia.org/",
    category: "Healthcare & NGO",
    stack: ["Next.js", "React", "TypeScript", "REST API"],
    featured: true,
  },
  {
    id: "gauravkharya",
    title: "Gaurav Kharya",
    url: "https://www.gauravkharya.com/",
    category: "Healthcare & NGO",
    stack: ["Full Stack", "Admin Panel", "Database"],
    featured: true,
  },
  {
    id: "panchamrut",
    title: "Panchamrut",
    url: "https://thepanchamrut.com/",
    category: "Hospitality",
    stack: ["Responsive UI", "SEO"],
    featured: true,
  },
  {
    id: "piece",
    title: "Piece by Piece",
    url: "https://piecebypiece.in/",
    category: "Business",
    stack: ["PHP", "HTML", "Tailwind CSS", "JavaScript"],
    featured: true,
  },
  {
    id: "tyagi",
    title: "Dr. Gaurav Tyagi",
    url: "https://drgauravtyagi.com/",
    category: "Healthcare & NGO",
    stack: ["Client website"],
    extra: {
      label: "Admin login",
      url: "https://drgauravtyagi.com/admin/login",
    },
  },
  {
    id: "cellogen",
    title: "Cellogen Therapeutics",
    url: "https://www.cellogentherapeutics.com/",
    category: "Healthcare & NGO",
    stack: ["Client website"],
  },
  {
    id: "shakti",
    title: "Shakti Enterprises",
    url: "https://www.shaktienterprises.in/",
    category: "Business",
    stack: ["Client website"],
  },
  {
    id: "cwtp",
    title: "CWTP India",
    url: "https://cwtpindia.com/",
    category: "Business",
    stack: ["Client website"],
  },
  {
    id: "divine",
    title: "Divine Homestay",
    url: "https://divinehomestayuk.com/",
    category: "Hospitality",
    stack: ["Client website"],
  },
  {
    id: "costura",
    title: "Costura Design Collective",
    url: "https://costuradesigncollective.in/",
    category: "Business",
    stack: ["Client website"],
  },
  {
    id: "redhat",
    title: "Red Hat Communication",
    url: "https://redhatcommunication.in/",
    category: "Business",
    stack: ["Client website"],
  },
  {
    id: "ruralvoice",
    title: "Rural Voice Events",
    url: "https://event.ruralvoice.in/",
    category: "Events",
    stack: ["Client website"],
  },
  {
    id: "ruralworld",
    title: "Rural World",
    url: "https://www.ruralworld.co.in/",
    category: "Business",
    stack: ["Client website"],
  },
  {
    id: "minghao",
    title: "Minghao",
    url: "https://minghao.in/",
    category: "Business",
    stack: ["Client website"],
  },
  {
    id: "semmeet",
    title: "Semmeet — staging",
    url: "https://172.105.36.118/~semmeet2/updated-code/index.php",
    category: "Other",
    stack: ["PHP", "Staging link"],
  },
  {
    id: "pioneer",
    title: "New Pioneer Industries",
    url: "https://newpioneerindustries.com/",
    category: "Business",
    stack: ["Client website"],
  },
];
export const skills = [
  {
    name: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    name: "Backend & data",
    items: [
      "PHP",
      "Node.js (basic)",
      "MySQL (basic)",
      "MySQLi",
      "REST APIs",
      "PHP form handling",
      "SMTP / PHPMailer",
    ],
  },
  {
    name: "Development tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "npm"],
  },
  {
    name: "Engineering practices",
    items: [
      "Component Architecture",
      "SSR",
      "Core Web Vitals",
      "SEO-friendly Markup",
      "Accessibility (WCAG)",
      "Cross-browser Compatibility",
      "JSON-LD",
      "Interactive UI & animation",
    ],
  },
  { name: "Programming languages", items: ["Python", "Java", "C++"] },
];

export const stats = [
  { value: `${projects.length}+`, label: "Websites & client builds" },
  { value: "1.5+ yrs", label: "Production frontend work" },
  { value: "50+", label: "API-driven pages at INCLEN" },
  { value: "4", label: "Sectors served" },
];

export const aboutPillars = [
  {
    index: "01",
    title: "Responsive first",
    copy: "Menus, grids and typography tuned so nothing breaks on narrow phones or wide monitors.",
  },
  {
    index: "02",
    title: "Clean architecture",
    copy: "Reusable React and Next.js layouts wired to real REST APIs without unnecessary bloat.",
  },
  {
    index: "03",
    title: "Real-world polish",
    copy: "Forms that keep your progress, fast loads, SEO-ready markup and accessible contrast.",
  },
];

export const capabilities = [
  {
    index: "01",
    title: "Frontend & UI",
    description:
      "Fast, responsive interfaces built with React, Next.js, TypeScript and Tailwind CSS — translating design ideas into crisp, reliable screens.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "API-Driven Platforms",
    description:
      "Structured multi-page websites powered by REST APIs and server-side rendering, built to scale cleanly across dozens of dynamic routes.",
    tags: ["REST APIs", "SSR", "Component Systems", "PHP"],
  },
  {
    index: "03",
    title: "Flows & Performance",
    description:
      "End-to-end registration and payment flows, custom admin publishing tools, Core Web Vitals tuning, WCAG accessibility and SEO markup.",
    tags: ["Core Web Vitals", "WCAG", "SEO", "JSON-LD"],
  },
];

export const experience = [
  {
    period: "Oct 2026 — Present",
    company: "Page Worldwide",
    location: "Noida",
    role: "Frontend Developer",
    summary:
      "Building responsive client websites, healthcare research portals and event registration platforms with Next.js, React and TypeScript.",
  },
  {
    period: "Jul 2025 — Sep 2026",
    company: "OakyWeb",
    location: "Noida",
    role: "Frontend Developer",
    summary:
      "Delivered frontend builds across healthcare, nonprofit, hospitality and business websites before continuing in the same role post-merger.",
  },
];

export const processSteps = [
  {
    index: "01",
    title: "Understand",
    description:
      "Clarify the audience, content structure, API needs and mobile priorities before writing a single component.",
  },
  {
    index: "02",
    title: "Build & Refine",
    description:
      "Assemble reusable React and Next.js layouts with clean responsive spacing, crisp typography and real-world edge-case testing.",
  },
  {
    index: "03",
    title: "Ship & Optimize",
    description:
      "Tune Core Web Vitals, accessibility contrast, SEO metadata and cross-browser behavior so the launch holds up in production.",
  },
];
