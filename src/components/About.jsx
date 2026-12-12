import {
  GraduationCap,
  Briefcase,
  Layers,
  Target,
  Code2,
  Rocket,
  MapPin,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { FadeIn, StaggerContainer, StaggerItem } from './Motion';
import {
  personalInfo,
  professionalStrengths,
  education,
  experiences,
  getExperienceDuration,
} from '../data/portfolio';

const STRENGTH_ICONS = [Layers, Target, Code2, Rocket];

export default function About() {
  const latestEdu = education[0];
  const currentExp = experiences[0];
  const experienceDuration = getExperienceDuration(personalInfo.employmentStartDate);

  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 dark:border-white/10 dark:bg-[#07090E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning Complex Business Requirements Into Simple Digital Solutions."
          className="mb-8 sm:mb-10"
        />

        {/* Modern Asymmetric Bento Grid */}
        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          {/* Large Intro Bento Card */}
          <FadeIn className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex h-full flex-col justify-between">
                <div className="space-y-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  {personalInfo.aboutSummary.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-200/80 pt-4 text-xs font-medium dark:border-white/10">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    <MapPin className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    {personalInfo.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1.5 text-[#ea580c] dark:text-[#fb923c]">
                    {experienceDuration} Commercial Experience
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </FadeIn>

          {/* Right Bento Column: Current Role, Education + 4 Strengths */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <StaggerContainer className="grid gap-4 sm:grid-cols-2">
              {currentExp && (
                <StaggerItem>
                  <SpotlightCard className="h-full p-4">
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 group-hover:scale-105">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          Current Role
                        </p>
                        <p className="truncate text-xs font-bold text-zinc-900 dark:text-white">
                          {currentExp.role}
                        </p>
                        <p className="truncate text-[11px] text-zinc-600 dark:text-zinc-400">
                          {currentExp.company}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-[#ea580c] dark:text-[#F97316]">
                          {currentExp.period}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              )}

              {latestEdu && (
                <StaggerItem>
                  <SpotlightCard className="h-full p-4">
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 group-hover:scale-105">
                        <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          Education
                        </p>
                        <p className="truncate text-xs font-bold text-zinc-900 dark:text-white">
                          {latestEdu.degree}
                        </p>
                        <p className="text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                          {latestEdu.institution} ({latestEdu.period})
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              )}
            </StaggerContainer>

            {/* 4 Strength Bento Tiles */}
            <StaggerContainer className="grid flex-1 gap-3.5 sm:grid-cols-2">
              {professionalStrengths.map((item, idx) => {
                const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                return (
                  <StaggerItem key={item.title} className="flex">
                    <SpotlightCard className="flex w-full flex-col justify-between p-4">
                      <div>
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-2.5 text-xs font-bold text-zinc-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                          {item.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
