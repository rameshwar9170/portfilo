import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Send, Mail, Award, FolderGit2, Cpu } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolio';

function useTypingEffect(words, typingSpeed = 75, deletingSpeed = 45, pauseMs = 1800) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || words.length <= 1) {
      setText(words[0] || '');
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timer;

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(
        () => {
          setText((prev) =>
            isDeleting ? currentWord.slice(0, prev.length - 1) : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

const STAT_ICONS = [Award, FolderGit2, Cpu];

export default function Hero() {
  const typedRole = useTypingEffect(personalInfo.rolesTyping);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-[#FAFAFA] py-10 dark:border-white/10 dark:bg-[#07090E] sm:py-16 lg:py-20"
    >
      {/* Subtle warm ambient orange glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[360px] w-[520px] rounded-full bg-[#F97316]/10 blur-[130px] dark:bg-[#F97316]/15"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center lg:col-span-5 lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200">
              <span aria-hidden="true">👋</span>
              <span>Hi, I&apos;m</span>
            </div>

            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-zinc-900 dark:text-white sm:text-5xl lg:text-[60px] xl:text-[66px]">
              <span className="block">Rameshwar</span>
              <span className="block text-[#F97316]">Chate</span>
            </h1>

            <div className="mt-3 flex min-h-[1.75rem] items-center justify-center text-sm font-semibold text-zinc-700 dark:text-zinc-200 sm:text-base lg:justify-start">
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-[#F97316]"
              />
            </div>

            <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 lg:mx-0">
              {personalInfo.tagline}
            </p>

            {/* Pill CTA Buttons */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F97316] to-[#ea580c] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#F97316]/25 transition-all hover:brightness-110"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                View My Projects
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-[#F97316]/60 hover:text-[#F97316] dark:border-white/20 dark:bg-white/[0.02] dark:text-white dark:hover:border-[#F97316]/60"
              >
                <Send className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {/* Clean Social Icons Row */}
            <div className="mt-7 flex items-center justify-center gap-4 text-zinc-500 dark:text-zinc-400 lg:justify-start">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="transition-colors hover:text-[#F97316]"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="transition-colors hover:text-[#F97316]"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="transition-colors hover:text-[#F97316]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Right Visual: Tilted Orange Geometric Frame + Portrait + Motto + 3-Stat Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="order-first relative flex flex-col items-center lg:order-last lg:col-span-7"
          >
            {/* Top-right 4x4 orange dot grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-0 hidden grid-cols-4 gap-1.5 opacity-60 md:grid"
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className="h-1 w-1 rounded-full bg-[#F97316]" />
              ))}
            </div>

            <div className="relative flex w-full flex-col items-center justify-center gap-6 md:flex-row md:items-end md:justify-center xl:justify-between">
              {/* Portrait with tilted orange geometric backdrop */}
              <div className="relative flex shrink-0 items-center justify-center">
                {/* Tilted orange glowing square frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-72 w-64 -rotate-6 overflow-hidden rounded-2xl border border-[#F97316]/45 bg-gradient-to-br from-[#F97316]/85 via-[#ea580c]/35 to-[#07090E] shadow-2xl shadow-[#F97316]/25 sm:h-[340px] sm:w-[320px] xl:h-[390px] xl:w-[360px]"
                >
                  <div className="absolute -left-8 top-6 h-12 w-72 -rotate-45 bg-black/40" />
                  <div className="absolute -right-8 bottom-8 h-10 w-72 -rotate-45 bg-black/35" />
                </div>

                {/* Edge-blended portrait */}
                <div className="relative z-10 w-64 overflow-hidden rounded-2xl [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)] sm:w-80 xl:w-[360px]">
                  <img
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.name} - ${personalInfo.role}`}
                    width="420"
                    height="460"
                    loading="eager"
                    className="aspect-[4/4.4] w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Right Column: Tilted Handwritten Motto + Bottom-Right 3-Stat Card */}
              <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-6 md:w-auto md:max-w-none md:items-end md:pb-2">
                <div className="hidden -rotate-6 text-center font-heading text-base font-bold italic leading-snug text-[#fb923c] md:block md:pr-2 xl:text-lg">
                  <p>Turning</p>
                  <p>Ideas into</p>
                  <p>Digital Solutions</p>
                  <svg
                    viewBox="0 0 140 14"
                    fill="none"
                    aria-hidden="true"
                    className="mt-1 w-28 text-[#F97316] xl:w-32"
                  >
                    <path
                      d="M2 10C42 3 98 2 138 7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* 3-Column Mini Stats Box */}
                <div className="grid w-full grid-cols-3 divide-x divide-zinc-200/80 rounded-2xl border border-zinc-200/90 bg-white/95 px-1.5 py-3 shadow-xl backdrop-blur-md dark:divide-white/10 dark:border-white/15 dark:bg-[#0E1219]/95 sm:w-auto sm:px-3">
                  {personalInfo.stats.map((stat, idx) => {
                    const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                    return (
                      <div key={stat.label} className="flex flex-col items-center px-2 text-center sm:px-3">
                        <Icon className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                        <p className="mt-1.5 font-heading text-sm font-extrabold text-zinc-900 dark:text-white sm:text-base xl:text-lg">
                          {stat.value}
                        </p>
                        <p className="text-[10px] leading-tight text-zinc-500 dark:text-zinc-400">
                          {stat.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
