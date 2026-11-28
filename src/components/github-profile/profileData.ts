export interface Badge {
  label: string;
  color: string; // hex without '#'
  logo?: string; // simple-icons slug
}

export interface Experience {
  role: string;
  company: string;
  period: string;
}

export interface Repo {
  name: string;
  description?: string;
  language?: string;
  languageColor?: string;
  forkedFrom?: string;
  private?: boolean;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "C#": "#178600",
  Python: "#3572A5",
  HTML: "#e34c26",
  Groovy: "#4298b8",
  "VB.NET": "#945db7",
  Shell: "#89e051",
};

/** Builds a private repo entry; language colors follow GitHub's linguist palette. */
function priv(name: string, language: string, description: string): Repo {
  return { name, language, languageColor: LANG_COLORS[language], description, private: true };
}

export const profile = {
  name: "Dennis John Tonzo",
  username: "dennistonzo08",
  tagline: "Software Developer | Problem Solver | Tech Enthusiast",
  location: "Davao City, Philippines",
  avatar: "img/denz.jpg",
  email: "dennistonzo08@gmail.com",
  github: "https://github.com/dennistonzo08",
  linkedin: "https://www.linkedin.com/in/dtonzo/",
  linkedinHandle: "in/dtonzo",
  websites: [
    "https://dennistonzo08.github.io/my-portfolio/",
    "https://dennistonzo-portfolio.netlify.app/",
    "https://dtonzo-portfolio.vercel.app/",
  ],
  followers: 0,
  following: 3,
  stars: 3,
};

export const aboutMe: string[] = [
  "💻 Experienced in **C#, Python, PHP, JavaScript, TypeScript, Java, and VB.NET**",
  "⚛️ Skilled with **React, Tailwind CSS, Laravel, and CodeIgniter**",
  "🗄️ Proficient in **MS SQL, MySQL, and SQLite**",
  "🎬 Multimedia editing with **Adobe Suite** (Premiere, After Effects, Photoshop, Illustrator)",
  "🔧 Freelance **Hardware Computer Technician** since 2017",
];

export const contactBadges: { badge: Badge; href: string }[] = [
  {
    badge: { label: "Gmail", color: "D14836", logo: "gmail" },
    href: `mailto:${profile.email}`,
  },
  {
    badge: { label: "LinkedIn", color: "0A66C2", logo: "linkedin" },
    href: profile.linkedin,
  },
  {
    badge: { label: "GitHub", color: "181717", logo: "github" },
    href: profile.github,
  },
];

export const techStack: { title: string; badges: Badge[] }[] = [
  {
    title: "Languages & Frameworks",
    badges: [
      { label: "C#", color: "512BD4", logo: "dotnet" },
      { label: "Python", color: "3776AB", logo: "python" },
      { label: "PHP", color: "777BB4", logo: "php" },
      { label: "JavaScript", color: "F7DF1E", logo: "javascript" },
      { label: "TypeScript", color: "3178C6", logo: "typescript" },
      { label: "Java", color: "ED8B00", logo: "openjdk" },
      { label: "Laravel", color: "FF2D20", logo: "laravel" },
      { label: "CodeIgniter", color: "EF4223", logo: "codeigniter" },
      { label: "React", color: "20232A", logo: "react" },
      { label: "TailwindCSS", color: "06B6D4", logo: "tailwindcss" },
      { label: "Spring Boot", color: "6DB33F", logo: "springboot" },
      { label: "Oracle Xstore POS", color: "F80000", logo: "oracle" },
      { label: "Next.js", color: "000000", logo: "nextdotjs" },
      { label: "NestJS", color: "E0234E", logo: "nestjs" },
    ],
  },
  {
    title: "Databases",
    badges: [
      { label: "MySQL", color: "4479A1", logo: "mysql" },
      { label: "MS SQL", color: "CC2927", logo: "microsoftsqlserver" },
      { label: "SQLite", color: "003B57", logo: "sqlite" },
      { label: "Oracle SQL Developer", color: "F80000", logo: "oracle" },
    ],
  },
  {
    title: "Tools",
    badges: [
      { label: "Git", color: "F05032", logo: "git" },
      { label: "Azure DevOps", color: "0078D7", logo: "azuredevops" },
      { label: "Adobe Premiere", color: "9999FF", logo: "adobepremierepro" },
      { label: "After Effects", color: "9999FF", logo: "adobeaftereffects" },
      { label: "Photoshop", color: "31A8FF", logo: "adobephotoshop" },
    ],
  },
];

