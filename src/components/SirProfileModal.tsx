import { useEffect, useRef, useState, RefObject } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
  PanInfo,
} from 'framer-motion';
import {
  X,
  Sparkles,
  MessageCircle,
  Phone,
  Navigation,
  FlaskConical,
  Compass,
  Award,
  Quote,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';
import { SIR_PROFILE } from '../data/sirProfile';
import {
  EASE_EDITORIAL,
  maskedLineVariants,
  useMagnetic,
  useResponsiveMotion,
} from '../motion/variants';
import { SpotlightCard } from './SpotlightCard';

interface SirProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookDemo: () => void;
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
}

const SECTION_ANCHORS = [
  { id: 'sp-header', label: 'Profile' },
  { id: 'sp-stats', label: 'Stats' },
  { id: 'sp-about', label: 'Philosophy' },
  { id: 'sp-timeline', label: 'Timeline' },
  { id: 'sp-subjects', label: 'Subjects' },
  { id: 'sp-method', label: 'Method' },
  { id: 'sp-results', label: 'Results' },
  { id: 'sp-reviews', label: 'Reviews' },
  { id: 'sp-branches', label: 'Branches' },
];

function ProfileCountUp({
  target,
  suffix,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  reducedMotion: boolean;
}) {
  const [val, setVal] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setVal(target);
      return;
    }
    const start = performance.now();
    const duration = 760;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, reducedMotion]);

  return (
    <span>
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function SirProfileModal({
  isOpen,
  onClose,
  onBookDemo,
  returnFocusRef,
}: SirProfileModalProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { isDesktopFinePointer } = useResponsiveMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);
  const carouselConstraintsRef = useRef<HTMLDivElement | null>(null);

  const [activeDotIdx, setActiveDotIdx] = useState(0);
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  const demoMagnetic = useMagnetic(0.18);
  const waMagnetic = useMagnetic(0.18);

  // Top gold scroll progress & parallax linked strictly to internal scrollable panel
  const { scrollYProgress: panelProgress } = useScroll({
    container: scrollContainerRef,
  });
  const topBarScaleX = useTransform(panelProgress, [0, 1], [0, 1]);
  const photoScrollParallax = useTransform(panelProgress, [0, 1], ['0%', '-4%']);

  const { scrollYProgress: timelineScroll } = useScroll({
    container: scrollContainerRef,
    target: timelineWrapRef,
    offset: ['start 85%', 'end 60%'],
  });
  const timelinePathLength = useTransform(timelineScroll, [0, 1], [0, 1]);

  // Body scroll lock + focus restore + Escape & Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      window.setTimeout(() => {
        returnFocusRef?.current?.focus();
      }, 40);
    };
  }, [isOpen, onClose, returnFocusRef]);

  // Update active section indicator dot while scrolling inside the dialog
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!isOpen || !container) return;

    const handleInternalScroll = () => {
      const containerTop = container.getBoundingClientRect().top;
      let bestIdx = 0;
      let minDist = Infinity;
      SECTION_ANCHORS.forEach((sec, idx) => {
        const el = container.querySelector<HTMLElement>(`#${sec.id}`);
        if (!el) return;
        const dist = Math.abs(el.getBoundingClientRect().top - containerTop - 90);
        if (dist < minDist) {
          minDist = dist;
          bestIdx = idx;
        }
      });
      setActiveDotIdx(bestIdx);
    };

    container.addEventListener('scroll', handleInternalScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleInternalScroll);
  }, [isOpen]);

  // Auto-advance testimonials (pauses on hover & respects prefers-reduced-motion)
  useEffect(() => {
    if (!isOpen || reviewsPaused || prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % SIR_PROFILE.reviews.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [isOpen, reviewsPaused, prefersReduced]);

  const scrollToSection = (id: string) => {
    const target = scrollContainerRef.current?.querySelector<HTMLElement>(`#${id}`);
    target?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleMobileHandleDragEnd = (_event: unknown, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 420) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end lg:items-center justify-center lg:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sir-profile-title"
        >
      {/* Glass Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#050A17]/82 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Main Responsive Overlay: Full-Screen Bottom Sheet (Mobile) / Split-Screen Glass Panel (Desktop) */}
      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
        className="relative z-10 w-full max-w-6xl h-[93dvh] lg:h-[88vh] rounded-t-[28px] lg:rounded-[28px] border border-[#D4AF37]/40 bg-[radial-gradient(ellipse_at_top_left,_rgba(36,75,145,0.34),_transparent_55%),linear-gradient(160deg,#101B35_0%,#0A1226_100%)] text-white shadow-[0_32px_90px_rgba(0,0,0,0.72)] backdrop-blur-2xl overflow-hidden flex flex-col"
      >
        {/* Top Gold Scroll-Progress Bar */}
        <motion.div
          style={{ scaleX: topBarScaleX, transformOrigin: '0%' }}
          className="h-[3px] w-full bg-gradient-to-r from-[#244B91] via-[#D4AF37] to-[#F5D77A] shrink-0 z-30"
          aria-hidden="true"
        />

        {/* Mobile Swipe-Down Bottom Sheet Handle */}
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 160 }}
          dragElastic={{ top: 0, bottom: 0.45 }}
          onDragEnd={handleMobileHandleDragEnd}
          className="lg:hidden flex items-center justify-center py-2.5 cursor-grab active:cursor-grabbing touch-none shrink-0 bg-white/[0.03] border-b border-white/10"
          aria-label="Swipe down to close profile"
        >
          <span className="h-1.5 w-12 rounded-full bg-[#D4AF37]/65" />
        </motion.div>

        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close Parikh Sir profile"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 z-40 h-10 w-10 rounded-full border border-[#D4AF37]/50 bg-[#0A1226]/85 text-[#F5D77A] hover:bg-[#D4AF37] hover:text-[#101B35] flex items-center justify-center transition-colors shadow-lg cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Body Layout */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 relative">
          {/* LEFT COLUMN (Desktop Split Sticky / Mobile Top Banner): Shared FLIP Photo of Parikh Sir */}
          <div className="lg:col-span-5 relative p-4 sm:p-6 lg:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10 bg-[#080F20]/45 shrink-0">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-[#D4AF37]/16 blur-[95px]" />
            </div>

            <motion.div
              layoutId="parikh-sir-portrait"
              style={isDesktopFinePointer ? { y: photoScrollParallax } : undefined}
              className="relative w-full max-w-[230px] sm:max-w-[280px] lg:max-w-[360px]"
            >
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
                className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/55 bg-[#162343] shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
              >
                <div className="aspect-[4/3.6] lg:aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={SIR_PROFILE.photo}
                    alt={SIR_PROFILE.photoAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A1226] via-[#0A1226]/70 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#0A1226]/85 backdrop-blur-md px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#F5D77A] font-bold">
                      {SIR_PROFILE.credentials}
                    </div>
                    <div className="font-serif-display text-base sm:text-lg font-semibold text-white">
                      {SIR_PROFILE.name}
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/45 px-2 py-1 text-[11px] font-bold text-[#F5D77A]">
                    Since 2000
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Scrollable 10-Part Profile Narrative */}
          <div className="lg:col-span-7 relative flex flex-col min-h-0">
            {/* Desktop Active Section Side Dots */}
            <nav
              aria-label="Profile sections"
              className="hidden xl:flex flex-col gap-2.5 absolute right-4 top-1/2 -translate-y-1/2 z-30"
            >
              {SECTION_ANCHORS.map((sec, idx) => {
                const active = activeDotIdx === idx;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    title={sec.label}
                    aria-label={`Jump to ${sec.label}`}
                    className="group relative flex items-center justify-end cursor-pointer"
                  >
                    <span className="pointer-events-none mr-2 rounded bg-[#0A1226]/95 border border-[#D4AF37]/35 px-2 py-0.5 text-[10px] font-semibold text-[#F5D77A] opacity-0 transition-opacity group-hover:opacity-100 whitespace-nowrap">
                      {sec.label}
                    </span>
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        active
                          ? 'h-3 w-3 bg-[#F5D77A] ring-2 ring-[#D4AF37]/40'
                          : 'h-2 w-2 bg-white/25 hover:bg-[#D4AF37]'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Scrollable Container */}
            <div
              ref={scrollContainerRef}
              className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 xl:pr-12 space-y-10 overscroll-contain"
            >
              {/* 1. Header */}
              <header id="sp-header" className="pr-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5D77A]">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Educator Profile</span>
                </span>
                <h2
                  id="sir-profile-title"
                  className="mt-3 font-serif-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#FAF9F6] leading-[1.08]"
                >
                  <span className="block overflow-hidden">
                    <motion.span
                      custom={0}
                      variants={maskedLineVariants}
                      initial="hidden"
                      animate="visible"
                      className="block"
                    >
                      {SIR_PROFILE.name}{' '}
                      <span className="italic font-normal text-[#F5D77A] text-2xl sm:text-3xl">
                        ({SIR_PROFILE.credentials})
                      </span>
                    </motion.span>
                  </span>
                </h2>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#D4AF37]">
                  {SIR_PROFILE.tagline}
                </p>
              </header>

              {/* 2. Quick Stats */}
              <section id="sp-stats" aria-label="Quick career statistics">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {SIR_PROFILE.quickStats.map((stat, i) => (
                    <SpotlightCard
                      key={stat.id}
                      delay={i * 0.05}
                      tilt={false}
                      className="rounded-2xl border border-[#D4AF37]/25 bg-white/[0.04] p-4 sm:p-5"
                    >
                      <div className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F5D77A]">
                        <ProfileCountUp
                          target={stat.target}
                          suffix={stat.suffix}
                          reducedMotion={prefersReduced}
                        />
                      </div>
                      <div className="text-xs font-bold text-white mt-1">{stat.label}</div>
                      <div className="text-[11px] text-white/65 mt-0.5 leading-snug">
                        {stat.note}
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </section>

              {/* 3. About Sir */}
              <section id="sp-about" className="border-t border-white/10 pt-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
                  Teaching Philosophy
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-white/85">
                  {SIR_PROFILE.aboutIntro}
                </p>
              </section>

              {/* 4. Qualifications & Experience Timeline (SVG path draws on panel scroll) */}
              <section
                id="sp-timeline"
                ref={timelineWrapRef}
                className="border-t border-white/10 pt-8"
              >
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-6">
                  Qualifications &amp; Experience
                </h3>

                <div className="relative pl-7 space-y-6">
                  <svg
                    className="pointer-events-none absolute left-2 top-1 bottom-1 w-3 h-full overflow-visible"
                    viewBox="0 0 12 100"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="6"
                      y1="0"
                      x2="6"
                      y2="100"
                      stroke="rgba(255,255,255,0.14)"
                      strokeWidth="1.5"
                    />
                    <motion.path
                      d="M6 0 L6 100"
                      stroke="#F5D77A"
                      strokeWidth="2"
                      style={{ pathLength: timelinePathLength }}
                    />
                  </svg>

                  {SIR_PROFILE.timeline.map((item) => (
                    <div
                      key={item.id}
                      className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
                    >
                      <span className="absolute -left-[25px] top-5 h-3 w-3 rounded-full bg-[#D4AF37] ring-4 ring-[#0A1226]" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5D77A]">
                        {item.period}
                      </span>
                      <h4 className="font-serif-display text-lg font-semibold text-white mt-0.5">
                        {item.title}
                      </h4>
                      <div className="text-xs text-sky-300 font-medium">{item.subtitle}</div>
                      <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Subjects & Classes */}
              <section id="sp-subjects" className="border-t border-white/10 pt-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
                  Subjects &amp; Classes Taught
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SIR_PROFILE.subjects.map((subj, idx) => (
                    <SpotlightCard
                      key={subj.id}
                      tilt={false}
                      className="rounded-2xl border border-[#D4AF37]/30 bg-white/[0.04] p-5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold text-[#F5D77A]">
                          {subj.standards}
                        </span>
                        {idx === 0 ? (
                          <FlaskConical className="w-4 h-4 text-[#D4AF37]" />
                        ) : (
                          <Compass className="w-4 h-4 text-[#D4AF37]" />
                        )}
                      </div>
                      <h4 className="font-serif-display text-xl font-semibold text-white">
                        {subj.title}
                      </h4>
                      <p className="mt-2 text-xs text-white/75 leading-relaxed">{subj.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {subj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[10px] font-semibold text-white/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </section>

              {/* 6. Teaching Method (Animated 4-Step Stepper) */}
              <section id="sp-method" className="border-t border-white/10 pt-8">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
                  4-Step Teaching Method
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                  {SIR_PROFILE.teachingMethod.map((m, idx) => {
                    const active = activeMethodIdx === idx;
                    return (
                      <button
                        key={m.step}
                        type="button"
                        onClick={() => setActiveMethodIdx(idx)}
                        className={`rounded-xl px-3 py-2.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D4AF37] text-[#101B35] border-[#F5D77A]'
                            : 'bg-white/[0.04] text-white/80 border-white/10 hover:border-[#D4AF37]/45'
                        }`}
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider opacity-75">
                          Step {m.step}
                        </div>
                        <div className="text-xs font-bold mt-0.5 truncate">{m.title}</div>
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={SIR_PROFILE.teachingMethod[activeMethodIdx].step}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="rounded-2xl border border-[#D4AF37]/30 bg-white/[0.04] p-4 sm:p-5"
                  >
                    <div className="text-sm font-semibold text-[#F5D77A]">
                      {SIR_PROFILE.teachingMethod[activeMethodIdx].step} —{' '}
                      {SIR_PROFILE.teachingMethod[activeMethodIdx].title}
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/80">
                      {SIR_PROFILE.teachingMethod[activeMethodIdx].detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </section>

              {/* 7. Achievements / Results (Draggable Horizontal Carousel) */}
              <section id="sp-results" className="border-t border-white/10 pt-8">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Results &amp; Toppers Highlights (Drag)
                  </h3>
                  <span className="text-[11px] text-white/55">Drag horizontally →</span>
                </div>
                <div ref={carouselConstraintsRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
                  <motion.div
                    drag="x"
                    dragConstraints={carouselConstraintsRef}
                    className="flex gap-3.5 w-max"
                  >
                    {SIR_PROFILE.resultsCarousel.map((slide) => (
                      <div
                        key={slide.id}
                        className="w-[215px] shrink-0 rounded-2xl border border-white/12 bg-[#080F20] overflow-hidden select-none"
                      >
                        <div className="h-32 overflow-hidden bg-[#101B35]">
                          <img
                            src={slide.imageSrc}
                            alt={`${slide.studentName} — ${slide.exam}`}
                            loading="lazy"
                            draggable={false}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <div className="p-3.5">
                          <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-[#F5D77A]">
                            <span>{slide.year}</span>
                            <Award className="w-3.5 h-3.5" />
                          </div>
                          <div className="text-sm font-semibold text-white truncate mt-1">
                            {slide.studentName}
                          </div>
                          <div className="text-xs font-bold text-[#D4AF37]">{slide.score}</div>
                          <div className="text-[11px] text-white/60 truncate mt-0.5">
                            {slide.exam}
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* 8. Student & Parent Reviews (Auto-Slide) */}
              <section
                id="sp-reviews"
                onMouseEnter={() => setReviewsPaused(true)}
                onMouseLeave={() => setReviewsPaused(false)}
                className="border-t border-white/10 pt-8"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Parent &amp; Student Voices
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveReviewIdx(
                          (prev) =>
                            (prev - 1 + SIR_PROFILE.reviews.length) % SIR_PROFILE.reviews.length
                        )
                      }
                      aria-label="Previous review"
                      className="h-7 w-7 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:border-[#D4AF37] cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveReviewIdx((prev) => (prev + 1) % SIR_PROFILE.reviews.length)
                      }
                      aria-label="Next review"
                      className="h-7 w-7 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:border-[#D4AF37] cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={SIR_PROFILE.reviews[activeReviewIdx].id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="rounded-2xl border border-[#D4AF37]/30 bg-white/[0.04] p-5"
                  >
                    <Quote className="w-5 h-5 text-[#D4AF37] mb-2" />
                    <p className="text-sm italic text-white/90 leading-relaxed">
                      {SIR_PROFILE.reviews[activeReviewIdx].quote}
                    </p>
                    <footer className="mt-3 pt-3 border-t border-white/10 text-xs">
                      <div className="font-semibold text-[#F5D77A]">
                        {SIR_PROFILE.reviews[activeReviewIdx].author}
                      </div>
                      <div className="text-white/60">
                        {SIR_PROFILE.reviews[activeReviewIdx].relation}
                      </div>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </section>

              {/* 9. Branches */}
              <section id="sp-branches" className="border-t border-white/10 pt-8 pb-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
                  Teaching Centers
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SIR_PROFILE.branches.map((branch) => (
                    <div
                      key={branch.id}
                      className="rounded-2xl border border-white/12 bg-white/[0.04] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5D77A]">
                          {branch.tag}
                        </span>
                        <h4 className="font-serif-display text-lg font-semibold text-white mt-0.5">
                          {branch.name}
                        </h4>
                        <p className="text-xs text-white/70 mt-1">{branch.addressLines[0]}</p>
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <a
                          href={branch.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/8 border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:border-[#D4AF37] transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Get Directions</span>
                        </a>
                        <a
                          href={`tel:${branch.phoneRaw}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/8 border border-white/15 px-3 py-2 text-xs font-semibold text-[#F5D77A] hover:border-[#D4AF37] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* 10. Sticky Bottom CTA Bar */}
            <div className="shrink-0 border-t border-white/12 bg-[#080F20]/92 backdrop-blur-xl px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 z-30">
              <motion.div
                ref={demoMagnetic.ref}
                style={
                  isDesktopFinePointer
                    ? { x: demoMagnetic.springX, y: demoMagnetic.springY }
                    : undefined
                }
                onMouseMove={demoMagnetic.onMouseMove}
                onMouseLeave={demoMagnetic.onMouseLeave}
                className="flex-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.setTimeout(() => onBookDemo(), 180);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D77A] px-5 py-3 text-xs sm:text-sm font-bold text-[#101B35] shadow-lg hover:brightness-105 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book 2 Free Demo Classes</span>
                </button>
              </motion.div>

              <motion.div
                ref={waMagnetic.ref}
                style={
                  isDesktopFinePointer
                    ? { x: waMagnetic.springX, y: waMagnetic.springY }
                    : undefined
                }
                onMouseMove={waMagnetic.onMouseMove}
                onMouseLeave={waMagnetic.onMouseLeave}
                className="sm:w-auto"
              >
                <a
                  href={SIR_PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] hover:bg-[#166534] px-5 py-3 text-xs sm:text-sm font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Sir</span>
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
}
export default SirProfileModal;
