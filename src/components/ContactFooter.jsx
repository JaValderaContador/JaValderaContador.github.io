import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/cvData';

export function ContactFooter({ copy }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-32 px-4 pb-20 pt-16 sm:px-6">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {copy.contact.sectionTag}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {copy.contact.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {copy.contact.sectionSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email Card with Copy + Mailto */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        <span>{copy.contact.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>{copy.contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
                  {copy.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-0.5 block break-all font-mono text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-4 transition-all hover:border-[var(--accent-border)] hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
                  {copy.contact.linkedinLabel}
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  in/javier-valdera-contador
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-4 transition-all hover:border-[var(--accent-border)] hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-medium text-[var(--text-muted)]">
                  {copy.contact.githubLabel}
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  github.com/JaValderaContador
                </p>
              </div>
            </a>

            {/* CV PDF Card */}
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 transition-all hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent)]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-medium text-[var(--text-secondary)]">
                  {copy.contact.cvLabel}
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                  {copy.contact.cvAction}
                </p>
              </div>
            </a>
          </div>

          <p className="mt-6 flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>{copy.contact.locationNote}</span>
          </p>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center font-mono text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {copy.footer.rights}
          </p>
          <p>{copy.footer.builtWith}</p>
        </div>
      </footer>
    </>
  );
}
