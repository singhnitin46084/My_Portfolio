import {FormEvent, useState} from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';
import {SafeImage} from '../components/SafeImage';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactView() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please include a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted({...form});
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const mailtoUrl = submitted
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        submitted.subject
      )}&body=${encodeURIComponent(
        `Hi Nitin,\n\n${submitted.message}\n\nRegards,\n${submitted.name} (${submitted.email})`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-6 py-14 lg:px-8 lg:py-20">
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] sm:text-sm">
          Contact
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          Start a conversation.
        </h1>
        <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          Reach out for Full Stack Java Developer roles, internship discussions, or technical collaboration. You can send a message through the form or connect directly via email, phone, LinkedIn, or GitHub.
        </p>
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left Direct Contact Details */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0B0F17]">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#05070A] dark:border-white/10">
              <SafeImage
                src={PROFILE.heroPortrait}
                alt={PROFILE.name}
                fallbackTitle="NK"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {PROFILE.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {PROFILE.role}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#0B0F17]">
            {/* Email */}
            <div className="flex items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>Email</span>
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 block truncate text-sm font-medium text-slate-900 transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA]"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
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
            <div className="flex items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Phone className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>Phone</span>
                </p>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="mt-1 block font-mono text-sm font-medium text-slate-900 tabular-nums transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA]"
                >
                  {PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Profiles */}
            <div className="grid grid-cols-2 divide-x divide-slate-200 dark:divide-white/[0.08]">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 p-5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/[0.02] dark:hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 p-5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/[0.02] dark:hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              </a>
            </div>
          </div>
        </aside>

        {/* Right Interactive Contact Form */}
        <section className="rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/[0.08] dark:bg-[#0B0F17] sm:p-9 lg:col-span-7">
          {submitted ? (
            <div className="space-y-6 py-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
                  Message ready to send
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Thank you, <span className="font-medium text-slate-950 dark:text-white">{submitted.name}</span>. Your message regarding{' '}
                  <span className="font-medium text-slate-950 dark:text-white">“{submitted.subject}”</span> has been validated and prepared. Open your email client below to dispatch it directly to {PROFILE.email}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white"
                >
                  <span>Write another message</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    placeholder="Alex Rivera"
                    className={`h-11 w-full rounded-lg border bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] dark:bg-[#05070A] dark:text-white dark:placeholder:text-slate-600 ${
                      errors.name
                        ? 'border-rose-500/70'
                        : 'border-slate-300 hover:border-slate-400 dark:border-white/10 dark:hover:border-white/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    placeholder="alex@company.com"
                    className={`h-11 w-full rounded-lg border bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] dark:bg-[#05070A] dark:text-white dark:placeholder:text-slate-600 ${
                      errors.email
                        ? 'border-rose-500/70'
                        : 'border-slate-300 hover:border-slate-400 dark:border-white/10 dark:hover:border-white/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({...form, subject: e.target.value})}
                  placeholder="Full Stack Java Developer role"
                  className={`h-11 w-full rounded-lg border bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] dark:bg-[#05070A] dark:text-white dark:placeholder:text-slate-600 ${
                    errors.subject
                      ? 'border-rose-500/70'
                      : 'border-slate-300 hover:border-slate-400 dark:border-white/10 dark:hover:border-white/20'
                  }`}
                />
                {errors.subject && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({...form, message: e.target.value})}
                  placeholder="Tell me about the role, team, or project you have in mind."
                  className={`w-full resize-y rounded-lg border bg-slate-50 px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#3B82F6] dark:bg-[#05070A] dark:text-white dark:placeholder:text-slate-600 ${
                    errors.message
                      ? 'border-rose-500/70'
                      : 'border-slate-300 hover:border-slate-400 dark:border-white/10 dark:hover:border-white/20'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-500">
                  Validated locally and ready for direct email handoff.
                </p>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Message</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
