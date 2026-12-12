import { motion } from 'framer-motion';
import { Code2, Server, Database, Wrench } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { skillGroups } from '../data/portfolio';

const CATEGORY_ICONS = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  'Tools & Workflow': Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-16 dark:border-white/10 dark:bg-[#07090E] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Intro Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F97316]">
              <span className="h-[2px] w-4 rounded-full bg-[#F97316]" aria-hidden="true" />
              Tech Stack
            </span>
            <h2 className="mt-2.5 font-heading text-2xl font-bold uppercase tracking-[-0.02em] text-zinc-900 dark:text-white sm:text-3xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Technologies &amp; tools I work with to build modern and scalable solutions.
            </p>
          </motion.div>

          {/* Right 4-Column Skill Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-4">
            {skillGroups.map((group, idx) => {
              const Icon = CATEGORY_ICONS[group.category] || Code2;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <SpotlightCard className="h-full p-5">
                    <div className="flex items-center gap-2.5 border-b border-zinc-200/80 pb-3 dark:border-white/10">
                      <Icon className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                        {group.category}
                      </h3>
                    </div>

                    <ul className="mt-3.5 flex flex-wrap gap-2 sm:block sm:space-y-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-[#fb923c] sm:flex sm:border-0 sm:bg-transparent sm:px-1.5 sm:py-1 sm:text-sm dark:sm:bg-transparent"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
