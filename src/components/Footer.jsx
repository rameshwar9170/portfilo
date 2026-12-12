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
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-10 dark:border-white/10 dark:bg-[#08080A]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-heading text-sm font-semibold text-zinc-900 dark:text-[#F4F4F5]">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {QUICK_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-600 transition-colors hover:text-[#6C63FF] dark:text-zinc-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
