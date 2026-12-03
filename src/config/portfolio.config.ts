/* ═══════════════════════════════════════════════════════════════════════
   🎛️  PORTFOLIO CONFIG — الملف الوحيد الذي تحتاج لتعديله
   ───────────────────────────────────────────────────────────────────────
   هذا الملف هو "المصدر الوحيد" لكل بيانات الموقع ومظهره:
   • معلوماتك الشخصية وروابطك
   • الألوان (داكن/فاتح) والخطوط والحجوم
   • شاشة الافتتاحية (فيديو / مدتها / التخطي / الصوت)
   • المشاريع والمهارات والخبرات والخدمات
   • ترتيب الأقسام وإخفاؤها
   • كل المؤثرات (3D، الماوس، الـ Scroll، الصوت…)

   ✏️  لاستبدال أي صورة: استبدل ملفها في مجلد src/assets بنفس الاسم،
       أو غيّر المسار هنا لأي مسار آخر (مثلاً "/images/my-photo.jpg").
   🎬  لفيديو المقدمة: ضع ملفك (MP4/WebM) في public/media/intro.mp4
       — إن لم يجد الموقع الفيديو سيُشغّل افتتاحية بديلة (CSS + GSAP).
   🖼️  الشعار: استبدل src/assets/sh-logo.png بملفك الأصلي بنفس الاسم
       (نسخة في public/images/sh-logo.png للفavicon).
   ⚠️   لا تضع أي مفاتيح API أو أسرار في هذا الملف.
═══════════════════════════════════════════════════════════════════════ */

import shLogo from "../assets/sh-logo.png";
import profilePhoto from "../assets/profile.jpg";
import imgNova from "../assets/projects/nova-dashboard.jpg";
import imgNovaDetail from "../assets/projects/nova-detail.jpg";
import imgAtlas from "../assets/projects/atlas-commerce.jpg";
import imgPulse from "../assets/projects/pulse-mobile.jpg";
import imgTerra from "../assets/projects/terra-3d.jpg";
import imgTerraDetail from "../assets/projects/terra-detail.jpg";

/* ─────────────────────────── الأنواع (Types) ─────────────────────────── */

export type SectionId =
  | "home"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "services"
  | "contact";

export interface SocialLink {
  id: "github" | "linkedin" | "telegram" | "whatsapp" | "instagram";
  label: string;
  handle: string;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  /** وصف قصير يظهر على البطاقة */
  description: string;
  /** وصف تفصيلي يظهر داخل صفحة المشروع */
  details: string;
  image: string;
  /** صور إضافية داخل معرض المشروع */
  gallery: string[];
  liveUrl: string;
  githubUrl: string;
  techs: string[];
  /** اللون المميز للمشروع */
  accent: string;
  year: string;
  /** ترتيب الظهور (الأصغر أولاً) */
  order: number;
  /** إظهار أو إخفاء المشروع */
  visible: boolean;
}

export type SkillIcon =
  | "code"
  | "layers"
  | "box"
  | "zap"
  | "layout"
  | "pen"
  | "gauge"
  | "server"
  | "camera"
  | "globe";

export interface Skill {
  name: string;
  description: string;
  icon: SkillIcon;
  category: string;
  order: number;
  visible: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  bullets: string[];
  current?: boolean;
}

export type ServiceIcon = "code" | "box" | "zap" | "pen";

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: ServiceIcon;
  deliverables: string[];
}

export interface SectionConfig {
  id: SectionId;
  /** اسم الرابط في شريط التنقل */
  label: string;
  /** عنوان كبير داخل القسم */
  heading?: string;
  /** السطر الصغير فوق العنوان (الـ Eyebrow) */
  eyebrow?: string;
  /** وصف مختصر تحت العنوان */
  description?: string;
  /** إظهار/إخفاء القسم بالكامل */
  enabled: boolean;
}

/* ═══════════════════════ 1. المعلومات الشخصية ═══════════════════════ */

