import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { profileConfig } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        state: 'error',
        message: 'Please correct the highlighted fields before sending.',
      });
      return;
    }

    setErrors({});
    setStatus({ state: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus({
          state: 'error',
          message:
            payload.error ??
            'Unable to send message right now. Please try again or reach out directly via email.',
        });
        return;
      }

      setStatus({
        state: 'success',
        message:
          payload.message ??
          'Your message was delivered successfully. Thank you for reaching out!',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        message:
          'Network error while reaching the contact endpoint. You can send an email directly using the address on the left.',
      });
    }
  };

  const mailtoFallbackHref = `mailto:${profileConfig.contact.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    form.message.trim()
      ? `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
      : '',
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // Establish Channel"
          title={profileConfig.contact.heading}
          subtitle={profileConfig.contact.subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Information Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="soc-glass rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white">
                Direct Contact Details
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Available for cybersecurity internships, technical projects, and security discussions.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#080e1a]/90 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href={profileConfig.socialLinks.email}
                        className="block truncate text-sm font-medium text-slate-100 hover:text-cyan-300"
                      >
                        {profileConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#080e1a]/90 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <a
                      href={`tel:${profileConfig.contact.phone}`}
                      className="text-sm font-medium text-slate-100 hover:text-emerald-300"
                    >
                      {profileConfig.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#080e1a]/90 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      {profileConfig.contact.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={profileConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200 hover:shadow-[0_0_20px_-4px_rgba(56,189,248,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profileConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:text-emerald-200 hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="soc-glass rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                  >
                    Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-slate-800 bg-[#070c16] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                  >
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-slate-800 bg-[#070c16] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                >
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship inquiry, collaboration, or project discussion"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-slate-800 bg-[#070c16] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-slate-300"
                >
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-slate-800 bg-[#070c16] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submission Status */}
              {status.state === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div
                  role="alert"
                  className="space-y-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{status.message}</span>
                  </div>
                  <div className="pl-6">
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open direct email client instead</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-slate-500">
                  Delivered securely via <code className="text-slate-400">/api/contact</code>
                </p>

                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 hover:shadow-[0_0_26px_-4px_rgba(56,189,248,0.55)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  {status.state === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
