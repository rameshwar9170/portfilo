import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Briefcase,
  Layers,
  MonitorSmartphone,
  Code2,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { ReactLogo, NextJsLogo, NodeJsLogo } from './TechIcons';
import { AnimatedCounter } from './Motion';
import { personalInfo } from '../data/portfolio';

const CREDIBILITY_STATS = [
  {
    icon: Briefcase,
    value: '1.5+',
    label: 'Years of Experience',
  },
  {
    icon: Layers,
    value: '10+',
    label: 'Projects Delivered',
  },
  {
    icon: MonitorSmartphone,
    value: '3 Platforms',
    label: 'Web, Mobile & Desktop',
  },
];

const FLOATING_STACK = [
  { name: 'React', Icon: ReactLogo },
  { name: 'Next.js', Icon: NextJsLogo },
  { name: 'Node.js', Icon: NodeJsLogo },
  { name: 'React Native', Icon: ReactLogo },
];

const HERO_EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: HERO_EASE },
    },
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-[#FAFAFA] py-8 transition-colors duration-300 dark:border-white/10 dark:bg-[#07090E] sm:py-10 lg:py-12"
    >
      {/* Subtle CSS Grid Pattern with Radial Mask (distinct light & dark treatments) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(24,24,27,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.045)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_78%_68%_at_50%_40%,#000_35%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)]"
      />

      {/* Secondary subtle ambient glow behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-[320px] w-[420px] rounded-full bg-[#F97316]/[0.05] blur-[120px] dark:bg-[#F97316]/[0.07]"
      />

      {/* Soft orange ambient glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-[380px] w-[520px] rounded-full bg-[#F97316]/[0.08] blur-[120px] dark:bg-[#F97316]/[0.13]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Balanced 2-Column Composition (~55% Left / ~45% Right) */}
        <div className="grid items-center gap-8 lg:grid-cols-[1.18fr_0.92fr] lg:gap-6">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left"
          >
            {/* Availability Indicator */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-[#0E1219] dark:text-zinc-200">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>Available for Freelance Projects</span>
              </div>
            </motion.div>

            {/* Professional Introduction */}
            <motion.p
              variants={itemVariants}
              className="mt-3.5 text-sm font-semibold tracking-wide text-zinc-600 dark:text-zinc-300 sm:text-base"
            >
              Hi, I&apos;m <span className="text-zinc-900 dark:text-white">{personalInfo.name}</span>
            </motion.p>

            {/* Main Headline (CSS clamp, balanced wrapping) */}
            <motion.h1
              variants={itemVariants}
              className="mt-2 font-heading text-[clamp(1.9rem,3.5vw,3.05rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-zinc-900 [text-wrap:balance] dark:text-white"
            >
              I Build <span className="text-[#ea580c] dark:text-[#F97316]">Web &amp; Mobile</span> Applications for Businesses.
            </motion.h1>

            {/* Professional Role */}
            <motion.p
              variants={itemVariants}
              className="mt-3 text-xs font-semibold text-zinc-700 dark:text-zinc-200 sm:text-sm"
            >
              Full Stack Developer <span className="mx-1.5 text-[#F97316]">|</span> Web, Mobile &amp; Desktop Applications
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[15px]"
            >
              I help startups and businesses build reliable websites, mobile applications, custom dashboards, and scalable software solutions using modern technologies.
            </motion.p>

            {/* Primary & Secondary CTAs + Socials */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#ea580c] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#F97316]/20 transition-all duration-200 hover:bg-[#c2410c] active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 dark:bg-[#F97316] dark:hover:bg-[#ea580c]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 [@media(hover:hover)]:group-hover:translate-x-full"
                />
                <span className="relative z-10">Let&apos;s Discuss Your Project</span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-all duration-200 hover:border-[#F97316]/60 hover:text-[#ea580c] active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:hover:border-[#F97316]/60 dark:hover:text-[#F97316]"
              >
                Explore My Work
              </a>

              <div className="flex items-center gap-2 pt-1 sm:pl-2 sm:pt-0">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:border-[#F97316]/50 hover:text-[#ea580c] [@media(hover:hover)]:hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-[#F97316]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:border-[#F97316]/50 hover:text-[#ea580c] [@media(hover:hover)]:hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-[#F97316]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:border-[#F97316]/50 hover:text-[#ea580c] [@media(hover:hover)]:hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-[#F97316]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Compact Credibility Statistics Row */}
            <motion.div
              variants={itemVariants}
              className="mt-6 grid grid-cols-1 divide-y divide-zinc-200/80 overflow-hidden rounded-xl border border-zinc-200/80 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#0E1219] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {CREDIBILITY_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="group/stat flex items-center gap-2.5 px-3.5 py-2.5 transition-colors duration-200 [@media(hover:hover)]:hover:bg-zinc-50/80 dark:[@media(hover:hover)]:hover:bg-white/[0.03]"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 [@media(hover:hover)]:group-hover/stat:scale-105">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-heading text-xs font-bold text-zinc-900 dark:text-white sm:text-sm">
                        {stat.value.startsWith('3 ') ? stat.value : <AnimatedCounter value={stat.value} />}
                      </p>
                      <p className="text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Visual (~45%): Concurrent Entrance + Orbital Geometric Frame + Portrait */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20, scale: prefersReducedMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: HERO_EASE }}
            className="relative flex justify-center lg:-translate-y-6 lg:justify-center xl:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]">
              {/* Subtle orbital ring behind portrait */}
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-5 z-0 hidden rounded-full border border-dashed border-[#F97316]/20 sm:block"
              />

              {/* Subtle orange ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316]/15 blur-[85px] dark:bg-[#F97316]/22"
              />

              {/* Minimal 1px geometric offset accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2.5 z-0 hidden h-full w-full rounded-3xl border border-[#F97316]/25 sm:block"
              />

              {/* Main Rounded Portrait Container */}
              <div className="relative z-10 overflow-hidden rounded-3xl border border-zinc-200/90 bg-zinc-100 shadow-sm dark:border-white/10 dark:bg-[#0E1219]">
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} - Full Stack Developer`}
                  width="420"
                  height="450"
                  loading="eager"
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
              </div>

              {/* Refined Floating Role Card (Top-Left, clear of face) */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-20 mt-2.5 flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0E1219]/95 sm:absolute sm:-left-5 sm:top-5 sm:mt-0"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F97316]/10 text-[#F97316]">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Role
                  </p>
                  <p className="text-xs font-bold text-zinc-900 dark:text-white">
                    Full Stack Developer
                  </p>
                </div>
              </motion.div>

              {/* Refined Floating Tech Stack Card (Bottom-Right, real tech icons, clear of face) */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="relative z-20 mt-2 rounded-xl border border-zinc-200/80 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#0E1219]/95 sm:absolute sm:-bottom-4 sm:-right-3 sm:mt-0"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {FLOATING_STACK.map(({ name, Icon }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                    >
                      <Icon className="h-3 w-3 shrink-0" />
                      {name}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