const profile = {
  fullName: "Sayed Hasan",
  shortName: "Sayed",
  initials: "SH",
  role: "Creative Developer & Web Designer",
  tagline: "I design & build cinematic digital experiences.",
  bio: "Creative developer crafting immersive, high-performance web experiences with motion, 3D and clean code.",
  location: "Cairo, Egypt · Working Worldwide",
  email: "hello@sayedhasan.dev",
  /** رقم الواتساب بصيغة دولية بدون + */
  whatsappNumber: "201000000000",
  /** صورة البروفايل — استبدل src/assets/profile.jpg بصورتك */
  avatar: profilePhoto,
  /** شعار SH — استبدل src/assets/sh-logo.png بشعارك الأصلي */
  logo: shLogo,
  resumeUrl: "",
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@sayedhasan",
      href: "https://github.com/sayedhasan",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/sayedhasan",
      href: "https://www.linkedin.com/in/sayedhasan",
    },
    {
      id: "telegram",
      label: "Telegram",
      handle: "@sayedhasan",
      href: "https://t.me/sayedhasan",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "+20 100 000 0000",
      href: "https://wa.me/201000000000",
    },
  ] as SocialLink[],
};

/* ═══════════════════════ 2. SEO ═══════════════════════ */

const seo = {
  title: "Sayed Hasan — Creative Developer & Web Designer",
  description:
    "Sayed Hasan is a creative developer crafting cinematic, interactive web experiences with React, Three.js and GSAP.",
};

/* ═══════════════════════ 3. الألوان والثيم ═══════════════════════ */

interface Palette {
  /** الخلفية الأساسية (الأسود العميق) */
  bg: string;
  /** خلفية بدرجة أفتح قليلاً */
  soft: string;
  /** لون البطاقات والأسطح */
  surface: string;
  /** لون الخطوط الفاصلة (Hairlines) */
  line: string;
  /** لون النصوص الأساسي */
  text: string;
  /** لون النصوص الثانوية */
  dim: string;
  /** الأزرق الكهربائي */
  primary: string;
  /** الأخضر السيبراني */
  accent: string;
  /** الذهبي (من حلقة الشعار) */
  gold: string;
  /** توهج أزرق ناعم */
  glowBlue: string;
  /** توهج أخضر ناعم */
  glowGreen: string;
}

const darkPalette: Palette = {
  bg: "#05070b",
  soft: "#0a0f16",
  surface: "#0e1520",
  line: "rgba(140, 170, 220, 0.14)",
  text: "#e8eef6",
  dim: "#8794a9",
  primary: "#3d7eff",
  accent: "#2ff59f",
  gold: "#c9a96a",
  glowBlue: "rgba(61, 126, 255, 0.35)",
  glowGreen: "rgba(47, 245, 159, 0.22)",
};

const lightPalette: Palette = {
  bg: "#f3f5f9",
  soft: "#e9edf4",
  surface: "#ffffff",
  line: "rgba(20, 35, 60, 0.15)",
  text: "#0b1322",
  dim: "#5a6880",
  primary: "#1d5fe0",
  accent: "#00a86b",
  gold: "#9a7b3f",
  glowBlue: "rgba(29, 95, 224, 0.16)",
  glowGreen: "rgba(0, 168, 107, 0.12)",
};

const theme = {
  /** الوضع الافتراضي: "dark" | "light" | "system" */
  default: "dark",
  /** مدة الانتقال بين الوضعين (مللي ثانية) */
  transitionMs: 450,
  dark: darkPalette,
  light: lightPalette,
};

/* ═══════════════════════ 4. الخطوط والقياسات ═══════════════════════ */

const typography = {
  /** خط العناوين */
  display: "'Space Grotesk', 'Manrope', sans-serif",
  /** خط النصوص */
  body: "'Manrope', system-ui, sans-serif",
  /** الخط الأحادي (العناوين الصغيرة/الأكواد) */
  mono: "'JetBrains Mono', ui-monospace, monospace",
  /** حجم اسم الـ Hero */
  heroSize: "clamp(3.2rem, 10vw, 8rem)",
  /** حجم عناوين الأقسام */
  sectionSize: "clamp(2.2rem, 5.5vw, 4.2rem)",
};

