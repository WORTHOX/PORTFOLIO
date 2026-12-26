import { lazy, Suspense, useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import { LenisProvider } from './components/LenisContext';
import { PerformanceProvider, usePerformance } from './contexts/PerformanceContext';
import CustomCursor from './components/CustomCursor';
import { isCompactScreen } from './mobileLanding';

const Preloader = lazy(() => import('./components/Preloader'));
const HomeLanding = lazy(() => import('./pages/landing/HomeLanding'));
const ProjectsLanding = lazy(() => import('./pages/landing/ProjectsLanding'));
const WorksLanding = lazy(() => import('./pages/landing/WorksLanding'));
const InterestsLanding = lazy(() => import('./pages/landing/InterestsLanding'));
const ContactUsLanding = lazy(() => import('./pages/landing/ContactUsLanding'));
const HomeInfo = lazy(() => import('./pages/info/HomeInfo'));
const ProjectsInfo = lazy(() => import('./pages/info/ProjectsInfo'));
const WorksInfo = lazy(() => import('./pages/info/WorksInfo'));
const InterestsInfo = lazy(() => import('./pages/info/InterestsInfo'));

function PageLoading() {
  return <main className="min-h-screen bg-black flex items-center justify-center" role="status"><span className="font-mono text-xs tracking-widest text-gray-400">LOADING EXPERIENCE</span></main>;
}

function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center bg-[#050505]">
      <p className="font-mono text-cyan-400 text-sm tracking-widest">404</p>
      <h1 className="font-bebas text-6xl">Page not found</h1>
      <p className="text-gray-400">This page is not part of the experience.</p>
      <Link to="/" className="border border-white/20 px-6 py-3 uppercase text-xs tracking-widest hover:bg-white hover:text-black">Return home</Link>
    </main>
  );
}

function AppContent() {
  const location = useLocation();
  const { reducedMotion } = usePerformance();
  // Deep links remain usable; the introduction runs only when entering Home directly.
  const [intro, setIntro] = useState(() => location.pathname === '/' && !isCompactScreen() && !location.state?.reverseAnimation ? 'gate' : 'done');
  const [hasLandingIntroPlayed, setHasLandingIntroPlayed] = useState(() => isCompactScreen() || Boolean(location.state?.reverseAnimation));
  const showIntro = location.pathname === '/' && intro !== 'done';
  const handlePreloaderFinish = useCallback(() => setIntro('done'), []);

  const handleEnterExperience = () => {
    setIntro(reducedMotion ? 'done' : 'playing');
    // Fullscreen is an enhancement, never a prerequisite for entering.
    if (!reducedMotion && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className={`antialiased text-white bg-black min-h-screen ${isCompactScreen() ? "compact-app" : ""}`}>
      <CustomCursor />
      <ScrollToTop />
      {showIntro ? (
        <div className="fixed inset-0 z-[100] bg-black">
          {intro === 'gate' ? (
            <div className="h-full flex items-center justify-center">
              <button onClick={handleEnterExperience} className="px-8 py-3 text-sm tracking-[0.2em] uppercase border border-white/20 hover:bg-white hover:text-black transition-colors duration-300 font-light">Enter Experience</button>
            </div>
          ) : (
            <Suspense fallback={<PageLoading />}>
              <Preloader loading name="Sumit" duration={4} onFinish={handlePreloaderFinish} />
              <button onClick={handlePreloaderFinish} className="fixed bottom-6 right-6 z-[110] border border-white/20 bg-black/60 px-4 py-2 text-xs font-mono uppercase tracking-widest hover:bg-white hover:text-black" aria-label="Skip introduction">Skip intro</button>
            </Suspense>
          )}
        </div>
      ) : (
        <Layout hasLandingIntroPlayed={hasLandingIntroPlayed}>
          <Suspense fallback={<PageLoading />}>
            <Routes>
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/" element={<HomeLanding hasLandingIntroPlayed={hasLandingIntroPlayed} setHasLandingIntroPlayed={setHasLandingIntroPlayed} />} />
              <Route path="/home/info" element={<HomeInfo />} />
              <Route path="/projects/info" element={<ProjectsInfo />} />
              <Route path="/works/info" element={<WorksInfo />} />
              <Route path="/interests/info" element={<InterestsInfo />} />
              <Route path="/projects" element={<ProjectsLanding />} />
              <Route path="/works" element={<WorksLanding />} />
              <Route path="/interests" element={<InterestsLanding />} />
              <Route path="/contact" element={<ContactUsLanding />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      )}
    </div>
  );
}

export default function App() {
  return <BrowserRouter><PerformanceProvider><LenisProvider><MotionConfig reducedMotion="user"><AppContent /></MotionConfig></LenisProvider></PerformanceProvider></BrowserRouter>;
}
