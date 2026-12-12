import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-20 dark:border-white/10 dark:bg-[#08080A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic &amp; Technical Foundation"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#6C63FF]/20 bg-[#6C63FF]/10 text-[#6C63FF]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-[#F4F4F5]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#6C63FF]">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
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
