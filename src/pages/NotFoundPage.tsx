import { Disc3 } from 'lucide-react';
import { PageMeta } from '../components/seo/PageMeta';
import { PillButton } from '../components/ui/PillButton';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/ui';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center text-center">
      <PageMeta title="404" description={t(uiText.notFound.subtitle)} />
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-surface-interactive text-accent shadow-medium">
        <Disc3 size={30} />
      </div>
      <p className="text-[12px] font-bold uppercase tracking-[1.6px] text-accent">
        {uiText.notFound.code}
      </p>
      <h1 className="mt-2 text-[24px] font-bold text-text-primary">
        {t(uiText.notFound.title)}
      </h1>
      <p className="mt-2 max-w-[400px] text-[14px] text-text-muted">
        {t(uiText.notFound.subtitle)}
      </p>
      <PillButton as="link" to="/" variant="accent" size="md" className="mt-6">
        {t(uiText.notFound.backHome)}
      </PillButton>
    </div>
  );
}
