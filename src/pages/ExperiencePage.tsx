import { TimelineItem } from '../components/experience/TimelineItem';
import { PageMeta } from '../components/seo/PageMeta';
import { useLanguage } from '../context/LanguageContext';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { uiText } from '../data/ui';

export function ExperiencePage() {
  const { t } = useLanguage();

  return (
    <div className="page-shell space-y-10">
      <PageMeta
        title={t(uiText.nav.experience)}
        description={t(uiText.experience.subtitle)}
      />

      <header className="border-b border-outline-strong pb-7">
        <span className="chapter-code">{t(uiText.experience.eyebrow)}</span>
        <div className="chapter-title-row">
          <h1 className="chapter-title">{t(uiText.experience.title)}</h1>
          <span className="rounded-[2px] border border-outline-strong bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[1px] text-canvas">
            {t(profile.yearsOfExperience)}
          </span>
        </div>
        <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-muted-bright">
          {t(uiText.experience.subtitle)}
        </p>
      </header>

      <section aria-label="Career timeline" className="max-w-[860px] pt-2">
        {experiences.map((item, idx) => (
          <TimelineItem
            key={item.id}
            item={item}
            index={idx}
            isLast={idx === experiences.length - 1}
          />
        ))}
      </section>
    </div>
  );
}
