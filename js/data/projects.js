/* ==========================================================================
   Portfolio Projects & Studio Canvas Data — Single Source of Truth
   Add, edit, or reorder your projects here; Grid, Canvas, ⌘K & Case Studies sync automatically.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "interaction-design", label: "Interaction Design" },
  { id: "motion-design", label: "Motion Design" },
  { id: "ai-prototyping", label: "AI Prototyping" },
  { id: "motion", label: "Motion Systems & Reel" }
];

window.Portfolio.CANVAS_CLUSTERS = [
  { id: "ai-prototyping", label: "AI Prototyping Lab", x: 60, y: 60, w: 760, h: 430 },
  { id: "interaction-design", label: "Interaction Design", x: 880, y: 60, w: 500, h: 430 },
  { id: "motion-design", label: "Motion Design", x: 60, y: 550, w: 500, h: 430 },
  { id: "motion", label: "Motion Systems & Showreel", x: 620, y: 550, w: 760, h: 430 }
];

window.Portfolio.CANVAS_STICKIES = [
  {
    x: 1430,
    y: 95,
    title: "Studio Principle 01",
    text: "Prototypes should be felt, not explained in static slide decks. Click any card to play."
  },
  {
    x: 1430,
    y: 280,
    title: "Shortcut Tip",
    text: "Press ⌘K (or Ctrl+K) anywhere to filter by prompt or switch the portfolio mood live."
  },
  {
    x: 1430,
    y: 620,
    title: "Motion Budget",
    text: "Every hover preview & state transition targets 60fps with prefers-reduced-motion safety."
  }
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
    previewType: "ai-neural",
    video: "", // Drop e.g. "assets/videos/ai-canvas.webm" to enable hover-play video
    prototypeUrl: "assets/prototypes/ai-command-canvas.html",
    canvasPos: { x: 95, y: 135 },
    gradient: "linear-gradient(135deg, #2b1d5e 0%, #14364a 100%)",
    summary:
      "Conversational and spatial canvas that dynamically composes UI controls based on user intent and live model confidence.",
    overview:
      "Explored how multi-modal AI workflows can move beyond linear chat boxes into direct manipulation canvases. Built functional browser prototypes with real-time state feedback and streaming micro-interactions.",
    challenge:
      "Chat-only AI interfaces hide state, force repetitive prompting, and take visual control away from designers and power users.",
    solution:
      "Designed a prompt-to-widget canvas where natural language spawns direct-manipulation sliders, branch comparisons, and live confidence meters.",
    motionSpec: "cubic-bezier(0.16, 1, 0.3, 1) · 420ms staggered widget synthesis (85ms cascade)",
    role: "Lead Product & AI Prototyping Designer",
    tools: ["HTML/CSS/JS", "Generative UI", "Prompt Prototyping", "Figma"],
    metrics: [
      { value: "3.2×", label: "Faster task iteration" },
      { value: "14", label: "Interactive prototypes tested" },
      { value: "92%", label: "Usability completion rate" }
    ]
  },
  {
    id: "ai-design-critique-copilot",
    title: "Voice-to-Prototype AI Studio",
    category: "ai-prototyping",
    categoryLabel: "AI Prototyping",
    year: "2025",
    domain: "Creative Tools · AI Workflows",
    glyph: "PROTO",
    previewType: "ai-neural",
    video: "",
    prototypeUrl: "assets/prototypes/ai-command-canvas.html",
    canvasPos: { x: 455, y: 155 },
    gradient: "linear-gradient(135deg, #1b3b36 0%, #3d2154 100%)",
    summary:
      "Rapid concepting tool allowing designers to sketch flows with natural speech and iterate live UI motion parameters.",
    overview:
      "Validated human-in-the-loop AI co-creation patterns where designers stay in fine-grained visual control while delegating repetitive layout and state variations.",
    challenge:
      "Early AI design tools generated rigid mockups that broke down when teams tried to refine micro-interactions.",
    solution:
      "Paired live spoken intent parsing with immediate tactile override sliders so designers co-steer every layout decision.",
    motionSpec: "cubic-bezier(0.2, 0.9, 0.2, 1) · 240ms streaming state morph",
    role: "UX & AI Prototyping Designer",
    tools: ["AI Prototyping", "Web APIs", "Rapid Testing", "UI Architecture"],
    metrics: [
      { value: "5 min", label: "Idea to clickable flow" },
      { value: "18", label: "Designer interviews" },
      { value: "4.8/5", label: "Creative control score" }
    ]
  },
  {
    id: "tactile-gesture-os",
    title: "Spatial Gesture & Micro-Interaction Kit",
    category: "interaction-design",
    categoryLabel: "Interaction Design",
    year: "2026",
    domain: "Design Systems · Mobile & Web",
    glyph: "IXD",
    previewType: "gesture-orbit",
    video: "",
    prototypeUrl: "assets/prototypes/spatial-gesture-deck.html",
    canvasPos: { x: 960, y: 145 },
    gradient: "linear-gradient(135deg, #1b2848 0%, #4b1d52 100%)",
    summary:
      "A cross-platform interaction model uniting fluid drag-to-commit gestures, magnetic snap targets, and tactile feedback cues.",
    overview:
      "Designed an end-to-end interaction architecture for high-frequency mobile and desktop controls. Defined gesture thresholds, interruptible transitions, and keyboard-accessible equivalents.",
    challenge:
      "Gesture-heavy interfaces often feel either sluggish or unforgiving when users change their mind mid-drag.",
    solution:
      "Engineered velocity-weighted tilt, clear 95px commit thresholds, elastic spring snap-back, and 1:1 button equivalents.",
    motionSpec: "cubic-bezier(0.34, 1.56, 0.64, 1) · 480ms elastic settle, 0ms drag tracking",
    role: "Interaction Designer",
    tools: ["Interaction Specs", "Spring Physics", "Vanilla JS", "Accessibility"],
    metrics: [
      { value: "40+", label: "Reusable interaction states" },
      { value: "<16ms", label: "Target frame budget" },
      { value: "WCAG AA", label: "Reduced-motion compliant" }
    ]
  },
  {
    id: "kinetic-brand-system",
    title: "Kinetic Identity & Product Motion",
    category: "motion-design",
    categoryLabel: "Motion Design",
    year: "2025",
    domain: "Brand · Product Storytelling",
    glyph: "MOTN",
    previewType: "kinetic-wave",
    video: "",
    prototypeUrl: "assets/prototypes/kinetic-motion-engine.html",
    canvasPos: { x: 135, y: 635 },
    gradient: "linear-gradient(135deg, #0f3a3e 0%, #24215a 100%)",
    summary:
      "Expressive motion language bridging launch films, onboarding choreography, and lightweight web loops.",
    overview:
      "Crafted a modular kinetic system defining timing scales, easing personalities, and transition continuity from hero storytelling down to subtle icon morphs.",
    challenge:
      "Marketing animations felt completely disconnected from the live product's UI transitions.",
    solution:
      "Unified brand storytelling and interactive product states around a single 4-state motion machine (Idle → Listening → Thinking → Morph).",
    motionSpec: "cubic-bezier(0.34, 1.56, 0.64, 1) · 520ms shape & state morph",
    role: "Motion Designer",
    tools: ["After Effects", "Rive / Lottie", "CSS State Machines", "Storyboard"],
    metrics: [
      { value: "60fps", label: "Web playback target" },
      { value: "6", label: "Signature motion curves" },
      { value: "-48%", label: "Asset payload size" }
    ]
  },
  {
    id: "motion-token-architecture",
    title: "Cross-Product Motion Token Engine",
    category: "motion",
    categoryLabel: "Motion Systems & Reel",
    year: "2025",
    domain: "Design Engineering · Motion",
    glyph: "SYS",
    previewType: "motion-bars",
    video: "",
    prototypeUrl: "assets/prototypes/kinetic-motion-engine.html",
    canvasPos: { x: 660, y: 635 },
    gradient: "linear-gradient(135deg, #3f1c3a 0%, #172742 100%)",
    summary:
      "Tokenized duration, spring, and choreography guidelines shared between design files and production CSS/JS.",
    overview:
      "Unified fragmented animation values across web apps into a predictable semantic token layer (--dur-*, --ease-*) complete with an interactive motion inspector and live showreel clips.",
    challenge:
      "Engineers were hardcoding dozens of inconsistent easing curves and durations across surfaces.",
    solution:
      "Published semantic motion tokens and an interactive browser sandbox so designers and developers test exact timing together.",
    motionSpec: "4 duration tiers (180ms–680ms) · 3 easing primitives · 0 runtime dependencies",
    role: "Motion Systems Designer",
    tools: ["Design Tokens", "CSS Variables", "Motion Specs", "Showreel"],
    metrics: [
      { value: "100%", label: "Token parity in code" },
      { value: "4", label: "Product surfaces unified" },
      { value: "0 deps", label: "Pure CSS/JS runtime" }
    ]
  },
  {
    id: "micro-choreography-reel",
    title: "2025–2026 Motion & Interaction Reel",
    category: "motion",
    categoryLabel: "Motion Systems & Reel",
    year: "2026",
    domain: "Showreel · Kinetic Studies",
    glyph: "REEL",
    previewType: "kinetic-wave",
    video: "",
    prototypeUrl: "assets/prototypes/kinetic-motion-engine.html",
    canvasPos: { x: 1020, y: 655 },
    gradient: "linear-gradient(135deg, #302059 0%, #4d1f3b 100%)",
    summary:
      "Curated reel of UI transitions, kinetic typography studies, and interactive physics experiments across domains.",
    overview:
      "Drop your MP4 or WebM showreel into assets/videos/ and add its path to the project's video property in js/data/projects.js to activate instant hover-play preview.",
    challenge:
      "Static thumbnails never capture the rhythm, anticipation, and follow-through of great motion work.",
    solution:
      "Built a dual preview architecture: lightweight procedural motion state machines out of the box, plus zero-config hover-to-play WebM/MP4 support.",
    motionSpec: "60fps muted loop preview · View Transitions API card morph",
    role: "Interaction & Motion Designer",
    tools: ["Motion Direction", "UI Choreography", "Interactive Web"],
    metrics: [
      { value: "60s", label: "Highlight reel format" },
      { value: "12", label: "Featured vignettes" },
      { value: "4K", label: "Master export ready" }
    ]
  }
];
