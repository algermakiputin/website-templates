// =============================================================
// NORTHSTAR DIGITAL — Centralized Content Configuration
// Replace text, paths, and contact details here to update the
// entire site without touching individual component files.
// =============================================================

export const SITE = {
  name: "Northstar Digital",
  logoText: "northstar.",
  tagline: "This Is The Future Of Web Design.",
  description:
    "We craft bold digital experiences that move brands forward. Strategy, design, and technology — all under one roof.",
  url: "https://northstardigital.io",
};

// ------------------------------------------------------------------
// Navigation
// ------------------------------------------------------------------
export const NAV_LINKS_LEFT = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Blog", href: "#blog" },
];

export const NAV_LINKS_RIGHT = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: "Facebook" },
  { label: "Instagram", href: "#", icon: "Instagram" },
  { label: "LinkedIn", href: "#", icon: "Linkedin" },
  { label: "Twitter / X", href: "#", icon: "Twitter" },
  { label: "Dribbble", href: "#", icon: "Dribbble" },
  { label: "YouTube", href: "#", icon: "Youtube" },
  { label: "Behance", href: "#", icon: "Globe" },
];

// ------------------------------------------------------------------
// Hero Section
// ------------------------------------------------------------------
export const HERO = {
  headlineLine1: "This Is The Future Of",
  headlineLine2: "Web Design.",
  description:
    "We build compelling digital identities for ambitious brands — from concept through launch and beyond. Let's create something remarkable together.",
  ctaLabel: "Discover More",
  ctaHref: "#about",
  backgroundImage: "/placeholders/hero-bg.jpg",
  backgroundAlt: "Dark cinematic road leading into the horizon",
};

// ------------------------------------------------------------------
// Creative Team Section
// ------------------------------------------------------------------
export const CREATIVE_TEAM = {
  label: "We Are",
  heading: "Creative\nTeam",
  description:
    "Our multidisciplinary team brings together strategists, designers, and engineers united by a single obsession: building things that work beautifully and drive measurable results.",
  ctaLabel: "Read More",
  ctaHref: "#about",
  collage: {
    primary: { src: "/placeholders/team-mosaic-2.jpg", focus: "50% 55%" },
    central: { src: "/placeholders/team-mosaic-1.jpg", focus: "50% 45%" },
    portrait: { src: "/placeholders/team-member-1.jpg", focus: "50% 35%" },
    energy: { src: "/placeholders/team-mosaic-energy.jpg", focus: "50% 40%" },
  },
};

// ------------------------------------------------------------------
// Team Members Section
// ------------------------------------------------------------------
export const TEAM_SECTION = {
  label: "Our Best",
  heading: "Team",
  description:
    "Talented individuals who bring energy, expertise, and a relentless drive to every project they touch.",
  secondaryText:
    "From brand strategy to pixel-perfect interfaces, each team member owns their craft and elevates the work around them.",
  ctaLabel: "Read More",
  ctaHref: "#team",
  members: [
    {
      name: "Alex Rivera",
      role: "Creative Director",
      image: "/placeholders/team-member-1.jpg",
      alt: "Portrait of Alex Rivera, Creative Director",
    },
    {
      name: "Jordan Lee",
      role: "Lead Designer",
      image: "/placeholders/team-member-2.jpg",
      alt: "Portrait of Jordan Lee, Lead Designer",
    },
    {
      name: "Sam Patel",
      role: "UX Strategist",
      image: "/placeholders/team-member-3.jpg",
      alt: "Portrait of Sam Patel, UX Strategist",
    },
    {
      name: "Morgan Hayes",
      role: "Frontend Engineer",
      image: "/placeholders/team-member-4.jpg",
      alt: "Portrait of Morgan Hayes, Frontend Engineer",
    },
    {
      name: "Taylor Brooks",
      role: "Brand Strategist",
      image: "/placeholders/team-member-5.jpg",
      alt: "Portrait of Taylor Brooks, Brand Strategist",
    },
    {
      name: "Casey Kim",
      role: "Motion Designer",
      image: "/placeholders/team-member-6.jpg",
      alt: "Portrait of Casey Kim, Motion Designer",
    },
  ],
};

