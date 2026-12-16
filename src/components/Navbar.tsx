import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { PARIKH_CONTACT } from '../data/instituteData';
import { ThemeToggle } from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';
import { EASE_EDITORIAL } from '../motion/variants';

interface NavbarProps {
  onBookDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Parikh Sir', href: '#legacy', id: 'legacy' },
  { label: 'Courses', href: '#programs', id: 'programs' },
  { label: 'Results', href: '#results', id: 'results' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ onBookDemo }: NavbarProps) {
  const { isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);

      if (currentY > 180 && currentY - lastScrollY > 10 && !mobileOpen) {
        setNavHidden(true);
      } else if (lastScrollY - currentY > 6 || currentY <= 120) {
        setNavHidden(false);
      }
      lastScrollY = currentY;

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: link.id, top: Math.abs(rect.top - 120) };
      });

      const closest = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev));
      if (closest.top < 800) {
        setActiveId(closest.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isOverNavyHero = !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navHidden ? '-translate-y-[115%] opacity-0' : 'translate-y-0 opacity-100'
        } ${scrolled ? 'py-2.5 px-3 sm:px-6' : 'py-3.5 px-3 sm:px-8'}`}
      >
        <div
          className={`theme-surface mx-auto max-w-7xl flex items-center justify-between rounded-2xl px-3.5 sm:px-6 py-2.5 ${
            isOverNavyHero
              ? 'bg-[#101B35]/55 backdrop-blur-md border border-white/15 text-[#FAF9F6]'
              : isDark
                ? 'bg-[#0D1730]/90 backdrop-blur-xl shadow-[0_14px_42px_rgba(0,0,0,0.45)] border border-white/12 text-[#FAF9F6]'
                : 'bg-[#FAF9F6]/94 backdrop-blur-xl shadow-[0_12px_40px_rgba(16,27,53,0.1)] border border-[#101B35]/10 text-[#101B35]'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none min-w-0"
            aria-label="Royal Academic Home"
          >
            <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#D6B46A]/45 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/assets/LOGO/logo_transparent.png"
                alt="Royal Academic Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col min-w-0 overflow-hidden">
              <span
                className={`font-serif-display text-sm sm:text-[17px] font-bold tracking-wide leading-tight truncate ${
                  isOverNavyHero || isDark ? 'text-[#FAF9F6]' : 'text-[#101B35]'
                }`}
              >
                ROYAL ACADEMIC
              </span>
              <span
                className={`text-[9.5px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] font-semibold truncate ${
                  isOverNavyHero || isDark ? 'text-[#D6B46A]' : 'text-[#244B91]'
                }`}
              >
                Parikh Sir • Since 2000
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`group/nav relative px-3.5 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                    isOverNavyHero || isDark
                      ? isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'text-[#101B35]'
                        : 'text-[#202633]/75 hover:text-[#101B35]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-xl -z-10 border border-[#D6B46A]/45 ${
                        isOverNavyHero || isDark ? 'bg-white/12' : 'bg-[#101B35]/[0.07]'
                      }`}
                    />
                  )}
                  <span className="relative">
                    {link.label}
                    {!isActive && (
                      <span className="pointer-events-none absolute -bottom-1 left-0 right-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37] to-[#F5D77A] transition-transform duration-300 group-hover/nav:scale-x-100" />
                    )}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Phone + Book Demo + Single Responsive Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <ThemeToggle compact forceDarkSurface={isOverNavyHero} />

            <a
              href={PARIKH_CONTACT.phoneHref}
              className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                isOverNavyHero || isDark
                  ? 'text-white/90 hover:bg-white/10'
                  : 'text-[#101B35] hover:bg-[#101B35]/5'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B46A]" />
              <span>{PARIKH_CONTACT.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onBookDemo}
              className="hidden sm:inline-flex group items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] text-xs sm:text-sm font-semibold whitespace-nowrap shadow-[0_6px_22px_rgba(214,180,106,0.34)] hover:shadow-[0_10px_28px_rgba(214,180,106,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12" />
              <span>Book Free Demo</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2 rounded-xl transition-colors cursor-pointer ${
                isOverNavyHero || isDark
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#101B35] hover:bg-[#101B35]/8'
              }`}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#091124]/65 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-[85%] max-w-sm bg-[#FAF9F6] dark:bg-[#0B142B] text-[#101B35] dark:text-white border-l border-[#101B35]/10 dark:border-white/10 p-6 flex flex-col justify-between shadow-2xl"
              aria-label="Mobile Navigation Drawer"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#101B35]/10 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white p-1 ring-1 ring-[#D6B46A]/45">
                      <img
                        src="/assets/LOGO/logo_transparent.png"
                        alt="Royal Academic"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="font-serif-display font-bold text-base tracking-wide">ROYAL ACADEMIC</div>
                      <div className="text-[11px] text-[#244B91] dark:text-[#D6B46A] tracking-wider uppercase font-semibold">
                        Parikh Sir • Since 2000
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-xl bg-[#101B35]/6 dark:bg-white/10 hover:bg-[#101B35]/12 dark:hover:bg-white/20 transition-colors cursor-pointer"
                    aria-label="Close Navigation Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-[#101B35]/10 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#202633]/75 dark:text-white/75">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>

                <nav className="mt-5 flex flex-col gap-1.5">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + idx * 0.04, ease: EASE_EDITORIAL }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`px-4 py-3.5 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                        activeId === link.id
                          ? 'bg-[#101B35] text-white dark:bg-white/12 dark:text-[#D6B46A] border border-[#D6B46A]/35'
                          : 'text-[#202633] dark:text-white/85 hover:bg-[#101B35]/6 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs opacity-45">0{idx + 1}</span>
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#101B35]/10 dark:border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookDemo();
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#D6B46A] to-[#C29B48] text-[#101B35] font-bold text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book 2 Free Demo Classes</span>
                </button>
                <a
                  href={PARIKH_CONTACT.phoneHref}
                  className="w-full py-3 px-4 rounded-xl border border-[#101B35]/15 dark:border-white/15 bg-white dark:bg-white/5 text-[#101B35] dark:text-white text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#244B91] dark:text-[#D6B46A]" />
                  <span>Call Parikh Sir: {PARIKH_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
