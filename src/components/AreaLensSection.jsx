import { CheckCircle2, Filter, RotateCcw, Sparkles } from 'lucide-react';
import { FOCUS_AREAS } from '../data/cvData';
import { AreaIcon } from './AreaIcon';

export function AreaLensSection({
  lang,
  copy,
  activeArea,
  onSelectArea,
  viewMode,
  onChangeViewMode,
  countsByArea,
}) {
  const currentArea = FOCUS_AREAS.find((a) => a.id === activeArea) || FOCUS_AREAS[0];
  const currentCounts = countsByArea[activeArea] || countsByArea.all;

  return (
    <>
      <section id="areas" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-16 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {copy.lens.sectionTag}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {copy.lens.sectionTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
              {copy.lens.sectionSubtitle}
            </p>
          </div>

          {activeArea !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectArea('all')}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.lens.resetBtn}</span>
            </button>
          )}
        </div>

        {/* 5 Focus Area Cards */}
        <div
          role="tablist"
          aria-label={copy.lens.sectionTitle}
          className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {FOCUS_AREAS.map((area) => {
            const selected = activeArea === area.id;
            const stats = countsByArea[area.id];
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectArea(area.id)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                  selected
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] shadow-md'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                        selected
                          ? 'border-[var(--accent-border)] bg-[var(--bg-surface)] text-[var(--accent)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <AreaIcon name={area.icon} className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                      {stats.roles} {copy.lens.rolesCount}
                    </span>
                  </div>
                  <h3
                    className={`mt-3 text-sm font-bold leading-snug ${
                      selected ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {area.label[lang]}
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  <span>{stats.certs} certs</span>
                  <span>·</span>
                  <span>{stats.skills} stack</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Spotlight Summary Banner */}
        <div className="mt-5 rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                  <AreaIcon name={currentArea.icon} className="h-3.5 w-3.5" />
                  <span>{currentArea.label[lang]}</span>
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {currentCounts.roles} {copy.lens.rolesCount} · {currentCounts.certs}{' '}
                  {copy.lens.certsCount} · {currentCounts.projects} {copy.lens.projectsCount} ·{' '}
                  {currentCounts.skills} {copy.lens.skillsCount}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {currentArea.tagline[lang]}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {currentArea.highlights[lang].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] sm:text-sm"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filter vs Highlight Mode Switch (only meaningful when a specific area is selected) */}
            {activeArea !== 'all' && (
              <div className="flex shrink-0 flex-col gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {copy.lens.modeLabel}
                </span>
                <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
                  <button
                    type="button"
                    onClick={() => onChangeViewMode('filter')}
                    aria-pressed={viewMode === 'filter'}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === 'filter'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.lens.modeFilter}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeViewMode('highlight')}
                    aria-pressed={viewMode === 'highlight'}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === 'highlight'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.lens.modeHighlight}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sticky Quick-Switch Lens Bar while browsing sections below */}
      <div className="sticky top-[61px] z-40 mt-8 border-y border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
          <span className="hidden shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] md:inline">
            {copy.lens.activeAreaPrefix}
          </span>
          <div className="flex items-center gap-1.5">
            {FOCUS_AREAS.map((area) => {
              const selected = activeArea === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onSelectArea(area.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    selected
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <AreaIcon name={area.icon} className="h-3.5 w-3.5" />
                  <span>{area.shortLabel[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