/* ═══════════════════════ 5. شاشة الافتتاحية ═══════════════════════ */

const intro = {
  /** تشغيل المقدمة أو لا */
  enabled: true,
  /** مدة المقدمة بالثواني (يجب أن تطابق الفيديو) */
  duration: 4,
  /** مسار فيديو المقدمة — ضع ملفك في public/media/intro.mp4
      إن لم يوجد الملف سيعمل بديل CSS + GSAP تلقائياً */
  videoSrc: "/media/intro.mp4",
  /** شعار المقدمة (نفس شعار الموقع) */
  logo: shLogo,
  /** إمكانية تخطي المقدمة */
  skippable: true,
  /** تشغيل صوت الفيديو (المتصفحات تمنع الصوت تلقائياً غالباً) */
  sound: false,
  /** نوع الانتقال لصفحة الموقع: "iris" (دائري سينمائي) | "fade" */
  exitTransition: { type: "iris" as "iris" | "fade", duration: 1.1 },
};

/* ═══════════════════════ 6. المؤثرات والأنيميشن ═══════════════════════ */

const effects = {
  /** تفعيل/تعطيل كل الأنيميشنات دفعة واحدة */
  animations: true,
  /** التمرير الناعم (Lenis) */
  smoothScroll: true,
  /** الخلفية ثلاثية الأبعاد (Three.js) */
  threeBackground: true,
  /** مؤشر الماوس المخصص */
  customCursor: true,
  /** الأزرار المغناطيسية */
  magneticButtons: true,
  /** حركة Parallax مع الماوس والتمرير */
  parallax: true,
  /** المؤثرات الصوتية (WebAudio — تُفعَّل يدوياً بعد تفاعل المستخدم) */
  sound: { enabled: false, volume: 0.15 },
  /** كثافة الجسيمات في الخلفية: "low" | "medium" | "high" */
  particleDensity: "medium",
  /** سرعة الأنيميشن: 1 = عادي · 0.6 = أبطأ · 1.4 = أسرع */
  animationSpeed: 1,
  /** شدة الإضاءة التفاعلية (0.4 — 1.5) */
  lightIntensity: 0.9,
  /** على الأجهزة الضعيفة: تعطيل 3D وتقليل الجسيمات تلقائياً */
  lowEnd: { disableThree: true, particles: 150 },
};

/* ═══════════════════════ 7. الأقسام (الترتيب + الظهور) ═══════════════════════ */

const sections: SectionConfig[] = [
  { id: "home", label: "Home", enabled: true },
  {
    id: "about",
    label: "About",
    heading: "About Me",
    eyebrow: "Who I Am",
    description: "A quick look behind the code — who I am and how I work.",
    enabled: true,
  },
  {
    id: "projects",
    label: "Projects",
    heading: "Selected Work",
    eyebrow: "Case Studies",
    description: "Projects I have designed, engineered and shipped — each one a different story.",
    enabled: true,
  },
  {
    id: "skills",
    label: "Skills",
    heading: "Skills & Tools",
    eyebrow: "Capabilities",
    description: "The stack I reach for every day, and the craft behind it.",
    enabled: true,
  },
  {
    id: "experience",
    label: "Experience",
    heading: "Experience",
    eyebrow: "The Journey",
    description: "Where I have been and what I shipped along the way.",
    enabled: true,
  },
  {
    id: "services",
    label: "Services",
    heading: "What I Do",
    eyebrow: "Services",
    description: "From first pixel to final deploy — everything in between.",
    enabled: true,
  },
  {
    id: "contact",
    label: "Contact",
    heading: "Let's Talk",
    eyebrow: "Get In Touch",
    description: "Have a project in mind? My inbox is always open.",
    enabled: true,
  },
];

/* ═══════════════════════ 8. الـ Hero ═══════════════════════ */