export const experience: Experience[] = [
  { role: "Freelance AI and LLM Systems Developer", company: "Self-employed", period: "Jul 2025 - Present" },
  { role: "Software Developer", company: "Webee Labs", period: "Sep 2025 - Apr 2026" },
  { role: "AI and LLM Systems Developer", company: "Neural AI", period: "Sep 2025 - Apr 2026" },
  { role: "Software Developer", company: "Paperless Trail Inc.", period: "Jul 2025 - Dec 2025" },
  { role: "Jr. Software Developer", company: "Inriver Philippines", period: "2023 - 2025" },
  { role: "Video Editor / Social Media Manager", company: "MarkZ IT Solutions OPC", period: "2022 - 2023" },
  { role: "Freelance Software Developer", company: "AltaVista Beach Resort", period: "2023" },
  { role: "Freelance Developer", company: "Agro-Industrial Foundation College of the Philippines", period: "2021 - 2022" },
  { role: "Junior Programmer", company: "Davao Medical School Foundation Hospital", period: "2019 - 2023" },
  { role: "Intern / Web Developer", company: "CHED Region XI", period: "2018 - 2019" },
];

export const repos: Repo[] = [
  {
    name: "Captive-Portal",
    description: "Easy to setup Captive Portal on Raspberry Pi",
    language: "Shell",
    languageColor: "#89e051",
    forkedFrom: "23ewrdtf/Captive-Portal",
  },
  { name: "my-portfolio", language: "TypeScript", languageColor: "#3178c6" },
  { name: "dennistonzo08", description: "Profile README" },
  { name: "ivy-bailey-web-dev-exam", language: "TypeScript", languageColor: "#3178c6" },
  {
    name: "Gang-Of-Four-Design-Pattern-Samples",
    description: "Gang Of Four Design Pattern Samples",
    language: "C#",
    languageColor: "#178600",
  },
];

const DMSF = "Desktop App from Davao Medical School Foundation";
const PTI = "Paperless Trail Inc.";

/** Private repositories (shown in the Repositories tab, not linked). */
export const privateRepos: Repo[] = [
  priv("credib8-fe", "TypeScript", "Freelance Project"),
  priv("sais7", "TypeScript", "Freelance Project"),
  priv("sais7-be", "TypeScript", "Freelance Project"),
  priv("fe-octo-pos", "TypeScript", "Freelance Project"),
  priv("patch-perfect", "TypeScript", "Freelance Project"),
  priv("orders-api-with-inventory-reservation", "C#", `API project from ${PTI}`),
  priv("archive-one", "HTML", `Test Automation for Archive One from ${PTI}`),
  priv("katalon-studio-project", "Groovy", `Test Automation for API specific for Archive One Project from ${PTI}`),
  priv("human-activity-simulator", "Python", "Personal Project"),
  priv("Cloud-Integration-Testing", "C#", `API Project for Archive One from ${PTI}`),
  priv("OctoPOS", "TypeScript", "Freelance Project"),
  priv("Design-Pattern-Example", "C#", "Personal Project"),
  priv("Web-Scraping-Tool", "Python", "Personal Project"),
  priv("Townz-POS-System", "C#", "Personal Project"),
  priv("PhilHealth-Registration-v2", "VB.NET", DMSF),
  priv("HIS-Diagnostics", "VB.NET", DMSF),
  priv("Certificate-Generator", "VB.NET", DMSF),
  priv("Incident-Report-Module", "VB.NET", DMSF),
  priv("NTE", "VB.NET", "Desktop App from Davao Medical"),
  priv("branchout", "JavaScript", "Freelance Project"),
  priv("eClinCare-Desktop", "VB.NET", DMSF),
  priv("DoctorCommission", "VB.NET", DMSF),
  priv("dmsf-clinpharm", "VB.NET", DMSF),
  priv("dmsf-admitting", "VB.NET", DMSF),
];

/** Every repository: public ones first, then private. */
export const allRepos: Repo[] = [...repos, ...privateRepos];

export function badgeUrl({ label, color, logo }: Badge): string {
  // shields.io static badge: dashes and underscores must be doubled
  const text = encodeURIComponent(label.replace(/-/g, "--").replace(/_/g, "__"));
  const params = new URLSearchParams({ style: "for-the-badge", logoColor: "white" });
  if (logo) params.set("logo", logo);
  return `https://img.shields.io/badge/${text}-${color}?${params.toString()}`;
}
