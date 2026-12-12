import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, X, Lock, Building2, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { GitHubIcon } from './SocialIcons';
import { projects, PROJECT_CATEGORIES } from '../data/projects';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 dark:border-white/10 dark:bg-[#07090E] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="My Recent Work"
            description="Production applications built across web, mobile, and full-stack architectures."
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
                  className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${isActive
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F97316] shadow-sm shadow-[#F97316]/30"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="flex"
              >
                <SpotlightCard className="flex w-full flex-col">
                  <div className="flex h-full flex-col">
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-zinc-200/80 bg-zinc-900 dark:border-white/10 dark:bg-[#07090E]">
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
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E]/95 via-[#07090E]/35 to-transparent"
                      />
                      {project.featured && (
                        <span className="absolute left-3 top-3 rounded-lg bg-[#F97316] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                          Featured
                        </span>
                      )}
                      <span className="absolute right-3 top-3 rounded-lg border border-white/15 bg-[#07090E]/80 px-2.5 py-0.5 text-xs font-semibold text-zinc-100 backdrop-blur-sm">
                        {project.category}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        {project.company && (
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#fb923c]">
                            {project.company}
                          </p>
                        )}
                        <p className="mt-0.5 line-clamp-1 text-sm font-bold text-white">
                          {project.title}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center gap-2.5 border-t border-zinc-200/80 pt-4 dark:border-white/10">
                        {project.liveUrl ? (
                          <>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ea580c]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              Live Site
                            </a>
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              Details
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F97316] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ea580c]"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            View Details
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
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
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
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#0E1219] sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:border-[#F97316]/50 hover:text-zinc-900 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <span className="inline-block rounded-lg border border-[#F97316]/25 bg-[#F97316]/10 px-2.5 py-0.5 text-xs font-semibold text-[#F97316]">
                  {selectedProject.category}
                </span>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
                {selectedProject.company && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <Building2 className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    Built at {selectedProject.company}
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

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {selectedProject.description}
              </p>

              {selectedProject.highlights?.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Key Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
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

              <div className="mt-5">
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

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#ea580c]"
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
