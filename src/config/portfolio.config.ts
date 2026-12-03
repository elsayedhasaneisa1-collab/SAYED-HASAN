/* ==========================================================================
   SAYED HASAN — SINGLE SOURCE OF TRUTH
   --------------------------------------------------------------------------
   Edit ONLY this file to change content, colours, typography, sections,
   intro, projects, skills, experience, services, links and effects.
   No component contains hardcoded portfolio data.
   Replace the files referenced in `assets` with your original PNG/JPG files
   (keep the same paths) to use your own logo and personal photograph.
   ========================================================================== */

export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'services'
  | 'contact';

export type ThemeChoice = 'dark' | 'light' | 'system';

export interface Palette {
  bg: string;
  bgDeep: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  textFaint: string;
  border: string;
  primary: string;
  secondary: string;
  accentWarm: string;
  glowBlue: string;
  glowGreen: string;
  gridLine: string;
  shadow: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
  order: number;
  visible: boolean;
}

export interface CTA {
  label: string;
  href: string;
  icon?: string;
  variant?: 'primary' | 'outline' | 'ghost';
  target?: '_blank' | '_self';
}

export interface SectionConfig {
  id: SectionId;
  label: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  buttons?: CTA[];
  order: number;
  visible: boolean;
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  liveUrl: string;
  githubUrl: string;
  technologies: string[];
  category: string;
  accent: string;
  order: number;
  visible: boolean;
  year: string;
  role: string;
  highlights: string[];
  featured?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  level: number;
  order: number;
  visible: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
  order: number;
  visible: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
  order: number;
  visible: boolean;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  order: number;
  visible: boolean;
}

export interface PortfolioConfig {
  /* ---------------------------------------------------- 1. PERSONAL INFO */
  personal: {
    fullName: string;
    shortName: string;
    initials: string;
    role: string;
    location: string;
    availability: string;
    bio: string;
    about: string[];
    email: string;
    whatsapp: string;
    phoneDisplay: string;
    resumeUrl: string;
    socials: SocialLink[];
  };

  assets: {
    logo: string;
    logoAlt: string;
    profile: string;
    profileAlt: string;
    favicon: string;
    ogImage: string;
  };

  seo: {
    title: string;
    description: string;
    keywords: string[];
    locale: string;
    siteUrl: string;
    ogTitle: string;
    ogDescription: string;
    twitterHandle: string;
  };

  /* ------------------------------------------------------- 2. DESIGN */
  theme: {
    defaultMode: ThemeChoice;
    respectSystemPreference: boolean;
    persistChoice: boolean;
    storageKey: string;
    transitionDuration: number;
    dark: Palette;
    light: Palette;
    fonts: {
      googleFontsUrl: string;
      display: string;
      body: string;
      mono: string;
    };
    typography: {
      heroSize: string;
      headingSize: string;
      bodySize: string;
      displayTracking: string;
      lineHeight: number;
      scale: number;
    };
    layout: {
      maxWidth: string;
      navHeight: string;
      radius: string;
      containerPadding: string;
      borderWidth: string;
    };
    lighting: {
      intensity: number;
      ambient: number;
      glowOpacity: number;
      mouseLightRadius: number;
      mouseLightOpacity: number;
    };
  };

  /* ---------------------------------------------------- 3. INTRO VIDEO */
  intro: {
    enabled: boolean;
    duration: number; // milliseconds — 4000 = exactly 4 seconds
    videoSrc: string; // replace public/video/intro.mp4 with your own MP4/WebM
    videoPoster: string;
    logo: string;
    skippable: boolean;
    skipLabel: string;
    sound: boolean; // off by default: browsers block autoplay with sound
    soundVolume: number;
    oncePerSession: boolean;
    storageKey: string;
    videoOpacity: number;
    videoBlur: number;
    caption: string;
    subCaption: string;
    progressBar: boolean;
    fallbackToCss: boolean; // CSS + GSAP intro if the video is missing
    transition: {
      style: 'cinematic' | 'fade' | 'wipe';
      duration: number;
      logoScale: number;
      blur: number;
      ease: string;
      revealSiteDelay: number;
    };
  };

