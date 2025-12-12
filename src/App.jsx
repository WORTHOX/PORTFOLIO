import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import { LenisProvider } from './components/LenisContext';
import Preloader from './components/Preloader';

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
  const [hasPreloaderRun, setHasPreloaderRun] = useState(false);
  const [hasLandingIntroPlayed, setHasLandingIntroPlayed] = useState(false);
  const [isLoading, setIsLoading] = useState(location.pathname === '/' && !hasPreloaderRun);

  useEffect(() => {
    if (location.pathname === '/' && !hasPreloaderRun) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
      // If we are on any other page, mark preloader as "run/skipped"
      // so it doesn't appear when navigating back to Home
      if (location.pathname !== '/') {
        setHasPreloaderRun(true);
      }
    }
  }, [location.pathname, hasPreloaderRun]);

  const handlePreloaderFinish = () => {
    setIsLoading(false);
    setHasPreloaderRun(true);
  };

  return (
    <div className="antialiased text-white bg-black min-h-screen">
      <ScrollToTop />

      {/* Show Preloader on initial load */}
      {isLoading && location.pathname === '/' && (
        <div className="fixed inset-0 z-50 bg-black">
          <Preloader
            loading={isLoading}
            name="Sumit"
            duration={2.5}
            onFinish={handlePreloaderFinish}
          />
        </div>
      )}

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
  );
}

function App() {
  return (
    <Router>
      <LenisProvider>
        <AppContent />
      </LenisProvider>
    </Router>
  );
}

export default App;
