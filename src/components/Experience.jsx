import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { FadeIn } from './Motion';
import { experiences, professionalStrengths } from '../data/portfolio';

const INDUSTRIES = [
  'Real Estate',
  'E-Commerce',
  'HR & CRM',
  'Salon & Beauty',
  'Automotive',
  'Recruitment',
  'Dairy & Agro',
  'Ayurveda & MLM',
];

export default function Experience() {
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 dark:border-white/10 dark:bg-[#07090E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Heading + Compact Strengths Card */}
          <FadeIn className="space-y-5 lg:col-span-3">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F97316]">
                <span className="h-[2px] w-4 rounded-full bg-[#F97316]" aria-hidden="true" />
                Work Experience
              </span>
              <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-[-0.03em] text-zinc-900 dark:text-white sm:text-3xl">
                Professional Journey
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Building production web and mobile software across client and product teams.
              </p>
            </div>

            <SpotlightCard className="p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                Core Focus
              </p>
              <ul className="mt-2.5 space-y-2">
                {professionalStrengths.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </FadeIn>

          {/* Center Column: Scroll-Revealed Timeline */}
          <div ref={timelineRef} className="relative space-y-6 pl-6 sm:pl-8 lg:col-span-6">
            {/* Base track line */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[11px] top-2 w-px bg-zinc-200 dark:bg-white/10"
            />
            {/* Animated scroll progress line */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
              className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-[#F97316]"
            />

            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: prefersReducedMotion ? 1 : 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  className={`absolute -left-[25px] top-6 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAFAFA] dark:border-[#07090E] sm:-left-[33px] ${
                    exp.current
                      ? 'bg-[#F97316] ring-4 ring-[#F97316]/25'
                      : 'bg-zinc-400 dark:bg-zinc-600'
                  }`}
                />

                <SpotlightCard className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white sm:text-lg">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="rounded-lg border border-[#F97316]/30 bg-[#F97316]/10 px-2 py-0.5 text-[11px] font-semibold text-[#ea580c] dark:text-[#F97316]">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#ea580c] dark:text-[#F97316] sm:text-sm">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 sm:items-end">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>

          {/* Right Column: Verified Industries Served */}
          <FadeIn delay={0.1} className="lg:col-span-3">
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-2.5 border-b border-zinc-200/80 pb-3 dark:border-white/10">
                <Building2 className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Industries Served
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind}
                    className="flex items-center gap-2 rounded-lg border border-zinc-200/70 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" aria-hidden="true" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
