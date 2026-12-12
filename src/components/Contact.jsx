import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personalInfo, contactConfig } from '../data/portfolio';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    if (!contactConfig.isConfigured || contactConfig.formspreeEndpoint.includes('YOUR_FORM_ID')) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      setFeedback(
        'Opening your email client! (Configure your Formspree ID in src/data/portfolio.js for direct in-page submissions.)'
      );
      setFormData({ name: '', email: '', message: '' });
      return;
    }

    try {
      const res = await fetch(contactConfig.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFeedback('Thanks for reaching out! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus('error');
      setFeedback(`Something went wrong. Please email me directly at ${personalInfo.email}.`);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#FAFAFA] py-20 dark:bg-[#08080A] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project in mind or want to discuss an opportunity? Send a message or reach out directly."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-6">
              <h3 className="text-base font-semibold text-zinc-900 dark:text-[#F4F4F5]">
                Direct Contact
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex min-w-0 items-center gap-3 text-zinc-600 transition-colors hover:text-[#6C63FF] dark:text-zinc-400 dark:hover:text-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/[0.04]">
                      <Mail className="h-4 w-4 text-[#6C63FF]" aria-hidden="true" />
                    </span>
                    <span className="truncate">{personalInfo.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-white/[0.04]">
                    <MapPin className="h-4 w-4 text-[#6C63FF]" aria-hidden="true" />
                  </span>
                  <span>{personalInfo.location}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#6C63FF]/50 hover:text-[#6C63FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#6C63FF] focus:outline-none dark:border-white/10 dark:bg-[#08080A] dark:text-[#F4F4F5]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#6C63FF] focus:outline-none dark:border-white/10 dark:bg-[#08080A] dark:text-[#F4F4F5]"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or role..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#6C63FF] focus:outline-none dark:border-white/10 dark:bg-[#08080A] dark:text-[#F4F4F5]"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    className={`mt-4 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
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
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6C63FF] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5a50f5] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
