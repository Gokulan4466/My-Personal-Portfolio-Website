import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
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
  | { state: 'mailto-opened'; message: string; href: string }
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

function buildMailtoHref(values: FormState): string {
  const subject = values.subject.trim() || 'Cybersecurity Portfolio Inquiry';
  const bodyLines = values.message.trim()
    ? `Name: ${values.name.trim()}\nReply-To: ${values.email.trim()}\n\n${values.message.trim()}`
    : '';
  return `mailto:${profileConfig.contact.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(bodyLines)}`;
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
  const [serverConfigured, setServerConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/contact')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (active) setServerConfigured(Boolean(data?.configured));
      })
      .catch(() => {
        if (active) setServerConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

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
    const mailtoHref = buildMailtoHref(form);

    // If server email credentials are not configured yet, open a pre-filled email draft
    // directly so visitors can always send messages to Gokulan without hitting a 503 error.
    if (serverConfigured === false) {
      window.location.href = mailtoHref;
      setStatus({
        state: 'mailto-opened',
        href: mailtoHref,
        message: `Prepared your message in your default email app addressed to ${profileConfig.contact.email}. Click Send in your email client to deliver it.`,
      });
      return;
    }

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
        if (response.status === 503) {
          setServerConfigured(false);
          window.location.href = mailtoHref;
          setStatus({
            state: 'mailto-opened',
            href: mailtoHref,
            message: `Server email delivery is not configured yet, so your message draft was opened in your email app for ${profileConfig.contact.email}. Click Send in your mail client to deliver it.`,
          });
          return;
        }

        setStatus({
          state: 'error',
          message:
            payload.error ??
            'Unable to send via server right now. Use the Email Me button to send directly.',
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
      window.location.href = mailtoHref;
      setStatus({
        state: 'mailto-opened',
        href: mailtoHref,
        message: `Could not reach the server endpoint, so your message draft was prepared in your email app for ${profileConfig.contact.email}.`,
      });
    }
  };

  const mailtoFallbackHref = buildMailtoHref(form);

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // Contact"
          title={profileConfig.contact.heading}
          subtitle={profileConfig.contact.subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact & Profile Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="soc-glass rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-white">
                Direct Channels
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Reach out directly via email or connect on LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href={profileConfig.socialLinks.email}
                        className="block truncate text-sm font-medium text-slate-100 hover:text-sky-300"
                      >
                        {profileConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 hover:border-sky-400/40 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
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

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-[#070f1d]/90 p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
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

              {/* Action Buttons: Email Me, LinkedIn, GitHub */}
              <div className="mt-6 space-y-3">
                <a
                  href={mailtoFallbackHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profileConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>

                  <a
                    href={profileConfig.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Profile</span>
                    <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Message Form (Auto-switches between Server API & Direct Email Draft) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06 }}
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
                    className="w-full rounded-xl border border-slate-800 bg-[#070f1d] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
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
                    className="w-full rounded-xl border border-slate-800 bg-[#070f1d] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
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
                  placeholder="Internship inquiry, security discussion, or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-slate-800 bg-[#070f1d] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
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
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-slate-800 bg-[#070f1d] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback */}
              {status.state === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'mailto-opened' && (
                <div
                  role="status"
                  className="space-y-2 rounded-xl border border-sky-400/40 bg-sky-500/10 p-3.5 text-sm text-sky-100"
                >
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                    <span>{status.message}</span>
                  </div>
                  <div className="pl-6">
                    <a
                      href={status.href}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300 underline underline-offset-4 hover:text-sky-200"
                    >
                      <span>Click here if your email app did not open automatically</span>
                    </a>
                  </div>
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
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300 underline underline-offset-4 hover:text-sky-200"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send directly via your email client</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="font-mono text-[11px] text-slate-500">
                  {serverConfigured
                    ? 'Direct server email delivery active via /api/contact.'
                    : 'Opens a pre-filled email to gokulanv200610@gmail.com (or set RESEND_API_KEY / SMTP_* on Vercel for background delivery).'}
                </p>

                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-6 py-3 text-sm font-semibold text-sky-200 hover:-translate-y-0.5 hover:bg-sky-500/25 disabled:cursor-not-allowed disabled:opacity-65 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  {status.state === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {serverConfigured === false ? 'Send via Email App' : 'Send Message'}
                      </span>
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
