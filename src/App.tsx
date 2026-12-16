import { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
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

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'demo' | 'admission'>('demo');
  const [modalStream, setModalStream] = useState<'science' | 'foundation' | ''>('');

  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Support deep links like /results, /gallery, /about, or ?enroll=true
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
      <div className="relative min-h-screen bg-[#FAF9F6] text-[#202633]">
        {/* Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-gradient-to-r from-[#244B91] via-[#D6B46A] to-[#D6B46A]"
          aria-hidden="true"
        />

        <SplashIntro />
        <Navbar onBookDemo={() => openDemoModal('')} />

        <main>
          <HeroSection onBookDemo={() => openDemoModal('')} />
          <AcademicLegacy onBookDemo={() => openDemoModal('')} />
          <AcademicPrograms onSelectProgramDemo={(prog) => openDemoModal(prog)} />
          <WhyParikhSir />
          <TeachingMethodology />
          <ResultsShowcase onOpenLightbox={openLightbox} />
          <GalleryMasonry onOpenLightbox={openLightbox} />
          <BranchLocations />
          <TrustTestimonials />
          <FaqSection />
          <AdmissionAndFinalCta onBookDemo={() => openDemoModal('')} />
        </main>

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

export default App;
