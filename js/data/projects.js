/* ==========================================================================
   Portfolio Projects Data — Single Source of Truth
   Add, edit, or reorder your projects here; the grid & modal update automatically.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "interaction-design", label: "Interaction Design" },
  { id: "motion-design", label: "Motion Design" },
  { id: "ai-prototyping", label: "AI Prototyping" },
  { id: "motion", label: "Motion Systems & Reel" }
];

window.Portfolio.PROJECTS = [
  {
    id: "adaptive-ai-workspace",
    title: "Adaptive AI Command Canvas",
    category: "ai-prototyping",
    categoryLabel: "AI Prototyping",
    year: "2026",
    domain: "Productivity · Generative UI",
    glyph: "AI / UX",
    gradient: "linear-gradient(135deg, #2b1d5e 0%, #14364a 100%)",
    summary:
      "Conversational and spatial canvas that dynamically composes UI controls based on user intent and live model confidence.",
    overview:
      "Explored how multi-modal AI workflows can move beyond linear chat boxes into direct manipulation canvases. Built functional browser prototypes with real-time state feedback and streaming micro-interactions.",
    role: "Lead Product & AI Prototyping Designer",
    tools: ["HTML/CSS/JS", "Prompt Engineering", "Figma", "Prototype Lab"],
    metrics: [
      { value: "3.2×", label: "Faster task iteration" },
      { value: "14", label: "Interactive prototypes tested" },
      { value: "92%", label: "Usability completion rate" }
    ],
    caseStudyUrl: "pages/case-study-template.html"
  },
  {
    id: "tactile-gesture-os",
    title: "Spatial Gesture & Micro-Interaction Kit",
    category: "interaction-design",
    categoryLabel: "Interaction Design",
    year: "2026",
    domain: "Design Systems · Mobile & Web",
    glyph: "IXD",
    gradient: "linear-gradient(135deg, #1b2848 0%, #4b1d52 100%)",
    summary:
      "A cross-platform interaction model uniting fluid drag-to-commit gestures, magnetic snap targets, and tactile feedback cues.",
    overview:
      "Designed an end-to-end interaction architecture for high-frequency mobile and desktop controls. Defined gesture thresholds, interruptible transitions, and keyboard-accessible equivalents.",
    role: "Interaction Designer",
    tools: ["Interaction Specs", "CSS Physics", "Vanilla JS", "Accessibility"],
    metrics: [
      { value: "40+", label: "Reusable interaction states" },
      { value: "<16ms", label: "Target frame budget" },
      { value: "WCAG AA", label: "Reduced-motion compliant" }
    ],
    caseStudyUrl: "pages/case-study-template.html"
  },
  {
    id: "kinetic-brand-system",
    title: "Kinetic Identity & Product Motion",
    category: "motion-design",
    categoryLabel: "Motion Design",
    year: "2025",
    domain: "Brand · Product Storytelling",
    glyph: "MOTN",
    gradient: "linear-gradient(135deg, #0f3a3e 0%, #24215a 100%)",
    summary:
      "Expressive motion language bridging launch films, onboarding choreography, and lightweight web loops.",
    overview:
      "Crafted a modular kinetic system defining timing scales, easing personalities, and transition continuity from hero storytelling down to subtle icon morphs.",
    role: "Motion Designer",
    tools: ["After Effects", "Rive / Lottie", "CSS Keyframes", "Storyboard"],
    metrics: [
      { value: "60fps", label: "Web playback target" },
      { value: "6", label: "Signature motion curves" },
      { value: "-48%", label: "Asset payload size" }
    ],
    caseStudyUrl: "pages/case-study-template.html"
  },
  {
    id: "motion-token-architecture",
    title: "Cross-Product Motion Token Engine",
    category: "motion",
    categoryLabel: "Motion Systems & Reel",
    year: "2025",
    domain: "Design Engineering · Motion",
    glyph: "SYS",
    gradient: "linear-gradient(135deg, #3f1c3a 0%, #172742 100%)",
    summary:
      "Tokenized duration, spring, and choreography guidelines shared between design files and production CSS/JS.",
    overview:
      "Unified fragmented animation values across web apps into a predictable semantic token layer (`--dur-*`, `--ease-*`) complete with an interactive motion inspector and live showreel clips.",
    role: "Motion Systems Designer",
    tools: ["Design Tokens", "CSS Variables", "Motion Specs", "Showreel"],
    metrics: [
      { value: "100%", label: "Token parity in code" },
      { value: "4", label: "Product surfaces unified" },
      { value: "0 deps", label: "Pure CSS/JS runtime" }
    ],
    caseStudyUrl: "pages/case-study-template.html"
  },
  {
    id: "ai-design-critique-copilot",
    title: "Voice-to-Prototype AI Studio",
    category: "ai-prototyping",
    categoryLabel: "AI Prototyping",
    year: "2025",
    domain: "Creative Tools · AI Workflows",
    glyph: "PROTO",
    gradient: "linear-gradient(135deg, #1b3b36 0%, #3d2154 100%)",
    summary:
      "Rapid concepting tool allowing designers to sketch flows with natural speech and iterate live UI motion parameters.",
    overview:
      "Validated human-in-the-loop AI co-creation patterns where designers stay in fine-grained visual control while delegating repetitive layout and state variations.",
    role: "UX & AI Prototyping Designer",
    tools: ["AI Prototyping", "Web APIs", "Rapid Testing", "UI Architecture"],
    metrics: [
      { value: "5 min", label: "Idea to clickable flow" },
      { value: "18", label: "Designer interviews" },
      { value: "4.8/5", label: "Creative control score" }
    ],
    caseStudyUrl: "pages/case-study-template.html"
  },
  {
    id: "micro-choreography-reel",
    title: "2025–2026 Motion & Interaction Reel",
    category: "motion",
    categoryLabel: "Motion Systems & Reel",
    year: "2026",
    domain: "Showreel · Kinetic Studies",
    glyph: "REEL",
    gradient: "linear-gradient(135deg, #302059 0%, #4d1f3b 100%)",
    summary:
      "Curated reel of UI transitions, kinetic typography studies, and interactive physics experiments across domains.",
    overview:
      "Drop your MP4/WebM reel into `assets/videos/` and swap the card preview to turn this tile into an instant playable hover-preview reel.",
    role: "Interaction & Motion Designer",
    tools: ["Motion Direction", "UI Choreography", "Interactive Web"],
    metrics: [
      { value: "60s", label: "Highlight reel format" },
      { value: "12", label: "Featured vignettes" },
      { value: "4K", label: "Master export ready" }
    ],
    caseStudyUrl: "pages/case-study-template.html"
  }
];
