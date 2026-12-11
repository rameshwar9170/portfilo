import { motion } from 'framer-motion';
import { Code2, Server, Database, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/portfolio';

const CATEGORY_ICONS = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  'Tools & Workflow': Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="bg-white py-20 dark:bg-zinc-950 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Technologies I work with"
          description="A focused toolkit across web, mobile, backend APIs, and databases."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-accent-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-600 dark:bg-accent-950/60 dark:text-accent-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {group.category}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:border-accent-500/40 hover:text-accent-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:text-accent-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