const hero = {
  kicker: "Creative Developer & Web Designer",
  titleTop: "Sayed",
  titleBottom: "Hasan",
  subtitle:
    "I craft cinematic, interactive web experiences — where clean engineering meets bold motion, 3D and detail-obsessed design.",
  ctaPrimary: "Explore Projects",
  ctaSecondary: "Contact Me",
  availability: "Available for new projects",
  /** الشرائح الصغيرة العائمة حول الـ Hero */
  chips: ["THREE.JS", "GSAP", "REACT", "WEBGL"],
  /** شريط المهارات المتحرك أسفل الـ Hero */
  marquee: [
    "React",
    "TypeScript",
    "Three.js",
    "Next.js",
    "GSAP",
    "Framer Motion",
    "WebGL",
    "Tailwind CSS",
    "Node.js",
    "Lenis",
  ],
};

/* ═══════════════════════ 9. About ═══════════════════════ */

const about = {
  intro:
    "I'm Sayed Hasan — a creative developer living at the intersection of design and engineering.",
  paragraphs: [
    "For the past four years I've been turning ambitious ideas into fast, cinematic websites and web apps — from the first wireframe to the final deploy. I work with startups, agencies and founders who care about the details.",
    "My work is defined by three things: motion with intent, performance without compromise, and interfaces that feel alive. I don't just ship pages — I ship experiences.",
  ],
  facts: [
    { key: "Based in", value: "Cairo, Egypt" },
    { key: "Focus", value: "Interactive Web · 3D · Motion" },
    { key: "Experience", value: "4+ years" },
    { key: "Availability", value: "Freelance & full-time" },
  ],
  stats: [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: 36, suffix: "+", label: "Projects shipped" },
    { value: 98, suffix: "", label: "Avg. Lighthouse score" },
  ],
};

/* ═══════════════════════ 10. المشاريع ═══════════════════════
   ➕ أضف مشروعاً جديداً: انسخ كائلاً وعدّل البيانات فقط.
   🗑️  احذفه: احذف الكائن (أو اجعل visible: false).          */

const projects: Project[] = [
  {
    id: "nova",
    name: "NOVA Analytics",
    category: "Web App",
    tagline: "Real-time intelligence for SaaS teams",
    description:
      "A dark, data-dense analytics platform with real-time charts, role-based views and buttery 60fps micro-interactions.",
    details:
      "NOVA is a real-time analytics platform for SaaS teams drowning in dashboards. I owned the frontend architecture end-to-end: a component system built on Next.js and TypeScript, a streaming data layer that renders live charts at 60fps, and a motion language where every number, sparkline and tooltip responds with intent. The result is a tool that feels less like software and more like a cockpit.",
    image: imgNova,
    gallery: [imgNova, imgNovaDetail],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/sayedhasan",
    techs: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Zustand"],
    accent: "#3d7eff",
    year: "2025",
    order: 1,
    visible: true,
  },
  {
    id: "atlas",
    name: "Atlas Store",
    category: "E-Commerce",
    tagline: "A flagship store for a modern sneaker label",
    description:
      "Editorial e-commerce experience with cinematic product reveals, a 60fps cart and checkout that converts.",
    details:
      "Atlas is a fashion-forward e-commerce platform for a limited-drop sneaker label. The design language borrows from print editorial — oversized type, generous whitespace, monochrome product photography — while the engineering keeps everything under a 1-second LCP. Scroll-driven product reveals, a magnetic add-to-cart and a checkout flow cut down from seven steps to three lifted conversion on the first drop by 22%.",
    image: imgAtlas,
    gallery: [imgAtlas],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/sayedhasan",
    techs: ["Next.js", "Stripe", "GSAP", "Framer Motion"],
    accent: "#2ff59f",
    year: "2024",
    order: 2,
    visible: true,
  },
  {
    id: "pulse",
    name: "Pulse",
    category: "Mobile",
    tagline: "A fitness companion that keeps you moving",
    description:
      "Installable PWA with live activity rings, haptic micro-feedback and workout plans that adapt to your streak.",
    details:
      "Pulse is a fitness companion PWA built to feel like a native app: installable, offline-first, and under 200KB on first load. I designed and built the activity-ring system, a Web Audio haptics layer for workout feedback, and an adaptive planning engine that reshuffles your week based on real completion data. It hit 40k installs in the first month through pure word-of-mouth.",
    image: imgPulse,
    gallery: [imgPulse],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/sayedhasan",
    techs: ["React", "PWA", "D3.js", "Web Audio"],
    accent: "#22d3ee",
    year: "2024",
    order: 3,
    visible: true,
  },
  {
    id: "terra",
    name: "Terra",
    category: "WebGL",
    tagline: "A 3D sneaker configurator in the browser",
    description:
      "Real-time WebGL product configurator — swap materials, light the scene and export your build, all at 60fps.",
    details:
      "Terra is a real-time 3D sneaker configurator that runs entirely in the browser. Using React Three Fiber and custom GLSL shaders, visitors swap materials, recolor the energy seams and orbit the model while a physically-based lighting rig keeps frame times under 16ms on mid-range phones. Each build is encoded into a shareable URL, and the scene ships in a single 380KB payload thanks to aggressive mesh and texture optimization.",
    image: imgTerra,
    gallery: [imgTerra, imgTerraDetail],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/sayedhasan",
    techs: ["Three.js", "React Three Fiber", "GLSL", "Vite"],
    accent: "#c9a96a",
    year: "2025",
    order: 4,
    visible: true,
  },
];

