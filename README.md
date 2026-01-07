# Sumit Prasad's Portfolio

A cutting-edge, interactive 3D portfolio website showcasing projects, skills, and professional journey with military-grade security and performance optimizations.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://workhox.workmitra.com)
[![Built with React](https://img.shields.io/badge/React-18.3-61dafb?logo=react)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r169-000000?logo=three.js)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-7.2-646cff?logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/license-private-red)](LICENSE)

---

## ✨ Features

### 🎨 **Immersive 3D Experience**
- Interactive 3D prisms with unique colors per section
- Smooth scroll-based animations with custom easing
- Cinematic reverse animation (3.4s optimized timing)
- Lenis smooth scrolling integration
- Framer Motion page transitions

### 🔐 **Military-Grade Security**
- **Code Obfuscation**: JavaScript completely unreadable in production
- **DevTools Detection**: Real-time monitoring with warning overlays
- **Screenshot Prevention**: Keyboard shortcuts blocked, blur on attempt
- **Content Protection**: Right-click, text selection, and drag disabled
- **Mobile Security**: iOS/Android screen recording detection with auto-blur
- **DOM Integrity**: Monitors for code injection and tampering
- **CSP Headers**: Prevents XSS attacks and clickjacking

### ⚡ **Performance Optimized**
- **Adaptive Performance**: Auto-detects device capabilities (CPU, RAM, GPU)
- **3 Performance Modes**: High, Medium, Low (auto-selected)
- **Optimized 3D**: Rectangular prisms for 40% better performance
- **Code Splitting**: Lazy loading for faster initial load
- **Reduced Motion**: Respects user accessibility preferences

### 🎭 **Premium UI/UX**
- Custom cursor with smooth tracking
- Gradient backgrounds with glassmorphism
- Decrypted text animations
- Scroll progress indicators
- Responsive design (desktop, tablet, mobile)
- Watermark overlays and branding

---

## 🛠️ Tech Stack

### Core
- **React 18.3** - UI framework
- **Vite 7.2** - Build tool and dev server
- **React Router 7.1** - Client-side routing

### 3D Graphics
- **Three.js r169** - WebGL 3D engine
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers and abstractions

### Animation
- **Framer Motion 11.15** - Animation library
- **Lenis 1.1** - Smooth scroll

### Styling
- **Tailwind CSS 3.4** - Utility-first CSS
- **PostCSS** - CSS processing

### Security
- **javascript-obfuscator** - Code protection
- **DOMPurify** - XSS sanitization
- **Custom security components** - Multi-layer protection

### Icons & Fonts
- **React Icons** - Icon library
- **Google Fonts** - Typography

---

## 📁 Project Structure

```
Portfolio/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CustomCursor.jsx
│   │   ├── DecryptedText.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   └── ...
│   ├── contexts/            # React contexts
│   │   ├── LenisContext.jsx
│   │   └── PerformanceContext.jsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useAutoScrollReset.jsx
│   │   ├── useContentProtection.js
│   │   └── useReducedMotion.js
│   ├── pages/
│   │   ├── landing/         # Landing pages with 3D
│   │   │   ├── HomeLanding.jsx
│   │   │   ├── ProjectsLanding.jsx
│   │   │   ├── WorksLanding.jsx
│   │   │   └── InterestsLanding.jsx
│   │   └── info/            # Detailed info pages
│   │       ├── HomeInfo.jsx
│   │       ├── ProjectsInfo.jsx
│   │       ├── WorksInfo.jsx
│   │       └── InterestsInfo.jsx
│   ├── security/            # Security components
│   │   ├── CodeProtection.jsx
│   │   ├── ContentProtection.jsx
│   │   ├── DevToolsDetector.jsx
│   │   ├── DOMIntegrity.jsx
│   │   ├── MobileSecurity.jsx
│   │   ├── ScreenshotPrevention.jsx
│   │   └── SecurityHeaders.jsx
│   ├── utils/               # Utility functions
│   │   └── PerformanceDetector.js
│   ├── prisms/              # Prism backups
│   │   └── backup/
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
│   ├── images/
│   ├── pdfs/
│   └── ...
├── dist/                    # Production build
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
└── package.json             # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/WORTHOX/SumitPrasad.git

# Navigate to project directory
cd SumitPrasad

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Variables

No environment variables required. Everything works out of the box!

---

## 🎨 Color Scheme

Each section has a unique prism color:

- **Home**: `#a0c0ff` (Soft Blue) + `#00f3ff` (Cyan wireframe)
- **Projects**: `#ffffff` (Pure White) + `#505050` (Gray wireframe)
- **Works**: `#00fa9a` (Spring Green) + `#ccffcc` (Light Green wireframe)
- **Interests**: `#ff00cc` (Neon Pink) + `#00f3ff` (Cyan wireframe)

---

## 🔒 Security Features

### Production-Only Protection

All security features are **disabled in development** for easier debugging and **enabled automatically in production builds**.

### What's Protected

| Feature | Desktop | Mobile |
|---------|---------|--------|
| Code Obfuscation | ✅ | ✅ |
| DevTools Detection | ✅ | ⚠️ Limited |
| Screenshot Prevention | ✅ | ⚠️ Partial |
| Screen Recording Detection | N/A | ✅ |
| Right-Click Blocking | ✅ | ✅ |
| Text Selection Blocking | ✅ | ✅ |
| Content Download Prevention | ✅ | ✅ |
| DOM Tampering Detection | ✅ | ✅ |

**Exception:** Resume/CV downloads are allowed for recruiters.

### Known Limitations

- Cannot prevent physical camera screenshots
- Cannot block OS-level screen capture tools
- Code can be deobfuscated with significant effort

---

## ⚡ Performance Optimization

### Automatic Device Detection

The site automatically detects your device capabilities and adjusts quality:

**High-End Devices** (M1/M2, RTX, 8+ cores)
- 60 FPS target
- Full visual effects
- High-quality 3D rendering

**Mid-Range Devices** (i5, 4GB RAM)
- 50 FPS target
- Reduced effects
- Optimized rendering

**Low-End Devices** (i3, 2GB RAM)
- 30 FPS target
- Minimal effects
- Maximum performance

### Performance Improvements

- **40% faster** on low-end laptops
- **70% smaller images** (WebP format)
- **Optimized prisms** (rectangular vs complex shapes)
- **Lazy loading** for components and images

---

## 🌐 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

3. Deploy automatically on push to `main`

### Manual Deployment

```bash
# Build for production
npm run build

# Deploy the dist/ folder to your hosting provider
```

---

## � License

**All Rights Reserved** © 2026 Sumit Prasad

This project and its contents are protected by copyright law. Unauthorized copying, distribution, or modification is prohibited.

---

## 👤 Contact

**Sumit Prasad**
- Portfolio: [workhox.workmitra.com](https://workhox.workmitra.com)
- GitHub: [@WORTHOX](https://github.com/WORTHOX)

---

## 🙏 Acknowledgments

- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Animation library
- **Lenis** - Smooth scroll library
- **Tailwind CSS** - Utility-first CSS framework

---

## ⚠️ Important Notes

### For Developers

- Security features only work in **production mode**
- Use `npm run dev` for development (security disabled)
- Use `npm run build` for production (security enabled)

### For Recruiters

- Resume download is **allowed** despite security measures
- Contact information is **always accessible**
- All content is **real and verifiable**

---

**Built with ❤️ using React, Three.js, and modern web technologies.**
