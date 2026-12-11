import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experiences } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="bg-zinc-50/60 py-20 dark:bg-zinc-900/30 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Building production software across web and mobile platforms."
        />

        <div className="relative space-y-8 pl-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800 sm:pl-8">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-7"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white dark:border-zinc-950 sm:-left-[33px] ${
                  exp.current
                    ? 'bg-accent-600 ring-4 ring-accent-500/20 dark:bg-accent-400'
                    : 'bg-zinc-400 dark:bg-zinc-600'
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 sm:text-xl">
                      {exp.role}
                    </h3>
                    {exp.current && (
                      <span className="rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-semibold text-accent-700 dark:bg-accent-950/70 dark:text-accent-300">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-accent-600 dark:text-accent-400">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
