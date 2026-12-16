import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Phone,
  MessageCircle,
  Atom,
  Award,
  BookOpen,
  Clock,
  Sparkles,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  PARIKH_CONTACT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/instituteData';
import {
  EASE_EDITORIAL,
  maskedLineVariants,
} from '../motion/variants';
import { SpotlightCard } from './SpotlightCard';

interface AcademicLegacyProps {
  onBookDemo: () => void;
}

function CountUpNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVal(target);
      return;
    }
    const start = performance.now();
    const duration = 780;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const EXPERIENCE_TIMELINE = [
  {
    num: '01',
    year: '2000',
    title: 'Foundation of Royal Academic',
    description:
      'Parikh Sir (M.Sc., B.Ed.) began mentoring Ahmedabad families with conceptual clarity, patience, and exam-first discipline.',
  },
  {
    num: '02',
    year: '2016',
    title: 'Integrated Entrance & Board Wing',
    description:
      'Structured integrated preparation for NEET, JEE Mains, GUJCET & Std. 11th–12th Science alongside GSEB & CBSE curriculum alignment.',
  },
  {
    num: '03',
    year: '2021',
    title: 'Daily DPP & Personal Doubt Desk',
    description:
      'Strengthened Daily Practice Problems (DPP), structured numerical drills, and dedicated 1-on-1 doubt resolution directly with Parikh Sir.',
  },
  {
    num: '04',
    year: '2026',
    title: '26+ Years • Chandkheda & Motera',
    description:
      'Running dedicated English & Gujarati Medium batches at Orange Mall (Chandkheda) and Urja Complex (Motera) with Sunday OMR & Board testing.',
  },
];

