import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import { LenisProvider } from './components/LenisContext';
import { PerformanceProvider } from './contexts/PerformanceContext';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';

// Landing Pages
import HomeLanding from "./pages/landing/HomeLanding";
import ProjectsLanding from "./pages/landing/ProjectsLanding";
import WorksLanding from "./pages/landing/WorksLanding";
import InterestsLanding from "./pages/landing/InterestsLanding";
import ContactUsLanding from "./pages/landing/ContactUsLanding";

// Info Pages
import HomeInfo from "./pages/info/HomeInfo";
import ProjectsInfo from "./pages/info/ProjectsInfo";
import WorksInfo from "./pages/info/WorksInfo";
import InterestsInfo from "./pages/info/InterestsInfo";

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const [hasPreloaderRun, setHasPreloaderRun] = useState(false);
  const [hasLandingIntroPlayed, setHasLandingIntroPlayed] = useState(false);
  // Separate state for user interaction to trigger fullscreen
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [isLoading, setIsLoading] = useState(location.pathname === '/' && !hasPreloaderRun);

  // Reload Protection: Redirect Info pages to their Landing pages on refresh
  // Reload Protection & Navigation Logic
  useEffect(() => {
    // Force scroll to top on every fresh mount
    window.scrollTo(0, 0);

    const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';

    if (isReload) {
      if (location.pathname.includes('/info')) {
        // Condition 1: Reload on Info page -> Redirect to respective Landing page
        const parentPath = location.pathname.replace('/info', '').replace('/home', '/');
        const target = (parentPath === '' || parentPath === '//') ? '/' : parentPath;
        navigate(target, { replace: true });
      }
      else if (location.pathname !== '/') {
        // Condition 2: Reload on any Landing page (except Home) -> Redirect to Home
        navigate('/', { replace: true });
        setIsLoading(true);
        setHasPreloaderRun(false);
        setHasUserInteracted(false);
      }
      else if (location.pathname === '/') {
        // Condition 3: Reload on Home -> Reset to beginning
        setIsLoading(true);
        setHasPreloaderRun(false);
        setHasUserInteracted(false);
      }
    }
  }, []); // Run once on mount

  useEffect(() => {
    // Synchronize loading state with path
    // If we're on home and preloader hasn't run, we want to load.
    if (location.pathname === '/' && !hasPreloaderRun) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
      // If we are on ANY page other than home, we treat preloader as done
      if (location.pathname !== '/') {
        setHasPreloaderRun(true);
        setHasUserInteracted(true);
      }
    }
  }, [location.pathname, hasPreloaderRun]);

  const handlePreloaderFinish = () => {
    setIsLoading(false);
    setHasPreloaderRun(true);
  };

  const handleEnterExperience = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.error("Error attempting to enable fullscreen:", err);
    }
    setHasUserInteracted(true);
  };

  return (
    <div className="antialiased text-white bg-black min-h-screen">
      <CustomCursor />
      <ScrollToTop />

      {/* 
        Step 1: User Interaction Trigger (Fullscreen)
        Show this ONLY if we are supposed to load (Home) AND haven't interacted yet AND preloader hasn't finished 
      */}
      {isLoading && location.pathname === '/' && !hasUserInteracted && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
          <button
            onClick={handleEnterExperience}
            className="px-8 py-3 text-sm tracking-[0.2em] uppercase border border-white/20 hover:bg-white hover:text-black transition-colors duration-300 font-light"
          >
            Enter Experience
          </button>
        </div>
      )}

      {/* 
        Step 2: Preloader 
        Only show AFTER user interacted (clicked Enter) 
      */}
      {isLoading && location.pathname === '/' && hasUserInteracted && (
        <div className="fixed inset-0 z-50 bg-black">
          <Preloader
            loading={isLoading}
            name="Sumit"
            duration={4.0}
            onFinish={handlePreloaderFinish}
          />
        </div>
      )}

      {/* Main Content (Hidden while waiting for enter or loading) */}
      <div className={isLoading || (location.pathname === '/' && !hasUserInteracted) ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}>
        <Layout isLoading={isLoading} hasLandingIntroPlayed={hasLandingIntroPlayed}>
          <Routes>
            {/* Home Redirect */}
            <Route path="/home" element={<Navigate to="/" replace />} />

            {/* Home Landing */}
            <Route
              path="/"
              element={
                <HomeLanding
                  isPreloaderActive={isLoading}
                  hasLandingIntroPlayed={hasLandingIntroPlayed}
                  setHasLandingIntroPlayed={setHasLandingIntroPlayed}
                />
              }
            />

            {/* Info Pages */}
            <Route path="/home/info" element={<HomeInfo />} />
            <Route path="/projects/info" element={<ProjectsInfo />} />
            <Route path="/works/info" element={<WorksInfo />} />
            <Route path="/interests/info" element={<InterestsInfo />} />

            {/* Landing Pages */}
            <Route path="/projects" element={<ProjectsLanding />} />
            <Route path="/works" element={<WorksLanding />} />
            <Route path="/interests" element={<InterestsLanding />} />
            <Route path="/contact" element={<ContactUsLanding />} />
          </Routes>
        </Layout>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <PerformanceProvider>
        <LenisProvider>
          <AppContent />
        </LenisProvider>
      </PerformanceProvider>
    </Router>
  );
}

export default App;
