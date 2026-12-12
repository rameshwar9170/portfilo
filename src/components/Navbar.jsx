import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Menu, X, Command, Download, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ theme, toggleTheme, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (window.scrollY < 160) setActiveSection('hero');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-zinc-200/90 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#07090E]/90'
          : 'border-zinc-200/60 bg-white/75 backdrop-blur-md dark:border-white/[0.06] dark:bg-[#07090E]/75'
      }`}
    >
      {/* Slim scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#F97316]"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#F97316] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a href="#hero" className="group flex items-center gap-2.5 text-zinc-900 dark:text-white">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F97316] font-heading text-sm font-extrabold text-white shadow-sm shadow-[#F97316]/25 transition-transform duration-200 group-hover:scale-105">
            {personalInfo.initials}
          </span>
          <div className="leading-tight">
            <span className="block truncate font-heading text-sm font-bold tracking-tight sm:text-base">
              Rameshwar <span className="text-[#F97316]">Chate</span>
            </span>
            <span className="hidden text-[11px] font-medium text-zinc-500 dark:text-zinc-400 sm:block">
              Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors xl:px-3 ${
                  isActive
                    ? 'text-[#F97316]'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-2.5 -bottom-1 h-0.5 rounded-full bg-[#F97316]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={personalInfo.resumeUrl}
            download="Rameshwar_Chate_Resume.pdf"
            title="Download Resume (PDF)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-[#F97316]/50"
          >
            <Download className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-lg bg-[#ea580c] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-[#F97316]/20 transition-all duration-200 hover:bg-[#c2410c] active:scale-[0.98] dark:bg-[#F97316] dark:hover:bg-[#ea580c]"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50/80 px-2 text-xs font-medium text-zinc-600 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
          >
            <Command className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-zinc-200 bg-white px-4 dark:border-white/10 dark:bg-[#07090E] lg:hidden"
          >
            <div className="flex flex-col space-y-1 py-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F97316]/10 text-[#F97316]'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-2 pt-2">
                <a
                  href={personalInfo.resumeUrl}
                  download="Rameshwar_Chate_Resume.pdf"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-zinc-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                >
                  <Download className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 py-2.5 text-xs font-semibold text-white"
                >
                  Hire Me
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
