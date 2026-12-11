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
      className="relative overflow-hidden border-b border-zinc-200/70 bg-white py-12 dark:border-zinc-800/70 dark:bg-zinc-950 sm:py-16 lg:py-24"
    >
      {/* Subtle dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,#000_40%,transparent_100%)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)]"
      />
      {/* Subtle background accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl dark:bg-accent-500/15 sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Profile Photo (first on mobile/tablet for immediate personal connection, right on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="order-first flex justify-center lg:order-last lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-52 sm:w-64 md:w-72 lg:w-[350px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-accent-600/20 via-accent-400/10 to-transparent blur-xl dark:from-accent-500/25"
              />
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-zinc-100 p-1.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} - ${personalInfo.role}`}
                  width="400"
                  height="400"
                  loading="eager"
                  className="aspect-square w-full rounded-2xl object-cover object-top"
                />
              </div>
              {/* Floating experience badge - positioned safely inside on small mobile */}
              <div className="absolute bottom-2 left-2 rounded-xl border border-zinc-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/95 sm:-bottom-3 sm:-left-3 sm:rounded-2xl sm:px-4 sm:py-2.5">
                <p className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 sm:text-xs">
                  Experience
                </p>
                <p className="text-xs font-bold text-zinc-900 dark:text-zinc-50 sm:text-sm">
                  1.6+ Yrs <span className="text-accent-600 dark:text-accent-400">Full Stack</span>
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
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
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

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:mt-6 lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="text-accent-600 dark:text-accent-400">{personalInfo.name}</span>
            </h1>

            <div className="mt-3 flex min-h-[2rem] items-center justify-center text-lg font-semibold text-zinc-700 dark:text-zinc-300 sm:mt-4 sm:min-h-[2.25rem] sm:text-2xl lg:justify-start">
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-accent-600 dark:bg-accent-400 sm:h-6"
              />
            </div>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:mt-5 sm:text-base lg:mx-0 lg:text-lg">
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-700 focus-visible:ring-2 focus-visible:ring-accent-500 dark:bg-accent-500 dark:hover:bg-accent-600"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Rameshwar_Chate_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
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
              <div className="h-px w-8 bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-accent-500/40 hover:text-accent-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-accent-400"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-accent-500/40 hover:text-accent-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-accent-400"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-accent-500/40 hover:text-accent-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-accent-400"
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
          className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-200/70 pt-6 dark:border-zinc-800/70 sm:mt-12 md:flex-row"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Core Stack
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-zinc-200 bg-zinc-50/80 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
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
