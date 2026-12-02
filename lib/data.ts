import type {
  CertCategory,
  EducationStage,
  ExperienceEntry,
  LinkItem,
  Project,
  TechItem,
} from "./types";

export const name = "Charles";
export const role = "Cybersecurity and Software Engineering";
export const tagline =
  "I build software to learn how it works, defend it on the Blue Team today, and plan to test its limits on the Red Team next.";
export const bio = tagline;
export const photo = "/me.jpg";

export const links: LinkItem[] = [
  { label: "Resume", href: "/resume.pdf", icon: "resume" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/charlesfrancischua/", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/reiisuu", icon: "github" },
  { label: "Mail", href: "mailto:cfochua@gmail.com", icon: "mail" },
];

export const LINKEDIN_POST_URLS = {
  packetCapture: "https://lnkd.in/p/gTj-zthB",
  d4rkc0de: "https://lnkd.in/p/ggqc8QbM",
  redReaper: "https://lnkd.in/p/gmjg95SM",
};

function linkedinPostAction(url: string) {
  return /^https:\/\/(?:www\.)?linkedin\.com\//.test(url)
    ? [{ label: "View LinkedIn Post", href: url }]
    : [];
}

export const experience: ExperienceEntry[] = [
  {
    id: "experience-flyrank-ai",
    company: "FlyRank AI",
    logoSrc: "https://internship.flyrank.ai/",
    role: "Backend AI Engineering",
    period: "2026",
    achievements: [],
  },
  {
    id: "experience-national-parks-development-committee",
    company: "National Parks Development Committee",
    logoSrc: "https://commons.wikimedia.org/wiki/File:NPDC_New_Logo.png",
    role: "SHS Internship",
    period: "2024",
    achievements: [
      "Learned fundamental Microsoft Excel processes used within the work environment.",
    ],
  },
];

export const ctfCompetitions: ExperienceEntry[] = [
  {
    id: "ctf-packetcapture-cyberph",
    company: "PacketCapture CyberPH CTF",
    logoSrc: "",
    role: "CTF Competitor",
    period: "CTF Competition",
    achievements: [
      "Competed in OSINT, digital forensics, and packet/artifact analysis challenges.",
    ],
    actionLinks: linkedinPostAction(LINKEDIN_POST_URLS.packetCapture),
  },
  {
    id: "ctf-darkcode-hackcon",
    company: "d4rkc0de h4ckc0n CTF",
    logoSrc: "",
    role: "CTF Competitor",
    period: "CTF Competition",
    achievements: [
      "Tackled forensics, cryptography, reverse engineering, and AI security track challenges.",
    ],
    actionLinks: linkedinPostAction(LINKEDIN_POST_URLS.d4rkc0de),
  },
  {
    id: "ctf-redreaper-redx",
    company: "RedReaper RedX CTF",
    logoSrc: "",
    role: "CTF Competitor",
    period: "CTF Competition",
    achievements: [
      "Collaborated on challenge analysis, digital forensics, cryptography, and reverse engineering using radare2, exiftool, strings, and web archive tools.",
    ],
    actionLinks: linkedinPostAction(LINKEDIN_POST_URLS.redReaper),
  },
];

