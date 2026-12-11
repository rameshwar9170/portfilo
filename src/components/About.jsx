import { motion } from 'framer-motion';
import { Layers, Smartphone, Server, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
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
    <section id="about" className="bg-zinc-50/60 py-20 dark:bg-zinc-900/30 sm:py-24">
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
            className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {personalInfo.aboutSummary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-5 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-accent-600 dark:text-accent-400" aria-hidden="true" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Available for Full Stack roles &amp; freelance
              </span>
            </div>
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
                <div
                  key={stat.label}
                  className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-colors hover:border-accent-500/40 dark:border-zinc-800 dark:bg-zinc-900/70 sm:block sm:text-center"
                >
                  <p className="text-2xl font-extrabold tracking-tight text-accent-600 dark:text-accent-400 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400 sm:mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Engineering Pillars */}
            <div className="flex-1 space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-950/60 dark:text-accent-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
