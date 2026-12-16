import { motion } from 'framer-motion';
import { Phone, MessageCircle, Clock, CheckCircle2, Quote } from 'lucide-react';
import {
  FACULTY_MEMBERS,
  PARIKH_CONTACT,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/instituteData';

interface AcademicLegacyProps {
  onBookDemo: () => void;
}

export function AcademicLegacy({ onBookDemo }: AcademicLegacyProps) {
  const founder = FACULTY_MEMBERS[0];
  const team = FACULTY_MEMBERS.slice(1);

  return (
    <section id="legacy" className="relative py-20 sm:py-28 bg-[#FAF9F6] text-[#202633] scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#244B91] mb-3">
            Academic Legacy • Since 2000
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101B35] leading-[1.14]">
            A Quarter-Century of Mentorship Built on Clarity &amp; Trust.
          </h2>
        </motion.div>

        {/* Split-Screen Editorial Portrait + Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 h-24 w-24 border-t-2 border-l-2 border-[#D6B46A] rounded-tl-3xl pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b-2 border-r-2 border-[#244B91]/40 rounded-br-3xl pointer-events-none" />

              <div className="relative overflow-hidden rounded-3xl bg-[#101B35] shadow-[0_24px_60px_rgba(16,27,53,0.14)]">
                <img
                  src={founder.photo}
                  alt="Parikh Sir - Founder & Senior Teacher"
                  className="w-full aspect-[4/4.2] object-cover object-top"
                  loading="lazy"
                />
                <div className="bg-[#101B35] text-white px-6 py-4 flex items-center justify-between border-t border-white/10">
                  <div>
                    <div className="font-serif-display text-lg font-semibold">
                      {founder.name} ({founder.credentials})
                    </div>
                    <div className="text-xs text-[#D6B46A] font-medium">
                      Founder &amp; Senior Teacher • {founder.since}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-serif-display text-xl font-bold text-[#D6B46A]">
                      {PARIKH_CONTACT.yearsExperience}+
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-white/70">Years</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <blockquote className="relative rounded-2xl bg-white p-6 sm:p-7 border border-[#101B35]/10 shadow-[0_10px_30px_rgba(16,27,53,0.05)]">
              <Quote className="w-7 h-7 text-[#D6B46A] mb-2" />
              <p className="font-serif-display italic text-xl sm:text-2xl text-[#101B35] leading-snug">
                “{founder.quote}”
              </p>
              <footer className="mt-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#244B91]">
                — Parikh Sir • Teaching Philosophy Since 2000
              </footer>
            </blockquote>

            <p className="text-base sm:text-lg leading-relaxed text-[#202633]/85">
              {founder.bio}
            </p>

            {/* Academic Specializations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {founder.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 border border-[#101B35]/8 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#244B91] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#101B35]">{item}</span>
                </div>
              ))}
            </div>

            {/* Schedule Strip */}
            <div className="rounded-2xl bg-[#101B35]/[0.03] border border-[#101B35]/10 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#101B35] mb-3">
                <Clock className="w-4 h-4 text-[#244B91]" />
                <span>Verified Class &amp; Weekly Test Schedule</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="rounded-lg bg-white px-3.5 py-2.5 border border-[#101B35]/8">
                  <div className="text-[#202633]/65 font-medium">Mon, Wed, Fri</div>
                  <div className="font-bold text-[#101B35] mt-0.5">2:00 PM – 9:00 PM</div>
                </div>
                <div className="rounded-lg bg-white px-3.5 py-2.5 border border-[#101B35]/8">
                  <div className="text-[#202633]/65 font-medium">Tue, Thu, Sat</div>
                  <div className="font-bold text-[#101B35] mt-0.5">5:00 PM – 9:00 PM</div>
                </div>
                <div className="rounded-lg bg-white px-3.5 py-2.5 border border-[#D6B46A]/45">
                  <div className="text-[#244B91] font-semibold">Sunday Tests</div>
                  <div className="font-bold text-[#101B35] mt-0.5">8:00 AM – 12:00 PM</div>
                </div>
              </div>
            </div>

            {/* Direct Contact Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBookDemo}
                className="px-6 py-3.5 rounded-xl bg-[#101B35] text-white text-sm font-semibold hover:bg-[#244B91] transition-colors shadow-md cursor-pointer"
              >
                Book 2 Free Demo Classes
              </button>
              <a
                href={PARIKH_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#101B35]/15 text-[#101B35] text-sm font-semibold hover:border-[#244B91] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#244B91]" />
                <span>Call: {PARIKH_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Parikh Sir</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Dedicated Faculty Mentors Supporting Parikh Sir */}
        <div className="mt-20 pt-14 border-t border-[#101B35]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#244B91]">
                Experienced Faculty Team
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#101B35] mt-1">
                Mentors Guiding Science &amp; Foundation Batches
              </h3>
            </div>
            <p className="text-sm text-[#202633]/75 max-w-md">
              Working alongside Parikh Sir to ensure daily DPP discipline, competitive rigor, and
              dedicated 1-on-1 doubt resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {team.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="group rounded-3xl bg-white border border-[#101B35]/10 p-6 sm:p-7 shadow-[0_12px_35px_rgba(16,27,53,0.06)] hover:shadow-[0_20px_50px_rgba(16,27,53,0.1)] transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
              >
                <div className="relative h-32 w-32 shrink-0 rounded-2xl overflow-hidden bg-[#FAF9F6] border border-[#101B35]/10">
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                    <h4 className="font-serif-display text-2xl font-semibold text-[#101B35]">
                      {member.name}
                    </h4>
                    <span className="rounded-full bg-[#244B91]/10 border border-[#244B91]/20 px-3 py-1 text-xs font-semibold text-[#244B91]">
                      {member.experienceBadge}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#244B91] mt-1">{member.role}</p>
                  <p className="text-xs italic text-[#202633]/70 mt-1.5">“{member.quote}”</p>
                  <p className="text-sm text-[#202633]/80 leading-relaxed mt-3">{member.bio}</p>

                  <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                    <a
                      href={`tel:${member.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FAF9F6] border border-[#101B35]/15 text-xs font-semibold text-[#101B35] hover:border-[#244B91] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#244B91]" />
                      <span>{member.phoneDisplay}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        member.whatsappRaw,
                        `Hello ${member.name}, I would like to inquire about Science & Foundation classes at Royal Institute.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#15803D]/10 border border-[#15803D]/25 text-xs font-semibold text-[#15803D] hover:bg-[#15803D] hover:text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
