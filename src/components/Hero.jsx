import { ArrowDownRight, FileText, Github, Linkedin, MapPin, Terminal } from 'lucide-react';
import { FOCUS_AREAS, PROFILE } from '../data/cvData';
import { AreaIcon } from './AreaIcon';

export function Hero({ lang, copy, activeArea, onSelectArea }) {
  const pillars = FOCUS_AREAS.filter((area) => area.id !== 'all');

  return (
    <section
      id="top"
      className="tech-grid-bg relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Subtle area-tinted ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-500"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--accent)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{copy.hero.eyebrow}</span>
            </div>

            <p className="mb-1 text-base font-medium text-[var(--text-secondary)]">
              {copy.hero.greeting}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.fullName}
            </h1>
            <p className="mt-3 font-mono text-sm font-medium text-[var(--accent)] sm:text-base">
              {copy.hero.roleLine}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {copy.hero.summary}
            </p>

            {/* Primary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#areas"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>{copy.hero.ctaExplore}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{copy.hero.ctaCv}</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>{copy.hero.ctaLinkedin}</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Profile / Identity Console Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xl shadow-black/5">
              {/* Top identity header */}
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-2xl font-bold tracking-tighter text-[var(--accent)]">
                  {PROFILE.monogram}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-[var(--bg-surface)] bg-emerald-400"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                    <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>profile.config.json</span>
                  </div>
                  <p className="mt-0.5 truncate text-base font-bold text-[var(--text-primary)]">
                    {PROFILE.shortName}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </p>
                </div>
              </div>

              {/* Quick Interactive Pillar Selector inside card */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                {pillars.map((pillar) => {
                  const selected = activeArea === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => {
                        onSelectArea(selected ? 'all' : pillar.id);
                      }}
                      className={`group flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                        selected
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <AreaIcon name={pillar.icon} className="h-4 w-4 shrink-0" />
                      <span className="truncate">{pillar.shortLabel[lang]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Quick Stats Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-4 lg:grid-cols-2">
                {copy.hero.quickStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 px-3.5 py-2.5"
                  >
                    <p className="font-mono text-xl font-bold text-[var(--text-primary)]">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