export const organizations: ExperienceEntry[] = [
  {
    id: "community-aws-student-builder-group",
    company: "AWS Student Builder Group - Haribon",
    logoSrc: "https://scontent.fmnl8-1.fna.fbcdn.net/v/t39.30808-6/751414909_122277833228170841_6953833533270337306_n.jpg?stp=dst-jpg_tt6&cstp=mx1000x1000&ctp=s1000x1000&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeG36MSl4I6e2AM35TbZBl_kCNp5-Vu2dvII2nn5W7Z28rWcCWtN5MwpANoROP1HjfX0waZWhWI10lJCGUJw8pOD&_nc_ohc=EFNLMFvn3OQQ7kNvwEjwsoX&_nc_oc=AdqotM-pVNSX42GAmTwnFf2DvLTV6Xtfb_K5NsedqK1bJuzm218socxGyP8_ksvmcB8&_nc_zt=23&_nc_ht=scontent.fmnl8-1.fna&_nc_gid=8EDmtGPHOTUpIle3pifHAQ&_nc_ss=7b2a8&oh=00_AQP-IiMSqwNyYVDvspdnID39tDIaLMLUbY_DqWePMx2q4Q&oe=6AC7AE20",
    role: "Senior Cybersecurity Associate & Live Stream Operator",
    period: "A.Y. 2026–2027",
    achievements: [],
  },
  {
    id: "community-microsoft-student-community",
    company: "Microsoft Student Community (MSC) - Haribon",
    logoSrc: "https://scontent.fmnl8-7.fna.fbcdn.net/v/t39.30808-6/762465911_1505728004905900_8464532753418855392_n.jpg?stp=dst-jpg_tt6&cstp=mx720x720&ctp=s720x720&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF2WJvdeC5xV1UjWdCu45mg0b1TFRZRGAXRvVMVFlEYBWgjBTJmpqVg5X3j5GLCeF8bRNp55ISMnCPOpsymcyZ9&_nc_ohc=HxXYU3uNvmwQ7kNvwGxjnZE&_nc_oc=AdoQgr2i80ytmkxnLRaz4FwbSUoTmIgJ_ru1LurOJNL5fiBy0s0i7X_mwlciBCmkr3A&_nc_zt=23&_nc_ht=scontent.fmnl8-7.fna&_nc_gid=RqUPSncva_tpxIFw7IKRxw&_nc_ss=7b2a8&oh=00_AQNVUJ7TF8nCR6UHpjzNtZLrqP5ILVbxpDaf6bCgqelA2w&oe=6AC7B1F0",
    role: "Software Development Officer",
    period: "A.Y. 2026–2027",
    achievements: [],
  },
  {
    id: "community-gdgoc-haribon",
    company: "Google Developers Group on Campus (GDGoC) - Haribon",
    logoSrc: "https://scontent.fmnl8-8.fna.fbcdn.net/v/t39.30808-6/715353970_122127307245203228_9000139614471154982_n.jpg?stp=dst-jpg_tt6&cstp=mx1560x1560&ctp=s1560x1560&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH4gux7NVD0KJ26i4_mbsfQ218ooIVhbAXbXyighWFsBYnAKm0qbRfF0WPdIKKhVx9LZUi1WQ3uSjH7Tuc7Ws_T&_nc_ohc=QtKpzw1k6ycQ7kNvwG3gu1p&_nc_oc=AdoeZSAkGHe6xrFLIWlGLrk_-3Yg2XL-hh6nA_TaouPoZdjyr4T5psDyvVYdZtULTc4&_nc_zt=23&_nc_ht=scontent.fmnl8-8.fna&_nc_gid=6UOzwCDvSHhBtIbi84r_kg&_nc_ss=7b2a8&oh=00_AQNUdzeCJwErwzBEuD48PsYU595T4XyrdkI0BOSGW5wFLg&oe=6AC79F57",
    role: "Web Development Volunteer",
    period: "A.Y. 2026–2027",
    achievements: [],
  },
  {
    id: "community-habagat-tech",
    company: "Habagat Tech",
    logoSrc: "",
    role: "Project Manager & Developer",
    period: "A.Y. 2026–2027",
    achievements: [],
  },
];
export const projects: Project[] = [
  {
    slug: "mediscan-vault",
    title: "Mediscan Vault",
    category: "Cybersecurity, Privacy & Offline-First Architecture",
    description:
      "Offline-first OCR medicine scanner and local health vault with a verified rule-based drug lookup engine.",
    stack: ["Python", "React Native", "SQLite", "QVAC SDK", "OCR"],
    image: "",
    client: "Personal / academic project",
    problem:
      "Sensitive medical scans need to remain private, and medication lookups should rely on verifiable information.",
    solution:
      "Engineered a local-first architecture keeping sensitive medical scans stored strictly on-device in SQLite rather than external cloud servers.",
    impact:
      "Built a deterministic, rule-based medicine information assistant connected to a verified Philippine FDA database to eliminate AI hallucination risks in medical queries.",
  },
  {
    slug: "pcs2-clinic-system",
    title: "P(CS)² — School Clinic Consultation System",
    category: "Systems Architecture & Data Integrity",
    description:
      "Barcode-driven clinic consultation, patient tracking, and automated guardian notification system for Paco Catholic School.",
    stack: ["Full-Stack Web", "Barcode Integration", "Database Design"],
    image: "",
    client: "Paco Catholic School",
    problem:
      "Manual clinic records and peak-season traffic made consultation tracking difficult.",
    solution:
      "Designed role-based access workflows and reliable student consultation logging with automated guardian notifications.",
    impact:
      "Leading a 4-person development team (Habagat Tech) from requirements gathering to production deployment.",
  },
  {
    slug: "gicho-pos",
    title: "Gicho POS",
    category: "Full-Stack Software Engineering",
    description:
      "Custom point-of-sale web application built and deployed for a local carinderia business.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Vercel"],
    image: "",
    client: "Local carinderia business",
    problem:
      "Daily order tracking, menu management, and sales workflows needed a purpose-built application.",
    solution:
      "Engineered an end-to-end POS system handling daily order tracking, menu management, and sales workflows.",
    impact: "Iterated directly on real merchant feedback.",
  },
  {
    slug: "sheltr",
    title: "Sheltr",
    category: "AI & Geospatial Software Engineering",
    description:
      "AI-powered real-time Metro Manila road flood probability navigation platform.",
    stack: ["Python", "React Native", "PostgreSQL"],
    image: "",
    client: "Metro Manila commuters",
    problem:
      "Commuters need road-level flood information to avoid flooded streets while navigating Metro Manila.",
    solution:
      "Built a flood-aware routing application integrating predictive flood probability data with road navigation.",
    impact: "Helps commuters avoid flooded streets in Metro Manila.",
  },
];

