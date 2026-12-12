import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Menu, X, Command } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ theme, toggleTheme, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (window.scrollY < 160) setActiveSection('');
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

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#6C63FF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto flex h-14 max-w-6xl items-center justify-between overflow-hidden rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-zinc-200/90 bg-white/80 shadow-lg shadow-zinc-950/[0.04] backdrop-blur-xl dark:border-white/10 dark:bg-[#0F0F13]/80 dark:shadow-black/40'
            : 'border-zinc-200/60 bg-white/60 backdrop-blur-md dark:border-white/[0.07] dark:bg-[#0F0F13]/50'
        }`}
      >
        {/* Slim scroll progress bar */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#6C63FF]"
        />

        <a
          href="#hero"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-zinc-900 dark:text-[#F4F4F5]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6C63FF] text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            {personalInfo.initials}
          </span>
          <span className="truncate font-heading">{personalInfo.name}</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#6C63FF] dark:text-white'
                    : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#6C63FF]"
                  />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="ml-2 hidden items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50/80 px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-[#F4F4F5] lg:inline-flex"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6C63FF]/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
          >
            <Command className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6C63FF]/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#6C63FF]/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 px-4 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0F0F13]/95 md:hidden"
          >
            <div className="flex flex-col space-y-1 py-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#6C63FF]/10 text-[#6C63FF]'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
