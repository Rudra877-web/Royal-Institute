import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone, MessageCircle, Clock } from 'lucide-react';
import { BRANCH_LOCATIONS, buildWhatsAppUrl } from '../data/instituteData';

export function BranchLocations() {
  return (
    <section id="branches" className="relative py-20 sm:py-28 bg-[#FAF9F6] text-[#202633] scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] mb-3">
            Ahmedabad Campuses
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35]">
            Two Convenient Centers in Chandkheda &amp; Motera
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#202633]/80">
            Modern, air-conditioned classrooms designed for focused small-batch learning and
            direct access to Parikh Sir’s teaching team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {BRANCH_LOCATIONS.map((branch, idx) => (
            <motion.article
              key={branch.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="rounded-3xl bg-white border border-[#101B35]/10 p-7 sm:p-9 shadow-[0_18px_50px_rgba(16,27,53,0.07)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="rounded-full bg-[#244B91]/10 border border-[#244B91]/20 px-3.5 py-1 text-xs font-bold text-[#244B91]">
                    {branch.tag}
                  </span>
                  <div className="h-10 w-10 rounded-xl bg-[#101B35] text-[#D6B46A] flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#101B35]">
                  {branch.name}
                </h3>
                <p className="text-sm font-semibold text-[#244B91] mt-1">{branch.area}</p>

                <div className="mt-5 space-y-2.5">
                  {branch.addressLines.map((line) => (
                    <p
                      key={line}
                      className="text-sm sm:text-base text-[#202633]/85 leading-relaxed bg-[#FAF9F6] rounded-xl px-4 py-3 border border-[#101B35]/8"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-[#202633]/75">
                  <Clock className="w-4 h-4 text-[#244B91] shrink-0" />
                  <span>{branch.timings}</span>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#101B35]/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#101B35] text-white px-4 py-3 text-xs sm:text-sm font-semibold hover:bg-[#244B91] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#D6B46A]" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={`tel:${branch.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] border border-[#101B35]/15 text-[#101B35] px-4 py-3 text-xs sm:text-sm font-semibold hover:border-[#244B91] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#244B91]" />
                  <span>{branch.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(branch.whatsappRaw, branch.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] text-white px-4 py-3 text-xs sm:text-sm font-semibold hover:bg-[#166534] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
