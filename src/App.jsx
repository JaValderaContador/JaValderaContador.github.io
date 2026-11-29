import { useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  CERTIFICATIONS_DATA,
  EXPERIENCE_DATA,
  FOCUS_AREAS,
  PROJECTS_DATA,
  SKILLS_DATA,
} from './data/cvData';
import { UI_COPY } from './data/translations';
import { useTheme } from './hooks/useTheme';
import { useScrollProgressFallback } from './hooks/useScrollProgressFallback';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AreaLensSection } from './components/AreaLensSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';

function getInitialLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang && UI_COPY[paramLang]) return paramLang;

    const stored = localStorage.getItem('portfolio-lang');
    if (stored && UI_COPY[stored]) return stored;

    const browser = (navigator.language || 'es').slice(0, 2).toLowerCase();
    if (UI_COPY[browser]) return browser;
  } catch {
    // Fallback to Spanish
  }
  return 'es';
}

function getInitialArea() {
  try {
    const params = new URLSearchParams(window.location.search);
    const area = params.get('area');
    if (area && FOCUS_AREAS.some((a) => a.id === area)) return area;
  } catch {
    // Fallback to all
  }
  return 'all';
}

export default function App() {
  const { toggleTheme } = useTheme();
  useScrollProgressFallback('scroll-progress');

  const [lang, setLangState] = useState(getInitialLanguage);
  const [activeArea, setActiveArea] = useState(getInitialArea);
  const [viewMode, setViewMode] = useState('filter');

  const copy = UI_COPY[lang] || UI_COPY.es;

  const setLang = useCallback((nextLang) => {
    if (!UI_COPY[nextLang]) return;
    setLangState(nextLang);
    try {
      localStorage.setItem('portfolio-lang', nextLang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url);
    } catch {
      // Ignore URL/storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy.metaTitle;
  }, [lang, copy.metaTitle]);

  const runWithViewTransition = useCallback((updateFn) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => {
        flushSync(updateFn);
      });
    } else {
      updateFn();
    }
  }, []);

  const handleSelectArea = useCallback(
    (areaId) => {
      runWithViewTransition(() => {
        setActiveArea(areaId);
      });
      try {
        const url = new URL(window.location.href);
        if (areaId === 'all') {
          url.searchParams.delete('area');
        } else {
          url.searchParams.set('area', areaId);
        }
        window.history.replaceState({}, '', url);
      } catch {
        // Ignore URL errors
      }
    },
    [runWithViewTransition]
  );

  const handleChangeViewMode = useCallback(
    (nextMode) => {
      runWithViewTransition(() => {
        setViewMode(nextMode);
      });
    },
    [runWithViewTransition]
  );

  const countsByArea = useMemo(() => {
    const allRoles = EXPERIENCE_DATA.flatMap((org) => org.roles);
    const map = {};
    for (const area of FOCUS_AREAS) {
      if (area.id === 'all') {
        map.all = {
          roles: allRoles.length,
          certs: CERTIFICATIONS_DATA.length,
          projects: PROJECTS_DATA.length,
          skills: SKILLS_DATA.length,
        };
      } else {
        map[area.id] = {
          roles: allRoles.filter((r) => r.areas.includes(area.id)).length,
          certs: CERTIFICATIONS_DATA.filter((c) => c.areas.includes(area.id)).length,
          projects: PROJECTS_DATA.filter((p) => p.areas.includes(area.id)).length,
          skills: SKILLS_DATA.filter((s) => s.areas.includes(area.id)).length,
        };
      }
    }
    return map;
  }, []);

  return (
    <div data-area={activeArea} className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Decorative scroll progress bar driven by CSS scroll() with JS fallback */}
      <div id="scroll-progress" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)]"
      >
        {copy.skipToContent}
      </a>

      <Header lang={lang} setLang={setLang} copy={copy} toggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero
          lang={lang}
          copy={copy}
          activeArea={activeArea}
          onSelectArea={handleSelectArea}
        />

        <AreaLensSection
          lang={lang}
          copy={copy}
          activeArea={activeArea}
          onSelectArea={handleSelectArea}
          viewMode={viewMode}
          onChangeViewMode={handleChangeViewMode}
          countsByArea={countsByArea}
        />

        <ExperienceSection
          lang={lang}
          copy={copy}
          activeArea={activeArea}
          viewMode={viewMode}
        />

        <CertificationsSection
          lang={lang}
          copy={copy}
          activeArea={activeArea}
          viewMode={viewMode}
        />

        <ProjectsSection
          lang={lang}
          copy={copy}
          activeArea={activeArea}
          viewMode={viewMode}
        />

        <SkillsSection
          lang={lang}
          setLang={setLang}
          copy={copy}
          activeArea={activeArea}
          viewMode={viewMode}
        />

        <ContactFooter copy={copy} />
      </main>
    </div>
  );
}
