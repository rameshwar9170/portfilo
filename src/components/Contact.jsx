import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo, contactConfig } from '../data/portfolio';

const PROJECT_TYPES = [
  'Website Development',
  'Custom Software / CRM',
  'Mobile Application',
  'API & Backend Development',
  'Desktop Application',
  'Maintenance & Bug Fixing',
  'Other',
];

const BUDGET_OPTIONS = [
  'Under $100',
  '$100–$500',
  '$500–$1,000',
  '$1,000–$3,000',
  '$3,000+',
  'Not Sure Yet',
];

export default function Contact({ selectedProjectType }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: selectedProjectType || 'Website Development',
    budget: '',
    timeline: '',
    requirements: '',
    _gotcha: '',
  });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedProjectType) {
      setFormData((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData._gotcha) return; // Honeypot spam check

    setStatus('submitting');
    setFeedback('');

    // If Formspree isn't configured yet, open mailto with structured enquiry details
    if (!contactConfig.isConfigured || contactConfig.formspreeEndpoint.includes('YOUR_FORM_ID')) {
      const subject = encodeURIComponent(
        `Project Enquiry (${formData.projectType}) — ${formData.name}`
      );
      const body = encodeURIComponent(
        [
          `Full Name: ${formData.name}`,
          `Email: ${formData.email}`,
          `Company: ${formData.company || 'N/A'}`,
          `Project Type: ${formData.projectType}`,
          `Estimated Budget: ${formData.budget || 'Not specified'}`,
          `Expected Timeline: ${formData.timeline || 'Not specified'}`,
          '',
          'Project Requirements:',
          formData.requirements,
        ].join('\n')
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setStatus('info');
      setFeedback(
        `Opening your email client to send this enquiry to ${personalInfo.email}. (To enable direct in-page form submissions, set your Formspree form ID in src/data/portfolio.js.)`
      );
      return;
    }

    try {
      const res = await fetch(contactConfig.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          projectType: formData.projectType,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.requirements,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setFeedback('Thank you! Your project enquiry has been sent. I will respond shortly.');
        setFormData({
          name: '',
          email: '',
          company: '',
          projectType: 'Website Development',
          budget: '',
          timeline: '',
          requirements: '',
          _gotcha: '',
        });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus('error');
      setFeedback(
        `Unable to send right now. Please email me directly at ${personalInfo.email}.`
      );
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 focus:outline-none dark:border-white/10 dark:bg-[#07090E] dark:text-white';

  return (
    <section
      id="contact"
      className="bg-zinc-100/50 py-14 dark:bg-[#0A0D14] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Project Enquiry"
          title="Have a Project in Mind?"
          description="Tell me about your requirements, and let's discuss how I can help bring your idea to life."
          className="mb-8 sm:mb-10"
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-4"
          >
            <SpotlightCard className="p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                  Direct Contact
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Available
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3 dark:border-white/10 dark:bg-white/[0.02]">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-xs font-medium text-zinc-700 hover:text-[#ea580c] dark:text-zinc-300 dark:hover:text-[#F97316]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <span className="truncate">{personalInfo.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <span>{personalInfo.location}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-zinc-200/80 pt-4 dark:border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Connect
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#F97316]/50 hover:text-[#F97316] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Structured Project Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <SpotlightCard className="p-6 sm:p-7">
              <form onSubmit={handleSubmit}>
                {/* Honeypot spam protection */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData._gotcha}
                  onChange={handleChange}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Full Name <span className="text-[#F97316]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Email Address <span className="text-[#F97316]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Company Name <span className="font-normal text-zinc-400">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Corp"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Project Type <span className="text-[#F97316]">*</span>
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Estimated Budget <span className="font-normal text-zinc-400">(Optional)</span>
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select budget range</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                      Expected Timeline <span className="font-normal text-zinc-400">(Optional)</span>
                    </label>
                    <input
                      id="contact-timeline"
                      name="timeline"
                      type="text"
                      value={formData.timeline}
                      onChange={handleChange}
                      placeholder="e.g., 2–4 weeks"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-requirements"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Project Requirements <span className="text-[#F97316]">*</span>
                  </label>
                  <textarea
                    id="contact-requirements"
                    name="requirements"
                    rows={4}
                    required
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Briefly describe your goals, key features, and any reference links..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm ${
                      status === 'error'
                        ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                        : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {status === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ea580c] px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-[#F97316]/20 transition-colors hover:bg-[#c2410c] disabled:opacity-60 dark:bg-[#F97316] dark:hover:bg-[#ea580c] sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Project Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
