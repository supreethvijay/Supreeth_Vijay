# Supreeth_Vijay

Personal Portfolio of UX, Product, Interaction, Motion & AI Designer — built with pure, responsive **HTML, CSS, and Vanilla JS** (zero build tools required).

---

## Creative Experience Highlights

1. **Spatial Infinite Studio Canvas** — Switch between **Grid View** and **Studio Canvas** to pan, zoom, jump between discipline clusters, read studio notes, and navigate via a live minimap.
2. **Prompt-Adaptive `⌘K` Command Palette** — Press `⌘K` (or `Ctrl+K`) anywhere to search projects, filter by intent, jump to prototypes, or morph the portfolio's live mood (*Studio*, *Kinetic*, *Editorial*).
3. **Interactive Motion State-Machine Previews + View Transitions** — Every project card renders a lightweight hover-reactive motion preview (and auto-plays `.mp4`/`.webm` hover loops when you add a `video` path in `js/data/projects.js`), with smooth **View Transitions API** morphing.
4. **Live Playable Case Studies** — Standalone interactive micro-prototypes in `assets/prototypes/` run directly inside the quick-view modal and dynamic case study pages (`pages/case-study-template.html?project=<id>`).

---

## Project Structure

```text
Supreeth_Vijay/
├── index.html                      # Main responsive portfolio page
├── .gitignore                      # Ignores OS/editor temp files
├── README.md                       # Documentation & cross-computer Git guide
│
├── assets/
│   ├── icons/favicon.svg           # Brand mark & favicon
│   ├── images/                     # Case study screenshots & thumbnails
│   ├── videos/                     # Motion reels & hover-play loops (.mp4 / .webm)
│   └── prototypes/                 # Standalone playable micro-prototypes
│       ├── ai-command-canvas.html
│       ├── spatial-gesture-deck.html
│       └── kinetic-motion-engine.html
│
├── css/
│   ├── reset.css                   # Modern reset & accessibility helpers
│   ├── tokens.css                  # Theme colors, adaptive moods, typography & motion curves
│   ├── layout.css                  # Responsive grids, header, sections & breakpoints
│   ├── components.css              # Cards, Motion Lab, ⌘K palette & native <dialog> modal
│   ├── canvas.css                  # Spatial Infinite Studio Canvas, clusters, stickies & minimap
│   └── motion.css                  # View Transitions, state-machine previews & reduced-motion
│
├── js/
│   ├── data/projects.js            # Single source of truth for projects, canvas clusters & stickies
│   ├── modules/
│   │   ├── transitions.js          # View Transitions API wrapper & adaptive toast notifications
│   │   ├── previews.js             # Procedural motion state-machine previews & hover-video player
│   │   ├── navigation.js           # Mobile drawer, theme toggle & active nav states
│   │   ├── filter.js               # Discipline filters & Grid ↔ Studio Canvas switcher
│   │   ├── canvas.js               # Spatial Infinite Studio Canvas pan/zoom/minimap engine
│   │   ├── command-palette.js      # ⌘K prompt-adaptive command palette & mood switcher
│   │   ├── modal.js                # Accessible <dialog> with Overview ↔ Playable Prototype tabs
│   │   ├── motion.js               # Scroll progress bar, reveal observer & hero pointer stage
│   │   ├── playground.js           # Live Motion & AI Prototyping token lab
│   │   └── case-study.js           # Dynamic case study hydrator (?project=<id>)
│   └── main.js                     # Boots & connects all modules
│
└── pages/
    └── case-study-template.html    # Dynamic playable case study page (or duplicate per project)
```

---

## How to Run Locally

Because the site uses zero-dependency HTML/CSS/JS, you can either:

1. **Double-click `index.html`** directly in Finder / File Explorer, or
2. Run a tiny local server:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000`.

---

## How to Work From Another Computer (GitHub Sync Workflow)

### First time on another computer
```bash
git clone https://github.com/supreethvijay/Supreeth_Vijay.git
cd Supreeth_Vijay
```

### Every time you start editing
```bash
git pull origin main
```

### Every time you finish editing
```bash
git status
git add .
git commit -m "Describe what you updated"
git push origin main
```

---

## Hosting Free on GitHub Pages

1. Open your repo on GitHub: `https://github.com/supreethvijay/Supreeth_Vijay`
2. Go to **Settings → Pages**
3. Under **Build and deployment → Source**, choose **Deploy from a branch**
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**
5. Your live portfolio publishes automatically at `https://supreethvijay.github.io/Supreeth_Vijay/`
