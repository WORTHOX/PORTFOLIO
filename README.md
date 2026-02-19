<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Bebas+Neue&size=50&duration=3000&pause=1000&color=FFFFFF&center=true&vCenter=true&multiline=true&width=700&height=120&lines=SUMIT+PRASAD;DATA+SCIENCE+%7C+3D+WEB+%7C+CINEMATIC+UX" alt="Typing SVG" />
</p>

<p align="center">
  <a href="https://workhox.workmitra.com"><img src="https://img.shields.io/badge/🔴_LIVE-Enter_Experience-000000?style=for-the-badge&labelColor=1a1a2e" alt="Live" /></a>
  <img src="https://img.shields.io/badge/Status-Operational-00ff88?style=for-the-badge&labelColor=0d1117" alt="Status" />
  <img src="https://img.shields.io/badge/Security-Hardened-ff3366?style=for-the-badge&labelColor=0d1117" alt="Security" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite_(Rolldown)-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Lenis-000000?style=flat-square&logoColor=white" />
</p>

---

## 🧬 What Makes This Portfolio Unique

This is not a standard portfolio. It is a **cinematic, fullscreen 3D experience** built from scratch. Every interaction—from the first click to the last scroll—is choreographed with frame-perfect timing, custom physics, and layered animations. The entire site operates as a **single, immersive narrative** rather than a collection of static pages.

> **Design Philosophy**: *"Treat the browser like a movie set, not a document viewer."*

---

## 🎭 The 5-Act Architecture

The user experience is designed as a **theatrical sequence**. No page is accessible without passing through the previous act.

