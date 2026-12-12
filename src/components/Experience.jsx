import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { experiences } from '../data/portfolio';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-20 dark:border-white/10 dark:bg-[#08080A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Building production software across web and mobile platforms."
        />

        <div className="relative space-y-8 pl-6 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-zinc-200 dark:before:bg-white/10 sm:pl-8">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[25px] top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAFAFA] dark:border-[#08080A] sm:-left-[33px] ${
                  exp.current
                    ? 'bg-[#6C63FF] ring-4 ring-[#6C63FF]/20'
                    : 'bg-zinc-400 dark:bg-zinc-600'
                }`}
              />

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-[#F4F4F5] sm:text-xl">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="rounded-lg border border-[#6C63FF]/30 bg-[#6C63FF]/10 px-2.5 py-0.5 text-xs font-semibold text-[#6C63FF]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#6C63FF]">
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
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6C63FF]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