  /* ------------------------------------------------------- 4. PROJECTS */
  projects: {
    headingNote: string;
    allFilterLabel: string;
    viewProjectLabel: string;
    liveLabel: string;
    codeLabel: string;
    closeLabel: string;
    technologiesLabel: string;
    highlightsLabel: string;
    galleryLabel: string;
    items: Project[];
  };

  /* --------------------------------------------------------- 5. SKILLS */
  skills: {
    allCategoriesLabel: string;
    note: string;
    items: Skill[];
  };

  /* ---------------------------------------------------- 6. EXPERIENCE */
  experience: {
    note: string;
    items: ExperienceItem[];
  };

  /* ------------------------------------------------------ 7. SERVICES */
  services: {
    note: string;
    items: Service[];
  };

  /* ------------------------------------------------------- 8. CONTACT */
  contact: {
    kicker: string;
    headline: string;
    headlineAccent: string;
    description: string;
    emailLabel: string;
    whatsappLabel: string;
    socialLabel: string;
    responseNote: string;
    form: {
      enabled: boolean;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      successLabel: string;
    };
  };

  hero: {
    eyebrow: string;
    status: string;
    nameLabel: string;
    headlineLines: { text: string; accent?: boolean; outline?: boolean }[];
    subline: string;
    scrollLabel: string;
    indexLabel: string;
    buttons: CTA[];
    coordinates: string;
  };

  about: {
    imageCaption: string;
    quote: string;
    capabilitiesLabel: string;
    capabilities: string[];
    signature: string;
  };

  stats: Stat[];

  footer: {
    tagline: string;
    copyright: string;
    backToTopLabel: string;
    builtWith: string;
    sourceZip: {
      label: string;
      url: string;
      visible: boolean;
    };
  };

  labels: {
    menu: string;
    closeMenu: string;
    themeToggle: string;
    lightMode: string;
    darkMode: string;
    loading: string;
    viewAll: string;
    readMore: string;
    skipToContent: string;
    availableForWork: string;
    scrollProgress: string;
  };

  /* ------------------------------------------- 9. SECTIONS / ORDER */
  sections: SectionConfig[];

  /* ---------------------------------- 10. ANIMATION / LIBRARIES / FX */
  effects: {
    enabled: boolean;
    speed: number; // global motion multiplier (1 = normal)
    density: number; // 0..1 amount of floating / particle elements
    respectReducedMotion: boolean;
    disableOnLowPower: boolean;
    lowPowerCores: number;
    lowPowerMemoryGB: number;
    maxDpr: number;
    smoothScroll: {
      enabled: boolean;
      duration: number;
      wheelMultiplier: number;
      touchMultiplier: number;
      easing: number; // exponent for the custom easing curve
    };
    cursor: {
      enabled: boolean;
      size: number;
      ringSize: number;
      followSpeed: number;
      hideOnTouch: boolean;
      magneticStrength: number;
      blendMode: 'difference' | 'normal';
    };
    threeD: {
      enabled: boolean;
      lazyLoad: boolean;
      particleCount: number;
      geometryDensity: number;
      rotationSpeed: number;
      mouseInfluence: number;
      autoRotate: boolean;
      cameraZ: number;
      pauseOffscreen: boolean;
      wireframeOpacity: number;
    };
    animations: {
      textReveal: boolean;
      scrollReveal: boolean;
      parallax: boolean;
      hover3D: boolean;
      magneticButtons: boolean;
      liquidDistortion: boolean;
      dynamicLighting: boolean;
      scrollProgress: boolean;
      morphingTransitions: boolean;
      glowPulse: boolean;
      grain: boolean;
      scrollAnimations: boolean;
    };
    sound: {
      enabled: boolean; // no audio is ever played automatically
      volume: number;
      hoverSoundUrl: string;
      clickSoundUrl: string;
    };
    transitions: {
      duration: number;
      ease: string;
      sectionOffset: number;
      modalScale: number;
    };
  };
}

