import { motion } from 'framer-motion';
import { Layers, Smartphone, Server, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { personalInfo } from '../data/portfolio';

const PILLARS = [
  {
    icon: Layers,
    title: 'Full Stack Web',
    desc: 'Responsive SPAs and admin dashboards with React.js & Tailwind CSS.',
  },
  {
    icon: Smartphone,
    title: 'Cross-Platform Mobile',
    desc: 'Smooth Android & iOS apps built with React Native.',
  },
  {
    icon: Server,
    title: 'Scalable APIs',
    desc: 'Secure REST services with Node.js, Express, MongoDB & MySQL.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-20 dark:border-white/10 dark:bg-[#08080A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning ideas into reliable, production-ready products."
        />

        {/* Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between">
                <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {personalInfo.aboutSummary.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-5 text-xs font-medium text-zinc-500 dark:border-white/10 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 text-[#6C63FF]" aria-hidden="true" />
                    {personalInfo.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    Available for Full Stack roles &amp; freelance
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Bento Column: Stats + Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {/* 3-stat mini bento */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {personalInfo.stats.map((stat) => (
                <SpotlightCard key={stat.label} className="p-4 sm:text-center">
                  <div className="flex items-center justify-between sm:block">
                    <p className="font-heading text-2xl font-extrabold tracking-tight text-[#6C63FF] sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 sm:mt-1">
                      {stat.label}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* Engineering Pillars */}
            <SpotlightCard className="flex-1 p-5">
              <div className="space-y-3">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#6C63FF]/20 bg-[#6C63FF]/10 text-[#6C63FF]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-[#F4F4F5]">
                          {pillar.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
