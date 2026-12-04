import { ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/seo/PageMeta';
import { GlitchHeading, Magnetic } from '../components/soty/MotionPrimitives';
import { useScrollDirector } from '../components/soty/ScrollDirector';
import { PillButton } from '../components/ui/PillButton';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/ui';

export function NotFoundPage() {
  const { t } = useLanguage();
  const { setCursor, resetCursor } = useScrollDirector();

  return (
    <div className="page-shell flex min-h-[72svh] flex-col items-center justify-center text-center">
      <PageMeta title="404" description={t(uiText.notFound.subtitle)} />

      <span className="chapter-code">{t(uiText.notFound.eyebrow)}</span>

      <GlitchHeading
        as="h1"
        text={uiText.notFound.code}
        className="font-display text-[clamp(88px,18vw,172px)] font-extrabold leading-[0.9] tracking-[-0.06em] text-ink"
      />

      <p className="mt-4 font-heading text-[22px] font-bold uppercase text-ink sm:text-[26px]">
        {t(uiText.notFound.title)}
      </p>

      <p className="mt-2 max-w-[440px] text-[14.5px] leading-relaxed text-muted-bright">
        {t(uiText.notFound.subtitle)}
      </p>

      <div className="mt-8">
        <Magnetic strength={8}>
          <PillButton
            as="link"
            to="/"
            variant="accent"
            size="md"
            icon={<ArrowUpRight size={15} />}
            onMouseEnter={() => setCursor('HOME ↗', 'label')}
            onMouseLeave={resetCursor}
          >
            {t(uiText.notFound.backHome)}
          </PillButton>
        </Magnetic>
      </div>
    </div>
  );
}