/* ═══════════════════════ 11. المهارات ═══════════════════════ */

const skills: Skill[] = [
  {
    name: "React & Next.js",
    description: "Component architecture, SSR/ISR, App Router and state systems that scale.",
    icon: "code",
    category: "Frontend",
    order: 1,
    visible: true,
  },
  {
    name: "TypeScript",
    description: "Strictly-typed codebases, generics and design-token systems with real type safety.",
    icon: "layers",
    category: "Frontend",
    order: 2,
    visible: true,
  },
  {
    name: "Three.js & WebGL",
    description: "Real-time 3D scenes, product configurators and GPU-driven visuals at 60fps.",
    icon: "box",
    category: "3D & Motion",
    order: 3,
    visible: true,
  },
  {
    name: "GSAP & Motion Design",
    description: "Cinematic timelines, scroll choreography and micro-interactions with intent.",
    icon: "zap",
    category: "3D & Motion",
    order: 4,
    visible: true,
  },
  {
    name: "UI/UX & Design Systems",
    description: "Editorial layouts, token-based design systems and interfaces that feel premium.",
    icon: "layout",
    category: "Design",
    order: 5,
    visible: true,
  },
  {
    name: "Visual & Brand Design",
    description: "Identity systems, art direction and visual language that stays consistent everywhere.",
    icon: "pen",
    category: "Design",
    order: 6,
    visible: true,
  },
  {
    name: "Performance & SEO",
    description: "98+ Lighthouse budgets, core web vitals, and SEO foundations done right.",
    icon: "gauge",
    category: "Performance",
    order: 7,
    visible: true,
  },
  {
    name: "Node.js & APIs",
    description: "REST and edge APIs, auth flows, CMS integration and deployment pipelines.",
    icon: "server",
    category: "Backend",
    order: 8,
    visible: true,
  },
  {
    name: "Creative 3D & Shaders",
    description: "Custom GLSL shaders, material authoring and cinematic lighting setups.",
    icon: "camera",
    category: "3D & Motion",
    order: 9,
    visible: true,
  },
  {
    name: "Responsive Engineering",
    description: "Pixel-perfect from 320px to ultra-wide — every breakpoint engineered, not patched.",
    icon: "globe",
    category: "Frontend",
    order: 10,
    visible: true,
  },
];

/* ═══════════════════════ 12. الخبرات ═══════════════════════ */

