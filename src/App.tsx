import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import FullScreenMenu from './components/FullScreenMenu';
import Footer from './components/Footer';
import VideoPreloader from './components/VideoPreloader';
import HomePage from './pages/HomePage';
import VerticalPage from './pages/VerticalPage';
import PortfolioPage from './pages/PortfolioPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Scroll to top on route changes (reset both Lenis internal scroll state and native window scroll)
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    ScrollTrigger.refresh();
  }, [location.pathname]);

  // Lenis smooth scrolling + subtle velocity-driven motion blur (no custom cursor)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity: number }) => {
      ScrollTrigger.update();
      // Subtle velocity-based motion blur on media layers (capped at 1.4px)
      const blurPx = Math.min(1.4, Math.abs(e.velocity) * 0.045);
      document.documentElement.style.setProperty('--scroll-blur', `${blurPx.toFixed(2)}px`);
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisRef.current = null;
      gsap.ticker.remove(raf);
      document.documentElement.style.setProperty('--scroll-blur', '0px');
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-forest">
      <VideoPreloader />
      <Navbar variant={isHome ? 'hero' : 'solid'} onOpenMenu={() => setMenuOpen(true)} />
      <FullScreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/builders-developers"
            element={<VerticalPage slug="builders-developers" />}
          />
          <Route
            path="/construction-contracts"
            element={<VerticalPage slug="construction-contracts" />}
          />
          <Route
            path="/hospitality-stays"
            element={<VerticalPage slug="hospitality-stays" />}
          />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:id" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
