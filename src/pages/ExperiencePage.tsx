import { TimelineItem } from '../components/experience/TimelineItem';
import { PageMeta } from '../components/seo/PageMeta';
import { useLanguage } from '../context/LanguageContext';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { uiText } from '../data/ui';

export function ExperiencePage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <PageMeta
        title={t(uiText.nav.experience)}
        description={t(uiText.experience.subtitle)}
      />

      <header className="space-y-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-[24px] sm:text-[28px] font-bold leading-tight text-text-primary">
            {t(uiText.experience.title)}
          </h1>
          <span className="rounded-full bg-surface-interactive px-3 py-1 text-[12px] font-bold text-accent">
            {t(profile.yearsOfExperience)}
          </span>
        </div>
        <p className="text-[14px] text-text-muted">
          {t(uiText.experience.subtitle)}
        </p>
      </header>

      <section aria-label="Career timeline" className="max-w-[820px] pt-2">
        {experiences.map((item, idx) => (
          <TimelineItem
            key={item.id}
            item={item}
            isLast={idx === experiences.length - 1}
          />
        ))}
      </section>
    </div>
  );
}
