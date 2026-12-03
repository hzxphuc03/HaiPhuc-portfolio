import { Check, Copy, Download, Mail, MapPin, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PageMeta } from '../components/seo/PageMeta';
import { PillButton } from '../components/ui/PillButton';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import { uiText } from '../data/ui';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export function ContactPage() {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = t(uiText.contact.errName);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t(uiText.contact.errEmail);
    }
    if (message.trim().length < 10) next.message = t(uiText.contact.errMessage);
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(`[Portfolio] Message from ${name.trim()}`);
      const body = encodeURIComponent(
        `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('success');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="space-y-6">
      <PageMeta
        title={t(uiText.nav.contact)}
        description={t(uiText.contact.subtitle)}
      />

      <header className="space-y-2">
        <h1 className="text-[24px] sm:text-[28px] font-bold leading-tight text-text-primary">
          {t(uiText.contact.title)}
        </h1>
        <p className="max-w-[640px] text-[14px] text-text-muted">
          {t(uiText.contact.subtitle)}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Direct Info Card */}
        <section className="space-y-5 rounded-[8px] bg-bg-base/55 p-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            <h2 className="text-[18px] font-semibold text-text-primary">
              {t(uiText.contact.directTitle)}
            </h2>
          </div>

          <div className="space-y-3 text-[14px]">
            <div className="flex items-center gap-3 text-text-secondary">
              <MapPin size={16} className="shrink-0 text-accent" aria-hidden="true" />
              <span>{t(profile.location)}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] bg-surface-interactive p-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${profile.email}`}
                  className="truncate font-semibold text-text-primary hover:underline"
                >
                  {profile.email}
                </a>
              </div>
              <PillButton
                variant="dark"
                size="sm"
                icon={copied ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
                onClick={handleCopyEmail}
                className="bg-bg-base/80"
              >
                {copied ? t(uiText.actions.copied) : t(uiText.actions.copyEmail)}
              </PillButton>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <div className="flex flex-wrap gap-2.5">
              <PillButton
                as="a"
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="sm"
                icon={<GitHubIcon size={14} />}
              >
                GitHub
              </PillButton>
              <PillButton
                as="a"
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="sm"
                icon={<LinkedInIcon size={14} />}
              >
                LinkedIn
              </PillButton>
            </div>

            <div className="pt-1">
              <PillButton
                as="a"
                href={profile.cvUrl[locale]}
                download
                variant="dark"
                size="md"
                icon={<Download size={15} />}
                className="w-full"
              >
                {t(uiText.actions.downloadCv)} ({locale.toUpperCase()})
              </PillButton>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="rounded-[8px] bg-bg-base/55 p-5 lg:col-span-7">
          <h2 className="mb-4 text-[18px] font-semibold text-text-primary">
            {t(uiText.contact.formTitle)}
          </h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-[13px] font-bold text-text-secondary"
              >
                {t(uiText.contact.nameLabel)}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t(uiText.contact.namePlaceholder)}
                aria-invalid={Boolean(errors.name)}
                className="w-full rounded-[6px] bg-surface-interactive px-4 py-3 text-[14px] text-text-primary placeholder:text-text-muted shadow-inset-input focus:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-text-primary"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-[12px] font-semibold text-negative">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-[13px] font-bold text-text-secondary"
              >
                {t(uiText.contact.emailLabel)}
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t(uiText.contact.emailPlaceholder)}
                aria-invalid={Boolean(errors.email)}
                className="w-full rounded-[6px] bg-surface-interactive px-4 py-3 text-[14px] text-text-primary placeholder:text-text-muted shadow-inset-input focus:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-text-primary"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-[12px] font-semibold text-negative">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-[13px] font-bold text-text-secondary"
              >
                {t(uiText.contact.messageLabel)}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t(uiText.contact.messagePlaceholder)}
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-[6px] bg-surface-interactive px-4 py-3 text-[14px] text-text-primary placeholder:text-text-muted shadow-inset-input focus:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-text-primary"
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-[12px] font-semibold text-negative">
                  {errors.message}
                </p>
              )}
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="rounded-[6px] bg-accent/15 px-4 py-3 text-[13px] text-accent"
              >
                <p className="font-bold">{t(uiText.contact.successTitle)}</p>
                <p className="mt-0.5 text-text-secondary">{t(uiText.contact.successBody)}</p>
              </div>
            )}

            {status === 'error' && (
              <p role="alert" className="text-[13px] font-semibold text-negative">
                {t(uiText.contact.errSubmit)}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <PillButton
                type="submit"
                variant="accent"
                size="md"
                disabled={status === 'submitting'}
                icon={<Send size={14} />}
              >
                {status === 'submitting'
                  ? t(uiText.actions.sending)
                  : t(uiText.actions.sendMessage)}
              </PillButton>

              {!CONTACT_ENDPOINT && (
                <p className="text-[12px] text-text-muted">
                  {t(uiText.contact.mailtoFallbackNote)}
                </p>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
