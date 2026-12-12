import { Compass, Map, Code2, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { StaggerContainer, StaggerItem } from './Motion';
import { workProcess } from '../data/portfolio';

const STEP_ICONS = [Compass, Map, Code2, Rocket];

export default function WorkProcess() {
  return (
    <section
      id="process"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-12 dark:border-white/10 dark:bg-[#07090E] sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Work Process"
          title="How We'll Work Together"
          className="mb-8 sm:mb-10"
        />

        <div className="relative">
          {/* Subtle connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-9 hidden h-px bg-gradient-to-r from-[#F97316]/40 via-zinc-300 to-[#F97316]/40 dark:via-white/15 lg:block"
          />

          <StaggerContainer className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workProcess.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <StaggerItem key={item.step} className="flex">
                  <SpotlightCard className="w-full p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F97316]/25 bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-xs font-bold tracking-widest text-[#ea580c] dark:text-[#F97316]">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-bold text-zinc-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
