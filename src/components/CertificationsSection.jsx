import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/cvData';

export function CertificationsSection({ lang, copy, activeArea, viewMode }) {
  const isFiltered = activeArea !== 'all' && viewMode === 'filter';
  const isHighlighted = activeArea !== 'all' && viewMode === 'highlight';

  const visibleCerts = isFiltered
    ? CERTIFICATIONS_DATA.filter((cert) => cert.areas.includes(activeArea))
    : CERTIFICATIONS_DATA;

  return (
    <section id="certifications" className="mx-auto max-w-6xl scroll-mt-32 px-4 pt-16 sm:px-6">
      <div className="mb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          {copy.certifications.sectionTag}
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {copy.certifications.sectionTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          {copy.certifications.sectionSubtitle}
        </p>
      </div>

      {visibleCerts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {copy.certifications.noMatch}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => {
            const matches = activeArea === 'all' || cert.areas.includes(activeArea);
            const dimmed = isHighlighted && !matches;

            return (
              <article
                key={cert.id}
                style={{ viewTransitionName: cert.id }}
                className={`portfolio-card group flex flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-5 transition-all duration-200 ${
                  dimmed
                    ? 'border-[var(--border-subtle)] opacity-45'
                    : isHighlighted && matches
                      ? 'border-[var(--accent-border)] shadow-md'
                      : 'border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      <span>{cert.category[lang]}</span>
                    </span>
                    <span className="font-mono text-xs font-medium text-[var(--text-muted)]">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                  <a
                    href={cert.credlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                  >
                    <span>{copy.certifications.verifyLink}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
