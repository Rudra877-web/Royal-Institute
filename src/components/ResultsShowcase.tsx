import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ZoomIn, Sparkles } from 'lucide-react';
import { VERIFIED_RESULTS, ResultPoster } from '../data/instituteData';

export interface LightboxSlide {
  src: string;
  caption: string;
  subtitle?: string;
}

interface ResultsShowcaseProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

const YEAR_FILTERS = ['All', '2026', '2025', '2024'] as const;
const CATEGORY_FILTERS = [
  'All',
  'Board & Chemistry',
  'NEET / JEE / GUJCET',
  'Std. 11th Toppers',
] as const;

export function ResultsShowcase({ onOpenLightbox }: ResultsShowcaseProps) {
  const [selectedYear, setSelectedYear] = useState<(typeof YEAR_FILTERS)[number]>('All');
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORY_FILTERS)[number]>('All');

  const filteredResults = useMemo(() => {
    return VERIFIED_RESULTS.filter((item) => {
      const yearOk = selectedYear === 'All' || item.year === selectedYear;
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      return yearOk && catOk;
    });
  }, [selectedYear, selectedCategory]);

  const handleOpenPoster = (poster: ResultPoster) => {
    const slides: LightboxSlide[] = filteredResults.map((r) => ({
      src: r.src,
      caption: r.title,
      subtitle: r.subtitle,
    }));
    const idx = filteredResults.findIndex((r) => r.id === poster.id);
    onOpenLightbox(slides, Math.max(0, idx));
  };

  return (
    <section
      id="results"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FAF9F6] via-[#F3F1EC] to-[#FAF9F6] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] mb-3">
              <Award className="w-4 h-4 text-[#D6B46A]" />
              <span>Verified Board &amp; Entrance Results</span>
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35]">
              Royal Stars — Proven Academic Outcomes
            </h2>
            <p className="mt-3 text-base text-[#202633]/80">
              Authentic Board, NEET, JEE Mains, GUJCET &amp; School Topper result sheets from
              Parikh Sir’s batches. Click any result sheet to inspect full details.
            </p>
          </motion.div>

          {/* Verified Highlight Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-3 rounded-2xl bg-[#101B35] text-white px-5 py-3.5 shadow-lg self-start lg:self-auto"
          >
            <Sparkles className="w-5 h-5 text-[#D6B46A] shrink-0" />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-[#D6B46A]">Verified Highlights: </span>
              <span>99/100 Chem • 621 NEET • 97.76 PR JEE • 97.41 PR GSEB</span>
            </div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#101B35]/10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter results by year">
            {YEAR_FILTERS.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedYear === year
                    ? 'bg-[#101B35] text-white shadow-sm'
                    : 'bg-white text-[#202633]/80 border border-[#101B35]/12 hover:border-[#244B91]'
                }`}
              >
                {year === 'All' ? 'All Years (7)' : `Year ${year}`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter results by category">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#244B91] text-white shadow-sm'
                    : 'bg-white/80 text-[#202633]/75 border border-[#101B35]/10 hover:border-[#244B91]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        {filteredResults.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#101B35]/10 p-12 text-center">
            <p className="text-[#101B35] font-semibold">
              No result sheets match that exact year &amp; category combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedYear('All');
                setSelectedCategory('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#101B35] text-white text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredResults.map((poster) => (
                <motion.article
                  key={poster.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.28 }}
                  onClick={() => handleOpenPoster(poster)}
                  className="group cursor-pointer rounded-3xl bg-white border border-[#101B35]/10 overflow-hidden shadow-[0_14px_40px_rgba(16,27,53,0.07)] hover:shadow-[0_24px_60px_rgba(16,27,53,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Image Header */}
                  <div className="relative aspect-[4/4.6] overflow-hidden bg-[#101B35]/5">
                    <img
                      src={poster.src}
                      alt={poster.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between bg-gradient-to-b from-[#101B35]/70 to-transparent">
                      <span className="rounded-lg bg-[#101B35]/90 text-[#D6B46A] border border-[#D6B46A]/40 px-2.5 py-1 text-xs font-bold">
                        {poster.year}
                      </span>
                      <span className="rounded-lg bg-white/95 text-[#101B35] px-2.5 py-1 text-[11px] font-semibold">
                        {poster.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#101B35]/85 text-white px-3 py-1.5 text-xs font-medium backdrop-blur-md opacity-90 group-hover:bg-[#D6B46A] group-hover:text-[#101B35] transition-colors">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Inspect Sheet</span>
                    </div>
                  </div>

                  {/* Verified Marks Summary */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif-display text-lg font-semibold text-[#101B35] leading-snug">
                        {poster.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#202633]/75">{poster.subtitle}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#101B35]/8 grid grid-cols-2 gap-2">
                      {poster.highlights.map((h) => (
                        <div
                          key={`${poster.id}-${h.name}`}
                          className="rounded-xl bg-[#FAF9F6] px-3 py-2 border border-[#101B35]/8"
                        >
                          <div className="text-[11px] font-semibold text-[#244B91] truncate">
                            {h.exam}
                          </div>
                          <div className="text-xs font-bold text-[#101B35] truncate mt-0.5">
                            {h.name} • <span className="text-[#9E7827]">{h.score}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
