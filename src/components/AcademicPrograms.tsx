import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Compass, ArrowRight, Check, Sparkles, BookOpen } from 'lucide-react';
import { ACADEMIC_PROGRAMS, Program } from '../data/instituteData';

interface AcademicProgramsProps {
  onSelectProgramDemo: (programId: 'science' | 'foundation') => void;
}

export function AcademicPrograms({ onSelectProgramDemo }: AcademicProgramsProps) {
  const [expandedId, setExpandedId] = useState<'science' | 'foundation' | null>(null);

  const toggleDetails = (id: 'science' | 'foundation') => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="programs"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FAF9F6] via-[#F2F0EA] to-[#FAF9F6] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] mb-3">
            Academic Programs • Std. 6th to 12th
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35]">
            Focused Pathways to Academic Mastery
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#202633]/80">
            Separate English &amp; Gujarati Medium batches crafted for deep conceptual fluency,
            strong Board scores, and competitive readiness.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {ACADEMIC_PROGRAMS.map((program: Program, idx: number) => {
            const isScience = program.id === 'science';
            const isExpanded = expandedId === program.id;

            return (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.12 }}
                whileHover={{ y: -4 }}
                className={`relative rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-shadow duration-300 overflow-hidden ${
                  isScience
                    ? 'bg-[#101B35] text-white shadow-[0_28px_70px_rgba(16,27,53,0.22)] border border-[#D6B46A]/35'
                    : 'bg-white text-[#202633] shadow-[0_24px_60px_rgba(16,27,53,0.08)] border border-[#101B35]/12'
                }`}
              >
                {/* Decorative corner glow */}
                <div
                  className={`pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl ${
                    isScience ? 'bg-[#244B91]/50' : 'bg-[#D6B46A]/20'
                  }`}
                />

                <div className="relative z-10">
                  {/* Top Badge + Icon */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
                        isScience
                          ? 'bg-[#D6B46A]/15 text-[#D6B46A] border border-[#D6B46A]/35'
                          : 'bg-[#244B91]/10 text-[#244B91] border border-[#244B91]/20'
                      }`}
                    >
                      {program.badge}
                    </span>

                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                        isScience
                          ? 'bg-white/10 text-[#D6B46A] border border-white/15'
                          : 'bg-[#101B35] text-[#D6B46A]'
                      }`}
                    >
                      {isScience ? (
                        <FlaskConical className="w-6 h-6" />
                      ) : (
                        <Compass className="w-6 h-6" />
                      )}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    className={`font-serif-display text-3xl sm:text-[2.15rem] font-semibold leading-tight ${
                      isScience ? 'text-white' : 'text-[#101B35]'
                    }`}
                  >
                    {program.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm sm:text-base font-semibold ${
                      isScience ? 'text-[#D6B46A]' : 'text-[#244B91]'
                    }`}
                  >
                    {program.subtitle}
                  </p>

                  <p
                    className={`mt-4 text-sm sm:text-base leading-relaxed ${
                      isScience ? 'text-white/80' : 'text-[#202633]/80'
                    }`}
                  >
                    {program.description}
                  </p>

                  {/* Exam / Track Chips */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {program.exams.map((exam) => (
                      <span
                        key={exam}
                        className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                          isScience
                            ? 'bg-white/10 text-white border border-white/15'
                            : 'bg-[#FAF9F6] text-[#101B35] border border-[#101B35]/12'
                        }`}
                      >
                        {exam}
                      </span>
                    ))}
                    {program.mediums.map((med) => (
                      <span
                        key={med}
                        className={`rounded-lg px-3 py-1 text-xs font-medium ${
                          isScience
                            ? 'bg-[#244B91]/40 text-white/90 border border-white/10'
                            : 'bg-[#244B91]/8 text-[#244B91] border border-[#244B91]/15'
                        }`}
                      >
                        {med}
                      </span>
                    ))}
                  </div>

                  {/* Core Features */}
                  <ul className="mt-6 space-y-2.5">
                    {program.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isScience ? 'text-[#D6B46A]' : 'text-[#244B91]'
                          }`}
                        />
                        <span className={isScience ? 'text-white/85' : 'text-[#202633]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Program Curriculum Detail */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`mt-5 rounded-2xl p-4 text-xs sm:text-sm space-y-2 ${
                            isScience
                              ? 'bg-white/8 border border-white/15 text-white/85'
                              : 'bg-[#FAF9F6] border border-[#101B35]/10 text-[#202633]/85'
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4 text-[#D6B46A]" />
                            <span>
                              {isScience
                                ? 'Included Standards: Std. 11th Science & Std. 12th Science'
                                : 'Included Standards: Std. 6th, 7th, 8th, 9th & 10th'}
                            </span>
                          </div>
                          <p>
                            {isScience
                              ? 'Synchronized Board + Entrance curriculum covering Chemistry & Science stream fundamentals, regular Sunday OMR tests (8 AM – 12 PM), 15-year question banks, and 1-on-1 doubt sessions with Parikh Sir, Parth Sir, and Darshan Sir.'
                              : 'Step-by-step school syllabus mastery in Mathematics and Science (GSEB & CBSE), neat board answer-writing practice for Std. 9th & 10th, and direct WhatsApp test updates for parents.'}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Card Footer CTAs */}
                <div className="relative z-10 mt-8 pt-6 border-t border-current/10 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProgramDemo(program.id)}
                    className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isScience
                        ? 'bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] shadow-lg hover:brightness-105'
                        : 'bg-[#101B35] text-white hover:bg-[#244B91] shadow-md'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Book Free Demo</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleDetails(program.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold border transition-colors cursor-pointer ${
                      isScience
                        ? 'border-white/25 bg-white/5 text-white hover:bg-white/12'
                        : 'border-[#101B35]/20 bg-[#FAF9F6] text-[#101B35] hover:border-[#244B91]'
                    }`}
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Learn More'}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
