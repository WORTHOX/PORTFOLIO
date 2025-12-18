# Sumit Prasad - Creative Resume / Portfolio

A high-performance, immersive 3D portfolio website crafted to showcase creative engineering and design. Built with the latest web technologies to deliver a cinematic user experience.

![Portfolio Banner](./public/thumbnail.png)

## ✨ Key Features

*   **Cinematic Preloader**: A custom-built, 4-second staged loading sequence featuring:
    *   **Sequential Text Decryption**: "Matrix-style" character scrambling and revealing effect using custom hooks.
    *   **Liquid Fill & Glitch Effects**: SVG-based liquid animations and chromatic aberration glitches.
    *   **Synched Audio/Visuals**: Precise GSAP timelines coordinating text, progress bars, and screen transitions.
*   **3D Interactive Monolith**: A central floating 3D artifact (Three.js/R3F) that responds to user interaction and scroll state.
*   **Agentic UI**: A futuristic, data-driven interface with "Status" panels, live clocks, and dynamic location tracking.
*   **Smart Gliding Navbar**: Context-aware global navigation that intuitively hides on scroll down to maximize content visibility and reappears on demand.
*   **Smooth Navigation**: optimized client-side routing with `AnimatePresence` for seamless page transitions.
*   **Responsive Design**: Fully adapted for desktop and mobile experiences, maintaining visual fidelity across devices.

## 🛠️ Tech Stack & Dependencies

### Core
*   **React 18** + **Vite**: For lightning-fast development and optimized production builds.
*   **TailwindCSS**: For rapid, utility-first styling and responsive layouts.

### Animation & Graphics
*   **GSAP (GreenSock)**: Handling complex sequenced animations (Preloader timelines, refined easings).
*   **Framer Motion**: Powering UI element transitions, entrance/exit animations, and state-based motion.
*   **Three.js / @react-three/fiber**: Rendering the high-fidelity 3D scene and post-processing effects.

### Logic & Hooks
*   custom **`useAutoScrollReset`**: Ensuring scroll stability across route changes.
*   **`DecryptedText` Component**: A specialized component for granular control over text scrambling/descrambling effects.

## 🚀 How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/WORTHOX/PORTFOLIO.git
    cd PORTFOLIO
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the Development Server:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    Navigate to `http://localhost:5173`

## 📂 Project Structure

*   `src/components`: Reusable UI blocks (Preloader, DecryptedText, Layout).
*   `src/pages`: Feature-specific landing pages (Home, Works, Interests).
*   `src/hooks`: Custom React hooks for behavior management.
*   `src/assets`: Static assets and media.

## ⚠️ Precaution & System Requirements

**This portfolio is a graphics-intensive application.** 
To experience the immersive 3D environments, fluid simulations, and complex animations as intended, a **High-Spec Computer** with dedicated graphics acceleration is strongly recommended. 

Running this on low-end devices or without hardware acceleration enabled may result in lower frame rates or reduced visual fidelity.

---
© 2025 Sumit Prasad. All Rights Reserved.