export const portfolioConfig: PortfolioConfig = {
  personal: {
    fullName: 'Sayed Hasan',
    shortName: 'Sayed H.',
    initials: 'SH',
    role: 'Creative Developer & Web Designer',
    location: 'Egypt · Working worldwide',
    availability: 'Available for selected projects — 2026',
    bio: 'I build cinematic digital experiences where engineering precision meets expressive design. Interfaces that feel alive, move with intention, and stay effortless to use.',
    about: [
      'I am a creative developer obsessed with the space between design and code. I turn ambitious visual ideas into fast, accessible, production-ready products — from WebGL scenes and motion systems to complete design systems.',
      'My work is built on a simple belief: technology should disappear into the experience. Every transition, light, and interaction has a purpose. Nothing decorative without meaning.',
      'I collaborate with founders, studios and agencies who care about the details — and I take projects from the first sketch all the way to deployment.',
    ],
    email: 'hello@sayedhasan.dev',
    whatsapp: '201000000000',
    phoneDisplay: '+20 100 000 0000',
    resumeUrl: '#contact',
    socials: [
      { id: 'github', label: 'GitHub', url: 'https://github.com/', icon: 'GitBranch', order: 1, visible: true },
      { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'Link2', order: 2, visible: true },
      { id: 'telegram', label: 'Telegram', url: 'https://t.me/', icon: 'Send', order: 3, visible: true },
      { id: 'email', label: 'Email', url: 'mailto:hello@sayedhasan.dev', icon: 'Mail', order: 4, visible: true },
      { id: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com/', icon: 'Dribbble', order: 5, visible: false },
    ],
  },

  assets: {
    logo: '/assets/sh-logo.png',
    logoAlt: 'SH — Sayed Hasan official logo',
    profile: '/assets/profile.jpg',
    profileAlt: 'Portrait of Sayed Hasan',
    favicon: '/assets/sh-logo.png',
    ogImage: '/assets/sh-logo.png',
  },

  seo: {
    title: 'Sayed Hasan — Creative Developer & Web Designer',
    description:
      'Portfolio of Sayed Hasan, a creative developer crafting cinematic, high-performance digital experiences with React, WebGL and motion design.',
    keywords: ['Sayed Hasan', 'Creative Developer', 'WebGL', 'React', 'Three.js', 'Web Designer', 'Portfolio'],
    locale: 'en_US',
    siteUrl: 'https://sayedhasan.dev',
    ogTitle: 'Sayed Hasan — Creative Developer',
    ogDescription: 'Cinematic digital experiences, engineered with precision.',
    twitterHandle: '@sayedhasan',
  },

  theme: {
    defaultMode: 'dark',
    respectSystemPreference: true,
    persistChoice: true,
    storageKey: 'sh-portfolio-theme',
    transitionDuration: 550,
    dark: {
      bg: '#05070A',
      bgDeep: '#020305',
      surface: '#0B1017',
      surfaceAlt: '#101822',
      text: '#F2F6FA',
      textMuted: '#94A3B4',
      textFaint: '#5B6877',
      border: 'rgba(160, 190, 220, 0.13)',
      primary: '#2B7FFF',
      secondary: '#24E5A8',
      accentWarm: '#D8A657',
      glowBlue: 'rgba(43, 127, 255, 0.30)',
      glowGreen: 'rgba(36, 229, 168, 0.18)',
      gridLine: 'rgba(150, 180, 220, 0.055)',
      shadow: '0 30px 90px rgba(0, 0, 0, 0.55)',
    },
    light: {
      bg: '#F4F6F8',
      bgDeep: '#E9EDF1',
      surface: '#FFFFFF',
      surfaceAlt: '#EDF1F5',
      text: '#0A1017',
      textMuted: '#526273',
      textFaint: '#8493A3',
      border: 'rgba(12, 30, 55, 0.13)',
      primary: '#0B62E8',
      secondary: '#009E72',
      accentWarm: '#A8761E',
      glowBlue: 'rgba(11, 98, 232, 0.16)',
      glowGreen: 'rgba(0, 158, 114, 0.13)',
      gridLine: 'rgba(12, 30, 55, 0.06)',
      shadow: '0 28px 80px rgba(16, 32, 60, 0.14)',
    },
    fonts: {
      googleFontsUrl:
        'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
      display: '"Space Grotesk", "Arial", sans-serif',
      body: '"Inter", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    typography: {
      heroSize: 'clamp(3.4rem, 10.2vw, 10.5rem)',
      headingSize: 'clamp(2.4rem, 5.6vw, 5.8rem)',
      bodySize: 'clamp(0.95rem, 1.05vw, 1.08rem)',
      displayTracking: '-0.065em',
      lineHeight: 1.52,
      scale: 1,
    },
    layout: {
      maxWidth: '1440px',
      navHeight: '76px',
      radius: '18px',
      containerPadding: 'clamp(1.25rem, 5vw, 6rem)',
      borderWidth: '1px',
    },
    lighting: {
      intensity: 1,
      ambient: 0.55,
      glowOpacity: 0.72,
      mouseLightRadius: 520,
      mouseLightOpacity: 0.14,
    },
  },

  intro: {
    enabled: true,
    duration: 4000,
    videoSrc: '/video/intro.mp4',
    videoPoster: '/assets/sh-logo.png',
    logo: '/assets/sh-logo.png',
    skippable: true,
    skipLabel: 'Skip intro',
    sound: false,
    soundVolume: 0,
    oncePerSession: true,
    storageKey: 'sh-portfolio-intro-played',
    videoOpacity: 0.55,
    videoBlur: 2,
    caption: 'SAYED HASAN',
    subCaption: 'CREATIVE DEVELOPER  /  DIGITAL EXPERIENCES',
    progressBar: true,
    fallbackToCss: true,
    transition: {
      style: 'cinematic',
      duration: 0.9,
      logoScale: 1.18,
      blur: 16,
      ease: 'power3.inOut',
      revealSiteDelay: 0.08,
    },
  },

  projects: {
    headingNote: 'Selected work / 2023 — 2026',
    allFilterLabel: 'All work',
    viewProjectLabel: 'Open case study',
    liveLabel: 'Live site',
    codeLabel: 'Source code',
    closeLabel: 'Close',
    technologiesLabel: 'Tech stack',
    highlightsLabel: 'Key outcomes',
    galleryLabel: 'Visual explorations',
    items: [
      {
        id: 'nova',
        name: 'NOVA Commerce',
        subtitle: 'Commerce Operating System',
        description: 'A next-generation commerce dashboard with real-time intelligence and a fluid, motion-led product experience.',
        longDescription:
          'NOVA reimagines the back office of a global retail brand. I designed and built the complete front-end system: a modular dashboard, real-time data visualisation, a custom motion language and a WebGL-powered product hero. The interface processes thousands of events per minute while remaining calm, legible and fast on every device.',
        image: '/assets/project-nova.jpg',
        gallery: ['/assets/project-nova.jpg', '/assets/detail-nova.jpg', '/assets/project-pulse.jpg'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/',
        technologies: ['Next.js', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind'],
        category: 'Web App',
        accent: '#2B7FFF',
        order: 1,
        visible: true,
        year: '2026',
        role: 'Creative Development / UI Systems',
        highlights: ['3× faster product browsing', 'Realtime streaming analytics', 'Design system of 60+ components'],
        featured: true,
      },
      {
        id: 'aether',
        name: 'AETHER Studio',
        subtitle: 'Immersive WebGL Experience',
        description: 'An award-style immersive studio site built around liquid chrome, volumetric light and scroll-driven 3D.',
        longDescription:
          'AETHER is a digital flagship for a motion studio. A custom WebGL scene reacts to scroll and cursor position, with liquid metallic forms, depth-of-field and GPU-optimised post effects. A carefully tuned performance budget keeps the experience at 60fps on mid-range hardware, with a static art-directed fallback for low-power devices.',
        image: '/assets/project-aether.jpg',
        gallery: ['/assets/project-aether.jpg', '/assets/detail-aether.jpg', '/assets/project-orbit.jpg'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/',
        technologies: ['React Three Fiber', 'GLSL', 'GSAP', 'Lenis', 'Vite'],
        category: '3D / WebGL',
        accent: '#24E5A8',
        order: 2,
        visible: true,
        year: '2025',
        role: 'Creative Direction / WebGL',
        highlights: ['60fps shader pipeline', 'Adaptive quality on mobile', 'Scroll-synchronised camera'],
      },
      {
        id: 'pulse',
        name: 'PULSE Analytics',
        subtitle: 'Fintech Intelligence Platform',
        description: 'A dense fintech analytics platform made human — clarity, hierarchy and micro-interactions at scale.',
        longDescription:
          'PULSE turns complex financial data into decisions. I built an extensible charting layer, a keyboard-first command palette and a responsive layout system that works from a trading desk to a phone. Every visual state was designed to reduce cognitive load without sacrificing depth.',
        image: '/assets/project-pulse.jpg',
        gallery: ['/assets/project-pulse.jpg', '/assets/detail-nova.jpg'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/',
        technologies: ['React', 'TypeScript', 'D3', 'Framer Motion', 'Node.js'],
        category: 'Product Design',
        accent: '#53D6FF',
        order: 3,
        visible: true,
        year: '2025',
        role: 'Front-end Architecture / UX',
        highlights: ['40% faster task completion', 'Accessible WCAG 2.2 AA', 'Reusable visualisation engine'],
      },
      {
        id: 'orbit',
        name: 'ORBIT Identity',
        subtitle: 'Editorial Brand Platform',
        description: 'A cyber-editorial brand site with typographic storytelling, layered layouts and cinematic transitions.',
        longDescription:
          'ORBIT is a brand platform for an architecture collective. Oversized editorial typography, grid-based compositions and morphing page transitions give the work a physical, curated feeling. A headless content model lets the team publish new stories without touching a single line of code.',
        image: '/assets/project-orbit.jpg',
        gallery: ['/assets/project-orbit.jpg', '/assets/detail-aether.jpg'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/',
        technologies: ['Next.js', 'GSAP', 'Sanity', 'SCSS', 'Vercel'],
        category: 'Brand Site',
        accent: '#D8A657',
        order: 4,
        visible: true,
        year: '2024',
        role: 'Design & Development',
        highlights: ['Seamless page morphing', 'Headless editorial workflow', '98 Lighthouse performance'],
      },
      {
        id: 'kinetic',
        name: 'KINETIC Lab',
        subtitle: 'Experimental Motion Archive',
        description: 'A hidden experimental playground for interaction prototypes and shader studies.',
        longDescription: 'A collection of interaction studies exploring time, easing and physics-based interfaces.',
        image: '/assets/project-aether.jpg',
        gallery: ['/assets/project-aether.jpg'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/',
        technologies: ['Three.js', 'GLSL', 'React'],
        category: 'Experiment',
        accent: '#A78BFA',
        order: 5,
        visible: false,
        year: '2024',
        role: 'R&D',
        highlights: ['Shader experiments', 'Physics-driven UI'],
      },
    ],
  },

  skills: {
    allCategoriesLabel: 'Toolbox',
    note: 'The tools are a means, not the point. I choose whatever serves the idea best.',
    items: [
      { id: 'react', name: 'React & Next.js', description: 'Composable, production-grade front-end architecture.', icon: 'Atom', category: 'Front-end', level: 96, order: 1, visible: true },
      { id: 'typescript', name: 'TypeScript', description: 'Typed systems that scale with teams and products.', icon: 'Braces', category: 'Front-end', level: 94, order: 2, visible: true },
      { id: 'three', name: 'Three.js / R3F', description: 'Real-time 3D scenes, shaders and GPU-conscious effects.', icon: 'Box', category: 'Creative Code', level: 92, order: 3, visible: true },
      { id: 'gsap', name: 'GSAP & Motion', description: 'Cinematic timelines, scroll choreography and easing craft.', icon: 'Zap', category: 'Creative Code', level: 95, order: 4, visible: true },
      { id: 'glsl', name: 'GLSL Shaders', description: 'Custom materials, liquid distortion and light studies.', icon: 'Sparkles', category: 'Creative Code', level: 84, order: 5, visible: true },
      { id: 'tailwind', name: 'CSS & Tailwind', description: 'Design tokens, responsive systems and pixel discipline.', icon: 'Wind', category: 'Front-end', level: 97, order: 6, visible: true },
      { id: 'ui', name: 'UI / UX Design', description: 'Editorial layouts, hierarchy and interaction logic.', icon: 'PenTool', category: 'Design', level: 90, order: 7, visible: true },
      { id: 'systems', name: 'Design Systems', description: 'Token-driven component libraries and documentation.', icon: 'Layers3', category: 'Design', level: 91, order: 8, visible: true },
      { id: 'node', name: 'Node.js & APIs', description: 'Integration layers, automation and content pipelines.', icon: 'Server', category: 'Engineering', level: 82, order: 9, visible: true },
      { id: 'perf', name: 'Performance', description: 'Core Web Vitals, lazy 3D and adaptive quality budgets.', icon: 'Gauge', category: 'Engineering', level: 93, order: 10, visible: true },
      { id: 'git', name: 'Git & CI/CD', description: 'Clean delivery workflows and repeatable deployments.', icon: 'GitBranch', category: 'Engineering', level: 89, order: 11, visible: true },
      { id: 'figma', name: 'Figma / Prototyping', description: 'From wireframe to high-fidelity motion prototype.', icon: 'Component', category: 'Design', level: 88, order: 12, visible: true },
      { id: 'a11y', name: 'Accessibility', description: 'Reduced motion, keyboard flows and inclusive colour.', icon: 'ShieldCheck', category: 'Engineering', level: 87, order: 13, visible: false },
    ],
  },

  experience: {
    note: 'A path through product, craft and experimentation.',
    items: [
      {
        id: 'exp-1',
        role: 'Senior Creative Developer',
        company: 'Independent / Global Clients',
        period: '2024 — Present',
        location: 'Remote',
        description: 'Leading design and development of cinematic web experiences for studios and product teams, from concept to launch.',
        tags: ['WebGL', 'React', 'Art Direction'],
        order: 1,
        visible: true,
      },
      {
        id: 'exp-2',
        role: 'Front-end Engineer',
        company: 'Digital Product Studio',
        period: '2022 — 2024',
        location: 'Hybrid',
        description: 'Built component systems and interactive dashboards for high-traffic products, with a focus on performance and accessibility.',
        tags: ['TypeScript', 'Design Systems', 'Performance'],
        order: 2,
        visible: true,
      },
      {
        id: 'exp-3',
        role: 'Web Designer & Developer',
        company: 'Freelance',
        period: '2021 — 2022',
        location: 'Remote',
        description: 'Delivered brand sites and e-commerce interfaces for startups, owning both visual direction and implementation.',
        tags: ['UI/UX', 'GSAP', 'CMS'],
        order: 3,
        visible: true,
      },
      {
        id: 'exp-4',
        role: 'Computer Science & self-taught craft',
        company: 'Foundation',
        period: '2019 — 2021',
        location: 'Egypt',
        description: 'Studied computer science while diving into interaction design, 3D graphics and the details of the web platform.',
        tags: ['Fundamentals', 'Curiosity'],
        order: 4,
        visible: true,
      },
    ],
  },

  services: {
    note: 'What I can bring to your team or product.',
    items: [
      {
        id: 'srv-1',
        title: 'Creative Development',
        description: 'Award-level front-end implementation where motion, 3D and interaction are native to the product — not decoration added at the end.',
        icon: 'Sparkles',
        tags: ['React', 'WebGL', 'Motion'],
        order: 1,
        visible: true,
      },
      {
        id: 'srv-2',
        title: 'Web Design & Art Direction',
        description: 'Distinctive visual identities translated into precise, responsive interfaces with a clear editorial point of view.',
        icon: 'PenTool',
        tags: ['UI/UX', 'Identity', 'Systems'],
        order: 2,
        visible: true,
      },
      {
        id: 'srv-3',
        title: 'Immersive 3D / WebGL',
        description: 'Real-time scenes, shaders and product visualisers built with performance budgets and graceful fallbacks.',
        icon: 'Box',
        tags: ['Three.js', 'GLSL', 'R3F'],
        order: 3,
        visible: true,
      },
      {
        id: 'srv-4',
        title: 'Performance & Polish',
        description: 'Audits, refactors and motion refinement that make existing experiences faster, smoother and more considered.',
        icon: 'Gauge',
        tags: ['Core Web Vitals', 'A11y', 'Refactor'],
        order: 4,
        visible: true,
      },
    ],
  },

  contact: {
    kicker: 'Have a project in mind?',
    headline: "LET'S BUILD",
    headlineAccent: 'SOMETHING REAL.',
    description:
      'I take on a small number of collaborations each quarter. Tell me about the idea, the problem, or the thing that does not exist yet.',
    emailLabel: 'Write an email',
    whatsappLabel: 'Message on WhatsApp',
    socialLabel: 'Find me elsewhere',
    responseNote: 'Usually replies within 24 hours · GMT+2',
    form: {
      enabled: true,
      nameLabel: 'Your name',
      namePlaceholder: 'How should I call you?',
      emailLabel: 'Your email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Project details',
      messagePlaceholder: 'A few words about your idea, timeline and budget…',
      submitLabel: 'Send message',
      successLabel: 'Your mail client is ready — message prepared ✓',
    },
  },

  hero: {
    eyebrow: 'PORTFOLIO / 2026',
    status: 'Available for work',
    nameLabel: 'Sayed Hasan',
    headlineLines: [
      { text: 'DIGITAL' },
      { text: 'EXPERIENCES', accent: true },
      { text: 'WITH INTENT.', outline: true },
    ],
    subline: 'Creative Developer & Web Designer — engineering cinematic interfaces with React, WebGL and motion.',
    scrollLabel: 'Scroll to explore',
    indexLabel: '01 / 07',
    buttons: [
      { label: 'Explore projects', href: '#projects', icon: 'ArrowUpRight', variant: 'primary' },
      { label: 'Get in touch', href: '#contact', icon: 'ArrowRight', variant: 'outline' },
    ],
    coordinates: '30.0444° N / 31.2357° E',
  },

  about: {
    imageCaption: 'Sayed Hasan / Creative Developer',
    quote: 'The best interface feels less like software and more like a place.',
    capabilitiesLabel: 'Focus areas',
    capabilities: ['Creative Development', 'WebGL & Shaders', 'Motion Systems', 'Design Systems', 'Art Direction', 'Performance'],
    signature: 'Sayed Hasan',
  },

  stats: [
    { id: 'st-1', value: '05+', label: 'Years building for the web', order: 1, visible: true },
    { id: 'st-2', value: '40+', label: 'Projects shipped', order: 2, visible: true },
    { id: 'st-3', value: '12', label: 'Brands & studios', order: 3, visible: true },
    { id: 'st-4', value: '98', label: 'Typical Lighthouse score', order: 4, visible: true },
  ],

  footer: {
    tagline: 'Designed and developed with intent.',
    copyright: '© 2026 Sayed Hasan. All rights reserved.',
    backToTopLabel: 'Back to top',
    builtWith: 'React · Three.js · GSAP',
    sourceZip: {
      label: 'Download source (.zip)',
      url: '/downloads/Sayed-Hasan-Portfolio.zip',
      visible: true,
    },
  },

  labels: {
    menu: 'Menu',
    closeMenu: 'Close menu',
    themeToggle: 'Toggle colour mode',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    loading: 'Loading experience',
    viewAll: 'View all projects',
    readMore: 'Read more',
    skipToContent: 'Skip to content',
    availableForWork: 'Available for work',
    scrollProgress: 'Scroll progress',
  },

  sections: [
    {
      id: 'home',
      label: 'Home',
      eyebrow: 'INTRO / 001',
      title: 'Home',
      description: '',
      order: 1,
      visible: true,
    },
    {
      id: 'about',
      label: 'About',
      eyebrow: '01 / WHO I AM',
      title: 'Behind the',
      titleAccent: 'pixels.',
      description: 'A developer with a designer’s eye, and an engineer’s obsession with the details.',
      buttons: [{ label: 'Let’s talk', href: '#contact', icon: 'ArrowUpRight', variant: 'outline' }],
      order: 2,
      visible: true,
    },
    {
      id: 'projects',
      label: 'Work',
      eyebrow: '02 / SELECTED WORK',
      title: 'Selected',
      titleAccent: 'work.',
      description: 'A few projects where design, code and motion had to work as one.',
      order: 3,
      visible: true,
    },
    {
      id: 'skills',
      label: 'Skills',
      eyebrow: '03 / THE TOOLBOX',
      title: 'Craft &',
      titleAccent: 'toolbox.',
      description: 'Technologies I use to turn ambitious concepts into dependable products.',
      order: 4,
      visible: true,
    },
    {
      id: 'experience',
      label: 'Journey',
      eyebrow: '04 / THE PATH',
      title: 'Experience',
      titleAccent: 'so far.',
      description: 'The roles, teams and experiments that shaped how I build.',
      order: 5,
      visible: true,
    },
    {
      id: 'services',
      label: 'Services',
      eyebrow: '05 / WHAT I DO',
      title: 'How I can',
      titleAccent: 'help.',
      description: 'Focused ways to collaborate, from a single launch to a long-term partnership.',
      order: 6,
      visible: true,
    },
    {
      id: 'contact',
      label: 'Contact',
      eyebrow: '06 / START A CONVERSATION',
      title: 'Contact',
      description: '',
      order: 7,
      visible: true,
    },
  ],

  effects: {
    enabled: true,
    speed: 1,
    density: 0.7,
    respectReducedMotion: true,
    disableOnLowPower: true,
    lowPowerCores: 4,
    lowPowerMemoryGB: 4,
    maxDpr: 1.6,
    smoothScroll: {
      enabled: true,
      duration: 1.15,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      easing: 3,
    },
    cursor: {
      enabled: true,
      size: 8,
      ringSize: 38,
      followSpeed: 0.16,
      hideOnTouch: true,
      magneticStrength: 0.28,
      blendMode: 'difference',
    },
    threeD: {
      enabled: true,
      lazyLoad: true,
      particleCount: 130,
      geometryDensity: 7,
      rotationSpeed: 0.12,
      mouseInfluence: 0.35,
      autoRotate: true,
      cameraZ: 8,
      pauseOffscreen: true,
      wireframeOpacity: 0.5,
    },
    animations: {
      textReveal: true,
      scrollReveal: true,
      parallax: true,
      hover3D: true,
      magneticButtons: true,
      liquidDistortion: true,
      dynamicLighting: true,
      scrollProgress: true,
      morphingTransitions: true,
      glowPulse: true,
      grain: true,
      scrollAnimations: true,
    },
    sound: {
      enabled: false,
      volume: 0.12,
      hoverSoundUrl: '',
      clickSoundUrl: '',
    },
    transitions: {
      duration: 0.7,
      ease: 'power3.out',
      sectionOffset: 80,
      modalScale: 1.04,
    },
  },
};

export default portfolioConfig;
