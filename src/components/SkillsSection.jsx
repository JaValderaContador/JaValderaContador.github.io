import { Code, Globe2 } from 'lucide-react';
import { SKILLS_DATA, SPOKEN_LANGUAGES } from '../data/cvData';

export function SkillsSection({ lang, setLang, copy, activeArea, viewMode }) {
  const isFiltered = activeArea !== 'all' && viewMode === 'filter';
  const isHighlighted = activeArea !== 'all' && viewMode === 'highlight';

  const visibleSkills = isFiltered
    ? SKILLS_DATA.filter((skill) => skill.areas.includes(activeArea))
    : SKILLS_DATA;

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-32 px-4 pt-16 sm:px-6">
      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {copy.skills.sectionTag}
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {copy.skills.sectionTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          {copy.skills.sectionSubtitle}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Technical Skills */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-8">
          <div className="mb-5 flex items-center gap-2">
            <Code className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {copy.skills.techHeading}
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {visibleSkills.map((skill) => {
              const matches = activeArea === 'all' || skill.areas.includes(activeArea);
              const dimmed = isHighlighted && !matches;
              const safeId = skill.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

              return (
                <div
                  key={skill.name}
                  style={{ viewTransitionName: `skill-${safeId}` }}
                  className={`portfolio-card rounded-xl border p-3.5 transition-all ${
                    dimmed
                      ? 'border-[var(--border-subtle)] opacity-40'
                      : isHighlighted && matches
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]/50'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {skill.name}
                    </span>
                    <span className="shrink-0 rounded-md bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                      {copy.skills.levels[skill.levelKey]}
                    </span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                      style={{ width: `${skill.score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Languages Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-4">
          <div>
            <div className="mb-5 flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {copy.skills.langHeading}
              </h3>
            </div>

            <div className="space-y-4">
              {SPOKEN_LANGUAGES.map((item) => {
                const isCurrentLang = lang === item.code;
                return (
                  <div key={item.code} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {item.name[lang]}
                        </span>
                        {item.siteSupported && (
                          <button
                            type="button"
                            onClick={() => setLang(item.code)}
                            className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase transition-colors ${
                              isCurrentLang
                                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                                : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {item.code}
                          </button>
                        )}
                      </div>
                      <span className="font-mono text-xs text-[var(--text-secondary)]">
                        {copy.skills.levels[item.levelKey]}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {copy.skills.langSwitchHint}
          </p>
        </div>
      </div>
    </section>
  );
}
