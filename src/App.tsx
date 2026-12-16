import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { MotionConfig, LayoutGroup, motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { CustomCursor } from './components/CustomCursor';
import { SplashIntro } from './components/SplashIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AcademicLegacy } from './components/AcademicLegacy';
import { AcademicPrograms } from './components/AcademicPrograms';
import { WhyParikhSir } from './components/WhyParikhSir';
import { TeachingMethodology } from './components/TeachingMethodology';
import { ResultsShowcase, LightboxSlide } from './components/ResultsShowcase';
import { GalleryMasonry } from './components/GalleryMasonry';
import { BranchLocations } from './components/BranchLocations';
import { TrustTestimonials } from './components/TrustTestimonials';
import { FaqSection } from './components/FaqSection';
import { AdmissionAndFinalCta } from './components/FinalCtaAndFooter';
import { AdmissionModal } from './components/AdmissionModal';
import { LightboxModal } from './components/LightboxModal';
import { FloatingActions } from './components/FloatingActions';

const preloadSirProfileModal = () => import('./components/SirProfileModal');
const LazySirProfileModal = lazy(preloadSirProfileModal);

function RoyalInstituteApp() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'demo' | 'admission'>('demo');
  const [modalStream, setModalStream] = useState<'science' | 'foundation' | ''>('');

  const [profileLoaded, setProfileLoaded] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#sir-profile'
  );
  const [profileOpen, setProfileOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#sir-profile'
  );
  const profileTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const params = new URLSearchParams(window.location.search);

    if (params.get('enroll') === 'true') {
      setModalMode('admission');
      setModalOpen(true);
    }

    const scrollTargetMap: Record<string, string> = {
      '/results': 'results',
      '/gallery': 'gallery',
      '/about': 'legacy',
      '/subject': 'programs',
    };

    const targetId = Object.entries(scrollTargetMap).find(([k]) => path.startsWith(k))?.[1];
    if (targetId) {
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    }
  }, []);

  useEffect(() => {
    const syncHash = () => {
      const hasHash = window.location.hash === '#sir-profile';
      if (hasHash) setProfileLoaded(true);
      setProfileOpen(hasHash);
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  const openProfile = useCallback(() => {
    setProfileLoaded(true);
    setProfileOpen(true);
    if (window.location.hash !== '#sir-profile') {
      window.history.pushState({ sirProfile: true }, '', '#sir-profile');
    }
  }, []);

  const closeProfile = useCallback(() => {
    setProfileOpen(false);
    if (window.location.hash === '#sir-profile') {
      if (window.history.state?.sirProfile) {
        window.history.back();
      } else {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, []);

  const openDemoModal = (stream: 'science' | 'foundation' | '' = '') => {
    setModalMode('demo');
    setModalStream(stream);
    setModalOpen(true);
  };

  const openLightbox = (slides: LightboxSlide[], startIndex: number) => {
    setLightboxSlides(slides);
    setLightboxIndex(startIndex);
    setLightboxOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="theme-surface relative min-h-screen bg-[#FAF9F6] dark:bg-[#091124] text-[#202633] dark:text-[#E4E7F0]">
        <CustomCursor />

        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-gradient-to-r from-[#244B91] via-[#D6B46A] to-[#D6B46A]"
          aria-hidden="true"
        />

        <SplashIntro />
        <Navbar onBookDemo={() => openDemoModal('')} />

        <LayoutGroup>
          <main>
            <HeroSection
              onBookDemo={() => openDemoModal('')}
              onOpenProfile={openProfile}
              onPreloadProfile={() => {
                setProfileLoaded(true);
                void preloadSirProfileModal();
              }}
              isProfileOpen={profileOpen}
              profileTriggerRef={profileTriggerRef}
            />
            <AcademicLegacy onBookDemo={() => openDemoModal('')} />
            <AcademicPrograms onSelectProgramDemo={(prog) => openDemoModal(prog)} />
            <WhyParikhSir />
            <ResultsShowcase onOpenLightbox={openLightbox} />
            <TeachingMethodology />
            <GalleryMasonry onOpenLightbox={openLightbox} />
            <BranchLocations />
            <TrustTestimonials />
            <FaqSection />
            <AdmissionAndFinalCta onBookDemo={() => openDemoModal('')} />
          </main>

          {profileLoaded && (
            <Suspense fallback={null}>
              <LazySirProfileModal
                isOpen={profileOpen}
                onClose={closeProfile}
                onBookDemo={() => openDemoModal('')}
                returnFocusRef={profileTriggerRef}
              />
            </Suspense>
          )}
        </LayoutGroup>

        <FloatingActions onBookDemo={() => openDemoModal('')} />

        <AdmissionModal
          open={modalOpen}
          mode={modalMode}
          initialStream={modalStream}
          onClose={() => setModalOpen(false)}
        />

        <LightboxModal
          slides={lightboxSlides}
          activeIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <RoyalInstituteApp />
    </ThemeProvider>
  );
}

export default App;
