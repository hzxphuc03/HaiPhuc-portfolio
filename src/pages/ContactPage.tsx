import { Check, Copy, Download, Mail, MapPin, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PageMeta } from '../components/seo/PageMeta';
import { GlitchHeading, Magnetic } from '../components/soty/MotionPrimitives';
import { useScrollDirector } from '../components/soty/ScrollDirector';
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
  const { setCursor, resetCursor } = useScrollDirector();
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setToastMsg(`${t(uiText.actions.copied)}: ${profile.email}`);
    } catch {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setCopied(false);
      setToastMsg('');
    }, 2400);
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
    <div className="page-shell space-y-10">
      <PageMeta
        title={t(uiText.nav.contact)}
        description={t(uiText.contact.subtitle)}
      />

      <header className="border-b border-outline-strong pb-7">
        <span className="chapter-code">{t(uiText.contact.eyebrow)}</span>
        <GlitchHeading
          as="h1"
          text={t(uiText.contact.title)}
          className="chapter-title"
        />
        <p className="mt-3 max-w-[660px] text-[14.5px] leading-relaxed text-muted-bright">
          {t(uiText.contact.subtitle)}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Channels Specimen Plate */}
        <section className="relative flex flex-col justify-between space-y-6 overflow-hidden rounded-[2px] border border-outline-strong bg-glass-strong/90 p-6 backdrop-blur-md lg:col-span-5">
          <div className="specimen-grid opacity-20" aria-hidden="true" />

          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between border-b border-outline pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 bg-ink" aria-hidden="true" />
                <h2 className="font-mono text-[12px] font-bold uppercase tracking-[1.4px] text-ink">
                  {t(uiText.contact.directTitle)}
                </h2>
              </div>
              <span className="font-mono text-[10px] text-muted">01 // DIRECT</span>
            </div>

            <div className="space-y-3.5 text-[14px]">
              <div className="flex items-center gap-3 text-muted-bright">
                <MapPin size={15} className="shrink-0 text-ink" aria-hidden="true" />
                <span>{t(profile.location)}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-[2px] border border-outline-strong bg-surface/85 p-3.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Mail size={15} className="shrink-0 text-ink" aria-hidden="true" />
                  <a
                    href={`mailto:${profile.email}`}
                    className="truncate font-mono text-[12.5px] font-semibold text-ink hover:underline"
                  >
                    {profile.email}
                  </a>
                </div>
                <PillButton
                  variant="outlined"
                  size="sm"
                  icon={copied ? <Check size={12} /> : <Copy size={12} />}
                  onClick={handleCopyEmail}
                  onMouseEnter={() => setCursor(copied ? 'COPIED ✓' : 'COPY', 'label')}
                  onMouseLeave={resetCursor}
                >
                  {copied ? t(uiText.actions.copied) : t(uiText.actions.copyEmail)}
                </PillButton>
              </div>
            </div>
          </div>

          <div className="relative z-10 space-y-3 border-t border-outline pt-5">
            <div className="flex flex-wrap gap-2.5">
              <PillButton
                as="a"
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="sm"
                icon={<GitHubIcon size={14} />}
                onMouseEnter={() => setCursor('GITHUB ↗', 'label')}
                onMouseLeave={resetCursor}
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
                onMouseEnter={() => setCursor('LINKEDIN ↗', 'label')}
                onMouseLeave={resetCursor}
              >
                LinkedIn
              </PillButton>
            </div>

            <PillButton
              as="a"
              href={profile.cvUrl[locale]}
              download
              variant="dark"
              size="md"
              icon={<Download size={14} />}
              className="w-full"
              onMouseEnter={() => setCursor('CV PDF ↓', 'label')}
              onMouseLeave={resetCursor}
            >
              {t(uiText.actions.downloadCv)} ({locale.toUpperCase()})
            </PillButton>
          </div>
        </section>

        {/* Architectural Contact Form */}
        <section className="rounded-[2px] border border-outline-strong bg-glass-strong/90 p-6 backdrop-blur-md lg:col-span-7">
          <div className="mb-5 flex items-center justify-between border-b border-outline pb-3.5">
            <h2 className="font-mono text-[12px] font-bold uppercase tracking-[1.4px] text-ink">
              {t(uiText.contact.formTitle)}
            </h2>
            <span className="font-mono text-[10px] text-muted">02 // FORM</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[1.2px] text-muted-bright"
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
                className="w-full rounded-[2px] border border-outline-strong bg-surface px-4 py-3 text-[14px] text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 font-mono text-[11.5px] font-semibold text-danger">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[1.2px] text-muted-bright"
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
                className="w-full rounded-[2px] border border-outline-strong bg-surface px-4 py-3 text-[14px] text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 font-mono text-[11.5px] font-semibold text-danger">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-[11px] font-bold uppercase tracking-[1.2px] text-muted-bright"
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
                className="w-full resize-y rounded-[2px] border border-outline-strong bg-surface px-4 py-3 text-[14px] text-ink placeholder:text-muted transition-colors focus:border-ink focus:outline-none"
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 font-mono text-[11.5px] font-semibold text-danger">
                  {errors.message}
                </p>
              )}
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="rounded-[2px] border border-ink bg-ink px-4 py-3 text-[13px] text-canvas"
              >
                <p className="font-mono font-bold uppercase tracking-[0.8px]">
                  {t(uiText.contact.successTitle)}
                </p>
                <p className="mt-0.5 opacity-85">{t(uiText.contact.successBody)}</p>
              </div>
            )}

            {status === 'error' && (
              <p role="alert" className="font-mono text-[12px] font-semibold text-danger">
                {t(uiText.contact.errSubmit)}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Magnetic strength={7}>
                <PillButton
                  type="submit"
                  variant="accent"
                  size="md"
                  disabled={status === 'submitting'}
                  icon={<Send size={14} />}
                  onMouseEnter={() => setCursor('SEND ↗', 'label')}
                  onMouseLeave={resetCursor}
                >
                  {status === 'submitting'
                    ? t(uiText.actions.sending)
                    : t(uiText.actions.sendMessage)}
                </PillButton>
              </Magnetic>

              {!CONTACT_ENDPOINT && (
                <p className="font-mono text-[11px] text-muted">
                  {t(uiText.contact.mailtoFallbackNote)}
                </p>
              )}
            </div>
          </form>
        </section>
      </div>

      <div
        className={`toast${toastMsg ? ' toast-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </div>
  );
}
