/**
 * App.jsx
 * Page composition for the Jukka redesign concept, in the same order as the
 * original static page. Also starts Lenis smooth scrolling and the GSAP
 * scroll reveals for every section.
 * Used in: main.jsx
 */
import { useEffect, useRef } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { UiProvider } from './context/UiContext';
import { useLenis } from './hooks/useLenis';
import { useScrollReveal } from './hooks/useScrollReveal';
import DemoStrip from './components/layout/DemoStrip';
import Nav from './components/layout/Nav';
import Footer from './components/layout/Footer';
import StickyBar from './components/layout/StickyBar';
import CookieBanner from './components/layout/CookieBanner';
import Toasts from './components/layout/Toasts';
import Hero from './components/sections/Hero';
import TrustStrip from './components/sections/TrustStrip';
import Services from './components/sections/Services';
import OurWork from './components/sections/OurWork';
import WhyJukka from './components/sections/WhyJukka';
import Process from './components/sections/Process';
import Reviews from './components/sections/Reviews';
import Owner from './components/sections/Owner';
import Finder from './components/sections/Finder';
import FinalCta from './components/sections/FinalCta';
import QuoteFlow from './components/quote/QuoteFlow';

/**
 * @returns {JSX.Element}
 */
export default function App() {
  const mainRef = useRef(null);
  useLenis();
  useScrollReveal(mainRef);

  // iOS Safari only shows :active press states (the button squash) when the
  // page has a touchstart listener. Cleanup removes it.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener('touchstart', noop, { passive: true });
    return () => document.removeEventListener('touchstart', noop);
  }, []);

  return (
    // LazyMotion + domAnimation ships only the animation features the toasts
    // use, instead of the whole Framer Motion bundle.
    // reducedMotion="user": Framer Motion skips movement when the OS asks for less.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <UiProvider>
          <DemoStrip />
          <Nav />
          <main ref={mainRef}>
            <Hero />
            <TrustStrip />
            <Services />
            <OurWork />
            <WhyJukka />
            <Process />
            <Reviews />
            <Owner />
            <Finder />
            <FinalCta />
          </main>
          <Footer />
          <StickyBar />
          <CookieBanner />
          <Toasts />
          <QuoteFlow />
        </UiProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
