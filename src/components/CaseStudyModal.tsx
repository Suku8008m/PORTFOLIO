import { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, ExternalLink, Pencil } from 'lucide-react';
import type { ProjectSlot } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';

interface CaseStudyModalProps {
  project: ProjectSlot | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onEdit: (project: ProjectSlot) => void;
  showNav: boolean;
}

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  onEdit,
  showNav,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (showNav && e.key === 'ArrowLeft') onPrev();
      if (showNav && e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext, showNav]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0A0B]/55 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-[#E4E4E7] rounded-2xl my-4 sm:my-8 overflow-hidden animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E4E4E7]">
          <div className="text-xs text-[#52525B] truncate">
            <span className="font-mono text-[#71717A]">{project.slotLabel}</span>
            <span aria-hidden="true" className="mx-2 text-[#D4D4D8]">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true" className="mx-2 text-[#D4D4D8]">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                onClose();
                onEdit(project);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E4E4E7] text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit
            </button>
            {showNav && (
              <>
                <button
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={onNext}
                  aria-label="Next project"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#0A0A0B] text-white hover:bg-[#27272A] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-9">
          <div className="max-w-2xl">
            <h2
              id="case-study-modal-title"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] mt-2.5 leading-relaxed">
              {project.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-5 text-xs font-medium">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Live frontend <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[#0A0A0B] bg-white border border-[#E4E4E7] hover:border-[#0A0A0B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  GitHub repository <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.backendUrl && (
                <a
                  href={project.backendUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#52525B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                >
                  Backend API <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            {project.backendUrl && (
              <p className="text-[11px] text-[#71717A] mt-2.5">
                Hosted on Render free tier — initial load may take ~30s while the backend wakes up.
              </p>
            )}
          </div>

          <div className="rounded-xl overflow-hidden border border-[#E4E4E7]">
            <ProjectVisual project={project} />
          </div>

          {/* Spec Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-5 border-y border-[#E4E4E7]">
            <div>
              <p className="text-xs text-[#71717A] mb-1">Role</p>
              <p className="text-sm font-medium text-[#0A0A0B]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-[#71717A] mb-1">Status</p>
              <p className="text-sm font-medium text-[#0A0A0B]">{project.teamType}</p>
            </div>
            <div>
              <p className="text-xs text-[#71717A] mb-1">Category</p>
              <p className="text-sm font-medium text-[#0A0A0B]">{project.category}</p>
            </div>
            <div>
              <p className="text-xs text-[#71717A] mb-1">Year</p>
              <p className="text-sm font-medium text-[#0A0A0B] font-mono tabular-nums">
                {project.year}
              </p>
            </div>
          </div>

          {/* Architecture Flow */}
          {project.architecture && project.architecture.length > 0 && (
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0A0A0B] mb-4">
                System architecture overview
              </h3>
              <div className="grid sm:grid-cols-4 gap-3">
                {project.architecture.map((node, idx) => (
                  <div
                    key={node.title}
                    className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4"
                  >
                    <p className="text-[11px] font-mono tabular-nums text-[#1D4ED8] mb-1.5">
                      0{idx + 1} · {node.layer}
                    </p>
                    <p className="text-sm font-semibold text-[#0A0A0B]">{node.title}</p>
                    <p className="text-xs text-[#52525B] mt-1 leading-relaxed">{node.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-[#E4E4E7]">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0A0A0B] mb-2.5">
                Problem statement
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">{project.problemStatement}</p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0A0A0B] mb-2.5">
                Implementation approach
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">{project.solutionApproach}</p>
            </div>
          </div>

          {/* UX & Engineering Lists */}
          {(project.uxDecisions.length > 0 || project.engineeringHighlights.length > 0) && (
            <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-[#E4E4E7]">
              {project.uxDecisions.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0A0A0B] mb-3.5">
                    UI/UX decisions
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#52525B]">
                    {project.uxDecisions.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-xs tabular-nums text-[#1D4ED8] mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.engineeringHighlights.length > 0 && (
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0A0A0B] mb-3.5">
                    Key engineering features
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#52525B]">
                    {project.engineeringHighlights.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-xs tabular-nums text-[#71717A] mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Challenges Solved */}
          {project.challenges && project.challenges.length > 0 && (
            <div className="pt-6 border-t border-[#E4E4E7]">
              <h3 className="font-display text-lg font-semibold text-[#0A0A0B] mb-3.5">
                Challenges solved &amp; technical learnings
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.challenges.map((challenge, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4 text-sm leading-relaxed text-[#52525B]"
                  >
                    <span className="block font-mono text-[11px] tabular-nums text-[#1D4ED8] mb-1.5">
                      Challenge 0{idx + 1}
                    </span>
                    {challenge}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stack Footer */}
          <div className="pt-6 border-t border-[#E4E4E7]">
            <p className="text-xs text-[#71717A]">
              Full stack:{' '}
              <span className="text-[#0A0A0B] font-mono">{project.stack.join(' · ')}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
