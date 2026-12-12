import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, FolderGit2, Cpu } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { personalInfo, education, experiences } from '../data/portfolio';

const STAT_ICONS = [Award, FolderGit2, Cpu];

export default function About() {
  const latestEdu = education[0];
  const currentExp = experiences[0];

  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-16 dark:border-white/10 dark:bg-[#07090E] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3-Column Reference Layout: Photo | About Narrative + Stats | Education & Current Role */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Portrait Card (desktop only so mobile doesn't repeat Hero portrait back-to-back) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="hidden lg:col-span-3 lg:block"
          >
            <SpotlightCard className="h-full overflow-hidden p-2">
              <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl">
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} working`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E]/70 via-transparent to-transparent"
                />
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Center: About Me + Inline Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F97316]">
                <span className="h-[2px] w-4 rounded-full bg-[#F97316]" aria-hidden="true" />
                About Me
              </span>

              <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-[-0.03em] text-zinc-900 dark:text-white sm:text-3xl">
                I&apos;m a passionate developer who loves building digital products.
              </h2>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                {personalInfo.aboutSummary.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Inline Stats Row (compact 3-col on mobile & desktop) */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-zinc-200/80 pt-6 dark:border-white/10 sm:gap-4">
              {personalInfo.stats.map((stat, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center rounded-xl border border-zinc-200/80 bg-white p-3 text-center dark:border-white/10 dark:bg-[#0E1219] sm:flex-row sm:items-center sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0 sm:text-left dark:sm:bg-transparent"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316] sm:h-10 sm:w-10 sm:rounded-xl">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="mt-1.5 sm:mt-0">
                      <p className="font-heading text-lg font-extrabold text-zinc-900 dark:text-white sm:text-xl">
                        {stat.value}
                      </p>
                      <p className="text-[11px] leading-tight text-zinc-500 dark:text-zinc-400 sm:text-xs">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Stacked Education & Current Role Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-col justify-between gap-4 lg:col-span-3"
          >
            {latestEdu && (
              <SpotlightCard className="flex-1 p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Education</p>
                    <h3 className="mt-0.5 text-sm font-bold text-zinc-900 dark:text-white">
                      {latestEdu.degree}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {latestEdu.institution} ({latestEdu.period})
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            )}

            {currentExp && (
              <SpotlightCard className="flex-1 p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Current Role
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-zinc-900 dark:text-white">
                      {currentExp.role}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {currentExp.company}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#F97316]">
                      {currentExp.period}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
