# Supreeth_Vijay

Personal Portfolio of UX, Product, Interaction, Motion & AI Designer — built with pure, responsive **HTML, CSS, and Vanilla JS** (zero build tools required).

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
│   ├── videos/                     # Motion reels, UI loops (.mp4 / .webm)
│   └── prototypes/                 # Standalone embeddable AI/interaction demos
│
├── css/
│   ├── reset.css                   # Modern reset & accessibility helpers
│   ├── tokens.css                  # Theme colors, typography, spacing & motion curves
│   ├── layout.css                  # Responsive grids, header, sections & breakpoints
│   ├── components.css              # Cards, filters, Motion Lab, native <dialog> modal
│   └── motion.css                  # Scroll progress, reveals & reduced-motion support
│
├── js/
│   ├── data/projects.js            # Single source of truth for projects & categories
│   ├── modules/
│   │   ├── navigation.js           # Mobile drawer, theme toggle & active nav states
│   │   ├── filter.js               # Category filter tabs & project card rendering
│   │   ├── modal.js                # Accessible native <dialog> case study preview
│   │   ├── motion.js               # Scroll progress bar, reveal observer & hero stage
│   │   └── playground.js           # Live Motion & AI Prototyping interactive lab
│   └── main.js                     # Initializes all modules on load
│
└── pages/
    └── case-study-template.html    # Duplicate this file for full project case studies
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
Pull the latest changes before making edits:
```bash
git pull origin main
```

### Every time you finish editing
Save and push your changes back to GitHub:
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
5. Your live portfolio will publish automatically at `https://supreethvijay.github.io/Supreeth_Vijay/`
