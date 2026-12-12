import { personalInfo } from '../data/portfolio';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-10 dark:border-white/10 dark:bg-[#07090E]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F97316] font-heading text-xs font-extrabold text-white">
            {personalInfo.initials}
          </span>
          <div>
            <p className="font-heading text-sm font-bold text-zinc-900 dark:text-white">
              Rameshwar <span className="text-[#F97316]">Chate</span>
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              &copy; {year} {personalInfo.name}. All rights reserved.
            </p>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {QUICK_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-600 transition-colors hover:text-[#F97316] dark:text-zinc-400 dark:hover:text-[#F97316]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
