import { FolderGit2, Github, Lock } from 'lucide-react';
import { PROJECTS_DATA } from '../data/cvData';

export function ProjectsSection({ lang, copy, activeArea, viewMode }) {
  const isFiltered = activeArea !== 'all' && viewMode === 'filter';
  const isHighlighted = activeArea !== 'all' && viewMode === 'highlight';

  const visibleProjects = isFiltered
    ? PROJECTS_DATA.filter((project) => project.areas.includes(activeArea))
    : PROJECTS_DATA;

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-32 px-4 pt-16 sm:px-6">
      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {copy.projects.sectionTag}
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {copy.projects.sectionTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          {copy.projects.sectionSubtitle}
        </p>
      </div>

      {visibleProjects.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {copy.projects.noMatch}
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const matches = activeArea === 'all' || project.areas.includes(activeArea);
            const dimmed = isHighlighted && !matches;

            return (
              <article
                key={project.id}
                style={{ viewTransitionName: project.id }}
                className={`portfolio-card flex flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-6 transition-all duration-200 ${
                  dimmed
                    ? 'border-[var(--border-subtle)] opacity-45'
                    : isHighlighted && matches
                      ? 'border-[var(--accent-border)] shadow-md'
                      : 'border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        project.type === 'enterprise'
                          ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                          : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      }`}
                    >
                      {project.type === 'enterprise' ? (
                        <Lock className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>
                        {project.type === 'enterprise'
                          ? copy.projects.enterpriseBadge
                          : copy.projects.publicBadge}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description[lang]}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.url && (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>{copy.projects.viewGithub}</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