const experience: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Senior Creative Developer",
    company: "Independent · Freelance",
    location: "Worldwide",
    summary:
      "Designing and building award-style websites and interactive experiences for startups and brands.",
    bullets: [
      "Lead frontend architecture for 12+ client products",
      "Shipped WebGL, scroll-driven and 3D experiences",
      "Hold every project to a 98+ Lighthouse performance budget",
    ],
    current: true,
  },
  {
    period: "2023 — 2024",
    role: "Frontend Developer",
    company: "Nova Labs",
    location: "Cairo",
    summary:
      "Core frontend engineer for a real-time SaaS analytics platform.",
    bullets: [
      "Built the real-time dashboard used by 40k+ monthly users",
      "Migrated a legacy codebase to Next.js + TypeScript",
      "Introduced a company-wide motion system with GSAP",
    ],
  },
  {
    period: "2022 — 2023",
    role: "Web Developer",
    company: "PixelForge Agency",
    location: "Cairo",
    summary:
      "Delivered marketing sites and e-commerce builds for regional brands.",
    bullets: [
      "Shipped 15+ marketing & e-commerce websites",
      "Cut average page weight by 55% across client sites",
      "Built the agency's reusable component library",
    ],
  },
  {
    period: "2021 — 2022",
    role: "Junior Developer",
    company: "Self-taught & First Clients",
    location: "Remote",
    summary: "Where the obsession with the craft started.",
    bullets: [
      "Learned the fundamentals: HTML, CSS, JavaScript, Git",
      "Delivered first paid client projects",
      "Discovered 3D for the web and never looked back",
    ],
  },
];

/* ═══════════════════════ 13. الخدمات ═══════════════════════ */

const services: Service[] = [
  {
    id: "dev",
    name: "Web Development",
    icon: "code",
    description:
      "High-performance marketing sites and web apps engineered for speed, SEO and scale.",
    deliverables: ["React / Next.js architecture", "Performance budgets", "CMS integration"],
  },
  {
    id: "three",
    name: "Interactive 3D & WebGL",
    icon: "box",
    description:
      "Product configurators, 3D hero scenes and shader-driven visuals that run at 60fps.",
    deliverables: ["React Three Fiber scenes", "Custom GLSL shaders", "Model optimization"],
  },
  {
    id: "motion",
    name: "Motion & Animation",
    icon: "zap",
    description:
      "Cinematic transitions, scroll choreography and micro-interactions — all with intent.",
    deliverables: ["GSAP timelines", "Scroll choreography", "Micro-interactions"],
  },
  {
    id: "design",
    name: "UI/UX & Design Systems",
    icon: "pen",
    description:
      "Editorial layouts, design systems and interfaces that feel genuinely premium.",
    deliverables: ["Design systems", "Interactive prototyping", "Figma → code"],
  },
];

/* ═══════════════════════ 14. التواصل والفوتر ═══════════════════════ */

const contact = {
  /** الجملة الكبيرة */
  line: "Let's build something extraordinary.",
  sub: "Tell me about your project — I usually reply within 24 hours.",
  ctaNote: "Currently available for new projects",
};

const footer = {
  tagline: "Creative Developer & Web Designer",
  builtWith: "Built with React, Three.js & GSAP",
  rights: "All rights reserved",
};

/* ═══════════════════════ 15. نصوص واجهة صغيرة ═══════════════════════ */

const ui = {
  skipIntro: "SKIP INTRO",
  scroll: "Scroll",
  viewCase: "View Case Study",
  liveDemo: "Live Demo",
  sourceCode: "Source Code",
  backToTop: "Back to top",
  navCta: "Let's Talk",
  all: "All",
};

/* ═══════════════════════ المصدر الموحّد ═══════════════════════ */

export const portfolio = {
  profile,
  seo,
  theme,
  typography,
  intro,
  effects,
  sections,
  hero,
  about,
  projects,
  skills,
  experience,
  services,
  contact,
  footer,
  ui,
};

export type Portfolio = typeof portfolio;
