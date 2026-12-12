import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolio';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-10 dark:border-white/10 dark:bg-[#07090E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-zinc-200/80 pb-8 dark:border-white/10 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F97316] font-heading text-xs font-extrabold text-white">
                {personalInfo.initials}
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-zinc-900 dark:text-white">
                  Rameshwar <span className="text-[#F97316]">Chate</span>
                </p>
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Full Stack Developer • Web, Mobile &amp; Desktop
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Building reliable websites, mobile applications, and custom business software for startups and growing companies.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-zinc-600 transition-colors hover:text-[#ea580c] dark:text-zinc-400 dark:hover:text-[#F97316]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row">
          <p>
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Available for Freelance Projects
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 font-medium text-zinc-600 transition-colors hover:text-[#ea580c] dark:text-zinc-400 dark:hover:text-[#F97316]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