export function AcademicLegacy({ onBookDemo }: AcademicLegacyProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const svgPathLength = useTransform(timelineProgress, [0, 1], [0, 1]);

  return (
    <section
      id="legacy"
      className="theme-surface relative py-20 sm:py-28 lg:py-32 bg-[#F7F4EC] dark:bg-[#0A1226] text-[#292A2E] dark:text-[#E4E7F0] overflow-hidden scroll-mt-20"
    >
      {/* Subtle Ambient Lighting & Architectural Watermark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 right-[-4%] font-serif-display text-[13rem] sm:text-[18rem] lg:text-[24rem] font-bold leading-none text-[#101B35]/[0.03] dark:text-[#D4AF37]/[0.03] select-none">
          2000
        </div>
        <div className="absolute top-1/4 left-[-8%] h-[420px] w-[420px] rounded-full bg-[#B99A59]/12 dark:bg-[#244B91]/25 blur-[130px]" />
        <div className="absolute bottom-10 right-[-6%] h-[360px] w-[360px] rounded-full bg-[#244B91]/10 dark:bg-[#6D28D9]/15 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* A. Editorial Section Header & Masked Headline */}
        <div className="border-b border-[#101B35]/12 dark:border-white/12 pb-10 sm:pb-12 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <motion.span
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-[#9E7827] dark:text-[#F5D77A]"
            >
              <span className="h-px w-8 bg-gradient-to-r from-[#D4AF37] to-[#F5D77A]" />
              <span>Academic Legacy — Since 2000</span>
            </motion.span>

            <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#101B35]/60 dark:text-white/55">
              Chandkheda &amp; Motera, Ahmedabad
            </span>
          </div>

          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="font-serif-display text-[clamp(2.1rem,4.5vw,4.3rem)] font-semibold tracking-tight leading-[1.06] text-[#101B35] dark:text-[#FAF9F6] max-w-5xl"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span custom={0} variants={maskedLineVariants} className="block">
                26+ Years of Shaping
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span custom={1} variants={maskedLineVariants} className="block">
                <span className="italic font-medium text-[#9E7827] dark:text-[#F5D77A]">
                  Science
                </span>{' '}
                &amp;{' '}
                <span className="italic font-medium text-[#9E7827] dark:text-[#F5D77A]">
                  Foundation
                </span>{' '}
                Scholars.
              </motion.span>
            </span>
          </motion.h2>
        </div>

        {/* B. Animated Verified Counters Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {[
            {
              value: <CountUpNumber target={26} suffix="+" />,
              label: 'Years of Legacy',
              sub: 'Unbroken academic teaching since 2000',
            },
            {
              value: <CountUpNumber target={4} />,
              label: 'Exam Pathways',
              sub: 'NEET • JEE • GUJCET • Board',
            },
            {
              value: (
                <>
                  <CountUpNumber target={99} />
                  <span className="text-2xl sm:text-3xl font-normal opacity-75">/100</span>
                </>
              ),
              label: 'Chemistry Peak',
              sub: 'Verified Board score • 621/720 NEET',
            },
            {
              value: <CountUpNumber target={2} />,
              label: 'Ahmedabad Centers',
              sub: 'Orange Mall & Urja Complex',
            },
          ].map((stat, idx) => (
            <SpotlightCard
              key={stat.label}
              delay={idx * 0.06}
              className="rounded-[22px] bg-white/85 dark:bg-[#101B35]/75 backdrop-blur-md border border-[#101B35]/10 dark:border-[#D4AF37]/25 p-5 sm:p-6 shadow-[0_12px_32px_rgba(16,27,53,0.05)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
            >
              <div className="font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold bg-gradient-to-r from-[#101B35] to-[#244B91] dark:from-[#F5D77A] dark:to-[#D4AF37] bg-clip-text text-transparent leading-none">
                {stat.value}
              </div>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E7827] dark:text-[#D4AF37]">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-[#292A2E]/75 dark:text-white/65 leading-relaxed">
                {stat.sub}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* C. Bento Grid Layout (Zero Repeated Parikh Sir Photo — Science SVGs, Toppers Sheet & Academic Pillars) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Bento 1 (7 Cols): Interactive SVG Science Lab + Teaching Philosophy + Verified Timings */}
          <SpotlightCard
            delay={0.05}
            className="lg:col-span-7 rounded-[24px] bg-[#101B35] dark:bg-[#111E3D]/90 text-white border border-[#D4AF37]/35 p-7 sm:p-9 shadow-[0_24px_60px_rgba(16,27,53,0.18)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full">
              <div className="md:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/6 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5D77A]">
                  <Atom className="w-3.5 h-3.5" />
                  <span>Concept-First Teaching System</span>
                </span>

                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#FAF9F6] leading-tight">
                  “Experience That Inspires,{' '}
                  <span className="italic text-[#F5D77A]">Knowledge</span> That Empowers.”
                </h3>

                <p className="text-sm leading-relaxed text-white/78">
                  Instead of rote memorization, Royal Academic builds deep intuition across
                  Chemistry, Mathematics &amp; Science—pairing structured Daily Practice Problems
                  (DPP), 15-year question banks, and Sunday OMR testing.
                </p>

                {/* Verified Lecture Schedule */}
                <div className="pt-2 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
                    <div className="text-[#F5D77A] font-bold uppercase tracking-wider text-[10px]">
                      Mon • Wed • Fri
                    </div>
                    <div className="font-semibold text-white mt-0.5">2:00 – 9:00 PM</div>
                    <div className="text-white/60 text-[11px]">Concept Lectures</div>
                  </div>
                  <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
                    <div className="text-[#F5D77A] font-bold uppercase tracking-wider text-[10px]">
                      Tue • Thu • Sat
                    </div>
                    <div className="font-semibold text-white mt-0.5">5:00 – 9:00 PM</div>
                    <div className="text-white/60 text-[11px]">Foundation &amp; Doubt</div>
                  </div>
                  <div className="rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/35 p-3">
                    <div className="text-[#F5D77A] font-bold uppercase tracking-wider text-[10px]">
                      Sunday Exam
                    </div>
                    <div className="font-semibold text-white mt-0.5">8:00 AM – 12 PM</div>
                    <div className="text-white/70 text-[11px]">Weekly OMR &amp; Board</div>
                  </div>
                </div>
              </div>

              {/* Custom Animated Science Vector Graphic (No stock clip-art) */}
              <div className="md:col-span-5 flex flex-col items-center justify-center relative py-2">
                <div className="relative w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center">
                  <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#244B91]/45 via-[#D4AF37]/20 to-[#6D28D9]/30 blur-2xl" />
                  <svg viewBox="0 0 200 200" className="w-full h-full relative z-10" aria-hidden="true">
                    {/* Hexagonal Benzene Chemistry Ring */}
                    <polygon
                      points="100,46 146,73 146,127 100,154 54,127 54,73"
                      fill="none"
                      stroke="rgba(245,215,122,0.4)"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="34"
                      fill="none"
                      stroke="rgba(212,175,55,0.55)"
                      strokeDasharray="6 4"
                      strokeWidth="1.4"
                    />
                    {/* Animated Atomic Orbitals */}
                    <motion.ellipse
                      cx="100"
                      cy="100"
                      rx="84"
                      ry="28"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="1.5"
                      animate={{ rotate: [0, 360] }}
                      transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                      style={{ transformOrigin: '100px 100px' }}
                    />
                    <motion.ellipse
                      cx="100"
                      cy="100"
                      rx="84"
                      ry="28"
                      fill="none"
                      stroke="#5D89DB"
                      strokeWidth="1.3"
                      animate={{ rotate: [60, 420] }}
                      transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}
                      style={{ transformOrigin: '100px 100px' }}
                    />
                    <motion.ellipse
                      cx="100"
                      cy="100"
                      rx="84"
                      ry="28"
                      fill="none"
                      stroke="#A78BFA"
                      strokeWidth="1.2"
                      animate={{ rotate: [120, 480] }}
                      transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
                      style={{ transformOrigin: '100px 100px' }}
                    />
                    <circle cx="100" cy="100" r="10" fill="url(#atomCoreGrad)" />
                    <defs>
                      <radialGradient id="atomCoreGrad">
                        <stop offset="0%" stopColor="#F5D77A" />
                        <stop offset="100%" stopColor="#D4AF37" />
                      </radialGradient>
                    </defs>
                  </svg>

                  {/* Floating Discipline Formula Chips */}
                  <span className="absolute -top-1 left-2 rounded-lg border border-white/15 bg-[#0A1226]/90 px-2.5 py-1 text-[10px] font-mono text-[#F5D77A]">
                    ΔG° = ΔH° − TΔS°
                  </span>
                  <span className="absolute bottom-1 right-0 rounded-lg border border-white/15 bg-[#0A1226]/90 px-2.5 py-1 text-[10px] font-mono text-sky-300">
                    F = ma • C₆H₆
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onBookDemo}
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D77A] px-5 py-2.5 text-xs font-bold text-[#101B35] hover:brightness-105 transition-all cursor-pointer shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Book 2 Free Demo Classes</span>
                </button>
              </div>
            </div>
          </SpotlightCard>

          {/* Bento 2 (5 Cols): Verified Result Sheet Spotlight (Different Real Asset — Not Parikh Sir Photo) */}
          <SpotlightCard
            delay={0.12}
            className="lg:col-span-5 rounded-[24px] bg-white dark:bg-[#111E3D]/90 border border-[#101B35]/12 dark:border-[#D4AF37]/25 overflow-hidden shadow-[0_20px_50px_rgba(16,27,53,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <div className="flex flex-col justify-between h-full">
              <div className="relative h-56 sm:h-60 overflow-hidden bg-[#0A1226]">
                <img
                  src="/assets/pic.Ch/Results/2026/1.jpeg"
                  alt="Royal Academic Verified 2026 Board, NEET and JEE Toppers Result Sheet"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1226] via-[#0A1226]/25 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#0A1226]/85 border border-[#D4AF37]/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5D77A]">
                  <Award className="w-3.5 h-3.5" />
                  <span>Authentic Merit Sheet 2026</span>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#101B35] dark:text-[#FAF9F6]">
                    Verified Board, NEET &amp; JEE Results
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#292A2E]/80 dark:text-white/75 leading-relaxed">
                    Featuring 99/100 in Chemistry, 97.41 PR GSEB, 97.76 PR JEE Mains, and 621/720 in
                    NEET across North Ahmedabad schools.
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#101B35]/10 dark:border-white/10 flex items-center justify-between gap-3">
                  <a
                    href="#results"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#244B91] dark:text-[#F5D77A] hover:underline"
                  >
                    <span>Explore All 7 Result Sheets</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] font-semibold text-[#9E7827] dark:text-white/55">
                    2024 – 2026
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Bento 3 (4 Cols): Dual Mediums & Weekly Parent Reporting */}
          <SpotlightCard
            delay={0.14}
            className="lg:col-span-4 rounded-[24px] bg-white/95 dark:bg-[#111E3D]/90 border border-[#101B35]/10 dark:border-white/12 p-6 sm:p-7"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="h-10 w-10 rounded-xl bg-[#244B91]/12 dark:bg-[#D4AF37]/15 border border-[#244B91]/20 dark:border-[#D4AF37]/35 flex items-center justify-center text-[#244B91] dark:text-[#F5D77A] mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#101B35] dark:text-white">
                  English &amp; Gujarati Medium
                </h3>
                <p className="mt-2.5 text-sm text-[#292A2E]/80 dark:text-white/75 leading-relaxed">
                  Separate dedicated GSEB &amp; CBSE batches so every student masters terminology,
                  board presentation, and OMR speed comfortably in their preferred medium.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#101B35]/10 dark:border-white/10 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#101B35] dark:text-white/90 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Small batches with personal attention</span>
                </div>
                <div className="flex items-center gap-2 text-[#101B35] dark:text-white/90 font-medium">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Direct WhatsApp test updates for parents</span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Bento 4 (4 Cols): Direct Mentorship Under Parikh Sir */}
          <SpotlightCard
            delay={0.18}
            className="lg:col-span-4 rounded-[24px] bg-white/95 dark:bg-[#111E3D]/90 border border-[#101B35]/10 dark:border-white/12 p-6 sm:p-7"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="h-10 w-10 rounded-xl bg-[#D4AF37]/18 border border-[#D4AF37]/40 flex items-center justify-center text-[#9E7827] dark:text-[#F5D77A] mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9E7827] dark:text-[#F5D77A]">
                  Personal Mentorship • Since 2000
                </span>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#101B35] dark:text-white mt-1">
                  1-on-1 Doubt Resolution
                </h3>
                <p className="mt-2.5 text-sm text-[#292A2E]/80 dark:text-white/75 leading-relaxed">
                  Every batch is guided personally by Parikh Sir ({PARIKH_CONTACT.credentials}), so
                  individual doubts in Chemistry, Science &amp; Mathematics are cleared directly.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#101B35]/10 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                <a
                  href={PARIKH_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#101B35] dark:text-white/90 hover:text-[#244B91] dark:hover:text-[#F5D77A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{PARIKH_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/12 dark:bg-emerald-500/20 px-3 py-1.5 font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/20 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </SpotlightCard>

          {/* Bento 5 (4 Cols): Sunday OMR Testing & Board Mastery */}
          <SpotlightCard
            delay={0.24}
            className="lg:col-span-4 rounded-[24px] bg-white/95 dark:bg-[#111E3D]/90 border border-[#101B35]/10 dark:border-white/12 p-6 sm:p-7"
          >
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="h-10 w-10 rounded-xl bg-[#244B91]/12 dark:bg-[#5D89DB]/15 border border-[#244B91]/25 dark:border-[#5D89DB]/35 flex items-center justify-center text-[#244B91] dark:text-[#5D89DB] mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#244B91] dark:text-sky-300">
                  Every Sunday • 8 AM – 12 PM
                </span>
                <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#101B35] dark:text-white mt-1">
                  Weekly OMR &amp; Board Tests
                </h3>
                <p className="mt-2.5 text-sm text-[#292A2E]/80 dark:text-white/75 leading-relaxed">
                  Regular GSEB &amp; CBSE Board writing practice paired with NEET, JEE &amp; GUJCET
                  OMR simulations and 15-year question bank drills.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#101B35]/10 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#292A2E]/75 dark:text-white/70">
                  Chandkheda &amp; Motera
                </span>
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="inline-flex items-center gap-1 font-bold text-[#244B91] dark:text-[#F5D77A] hover:underline cursor-pointer"
                >
                  <span>Book Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* D. Scroll-Drawn SVG Path Experience Timeline (2000 → 2026) */}
        <div
          ref={timelineRef}
          className="mt-16 sm:mt-20 pt-14 border-t border-[#101B35]/12 dark:border-white/12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#9E7827] dark:text-[#F5D77A]">
                Verified Institutional Timeline
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#101B35] dark:text-[#FAF9F6] mt-1">
                From a Single Batch in 2000 to Two Premier Campuses
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#292A2E]/70 dark:text-white/60 max-w-sm">
              Click any milestone marker to trace Royal Academic’s verified journey.
            </p>
          </div>

          <div className="relative">
            {/* Animated SVG Path Connecting Timeline Nodes (Desktop) */}
            <svg
              className="hidden lg:block w-full h-10 mb-2 overflow-visible"
              viewBox="0 0 1200 40"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="60"
                y1="20"
                x2="1140"
                y2="20"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeWidth="2"
              />
              <motion.path
                d="M60 20 L1140 20"
                stroke="url(#timelineGoldGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: svgPathLength }}
              />
              <defs>
                <linearGradient id="timelineGoldGrad" x1="0" y1="0" x2="1200" y2="0">
                  <stop offset="0%" stopColor="#244B91" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="#F5D77A" />
                </linearGradient>
              </defs>
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EXPERIENCE_TIMELINE.map((milestone, idx) => {
                const isActive = activeMilestone === idx;
                return (
                  <motion.button
                    key={milestone.num}
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                    className={`group text-left rounded-[22px] p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isActive
                        ? 'bg-[#101B35] dark:bg-[#16274D] text-white border-[#D4AF37]/65 shadow-[0_18px_45px_rgba(16,27,53,0.16)]'
                        : 'bg-white/80 dark:bg-[#101B35]/65 text-[#292A2E] dark:text-white/85 border-[#101B35]/10 dark:border-white/10 hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-serif-display text-xs font-bold border transition-colors ${
                            isActive
                              ? 'bg-[#D4AF37] text-[#101B35] border-[#F5D77A]'
                              : 'bg-[#FAF9F6] dark:bg-[#0A1226] text-[#101B35] dark:text-[#F5D77A] border-[#D4AF37]/40'
                          }`}
                        >
                          {milestone.num}
                        </span>
                        <span
                          className={`font-serif-display text-xl font-bold ${
                            isActive ? 'text-[#F5D77A]' : 'text-[#9E7827] dark:text-[#D4AF37]'
                          }`}
                        >
                          {milestone.year}
                        </span>
                      </div>

                      <h4
                        className={`font-serif-display text-lg font-semibold leading-snug ${
                          isActive ? 'text-white' : 'text-[#101B35] dark:text-white'
                        }`}
                      >
                        {milestone.title}
                      </h4>
                      <p
                        className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                          isActive ? 'text-white/80' : 'text-[#292A2E]/75 dark:text-white/70'
                        }`}
                      >
                        {milestone.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
