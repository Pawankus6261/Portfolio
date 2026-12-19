import { lazy, Suspense, useCallback, useLayoutEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SmoothScrollProvider } from "@/context/SmoothScrollContext";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import TechStack from "@/components/TechStack";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import BackToTop from "@/components/BackToTop";

const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage"));
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));

const SESSION_STORAGE_KEY = "pawan_portfolio_visited";

const shouldShowLoader = () => {
  try {
    return sessionStorage.getItem(SESSION_STORAGE_KEY) !== "true";
  } catch (e) {
    return true;
  }
};

const PortfolioHome = () => {
  const [isLoading, setIsLoading] = useState(shouldShowLoader);
  const isSiteReady = !isLoading;

  // Return links from detail pages (including /?service=...#contact) can arrive before React mounts their targets.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === "services" || id === "work" || id === "contact" || id.startsWith("project-") || id.startsWith("more-project")) {
      document.getElementById(id)?.scrollIntoView();
    }
  }, [isSiteReady]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <SmoothScrollProvider>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>
      <CustomCursor />
      <Navbar isReady={isSiteReady} />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isSiteReady ? 1 : 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <Hero isReady={isSiteReady} />
        <Marquee />
        <About />
        <Services />
        <TechStack />
        <Work />
        <Experience />
        <Contact />
      </motion.main>
      <Footer />
      <BackToTop />
    </SmoothScrollProvider>
  );
};

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<main aria-busy="true" style={{ minHeight: "100svh" }} />}>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects/:projectSlug" element={<ProjectDetailPage />} />
        <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="*" element={<ServiceDetailPage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
