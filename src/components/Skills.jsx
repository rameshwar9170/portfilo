import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Smartphone,
  Layers,
  Wrench,
  Pause,
  Play,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { StaggerContainer, StaggerItem } from './Motion';
import {
  ReactLogo,
  NextJsLogo,
  TypeScriptLogo,
  NodeJsLogo,
  TailwindLogo,
  MongoDbLogo,
  PostgresLogo,
  FirebaseLogo,
  ElectronLogo,
  GitLogo,
} from './TechIcons';
import { GitHubIcon } from './SocialIcons';
import { skillGroups } from '../data/portfolio';

const CATEGORY_ICONS = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  'Mobile & Desktop': Smartphone,
  'State Management': Layers,
  'Tools & Deployment': Wrench,
};

const SKILL_ICON_MAP = {
  'React.js': ReactLogo,
  'React Native': ReactLogo,
  'Next.js': NextJsLogo,
  TypeScript: TypeScriptLogo,
  'Tailwind CSS': TailwindLogo,
  'Node.js': NodeJsLogo,
  MongoDB: MongoDbLogo,
  PostgreSQL: PostgresLogo,
  Firebase: FirebaseLogo,
  Firestore: FirebaseLogo,
  'Firebase Realtime Database': FirebaseLogo,
  'Firebase Cloud Functions': FirebaseLogo,
  'Electron.js': ElectronLogo,
  Git: GitLogo,
  GitHub: GitHubIcon,
};

const MARQUEE_ITEMS = [
  { name: 'React', Icon: ReactLogo },
  { name: 'Next.js', Icon: NextJsLogo },
  { name: 'TypeScript', Icon: TypeScriptLogo },
  { name: 'Node.js', Icon: NodeJsLogo },
  { name: 'Express.js', Icon: Server },
  { name: 'MongoDB', Icon: MongoDbLogo },
  { name: 'PostgreSQL', Icon: PostgresLogo },
  { name: 'Firebase', Icon: FirebaseLogo },
  { name: 'React Native', Icon: ReactLogo },
  { name: 'Electron', Icon: ElectronLogo },
  { name: 'Tailwind CSS', Icon: TailwindLogo },
  { name: 'Git', Icon: GitLogo },
  { name: 'GitHub', Icon: GitHubIcon },
];

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-14 dark:border-white/10 dark:bg-[#07090E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Technologies & Tools"
            description="A verified full-stack toolkit for building web, mobile, and desktop applications."
            className="mb-0"
          />

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
              aria-label={marqueePaused ? 'Play technology marquee' : 'Pause technology marquee'}
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-[#F97316]/50 hover:text-[#ea580c] dark:border-white/10 dark:bg-[#0E1219] dark:text-zinc-300 dark:hover:text-[#F97316]"
            >
              {marqueePaused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Resume Strip</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause Strip</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Seamless Technology Marquee */}
        {!prefersReducedMotion && (
          <div
            className="group/marquee relative mb-8 overflow-hidden rounded-xl border border-zinc-200/80 bg-white py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] dark:border-white/10 dark:bg-[#0E1219]"
            aria-label="Core technologies strip"
          >
            <div
              className={`flex w-max gap-3 ${
                marqueePaused
                  ? 'animate-marquee animate-marquee-paused'
                  : 'animate-marquee group-hover/marquee:animate-marquee-paused group-focus-within/marquee:animate-marquee-paused'
              }`}
            >
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
                const TechIcon = item.Icon;
                return (
                  <span
                    key={`${item.name}-${idx}`}
                    tabIndex={idx < MARQUEE_ITEMS.length ? 0 : -1}
                    aria-hidden={idx >= MARQUEE_ITEMS.length}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-[#F97316]/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200"
                  >
                    <TechIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* 6 Bento-Style Skill Category Cards */}
        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const CategoryIcon = CATEGORY_ICONS[group.category] || Code2;
            return (
              <StaggerItem key={group.category} className="flex">
                <SpotlightCard className="w-full p-5">
                  <div className="flex items-center gap-2.5 border-b border-zinc-200/80 pb-3 dark:border-white/10">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10 text-[#F97316] transition-transform duration-200 group-hover:scale-105">
                      <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white sm:text-base">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const BrandIcon = SKILL_ICON_MAP[skill];
                      return (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#ea580c] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-[#F97316]"
                        >
                          {BrandIcon && <BrandIcon className="h-3.5 w-3.5 shrink-0" />}
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
