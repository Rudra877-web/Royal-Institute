import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Award, MapPin, ChevronDown } from 'lucide-react';
import { PARIKH_CONTACT } from '../data/instituteData';

interface HeroSectionProps {
  onBookDemo: () => void;
}

export function HeroSection({ onBookDemo }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-[#101B35] text-white overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Architectural Layered Background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Subtle fine grid texture */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(214,180,106,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,180,106,0.35) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        {/* Cinematic lighting glows */}
        <motion.div
          style={{ scale: glowScale }}
          className="absolute -top-32 right-[-10%] h-[540px] w-[540px] rounded-full bg-[#244B91]/45 blur-[130px]"
        />
        <div className="absolute -bottom-36 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#D6B46A]/15 blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101B35]/30 via-transparent to-[#101B35]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D6B46A]/40 bg-white/5 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#D6B46A] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#D6B46A]">
                Royal Institute • Parikh Sir • Since 2000
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-display text-4xl sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem] font-semibold tracking-tight leading-[1.08] text-[#FAF9F6]"
            >
              Building Futures Through{' '}
              <span className="italic text-[#D6B46A] font-medium">Knowledge</span>,{' '}
              Discipline &amp; Excellence.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-base sm:text-lg lg:text-[1.15rem] leading-relaxed text-[#FAF9F6]/80 font-light"
            >
              Empowering students since 2000 with conceptual learning, personal mentorship, and
              academic excellence across Chandkheda &amp; Motera, Ahmedabad.
            </motion.p>

            {/* Academic Track Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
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

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={onBookDemo}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] px-7 py-4 text-sm sm:text-base font-bold text-[#101B35] shadow-[0_12px_36px_rgba(214,180,106,0.38)] hover:shadow-[0_16px_44px_rgba(214,180,106,0.52)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book 2 Free Demo Classes</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#programs"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/[0.05] px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white/12 hover:border-[#D6B46A]/60 transition-all duration-300"
              >
                <span>Explore Academic Programs</span>
                <ArrowRight className="w-4 h-4 text-[#D6B46A] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Verified Trust Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.55 }}
              className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D6B46A]/15 border border-[#D6B46A]/30 text-[#D6B46A]">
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

          {/* Right Column: Authentic Editorial Portrait of Parikh Sir */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: portraitY }}
              className="relative w-full max-w-[440px]"
            >
              {/* Gold Outer Offset Frame */}
              <div className="pointer-events-none absolute -inset-3 rounded-[28px] border border-[#D6B46A]/35" />
              <div className="pointer-events-none absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-[#D6B46A]/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl bg-[#182647] border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <div className="aspect-[4/4.35] w-full overflow-hidden">
                  <img
                    src={PARIKH_CONTACT.name ? '/assets/pic.Ch/Sir/Parikh Sir.png' : ''}
                    alt="Parikh Sir — Founder & Senior Teacher at Royal Institute, Ahmedabad"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    fetchPriority="high"
                  />
                </div>

                {/* Soft Editorial Vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#101B35] via-[#101B35]/75 to-transparent" />

                {/* Portrait Overlay Card */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-[#101B35]/85 backdrop-blur-md p-4">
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
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#legacy"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('legacy')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex flex-col items-center gap-1 absolute bottom-3 left-1/2 -translate-x-1/2 text-white/55 hover:text-[#D6B46A] transition-colors"
        aria-label="Scroll to Parikh Sir's Academic Legacy"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
