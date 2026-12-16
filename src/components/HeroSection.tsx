import { useRef, MouseEvent, RefObject } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Award, MapPin, ChevronDown } from 'lucide-react';
import { PARIKH_CONTACT } from '../data/instituteData';
import {
  EASE_EDITORIAL,
  maskedLineVariants,
  useMagnetic,
  useResponsiveMotion,
} from '../motion/variants';

interface HeroSectionProps {
  onBookDemo: () => void;
  onOpenProfile?: () => void;
  onPreloadProfile?: () => void;
  isProfileOpen?: boolean;
  profileTriggerRef?: RefObject<HTMLButtonElement | null>;
}

export function HeroSection({
  onBookDemo,
  onOpenProfile,
  onPreloadProfile,
  isProfileOpen = false,
  profileTriggerRef,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { isDesktopFinePointer } = useResponsiveMotion();
  const primaryMagnetic = useMagnetic(0.2);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });
  const orbitShiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), {
    stiffness: 120,
    damping: 24,
  });
  const orbitShiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 24,
  });

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!isDesktopFinePointer || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleHeroMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative flex flex-col justify-center bg-[#0A1226] bg-[radial-gradient(ellipse_at_top_right,_rgba(36,75,145,0.45),_transparent_58%),radial-gradient(ellipse_at_bottom_left,_rgba(212,175,55,0.12),_transparent_55%),linear-gradient(180deg,#101B35_0%,#0A1226_100%)] text-white overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-30 lg:pb-14"
    >
      {/* Preserved Midnight Navy & Champagne Gold Architectural Background + Interactive Orbital Science */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(214,180,106,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,180,106,0.35) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <motion.div
          style={isDesktopFinePointer ? { scale: glowScale } : undefined}
          className="animate-ambient-drift absolute -top-32 right-[-10%] h-[500px] w-[500px] rounded-full bg-[#244B91]/45 blur-[130px]"
        />
        <div className="absolute -bottom-32 left-[-8%] h-[380px] w-[380px] rounded-full bg-[#D4AF37]/16 blur-[130px]" />

        {/* Lightweight Interactive Orbital Atom Silhouette (Desktop Only) */}
        {isDesktopFinePointer && (
          <motion.svg
            style={{ x: orbitShiftX, y: orbitShiftY }}
            className="hidden lg:block absolute right-[2%] top-[10%] w-[520px] h-[520px] opacity-[0.14]"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
          >
            <motion.ellipse
              cx="200"
              cy="200"
              rx="170"
              ry="64"
              stroke="url(#heroGoldGrad)"
              strokeWidth="1"
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 48, ease: 'linear' }}
              style={{ transformOrigin: '200px 200px' }}
            />
            <motion.ellipse
              cx="200"
              cy="200"
              rx="170"
              ry="64"
              stroke="url(#heroGoldGrad)"
              strokeWidth="1"
              animate={{ rotate: [60, 420] }}
              transition={{ repeat: Infinity, duration: 54, ease: 'linear' }}
              style={{ transformOrigin: '200px 200px' }}
            />
            <motion.ellipse
              cx="200"
              cy="200"
              rx="170"
              ry="64"
              stroke="url(#heroBlueGrad)"
              strokeWidth="1"
              animate={{ rotate: [120, 480] }}
              transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
              style={{ transformOrigin: '200px 200px' }}
            />
            <circle cx="200" cy="200" r="6" fill="#F5D77A" />
            <defs>
              <linearGradient id="heroGoldGrad" x1="0" y1="0" x2="400" y2="400">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#F5D77A" />
              </linearGradient>
              <linearGradient id="heroBlueGrad" x1="0" y1="400" x2="400" y2="0">
                <stop offset="0%" stopColor="#5D89DB" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
          </motion.svg>
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-[#101B35]/20 via-transparent to-[#0A1226]/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Preserved Headline, Track Pills, CTAs & Trust Bar */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D6B46A]/45 bg-white/[0.05] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#D6B46A] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#D6B46A]">
                Royal Institute • Parikh Sir • Since 2000
              </span>
            </motion.div>

            {/* Preserved Giant Serif Headline with Line-by-Line Mask Reveal */}
            <h1 className="font-serif-display text-[clamp(2.25rem,4.35vw,4.15rem)] font-semibold tracking-tight leading-[1.07] text-[#FAF9F6]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={0}
                  variants={maskedLineVariants}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  Building Futures
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={1}
                  variants={maskedLineVariants}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  Through{' '}
                  <span className="italic text-[#D6B46A] font-medium">Knowledge</span>,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  custom={2}
                  variants={maskedLineVariants}
                  initial="hidden"
                  animate="visible"
                  className="block"
                >
                  Discipline &amp; Excellence.
                </motion.span>
              </span>
            </h1>

            {/* Subtle Self-Drawing Gold Hairline */}
            <svg
              className="w-36 h-1.5 overflow-visible"
              viewBox="0 0 144 4"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M0 2H144"
                stroke="#D6B46A"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.35, ease: EASE_EDITORIAL }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE_EDITORIAL }}
              className="max-w-2xl text-base sm:text-lg lg:text-[1.12rem] leading-relaxed text-[#FAF9F6]/80 font-light"
            >
              Empowering students since 2000 with conceptual learning, personal mentorship, and
              academic excellence across Chandkheda &amp; Motera, Ahmedabad.
            </motion.p>

            {/* Preserved Academic Track Strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-2.5"
            >
              {[
                '11th–12th Science',
                '6th–10th Foundation',
                'NEET • JEE • GUJCET • BOARD',
                'English & Gujarati Medium',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs sm:text-[13px] font-medium text-[#FAF9F6]/90"
                >
                  {pill}
                </span>
              ))}
            </motion.div>

            {/* Preserved Dual Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44, ease: EASE_EDITORIAL }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <motion.div
                ref={primaryMagnetic.ref}
                style={
                  isDesktopFinePointer
                    ? { x: primaryMagnetic.springX, y: primaryMagnetic.springY }
                    : undefined
                }
                onMouseMove={primaryMagnetic.onMouseMove}
                onMouseLeave={primaryMagnetic.onMouseLeave}
              >
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="w-full sm:w-auto group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#ECC968] to-[#D4AF37] bg-[length:200%_100%] hover:bg-right px-7 py-4 text-sm sm:text-base font-bold text-[#101B35] shadow-[0_12px_36px_rgba(214,180,106,0.38)] hover:shadow-[0_16px_46px_rgba(245,215,122,0.58)] hover:-translate-y-0.5 transition-all duration-500 cursor-pointer"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-[350%]" />
                  <Sparkles className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                  <span>Book 2 Free Demo Classes</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>

              <a
                href="#programs"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/[0.05] px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white/12 hover:border-[#D6B46A]/65 transition-all duration-300"
              >
                <span>Explore Academic Programs</span>
                <ArrowRight className="w-4 h-4 text-[#D6B46A] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Preserved Bottom Trust Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.54 }}
              className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D6B46A]/15 border border-[#D6B46A]/35 text-[#D6B46A]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {PARIKH_CONTACT.yearsExperience}+ Years Legacy
                  </div>
                  <div className="text-xs text-white/65">Teaching Since 2000</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#244B91]/40 border border-white/15 text-[#D6B46A]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Chandkheda &amp; Motera</div>
                  <div className="text-xs text-white/65">Orange Mall &amp; Urja Complex</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/15 text-[#D6B46A] font-serif-display font-bold text-sm">
                  R
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">2 Free Demo Classes</div>
                  <div className="text-xs text-white/65">Experience Before Enrolling</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Framed Portrait Trigger of Parikh Sir (Shared FLIP to Profile Experience) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end" style={{ perspective: 1100 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.18, ease: EASE_EDITORIAL }}
              style={
                isDesktopFinePointer
                  ? { y: portraitY, rotateX: tiltX, rotateY: tiltY }
                  : undefined
              }
              className="relative w-full max-w-[430px]"
            >
              <div className="pointer-events-none absolute -inset-3 rounded-[28px] border border-[#D4AF37]/45 transition-colors duration-300 group-hover:border-[#F5D77A]/80" />
              <div className="pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 rounded-full bg-[#D4AF37]/25 blur-2xl" />

              {!isProfileOpen ? (
                <motion.button
                  ref={profileTriggerRef}
                  type="button"
                  layoutId="parikh-sir-portrait"
                  onClick={onOpenProfile}
                  onMouseEnter={onPreloadProfile}
                  onFocus={onPreloadProfile}
                  data-cursor="profile"
                  aria-label="Open Parikh Sir's full academic profile"
                  aria-haspopup="dialog"
                  aria-expanded={isProfileOpen}
                  className="group relative block w-full text-left overflow-hidden rounded-3xl bg-[#182647] border border-white/15 hover:border-[#F5D77A]/80 shadow-[0_30px_80px_rgba(0,0,0,0.48)] hover:shadow-[0_30px_90px_rgba(212,175,55,0.28)] transition-[border-color,box-shadow] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D77A]"
                >
                  {/* Small Pulsing Click Hint Badge */}
                  <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#F5D77A]/55 bg-[#0A1226]/80 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5D77A] shadow-md group-hover:bg-[#D4AF37] group-hover:text-[#101B35] transition-colors">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5D77A] opacity-75 group-hover:hidden" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F5D77A] group-hover:bg-[#101B35]" />
                    </span>
                    <span>Click</span>
                  </span>

                  <div className="aspect-[4/4.3] w-full overflow-hidden">
                    <img
                      src="/assets/pic.Ch/Sir/Parikh Sir.png"
                      alt="Parikh Sir — Founder & Senior Teacher at Royal Institute, Ahmedabad"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.045]"
                      fetchPriority="high"
                    />
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101B35] via-[#101B35]/75 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 group-hover:border-[#D4AF37]/45 bg-[#101B35]/88 backdrop-blur-md p-4 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.18em] text-[#D6B46A] font-semibold">
                          Founder &amp; Senior Teacher
                        </div>
                        <h2 className="font-serif-display text-xl sm:text-2xl font-semibold text-white mt-0.5">
                          Parikh Sir{' '}
                          <span className="text-sm font-sans font-normal text-white/75">
                            ({PARIKH_CONTACT.credentials})
                          </span>
                        </h2>
                        <p className="text-xs text-white/75 mt-1">
                          Mentoring Science &amp; Foundation Scholars Since 2000
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-[#D6B46A]/20 border border-[#D6B46A]/45 px-2.5 py-1 text-xs font-bold text-[#D6B46A]">
                        26+ Yrs
                      </span>
                    </div>
                  </div>
                </motion.button>
              ) : (
                <div
                  aria-hidden="true"
                  className="aspect-[4/4.3] w-full rounded-3xl border border-[#D4AF37]/20 bg-[#182647]/35"
                />
              )}
            </motion.div>
          </div>
        </div>

        {/* Naturally Positioned Scroll Indicator (No empty gap) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.78, duration: 0.7 }}
          className="mt-8 sm:mt-10 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4 text-xs text-white/60"
        >
          <span className="hidden sm:inline tracking-[0.16em] uppercase text-[11px] text-[#D6B46A]/85 font-medium">
            01 — Introduction
          </span>

          <a
            href="#legacy"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('legacy')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mx-auto sm:mx-0 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-white/70 hover:text-[#D6B46A] transition-colors"
            aria-label="Scroll to Parikh Sir's Academic Legacy"
          >
            <span>Scroll to Academic Legacy</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ChevronDown className="w-4 h-4 text-[#D6B46A]" />
            </motion.span>
          </a>

          <span className="hidden sm:inline tracking-[0.16em] uppercase text-[11px] text-white/55">
            Next: The Art of Building Futures
          </span>
        </motion.div>
      </div>
    </section>
  );
}