export const certCategories: CertCategory[] = [
  {
    name: "Cybersecurity",
    certifications: [
      {
        name: "ISC2 Certified in Cybersecurity (CC)",
        issuer: "ISC2",
        date: "Passed March 2026",
        description:
          "Foundational security principles, network security, access controls, and incident response.",
      },
      {
        name: "Cisco Endpoint Security & Introduction to Cybersecurity",
        issuer: "Cisco",
        date: "February 2026",
        description:
          "Threat defense, endpoint hardening, and network vulnerability fundamentals.",
      },
    ],
  },
  {
    name: "Cloud Security",
    certifications: [
      {
        name: "Microsoft Applied Skills: Cloud Security & Monitoring",
        issuer: "Microsoft",
        date: "September 2026",
        description:
          "Hands-on configuration of Azure Monitor, Azure Key Vault, and Azure Firewall.",
      },
    ],
  },
  {
    name: "AI & Responsible Technology",
    certifications: [
      {
        name: "UPOU AI Essentials",
        issuer: "UPOU",
        date: "September 2026",
        description: "AI fundamentals and responsible deployment.",
      },
    ],
  },
];
export const education: EducationStage[] = [
  {
    label: "College",
    school: "Pamantasan ng Lungsod ng Maynila",
    detail: "Bachelor of Science in Computer Science",
    period: "2024 — 2028",
  },
  {
    label: "Senior High School",
    school: "Paco Catholic School",
    detail: "STEM Graduate - Honor Student",
    period: "2022 — 2024",
  },
];

export const TECHS: TechItem[] = [
  { name: "MongoDB", icon: "DB", color: "#47a248", category: "Web & Databases" },
  { name: "Express", icon: "Ex", color: "#ffffff", category: "Web & Databases" },
  { name: "Node", icon: "N", color: "#68a063", category: "Web & Databases" },
  { name: "React", icon: "R", color: "#61dafb", category: "Web & Databases" },
  { name: "React Native", icon: "RN", color: "#61dafb", category: "Web & Databases" },
  { name: "HTML", icon: "H", color: "#e34f26", category: "Web & Databases" },
  { name: "TailwindCSS", icon: "TW", color: "#38bdf8", category: "Web & Databases" },
  { name: "JavaScript", icon: "JS", color: "#f7df1e", category: "Languages" },
  { name: "C", icon: "C", color: "#659ad2", category: "Languages" },
  { name: "Java", icon: "J", color: "#ed8b00", category: "Languages" },
  { name: "Python", icon: "Py", color: "#ffd343", category: "Languages" },
  { name: "Assembly", icon: "ASM", color: "#dd72fd", category: "Languages" },
  { name: "Docker", icon: "D", color: "#2496ed", category: "Web & Databases" },
  { name: "Copilot CLI", icon: "CP", color: "#ffffff", category: "Web & Databases" },
  { name: "Azure", icon: "AZ", color: "#0078d4", category: "Cybersecurity & Cloud" },
  { name: "Copilot", icon: "CP", color: "#ffffff", category: "Web & Databases" },
  { name: "Linux", icon: "LNX", color: "#fcc624", category: "Cybersecurity & Cloud" },
  { name: "Oracle SQL", icon: "ORA", color: "#f80000", category: "Web & Databases" },
  { name: "PostgreSQL", icon: "PG", color: "#4169e1", category: "Web & Databases" },
  { name: "Redis", icon: "R", color: "#dc382d", category: "Web & Databases" },
  { name: "GitHub", icon: "GH", color: "#ffffff", category: "Web & Databases" },
  { name: "TypeScript", icon: "TS", color: "#3178c6", category: "Languages" },
  { name: "Next.js", icon: "NX", color: "#ffffff", category: "Web & Databases" },
  { name: "C++", icon: "C+", color: "#00599c", category: "Languages" },
  { name: "WSL", icon: "WSL", color: "#e95420", category: "Cybersecurity & Cloud" },
  { name: "Ubuntu", icon: "UBU", color: "#e95420", category: "Cybersecurity & Cloud" },
  { name: "Packet Tracer", icon: "PT", color: "#049fd9", category: "Cybersecurity & Cloud" },
  { name: "NMAP", icon: "NMAP", color: "#e4e4e4", category: "Cybersecurity & Cloud" },
  { name: "Wireshark", icon: "WS", color: "#1679a7", category: "Cybersecurity & Cloud" },
  { name: "BurpSuite", icon: "BS", color: "#ff6633", category: "Cybersecurity & Cloud" },
];
