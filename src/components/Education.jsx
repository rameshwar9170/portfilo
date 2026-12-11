import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="bg-zinc-50/60 py-20 dark:bg-zinc-900/30 sm:py-24">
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
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-950/60 dark:text-accent-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-50">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent-600 dark:text-accent-400">
                {edu.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {edu.details}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