```
┌─────────────────────────────────────────────────────────────────────┐
│                        THE EXPERIENCE FLOW                         │
│                                                                    │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────────┐  │
│  │  ACT  1  │───▸│  ACT  2  │───▸│  ACT  3  │───▸│   ACT  4     │  │
│  │ Fullscre-│    │  Liquid  │    │   3D     │    │   Landing    │  │
│  │ en Gate  │    │ Preloader│    │ Monolith │    │    Pages     │  │
│  └──────────┘    └──────────┘    └──────────┘    └──────────────┘  │
│       ▾               ▾               ▾                ▾           │
│   User Click     SVG Mask Fill   Spiral Physics    Scroll-driven   │
│   to Enter       + Particle FX   + Refraction      Transitions    │
│                                                                    │
│                              ┌──────────────┐                      │
│                              │   ACT  5     │                      │
│                              │  Deep-dive   │                      │
│                              │  Info Pages  │                      │
│                              └──────────────┘                      │
│                                     ▾                              │
│                              Parallax + Grids                      │
│                              + Rotating Gallery                    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🖌️ Signature Design Elements

<table>
<tr>
<td width="50%">

### 🌀 The Obsidian Monolith
A reactive 3D prism rendered with `MeshTransmissionMaterial` from `@react-three/drei`. It features:
- **Spiral orbit path** with exponential radius growth
- **Mouse-reactive tilt** that blends with scroll-driven rotation
- **Idle bobbing** animation that fades as scroll begins
- Light refraction & environment mapping

</td>
<td width="50%">

### 💧 SVG Liquid Fill Preloader
A custom preloader that uses SVG `<mask>` + `<linearGradient>` to create a liquid-filling text effect:
- 2-phase counter (fast 0→89%, slow 89→100%)
- Underline grows → expands → **rotates & scales 150x** to wipe the screen
- **150 particle scattering** effect on transition
- Sequential `DecryptedText` cipher reveal

</td>
</tr>
<tr>
<td width="50%">

### 🔠 DecryptedText Cipher
A custom component that scrambles text character-by-character before revealing the final string:
- Configurable speed, direction (`start`, `end`, `center`)
- Supports custom character sets (`ABCD1234!?`)
- Intersection Observer for scroll-triggered activation
- Used across preloader & info pages

</td>
<td width="50%">

### 🖱️ Custom Cursor + Ripple
The default cursor is replaced with a magnetic, animated dot that responds to hoverable elements. The preloader background features a `BackgroundRippleEffect`—a procedural simplex noise canvas animation.

</td>
</tr>
</table>

---

## 🛠️ Engine Room

<table>
<tr>
<td align="center" width="20%"><b>⚛️ Core</b></td>
<td align="center" width="20%"><b>🧊 3D</b></td>
<td align="center" width="20%"><b>🎬 Motion</b></td>
<td align="center" width="20%"><b>🎨 Style</b></td>
<td align="center" width="20%"><b>🔒 Security</b></td>
</tr>
<tr>
<td>React 19</td>
<td>Three.js</td>
<td>Framer Motion</td>
<td>Tailwind CSS 4</td>
<td>JS Obfuscation</td>
</tr>
<tr>
<td>React Router 7</td>
<td>React Three Fiber</td>
<td>GSAP</td>
<td>Custom CSS</td>
<td>Source Map Block</td>
</tr>
<tr>
<td>Vite (Rolldown)</td>
<td>Drei</td>
<td>Lenis Scroll</td>
<td>Google Fonts</td>
<td>DevTools Guard</td>
</tr>
<tr>
<td>DOMPurify</td>
<td>Transmission Material</td>
<td>AnimatePresence</td>
<td>Glassmorphism</td>
<td>.htaccess Rules</td>
</tr>
</table>

---

## 📂 Project Structure

```
Portfolio/
├── src/
│   ├── pages/
│   │   ├── landing/          # 5 cinematic entry points
│   │   │   ├── HomeLanding       → 3D Monolith + Spiral scroll
│   │   │   ├── ProjectsLanding   → Data Science projects
│   │   │   ├── WorksLanding      → Professional experience
│   │   │   ├── InterestsLanding  → Rotating gallery
│   │   │   └── ContactUsLanding  → FormSubmit.co integration
│   │   └── info/             # 4 deep-dive pages
│   │       ├── HomeInfo          → Academic timeline + traits grid
│   │       ├── ProjectsInfo      → Technical breakdowns
│   │       ├── WorksInfo         → DRDO & ACKO experiences
│   │       └── InterestsInfo     → Auto-rotating photo gallery
│   ├── components/           # 12 reusable units
│   │   ├── Preloader             → Liquid SVG + particles
│   │   ├── DecryptedText         → Cipher text animation
│   │   ├── CustomCursor          → Magnetic cursor
│   │   ├── BackgroundRippleEffect→ Simplex noise canvas
│   │   ├── Layout                → Navigation + footer
│   │   ├── WatermarkOverlay      → IP protection
│   │   └── ...
│   └── contexts/
│       └── PerformanceContext    → Adaptive quality system
└── vite.config.js            → Obfuscation + security headers
```

---

## ⚡ Performance & Security

<table>
<tr>
<td width="50%">

### Performance
- 🏎️ **Rolldown-Vite** build engine (Rust-based)
- 🧠 **PerformanceContext** for adaptive 3D quality
- 🖼️ Code-split CSS & hashed asset filenames
- 🌊 **Lenis** physics-based smooth scrolling
- ♻️ Staggered gallery rotation (1 change / 10s)

</td>
<td width="50%">

### Security
- 🔐 **JavaScript Obfuscation** (hexadecimal identifiers, string array encoding, dead code removal)
- 🚫 **Source maps disabled** in production
- 🛡️ **Security headers**: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`
- 🔒 `.htaccess` blocks access to `.git`, `.env`
- 🧹 **DOMPurify** for sanitized content rendering

</td>
</tr>
</table>

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/WORTHOX/PORTFOLIO.git

# Install dependencies
cd PORTFOLIO && npm install

# Start development server
npm run dev

# Production build (with obfuscation)
npm run build
```

---

## 🏛️ Credits & Copyright

> [!IMPORTANT]
> This entire portfolio—including its 3D concepts, animation choreography, and architectural design—is the original vision and intellectual property of **Sumit Prasad**.
>
> **Lead Architect & Developer:** Sumit Prasad
>
> Do not reproduce or claim credit for these designs without explicit permission.

<p align="center">
  <a href="https://github.com/WORTHOX"><img src="https://img.shields.io/badge/GitHub-WORTHOX-181717?style=for-the-badge&logo=github" /></a>
  <a href="https://workhox.workmitra.com"><img src="https://img.shields.io/badge/Portfolio-Live_Experience-000000?style=for-the-badge" /></a>
</p>

<p align="center">
  <i>"In the world of data, the most powerful lens is the human vision behind it."</i> — <b>Sumit Prasad</b>
</p>
