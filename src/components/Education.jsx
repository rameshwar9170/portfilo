import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-12 dark:border-white/10 dark:bg-[#07090E] sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic &amp; Technical Foundation"
          className="mb-6 sm:mb-8"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-medium text-[#ea580c] dark:text-[#F97316]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    {edu.period}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                  {edu.details}
                </p>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
