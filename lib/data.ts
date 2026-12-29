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
