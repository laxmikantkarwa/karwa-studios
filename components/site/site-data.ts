export const contact = {
  name: "Laxmikant Karwa",
  email: "lkkarwa95@gmail.com",
  github: "https://github.com/laxmikantkarwa",
  githubHandle: "@laxmikantkarwa",
  linkedin: "https://www.linkedin.com/in/laxmikant-karwa-406606157/",
  whatsapp: "https://wa.me/919665511207",
  phone: "+91 96655 11207",
  resume: "/documents/laxmikant-karwa.pdf",
  location: "Pune, India",
  timezone: "IST // UTC+5:30",
  portrait: "/stitch/architectural-frontend-portfolio/laxmikant-karwa-portrait.png",
} as const;

export type NavKey = "home" | "about" | "work" | "playground" | "contact";

export const navItems: { key: NavKey; href: string; icon: string; label: string }[] = [
  { key: "home", href: "/", icon: "view_quilt", label: "01/Home" },
  { key: "about", href: "/about", icon: "fingerprint", label: "02/About" },
  { key: "work", href: "/work", icon: "grid_view", label: "03/Work" },
  { key: "playground", href: "/playground", icon: "science", label: "04/Lab" },
  { key: "contact", href: "/contact", icon: "cell_tower", label: "05/Contact" },
];

export const caseStudies = {
  enterprise: "/work/enterprise-digital-experiences",
  dealer: "/work/dealer-marketing-asset-generator",
} as const;
