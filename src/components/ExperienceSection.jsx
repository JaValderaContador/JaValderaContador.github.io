import { Briefcase, Building2, GraduationCap, MapPin, TrendingUp } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA, FOCUS_AREAS } from '../data/cvData';

const AREA_MAP = Object.fromEntries(FOCUS_AREAS.map((a) => [a.id, a]));

export function ExperienceSection({ lang, copy, activeArea, viewMode }) {
  const isFiltered = activeArea !== 'all' && viewMode === 'filter';
  const isHighlighted = activeArea !== 'all' && viewMode === 'highlight';

  const visibleExperiences = EXPERIENCE_DATA.map((org) => {
    const matchingRoles = isFiltered
      ? org.roles.filter((role) => role.areas.includes(activeArea))
      : org.roles;
    return { ...org, visibleRoles: matchingRoles };
  }).filter((org) => !isFiltered || org.visibleRoles.length > 0);

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-32 px-4 pt-16 sm:px-6">
      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {copy.experience.sectionTag}
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {copy.experience.sectionTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          {copy.experience.sectionSubtitle}
        </p>
      </div>

      {/* Work & Academic Timeline */}
      {visibleExperiences.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {copy.experience.noMatch}
        </div>
      ) : (
        <div className="space-y-5">
          {visibleExperiences.map((org) => {
            const orgMatches = activeArea === 'all' || org.areas.includes(activeArea);
            const dimmed = isHighlighted && !orgMatches;

            return (
              <article
                key={org.id}
                style={{ viewTransitionName: `exp-${org.id}` }}
                className={`portfolio-card rounded-2xl border bg-[var(--bg-surface)] p-5 transition-all duration-200 sm:p-6 ${
                  dimmed
                    ? 'border-[var(--border-subtle)] opacity-45'
                    : isHighlighted && orgMatches
                      ? 'border-[var(--accent-border)] shadow-md'
                      : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {/* Org Header */}
                <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Building2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
                        {org.organization}
                      </h3>
                      {org.hasProgression && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                          <TrendingUp className="h-3 w-3" aria-hidden="true" />
                          <span>{copy.experience.progressionBadge}</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{org.location}</span>
                    </p>
                  </div>

                  <span className="w-fit rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                    {org.overallPeriod[lang]}
                  </span>
                </div>

                {/* Roles inside Organization */}
                <div className="mt-4 space-y-5">
                  {org.visibleRoles.map((role) => {
                    const roleMatches = activeArea === 'all' || role.areas.includes(activeArea);
                    const roleDimmed = isHighlighted && !roleMatches;
                    const visibleBullets = isFiltered
                      ? role.bullets.filter((b) => b.areas.includes(activeArea))
                      : role.bullets;
                    const bulletsToRender = visibleBullets.length > 0 ? visibleBullets : role.bullets;

                    return (
                      <div
                        key={role.id}
                        className={`relative pl-4 transition-opacity ${
                          org.visibleRoles.length > 1
                            ? 'border-l-2 border-[var(--border-subtle)]'
                            : 'border-l-2 border-[var(--accent-border)]'
                        } ${roleDimmed ? 'opacity-45' : ''}`}
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                          <h4 className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                            <Briefcase className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                            <span>{role.title[lang]}</span>
                          </h4>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {role.period[lang]}
                          </span>
                        </div>

                        <ul className="mt-2.5 space-y-2">
                          {bulletsToRender.map((bullet, idx) => {
                            const bulletMatches =
                              activeArea !== 'all' && bullet.areas.includes(activeArea);
                            return (
                              <li
                                key={`${role.id}-b-${idx}`}
                                className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                                  isHighlighted && bulletMatches
                                    ? 'font-medium text-[var(--text-primary)]'
                                    : isHighlighted && !bulletMatches
                                      ? 'text-[var(--text-muted)]'
                                      : 'text-[var(--text-secondary)]'
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                    bulletMatches
                                      ? 'bg-[var(--accent)]'
                                      : 'bg-[var(--border-strong)]'
                                  }`}
                                />
                                <span>{bullet.text[lang]}</span>
                              </li>
                            );
                          })}
                        </ul>

                        {/* Area Tags on each role */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {role.areas.map((areaId) => {
                            const areaObj = AREA_MAP[areaId];
                            if (!areaObj) return null;
                            const isActiveTag = activeArea === areaId;
                            return (
                              <span
                                key={areaId}
                                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                                  isActiveTag
                                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-muted)]'
                                }`}
                              >
                                {areaObj.shortLabel[lang]}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Education Sub-section */}
      <div className="mt-12">
        <div className="mb-4 flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
          <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
            {copy.experience.educationTitle}
          </h3>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {EDUCATION_DATA.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-[var(--text-primary)]">
                    {edu.degree[lang]}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
                <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]">
                  {edu.period[lang]}
                </span>
              </div>
              {edu.details && (
                <p className="mt-3 text-sm text-[var(--text-secondary)]">{edu.details[lang]}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
