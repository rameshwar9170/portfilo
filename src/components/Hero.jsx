import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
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

const CORE_STACK = ['React.js', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Firebase'];

export default function Hero() {
  const typedRole = useTypingEffect(personalInfo.rolesTyping);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-[#FAFAFA] py-12 dark:border-white/10 dark:bg-[#08080A] sm:py-16 lg:py-20"
    >
      {/* Subtle ambient gradient glow (replaces dot grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#6C63FF]/10 blur-[120px] dark:bg-[#6C63FF]/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Profile Photo (edge-blended with soft accent glow + refined badge) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="order-first flex justify-center lg:order-last lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-60 sm:w-72 lg:w-[360px]">
              {/* Soft #6C63FF accent glow behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6C63FF]/25 blur-[80px] dark:bg-[#6C63FF]/30"
              />

              {/* Edge-blended portrait */}
              <div className="relative overflow-hidden [mask-image:radial-gradient(ellipse_78%_80%_at_50%_44%,#000_55%,transparent_100%)]">
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} - ${personalInfo.role}`}
                  width="420"
                  height="450"
                  loading="eager"
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-transparent to-transparent dark:from-[#08080A]"
                />
              </div>

              {/* Refined experience badge */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-zinc-200/90 bg-white/90 px-3.5 py-2 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#0F0F13]/90 sm:left-2 sm:translate-x-0">
                <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Experience
                </p>
                <p className="text-xs font-bold text-zinc-900 dark:text-[#F4F4F5] sm:text-sm">
                  1.6+ Yrs <span className="text-[#6C63FF]">Full Stack</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-lg border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Open to Full Stack roles</span>
              </span>
              <span className="hidden text-zinc-400 dark:text-zinc-600 sm:inline">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {personalInfo.location}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-zinc-900 dark:text-[#F4F4F5] sm:text-5xl lg:text-6xl">
              Hi, I&apos;m <span className="text-[#6C63FF]">{personalInfo.name}</span>
            </h1>

            <div className="mt-2 flex min-h-[2rem] items-center justify-center text-lg font-semibold text-zinc-700 dark:text-zinc-300 sm:min-h-[2.25rem] sm:text-2xl lg:justify-start">
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-[#6C63FF] sm:h-6"
              />
            </div>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base lg:mx-0 lg:text-lg">
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6C63FF] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#5a50f5]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Rameshwar_Chate_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F4F4F5] dark:hover:border-[#6C63FF]/50"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center justify-center gap-3 lg:justify-start">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Connect
              </span>
              <div className="h-px w-8 bg-zinc-200 dark:bg-white/10" aria-hidden="true" />
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-width Core Stack Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-200/80 pt-6 dark:border-white/10 sm:mt-12 md:flex-row"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Core Stack
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-[#6C63FF]/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
