import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Copy,
  Check,
  Download,
  ExternalLink,
  X,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function CommandPalette({ isOpen, onClose, theme, toggleTheme }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose('open');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(
    () => [
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Go to About',
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-services',
        group: 'Navigate',
        label: 'Go to Services',
        action: () => {
          document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Go to Projects',
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Go to Skills',
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Go to Experience',
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-process',
        group: 'Navigate',
        label: 'Go to Work Process',
        action: () => {
          document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Contact',
        action: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${personalInfo.email})`,
        icon: copied ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(personalInfo.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // ignore
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        icon: Download,
        action: () => {
          const a = document.createElement('a');
          a.href = personalInfo.resumeUrl;
          a.download = 'Rameshwar_Chate_Resume.pdf';
          a.click();
          onClose();
        },
      },
      {
        id: 'ext-github',
        group: 'Links',
        label: 'Open GitHub Profile',
        icon: ExternalLink,
        action: () => {
          window.open(personalInfo.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        icon: ExternalLink,
        action: () => {
          window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [theme, toggleTheme, copied, onClose]
  );

  const filtered = actions.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose()}
          className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/60 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0E1219]"
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-white/10">
              <Search className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
              />
              <button
                type="button"
                onClick={() => onClose()}
                aria-label="Close command palette"
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon || ArrowRight;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.action}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-700 transition-colors hover:bg-[#F97316]/10 hover:text-[#F97316] dark:text-zinc-300 dark:hover:bg-[#F97316]/15 dark:hover:text-white"
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        <Icon className="h-4 w-4 opacity-70" aria-hidden="true" />
                        {item.label}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-400">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] text-zinc-500 dark:border-white/10 dark:bg-[#07090E] dark:text-zinc-400">
              <span>Quick navigation &amp; actions</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
