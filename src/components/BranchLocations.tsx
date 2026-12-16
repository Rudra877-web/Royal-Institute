import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Phone, MessageCircle, Clock, Building2, ArrowUpRight } from 'lucide-react';
import { BRANCH_LOCATIONS, buildWhatsAppUrl } from '../data/instituteData';
import { EASE_EDITORIAL, sectionHeaderVariants } from '../motion/variants';

export function BranchLocations() {
  const [selectedId, setSelectedId] = useState<string>(BRANCH_LOCATIONS[0].id);
  const activeBranch =
    BRANCH_LOCATIONS.find((branch) => branch.id === selectedId) ?? BRANCH_LOCATIONS[0];

  return (
    <section
      id="branches"
      className="theme-surface relative py-20 sm:py-28 bg-[#FAF9F6] dark:bg-[#0D1730] text-[#202633] dark:text-[#E4E7F0] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={sectionHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#9E7827] dark:text-[#D6B46A] mb-3">
              <span className="h-[1px] w-8 bg-[#B99A59]" />
              <span>Ahmedabad Campuses</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35] dark:text-[#FAF9F6] leading-[1.08]">
              Two Centers Across{' '}
              <span className="italic font-normal text-[#9E7827] dark:text-[#D6B46A]">
                Chandkheda &amp; Motera
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#202633]/80 dark:text-white/75 leading-relaxed">
            Air-conditioned classrooms structured for small-batch focus and direct personal
            mentorship with Parikh Sir’s academic team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Campus Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-4" role="tablist" aria-label="Select campus location">
            {BRANCH_LOCATIONS.map((branch, idx) => {
              const isSelected = branch.id === activeBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(branch.id)}
                  className={`relative text-left rounded-2xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer flex-1 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#101B35] dark:bg-[#142347] text-white border-[#D6B46A]/60 shadow-[0_22px_50px_rgba(16,27,53,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
                      : 'bg-white dark:bg-[#121F3D]/75 text-[#202633] dark:text-white/85 border-[#101B35]/10 dark:border-white/10 hover:border-[#B99A59]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                          isSelected ? 'text-[#D6B46A]' : 'text-[#244B91] dark:text-[#D6B46A]'
                        }`}
                      >
                        Campus 0{idx + 1} • {branch.tag}
                      </span>
                      <MapPin
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#D6B46A]' : 'text-[#101B35]/40 dark:text-white/40'
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-serif-display text-2xl font-semibold ${
                        isSelected ? 'text-white' : 'text-[#101B35] dark:text-white'
                      }`}
                    >
                      {branch.name}
                    </h3>
                    <p
                      className={`text-sm font-medium mt-1 ${
                        isSelected ? 'text-[#D6B46A]' : 'text-[#244B91] dark:text-[#5D89DB]'
                      }`}
                    >
                      {branch.area}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t text-xs flex items-center justify-between ${
                      isSelected
                        ? 'border-white/12 text-white/75'
                        : 'border-[#101B35]/8 dark:border-white/10 text-[#202633]/70 dark:text-white/65'
                    }`}
                  >
                    <span>
                      {branch.id === 'chandkheda'
                        ? '2nd & 3rd Floor Classrooms (H.O.)'
                        : 'First Floor (FF-14) Stadium Road'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Campus Architectural Detail Plate */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeBranch.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                className="h-full rounded-2xl bg-white dark:bg-[#121F3D] border border-[#101B35]/12 dark:border-white/12 p-7 sm:p-10 shadow-[0_20px_55px_rgba(16,27,53,0.07)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#101B35]/10 dark:border-white/10">
                    <div className="flex items-center gap-3.5">
                      <div className="h-11 w-11 rounded-xl bg-[#D6B46A]/18 border border-[#D6B46A]/45 text-[#9E7827] dark:text-[#D6B46A] flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#101B35] dark:text-[#FAF9F6]">
                          {activeBranch.name}
                        </div>
                        <div className="text-xs font-medium text-[#244B91] dark:text-[#D6B46A]">
                          {activeBranch.area} • {activeBranch.tag}
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Open for Enquiries</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9E7827] dark:text-[#D6B46A] mb-3">
                      Verified Campus Address
                    </div>
                    <div className="space-y-3">
                      {activeBranch.addressLines.map((line, i) => (
                        <div
                          key={line}
                          className="rounded-xl bg-[#FAF9F6] dark:bg-[#091124]/60 border border-[#101B35]/8 dark:border-white/10 px-4 py-3.5 text-sm sm:text-base text-[#101B35] dark:text-white/90 leading-relaxed flex items-start gap-3"
                        >
                          <span className="font-serif-display text-xs font-bold text-[#B99A59] mt-1">
                            0{i + 1}
                          </span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-xl border border-[#101B35]/10 dark:border-white/10 px-4 py-3 flex items-center gap-2.5 text-[#202633]/80 dark:text-white/80">
                      <Clock className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A] shrink-0" />
                      <span>{activeBranch.timings}</span>
                    </div>
                    <div className="rounded-xl border border-[#101B35]/10 dark:border-white/10 px-4 py-3 flex items-center gap-2.5 text-[#202633]/80 dark:text-white/80">
                      <Building2 className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A] shrink-0" />
                      <span>Air-Conditioned • Small Batch Seating</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#101B35]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={activeBranch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#101B35] dark:bg-gradient-to-r dark:from-[#D6B46A] dark:to-[#C29B48] text-white dark:text-[#101B35] px-4 py-3.5 text-xs sm:text-sm font-bold hover:bg-[#244B91] dark:hover:brightness-105 transition-all"
                  >
                    <Navigation className="w-4 h-4 text-[#D6B46A] dark:text-[#101B35]" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={`tel:${activeBranch.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] dark:bg-white/6 border border-[#101B35]/15 dark:border-white/15 text-[#101B35] dark:text-white px-4 py-3.5 text-xs sm:text-sm font-semibold hover:border-[#244B91] dark:hover:border-[#D6B46A] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A]" />
                    <span>{activeBranch.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(activeBranch.whatsappRaw, activeBranch.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] text-white px-4 py-3.5 text-xs sm:text-sm font-semibold hover:bg-[#166534] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
