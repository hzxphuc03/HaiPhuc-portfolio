import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { SideProjectsSection } from '../components/projects/SideProjectsSection';
import { PageMeta } from '../components/seo/PageMeta';
import {
  APPLE_EASE,
  CurtainReveal,
  EdgySlashTicker,
  GlitchHeading,
  KineticEdgyTitle,
  Magnetic,
  ScrollScaleHeading,
} from '../components/soty/MotionPrimitives';
import { useScrollDirector } from '../components/soty/ScrollDirector';
import { PillButton } from '../components/ui/PillButton';
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { useLanguage } from '../context/LanguageContext';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { sideProjects } from '../data/sideProjects';
import { skillGenres, skills } from '../data/skills';
import { uiText } from '../data/ui';

const DESKTOP_FINE_QUERY = '(min-width: 768px) and (pointer: fine)';

function subscribeFinePointer(callback: () => void) {
  const media = window.matchMedia(DESKTOP_FINE_QUERY);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function useFinePointer() {
  return useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia(DESKTOP_FINE_QUERY).matches,
    () => false,
  );
}

function HeroAct() {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { setCursor, resetCursor } = useScrollDirector();
  const heroRef = useRef<HTMLElement | null>(null);

  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -82]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.08]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setToastMsg(`${t(uiText.actions.copied)}: ${profile.email}`);
    } catch {
      setCopied(false);
      setToastMsg(profile.email);
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
      setToastMsg('');
    }, 2400);
  };

  return (
    <section ref={heroRef} id="profile" className="hero-act">
      <motion.div
        className="hero-act-inner"
        style={
          reducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity, scale: contentScale }
        }
      >
        <motion.div
          className="hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.68, ease: APPLE_EASE }}
        >
          <Magnetic strength={6}>
            <div className="hero-monogram">
              <span className="hero-monogram-ring" aria-hidden="true" />
              <span className="hero-monogram-text">{profile.monogram}</span>
              <span className="hero-monogram-dot" aria-hidden="true" />
            </div>
          </Magnetic>
          <span className="hero-eyebrow-copy">
            <span>01 // {t(profile.role)}</span>
            <span className="hero-eyebrow-loc">
              {profile.name} — {t(profile.location)}
            </span>
          </span>
        </motion.div>

        <h1 className="hero-display">
          <KineticEdgyTitle
            topLine="PHAM"
            bottomLine="HAIPHUC"
            scrollProgress={scrollYProgress}
            delay={0.74}
          />
        </h1>

        <motion.p
          className="hero-lead"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: APPLE_EASE }}
        >
          <strong className="font-semibold text-ink">
            {profile.company}
          </strong>{' '}
          <span className="font-mono text-[12px] text-muted">
            ({t(profile.yearsOfExperience)})
          </span>{' '}
          — {t(profile.bio)}
        </motion.p>

        <motion.div
          className="hero-meta-row"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.0, ease: APPLE_EASE }}
        >
          <motion.button
            type="button"
            className={`handle-btn${copied ? ' handle-btn-copied' : ''}`}
            onClick={handleCopyEmail}
            whileHover={reducedMotion ? undefined : { scale: 1.02 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            onMouseEnter={() => setCursor(copied ? 'COPIED ✓' : 'COPY', 'label')}
            onMouseLeave={resetCursor}
          >
            <span>{profile.email}</span>
            <span className="inline-grid h-3.5 w-3.5 place-items-center" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Check size={12} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Copy size={12} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </motion.button>

          <span className="availability-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{t(uiText.home.availableBadge)}</span>
          </span>
        </motion.div>

        <motion.div
          className="hero-footer-bar"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.08, ease: APPLE_EASE }}
        >
          <Magnetic strength={8}>
            <PillButton
              as="link"
              to="/projects"
              variant="accent"
              size="md"
              icon={<ArrowUpRight size={15} />}
              onMouseEnter={() => setCursor('PROJECTS ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              {t(uiText.actions.viewProjects)}
            </PillButton>
          </Magnetic>

          <PillButton
            as="a"
            href={profile.cvUrl[locale]}
            download
            variant="outlined"
            size="md"
            icon={<Download size={14} />}
            onMouseEnter={() => setCursor('CV PDF ↓', 'label')}
            onMouseLeave={resetCursor}
          >
            {t(uiText.actions.downloadCv)}
          </PillButton>

          <div className="flex items-center gap-2">
            <Magnetic strength={6}>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-square-btn"
                onMouseEnter={() => setCursor('GITHUB ↗', 'label')}
                onMouseLeave={resetCursor}
              >
                <GitHubIcon size={17} />
              </a>
            </Magnetic>
            <Magnetic strength={6}>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-square-btn"
                onMouseEnter={() => setCursor('LINKEDIN ↗', 'label')}
                onMouseLeave={resetCursor}
              >
                <LinkedInIcon size={17} />
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.a
          href="#featured-systems"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.25 }}
          className="mt-8 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[1.2px] text-muted transition-colors hover:text-ink"
        >
          <span>{t(uiText.actions.scrollExplore)}</span>
          <ArrowDown size={13} aria-hidden="true" />
        </motion.a>
      </motion.div>

      <div
        className={`toast${toastMsg ? ' toast-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </section>
  );
}

function TechStackAct() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const { setCursor, resetCursor } = useScrollDirector();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rowAX = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const rowBX = useTransform(scrollYProgress, [0, 1], [22, -22]);

  // Select 8 flagship skills (4 + 4) for balanced architectural rows
  const flagshipSkills = skills.filter((s) => s.level === 'core').slice(0, 8);
  const rowA = flagshipSkills.slice(0, 4);
  const rowB = flagshipSkills.slice(4, 8);
  const canDrag = isFinePointer && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="core-stack"
      aria-labelledby="home-stack-heading"
      className="stack-act"
    >
      <ScrollScaleHeading className="chapter-heading">
        <span className="chapter-code">04 // CORE TECH STACK</span>
        <div className="chapter-title-row">
          <h2 id="home-stack-heading" className="chapter-title">
            {t(uiText.home.topGenresTitle)}
          </h2>
          <div className="flex items-center gap-4">
            {canDrag && (
              <span className="chapter-count hidden sm:inline">
                {t(uiText.home.dragHint)}
              </span>
            )}
            <Link
              to="/skills"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[1px] text-muted-bright transition-colors hover:text-ink"
              onMouseEnter={() => setCursor('ALL SKILLS ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              <span>{t(uiText.actions.viewAll)}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </ScrollScaleHeading>

      <p className="section-intro">{t(uiText.home.topGenresSubtitle)}</p>

      <div className="stack-rows">
        <motion.div
          className="stack-grid"
          style={canDrag ? { x: rowAX } : undefined}
        >
          {rowA.map((skill) => (
            <motion.div
              key={skill.name}
              className={`chamfer-tile${canDrag ? ' chamfer-tile-draggable' : ''}`}
              drag={canDrag}
              dragSnapToOrigin
              dragElastic={0.22}
              whileDrag={canDrag ? { scale: 1.06, zIndex: 20 } : undefined}
              onMouseEnter={() => canDrag && setCursor('DRAG', 'label')}
              onMouseLeave={resetCursor}
            >
              <span className="chamfer-dot chamfer-dot-core" aria-hidden="true" />
              <span>{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="stack-grid"
          style={canDrag ? { x: rowBX } : undefined}
        >
          {rowB.map((skill) => (
            <motion.div
              key={skill.name}
              className={`chamfer-tile${canDrag ? ' chamfer-tile-draggable' : ''}`}
              drag={canDrag}
              dragSnapToOrigin
              dragElastic={0.22}
              whileDrag={canDrag ? { scale: 1.06, zIndex: 20 } : undefined}
              onMouseEnter={() => canDrag && setCursor('DRAG', 'label')}
              onMouseLeave={resetCursor}
            >
              <span className="chamfer-dot chamfer-dot-core" aria-hidden="true" />
              <span>{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Compact 4-Domain Architectural Index */}
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {skillGenres.map((genre, idx) => {
          const count = skills.filter((s) => s.genre === genre.id).length;
          return (
            <Link
              key={genre.id}
              to={`/skills?genre=${genre.id}`}
              className="group flex items-center justify-between gap-3 rounded-[2px] border border-outline bg-glass/80 px-4 py-3.5 transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-canvas"
              onMouseEnter={() => setCursor('EXPLORE ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] tracking-[1.2px] text-muted group-hover:text-canvas/70">
                  {String(idx + 1).padStart(2, '0')} // [{String(count).padStart(2, '0')}]
                </span>
                <span className="mt-0.5 block truncate font-edgy text-[13.5px] font-bold uppercase">
                  {t(genre.name)}
                </span>
              </div>
              <ArrowUpRight
                size={15}
                className="shrink-0 text-muted transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-canvas"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function HomePage() {
  const { locale, t } = useLanguage();
  const { setCursor, resetCursor } = useScrollDirector();

  const featuredProjects = projects.filter((p) => p.featured);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects;
  const latestRole = experiences[0];

  return (
    <div>
      <PageMeta title={t(uiText.nav.home)} description={t(profile.bio)} />

      {/* Act 1: Hero + 3D HP Chrome Sculpture */}
      <HeroAct />

      {/* Slanted Opposing Velocity Ticker */}
      <EdgySlashTicker />

      {/* Act 2: Featured Systems (Architectural Monolith Cards) */}
      <section
        id="featured-systems"
        aria-labelledby="home-projects-heading"
        className="home-act"
      >
        <ScrollScaleHeading className="chapter-heading">
          <span className="chapter-code">02 // FEATURED SYSTEMS</span>
          <div className="chapter-title-row">
            <h2 id="home-projects-heading" className="chapter-title">
              {t(uiText.home.quickPicksTitle)}
            </h2>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[1px] text-muted-bright transition-colors hover:text-ink"
              onMouseEnter={() => setCursor('VIEW ALL ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              <span>{t(uiText.actions.viewAll)}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </ScrollScaleHeading>

        <p className="section-intro">{t(uiText.home.quickPicksSubtitle)}</p>

        <ProjectGrid items={displayProjects} />
      </section>

      {/* Act 3: Live Side Projects (Open Hairline Ledger + Floating Preview) */}
      <div className="home-act">
        <SideProjectsSection
          items={sideProjects}
          eyebrow="03 // LIVE SHIPPED APPS"
          showLinkToProjects
        />
      </div>

      {/* Act 4: Core Tech Stack (Counter-Scrolling 45° Chamfered Tiles) */}
      <TechStackAct />

      {/* Act 5: Current Role Hairline Strip + Curtain Reveal Finale */}
      <section
        aria-labelledby="home-experience-heading"
        className="home-act pb-10"
      >
        {latestRole && (
          <div>
            <ScrollScaleHeading className="chapter-heading">
              <span className="chapter-code">05 // CURRENT ASSIGNMENT</span>
              <div className="chapter-title-row">
                <h2 id="home-experience-heading" className="chapter-title">
                  {t(uiText.home.latestRoleTitle)}
                </h2>
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[1px] text-muted-bright transition-colors hover:text-ink"
                  onMouseEnter={() => setCursor('TIMELINE ↗', 'label')}
                  onMouseLeave={resetCursor}
                >
                  <span>{t(uiText.home.seeTimeline)}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </ScrollScaleHeading>

            <Link
              to="/experience"
              className="group block rounded-[2px] border border-outline-strong bg-glass-strong/90 p-6 backdrop-blur-md transition-colors duration-200 hover:border-ink"
              onMouseEnter={() => setCursor('EXPERIENCE ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 bg-ink" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[1.2px] text-ink">
                    {t(latestRole.period)}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted">
                  {t(latestRole.location)}
                </span>
              </div>
              <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-heading text-[22px] font-bold uppercase leading-snug text-ink">
                    {t(latestRole.role)} — {latestRole.company}
                  </h3>
                  {latestRole.department && (
                    <p className="mt-1 font-mono text-[11.5px] uppercase tracking-[0.8px] text-muted">
                      // {t(latestRole.department)}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.8px] text-muted-bright transition-colors group-hover:text-ink">
                  <span>{t(uiText.home.seeTimeline)}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 max-w-[760px] text-[14.5px] leading-relaxed text-muted-bright">
                {t(latestRole.summary)}
              </p>
            </Link>
          </div>
        )}
      </section>

      <section aria-labelledby="finale-heading" className="finale-act">
        <CurtainReveal>
          <div className="finale-curtain-card">
            <span className="chapter-code">06 // INITIATE CONTACT</span>
            <GlitchHeading
              id="finale-heading"
              text={t(uiText.home.finaleTitle)}
              className="finale-display"
            />
            <p className="mx-auto mb-9 mt-4 max-w-[520px] text-[15px] leading-relaxed text-muted-bright">
              {t(uiText.home.finaleCopy)}
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <Magnetic strength={10}>
                <PillButton
                  as="link"
                  to="/contact"
                  variant="accent"
                  size="lg"
                  icon={<ArrowUpRight size={15} />}
                  onMouseEnter={() => setCursor('SAY HI ↗', 'label')}
                  onMouseLeave={resetCursor}
                >
                  {t(uiText.actions.contactMe)}
                </PillButton>
              </Magnetic>
              <PillButton
                as="a"
                href={profile.cvUrl[locale]}
                download
                variant="outlined"
                size="lg"
                icon={<Download size={14} />}
                onMouseEnter={() => setCursor('CV PDF ↓', 'label')}
                onMouseLeave={resetCursor}
              >
                {t(uiText.actions.downloadCv)}
              </PillButton>
            </div>
          </div>
        </CurtainReveal>
      </section>
    </div>
  );
}
