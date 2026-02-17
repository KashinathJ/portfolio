# Kashinath Jada — AI Engineer Portfolio

A premium AI Engineer portfolio built with React, Tailwind CSS, and Framer Motion. Features interactive backgrounds, glassmorphism effects, magnetic scrolling, and 3D hover animations.

## ✨ Features

- **Fluid Aurora Background** — Deep midnight (#020617) with subtle particle field and organic aurora blobs
- **Mouse-Follow Glow** — Intelligent spotlight effect that highlights content as you scroll
- **Glassmorphism UI** — High-end frosted glass effects with border-glow on hover
- **Magnetic Timeline** — Experience section with scroll-linked animations highlighting key achievements
- **Tech Cloud** — Skills visualizer with weighted keywords and float animations
- **3D Research Card** — Interactive tilt effect on hover for publications
- **Responsive Design** — Mobile-first with smooth animations

## 🛠️ Tech Stack

- **React 19** + **Vite 7**
- **Tailwind CSS 4** (with Vite plugin)
- **Framer Motion** (animations, scroll triggers, 3D transforms)
- **Lucide React** (icons)

## 🚀 Quick Start

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for production

```bash
npm run build
npm run preview
```

## 📦 Sections

1. **Hero** — Name, title, location, pitch, social links, Download CV
2. **Stats Bar** — CGPA and Years of Experience (animated counters)
3. **Summary** — Professional overview
4. **Experience** — Magnetic scrolling timeline (Reventics, internships)
5. **Education** — B.Tech AI, Intermediate, Secondary; Honors; Languages
6. **Projects** — Bento-style cards with glassmorphism hover glow:
   - Intelligent Invoice Automation Platform
   - Drone-based Hyperspectral Imaging (IRJMETS publication)
   - Age and Gender Detection
7. **Skill Visualizer** — 6 boxes (Data & ML, Deep Learning & NLP, GenAI & RAG, Programming & Tools, Cloud & Data Eng, Big Data & Compute)
8. **Achievements & Leadership** — 3 cards (SPP, GDCS Ideathon, Student Ambassador)
9. **Research & Certifications** — 3D tilt card for IRJMETS publication + certifications
10. **Hobbies** — 4 cards (Photography, Research & Reading, Side Projects, Music & Podcasts)
11. **Soft Skills** — Animated progress bars
12. **Contact** — Email, phone, LinkedIn

## 🌐 Deploy

### Netlify

```bash
npm run deploy:netlify
```

Or see [NETLIFY-DEPLOY.md](./NETLIFY-DEPLOY.md) for detailed instructions.

### Vercel / Cloudflare Pages

See [DEPLOYMENT.md](./DEPLOYMENT.md) for all platforms.

## 📝 Project Structure

```
portfolio/
├── src/
│   ├── components/     # React components
│   ├── context/       # React context (MouseGlow)
│   ├── lib/           # Utilities (scrollMotion)
│   ├── assets/        # Static assets
│   ├── App.jsx        # Main app component
│   ├── main.jsx       # Entry point
│   └── index.css      # Global styles
├── public/            # Public assets
├── netlify.toml       # Netlify config
├── vercel.json        # Vercel config
└── package.json       # Dependencies
```

## 🎨 Design Highlights

- **Deep Midnight Background** (#020617) with subtle aurora and particle effects
- **Cyan Accents** (#22d3ee) for highlights and interactive elements
- **Glassmorphism** — Frosted glass cards with backdrop blur
- **Smooth Animations** — Scroll-triggered reveals, hover effects, magnetic interactions
- **Premium UI** — High-end visual effects without distraction

## 📄 License

Private project — All rights reserved.

---

Built with ❤️ by Kashinath Jada