// ------------------------------------------------------------------
// Creative Work Section
// ------------------------------------------------------------------
export const CREATIVE_WORK = {
  label: "Our",
  heading: "Creative\nWork",
  description:
    "We've partnered with startups and established brands alike to deliver work that stands apart. Each project is a fresh opportunity to push boundaries.",
  secondaryDescription:
    "Our portfolio spans brand identities, product interfaces, campaign sites, and immersive digital experiences — always crafted with intention.",
  ctaLabel: "Read More",
  ctaHref: "#work",
  images: [
    {
      src: "/placeholders/work-1.jpg",
      alt: "Brand identity project for a tech startup",
    },
    {
      src: "/placeholders/work-2.jpg",
      alt: "E-commerce product photography direction",
    },
    {
      src: "/placeholders/work-3.jpg",
      alt: "Campaign microsite design and development",
    },
  ],
};

// ------------------------------------------------------------------
// Why Choose Us Section
// ------------------------------------------------------------------
export const WHY_CHOOSE_US = {
  label: "Why",
  heading: "Choose Us",
  image: { src: "/placeholders/why-us-bg.jpg", alt: "Creative workspace with design materials" },
  benefits: [
    {
      icon: "Monitor",
      title: "Strategic Vision",
      description:
        "We begin with your goals, audience, and market position — then design backward from the outcome you need.",
    },
    {
      icon: "CheckCircle",
      title: "Proven Process",
      description:
        "A battle-tested workflow from discovery to delivery keeps projects on time, on budget, and on brief.",
    },
    {
      icon: "Users",
      title: "Dedicated Team",
      description:
        "You work directly with senior creatives — no handoffs to junior staff or offshore contractors.",
    },
    {
      icon: "Zap",
      title: "Fast Turnaround",
      description:
        "Agile sprints and clear communication mean your project moves quickly without sacrificing quality.",
    },
  ],
};

// ------------------------------------------------------------------
// Services Section
// ------------------------------------------------------------------
export const SERVICES = {
  label: "Our Best",
  heading: "Services",
  description:
    "From initial concept to final execution, we offer a comprehensive suite of creative and digital services.",
  secondaryDescription:
    "Every service is delivered with the same commitment to craft, clarity, and commercial results.",
  ctaLabel: "Read More",
  ctaHref: "#services",
  backgroundImage: {
    src: "/placeholders/services-bg.jpg",
    alt: "Modern interior office space",
  },
  items: [
    {
      icon: "Camera",
      title: "Brand Identity",
      description:
        "Logos, typography, color systems, and brand guidelines that make you instantly recognizable.",
    },
    {
      icon: "Target",
      title: "Digital Strategy",
      description:
        "Data-driven roadmaps that align your digital presence with business objectives.",
    },
    {
      icon: "Layout",
      title: "UI/UX Design",
      description:
        "Interfaces that are intuitive, beautiful, and engineered to convert.",
    },
    {
      icon: "Mail",
      title: "Content Creation",
      description:
        "Copywriting, photography direction, and video production for compelling storytelling.",
    },
  ],
};

// ------------------------------------------------------------------
// Testimonials Section
// ------------------------------------------------------------------
export const TESTIMONIALS = {
  featured: {
    quote:
      "Northstar Digital transformed our brand presence entirely. The team's creative depth and strategic clarity delivered results that exceeded our highest expectations. An agency that genuinely cares about your success.",
    author: "Morgan Callaway",
    role: "CEO, Apex Ventures",
    image: { src: "/placeholders/testimonial-portrait.jpg", alt: "Portrait of Morgan Callaway" },
  },
  list: [
    {
      quote:
        "Working with Northstar was a revelation. They challenged our assumptions and pushed us to think bigger — the final product speaks for itself.",
      author: "Priya Nair",
      role: "Founder, Lumio Studio",
    },
    {
      quote:
        "From the first briefing call to launch day, the process was seamless. The team is talented, communicative, and genuinely invested in the outcome.",
      author: "James Okafor",
      role: "CMO, Tidal Brands",
    },
  ],
};

// ------------------------------------------------------------------
// Get In Touch Section
// ------------------------------------------------------------------
export const GET_IN_TOUCH = {
  label: "Get",
  heading: "In Touch",
  socialLinks: SOCIAL_LINKS,
};

// ------------------------------------------------------------------
// Footer
// ------------------------------------------------------------------
export const FOOTER = {
  email: {
    label: "Email",
    value: "hello@northstardigital.io",
    href: "mailto:hello@northstardigital.io",
  },
  phone: {
    label: "Call Us",
    primary: "+1 (555) 012 3456",
    secondary: "+1 (555) 789 1230",
  },
  address: {
    label: "Address",
    street: "221 Main Street, Suite 400",
    city: "New York, NY 10001",
  },
  copyright: "© Northstar Digital. All Rights Reserved.",
};
