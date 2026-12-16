import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Compass, ArrowRight, Check, Sparkles, BookOpen } from 'lucide-react';
import { ACADEMIC_PROGRAMS, Program } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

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
      className="theme-surface relative py-20 sm:py-28 bg-[#FFFFFF] dark:bg-[#0D1730] text-[#202633] dark:text-[#E4E7F0] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#101B35]/12 dark:border-white/12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-[#244B91] dark:text-[#D6B46A] mb-3">
              Academic Programs • Std. 6th to 12th
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-tight">
              Focused Pathways to Academic Mastery
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#202633]/75 dark:text-white/75 max-w-md">
            Separate English &amp; Gujarati Medium batches structured for deep conceptual fluency,
            strong Board scores, and competitive readiness.
          </p>
        </motion.div>

        {/* Full-Width Alternating Editorial Program Spreads (Distinct from Hero & Section 2) */}
        <div className="space-y-10">
          {ACADEMIC_PROGRAMS.map((program: Program, idx: number) => {
            const isScience = program.id === 'science';
            const isExpanded = expandedId === program.id;

            return (
              <motion.article
                key={program.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.72, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                className={`theme-surface group relative overflow-hidden rounded-3xl border transition-all duration-300 ${
                  isScience
                    ? 'bg-[#101B35] dark:bg-[#121F3D] text-white border-[#D6B46A]/40 shadow-[0_28px_70px_rgba(16,27,53,0.2)]'
                    : 'bg-[#F7F4EC] dark:bg-[#091124] text-[#101B35] dark:text-white border-[#101B35]/14 dark:border-white/12 shadow-[0_18px_50px_rgba(16,27,53,0.06)]'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Main Narrative Column */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                      isScience ? '' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
                            isScience
                              ? 'bg-[#D6B46A]/15 text-[#D6B46A] border border-[#D6B46A]/40'
                              : 'bg-[#101B35] dark:bg-[#D6B46A]/15 text-[#D6B46A]'
                          }`}
                        >
                          Program 0{idx + 1} • {program.badge}
                        </span>

                        <div
                          className={`h-11 w-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 ${
                            isScience
                              ? 'bg-white/10 text-[#D6B46A] border border-white/15'
                              : 'bg-[#101B35] dark:bg-white/10 text-[#D6B46A]'
                          }`}
                        >
                          {isScience ? (
                            <FlaskConical className="w-5 h-5" />
                          ) : (
                            <Compass className="w-5 h-5" />
                          )}
                        </div>
                      </div>

                      <h3
                        className={`font-serif-display text-3xl sm:text-4xl font-semibold leading-tight ${
                          isScience ? 'text-white' : 'text-[#101B35] dark:text-white'
                        }`}
                      >
                        {program.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm sm:text-base font-semibold ${
                          isScience ? 'text-[#D6B46A]' : 'text-[#244B91] dark:text-[#D6B46A]'
                        }`}
                      >
                        {program.subtitle}
                      </p>

                      <p
                        className={`mt-4 text-sm sm:text-base leading-relaxed ${
                          isScience ? 'text-white/80' : 'text-[#292A2E]/85 dark:text-white/80'
                        }`}
                      >
                        {program.description}
                      </p>

                      {/* Expandable Details */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                            className="overflow-hidden"
                          >
                            <div
                              className={`mt-5 rounded-2xl p-4 sm:p-5 text-xs sm:text-sm space-y-2 ${
                                isScience
                                  ? 'bg-white/8 border border-white/15 text-white/85'
                                  : 'bg-white dark:bg-[#121F3D] border border-[#101B35]/12 dark:border-white/12 text-[#292A2E]/85 dark:text-white/85'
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

                    <div className="mt-8 pt-6 border-t border-current/12 flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProgramDemo(program.id)}
                        className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-all duration-200 cursor-pointer ${
                          isScience
                            ? 'bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] shadow-lg hover:brightness-105'
                            : 'bg-[#101B35] dark:bg-gradient-to-r dark:from-[#D6B46A] dark:to-[#C29B48] text-white dark:text-[#101B35] hover:bg-[#244B91] shadow-md'
                        }`}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Book Free Demo</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleDetails(program.id)}
                        className={`group/btn inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold border transition-colors cursor-pointer ${
                          isScience
                            ? 'border-white/25 bg-white/5 text-white hover:bg-white/12'
                            : 'border-[#101B35]/20 dark:border-white/20 bg-white dark:bg-white/5 text-[#101B35] dark:text-white hover:border-[#244B91] dark:hover:border-[#D6B46A]'
                        }`}
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Learn More'}</span>
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isExpanded ? 'rotate-90' : 'group-hover/btn:translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Curriculum & Matrix Side Panel */}
                  <div
                    className={`lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between ${
                      isScience
                        ? 'bg-[#0B142B] border-t lg:border-t-0 lg:border-l border-white/10'
                        : 'lg:order-1 bg-white dark:bg-[#121F3D] border-t lg:border-t-0 lg:border-r border-[#101B35]/10 dark:border-white/10'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-[11px] uppercase tracking-[0.2em] font-bold mb-4 ${
                          isScience ? 'text-[#D6B46A]' : 'text-[#244B91] dark:text-[#D6B46A]'
                        }`}
                      >
                        Tracks &amp; Mediums
                      </div>
                      <div className="flex flex-wrap gap-2 mb-7">
                        {program.exams.map((exam) => (
                          <span
                            key={exam}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                              isScience
                                ? 'bg-white/10 text-white border border-white/15'
                                : 'bg-[#F7F4EC] dark:bg-[#091124] text-[#101B35] dark:text-white border border-[#101B35]/12 dark:border-white/12'
                            }`}
                          >
                            {exam}
                          </span>
                        ))}
                        {program.mediums.map((med) => (
                          <span
                            key={med}
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                              isScience
                                ? 'bg-[#244B91]/45 text-white/95 border border-white/10'
                                : 'bg-[#244B91]/10 dark:bg-[#244B91]/40 text-[#244B91] dark:text-white border border-[#244B91]/20 dark:border-white/10'
                            }`}
                          >
                            {med}
                          </span>
                        ))}
                      </div>

                      <div
                        className={`text-[11px] uppercase tracking-[0.2em] font-bold mb-3 ${
                          isScience ? 'text-white/60' : 'text-[#202633]/60 dark:text-white/60'
                        }`}
                      >
                        Program Deliverables
                      </div>
                      <ul className="divide-y divide-current/10">
                        {program.features.map((feat) => (
                          <li key={feat} className="py-3 flex items-start gap-2.5 text-sm">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isScience ? 'text-[#D6B46A]' : 'text-[#244B91] dark:text-[#D6B46A]'
                              }`}
                            />
                            <span
                              className={
                                isScience ? 'text-white/85' : 'text-[#292A2E]/85 dark:text-white/85'
                              }
                            >
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`mt-6 pt-4 border-t border-current/10 text-xs font-medium ${
                        isScience ? 'text-white/65' : 'text-[#292A2E]/65 dark:text-white/65'
                      }`}
                    >
                      {program.standards} • Chandkheda &amp; Motera
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
