import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Eye,
  X,
  Lock,
  Building2,
  CheckCircle2,
  Layers,
  AlertCircle,
  Lightbulb,
  UserCheck,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { GitHubIcon } from './SocialIcons';
import { projects, PROJECT_CATEGORIES } from '../data/projects';

function ProjectCard({ project, onOpen, isFlagship = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="flex"
    >
      <SpotlightCard className="flex w-full flex-col">
        <div className="flex h-full flex-col">
          {/* Clean, high-clarity Thumbnail (no heavy dark overlay obscuring screenshot) */}
          <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-200/80 bg-zinc-100 dark:border-white/10 dark:bg-[#0B0E14]">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              width="800"
              height="500"
              onError={(e) => {
                if (
                  project.fallbackImage &&
                  e.currentTarget.src !== window.location.origin + project.fallbackImage
                ) {
                  e.currentTarget.src = project.fallbackImage;
                }
              }}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {project.engagementType && (
              <span className="absolute left-3 top-3 rounded-lg border border-white/20 bg-[#07090E]/80 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-100 backdrop-blur-sm">
                {project.engagementType}
              </span>
            )}
            <span className="absolute right-3 top-3 rounded-lg bg-[#ea580c] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm dark:bg-[#F97316]">
              {project.category}
            </span>
          </div>

          {/* Card Content */}
          <div className={`flex flex-1 flex-col ${isFlagship ? 'p-6 sm:p-7' : 'p-5 sm:p-6'}`}>
            <h3
              className={`font-bold text-zinc-900 dark:text-white ${
                isFlagship ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
              {project.description}
            </p>

            {project.contribution && (
              <p className="mt-3 rounded-lg border border-zinc-200/70 bg-zinc-50/80 px-3 py-2 text-[11px] leading-snug text-zinc-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-300">
                <span className="font-semibold text-[#ea580c] dark:text-[#F97316]">
                  Contribution:{' '}
                </span>
                {project.contribution}
              </p>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2.5 border-t border-zinc-200/80 pt-4 dark:border-white/10">
              {project.liveUrl ? (
                <>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ea580c] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c2410c] dark:bg-[#F97316] dark:hover:bg-[#ea580c]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Live Demo
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpen(project)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Case Study
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#ea580c] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c2410c] dark:bg-[#F97316] dark:hover:bg-[#ea580c]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  View Case Study
                </button>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 text-zinc-700 transition-colors hover:border-[#F97316]/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const flagshipProjects = activeCategory === 'All' ? filteredProjects.slice(0, 2) : [];
  const gridProjects = activeCategory === 'All' ? filteredProjects.slice(2) : filteredProjects;

  const openModal = (project) => {
    previousFocusRef.current = document.activeElement;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setTimeout(() => {
      previousFocusRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 dark:border-white/10 dark:bg-[#07090E] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Case Studies"
            description="Production websites, mobile apps, and custom business software built across client, freelance, and employment engagements."
            className="mb-0"
          />

          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-full flex-wrap justify-between gap-1 rounded-xl border border-zinc-200 bg-white p-1 dark:border-white/10 dark:bg-[#0E1219] sm:w-auto sm:justify-start sm:gap-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#ea580c] shadow-sm dark:bg-[#F97316]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship 2-Column Showcase when viewing All */}
        {flagshipProjects.length > 0 && (
          <motion.div layout className="mb-6 grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {flagshipProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openModal}
                  isFlagship
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Remaining Projects 3-Column Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {gridProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={openModal} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0E1219] sm:p-7"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close case study"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:border-[#F97316]/50 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-lg border border-[#F97316]/25 bg-[#F97316]/10 px-2.5 py-0.5 text-xs font-semibold text-[#ea580c] dark:text-[#F97316]">
                    {selectedProject.category}
                  </span>
                  {selectedProject.engagementType && (
                    <span className="inline-block rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                      {selectedProject.engagementType}
                    </span>
                  )}
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2.5 text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
                {selectedProject.company && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <Building2 className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    {selectedProject.company}
                  </p>
                )}
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-900 dark:border-white/10">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                  onError={(e) => {
                    if (
                      selectedProject.fallbackImage &&
                      e.currentTarget.src !== window.location.origin + selectedProject.fallbackImage
                    ) {
                      e.currentTarget.src = selectedProject.fallbackImage;
                    }
                  }}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Project Overview
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {selectedProject.description}
                  </p>
                </div>

                {(selectedProject.problem || selectedProject.solution) && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {selectedProject.problem && (
                      <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.02]">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-white">
                          <AlertCircle className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                          Business Problem
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {selectedProject.problem}
                        </p>
                      </div>
                    )}
                    {selectedProject.solution && (
                      <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.02]">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-white">
                          <Lightbulb className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                          Implemented Solution
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {selectedProject.solution}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {selectedProject.contribution && (
                  <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 dark:border-white/10 dark:bg-white/[0.02]">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-white">
                      <UserCheck className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      My Role &amp; Responsibilities
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {selectedProject.contribution}
                    </p>
                  </div>
                )}

                {selectedProject.highlights?.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Key Features
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                      {selectedProject.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.architecture && (
                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Layers className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      Technical Architecture
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                      {selectedProject.architecture}
                    </p>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Tech Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#ea580c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c2410c] dark:bg-[#F97316] dark:hover:bg-[#ea580c]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Visit Live Site
                  </a>
                )}

                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#F97316]/50 dark:border-white/10 dark:text-zinc-300"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    View Source
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-500 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-400">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    Private / Client Repository
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
