import { useEffect } from 'react';
import { X, Printer, Pencil } from 'lucide-react';
import { SKILL_GROUPS, type FresherProfile, type ProjectSlot } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  profile: FresherProfile;
  projects: ProjectSlot[];
  onClose: () => void;
  onEditProfile: () => void;
}

export function ResumeModal({ open, profile, projects, onClose, onEditProfile }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0A0B]/55 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white border border-[#E4E4E7] rounded-2xl my-4 sm:my-8 overflow-hidden animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E4E4E7]">
          <h2 id="resume-modal-title" className="text-sm font-medium text-[#0A0A0B]">
            Resume preview
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                onClose();
                onEditProfile();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0A0A0B] border border-[#E4E4E7] hover:bg-[#F4F4F5] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              Edit details
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div id="resume-print-area" className="p-8 sm:p-10 space-y-6 text-[#0A0A0B]">
          {/* Header */}
          <div className="border-b border-[#E4E4E7] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                {profile.name}
              </h1>
              <p className="text-sm text-[#52525B] mt-1">{profile.targetRole}</p>
            </div>
            <div className="text-xs text-[#52525B] sm:text-right space-y-0.5 font-mono">
              <p>{profile.email}</p>
              <p>{profile.location}</p>
              {profile.githubUrl && <p>{profile.githubUrl.replace('https://', '')}</p>}
              {profile.linkedinUrl && <p>{profile.linkedinUrl.replace('https://', '')}</p>}
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-semibold text-[#1D4ED8] mb-1.5">Summary</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#52525B]">{profile.bio}</p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-semibold text-[#1D4ED8] mb-2">Education</h3>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <p className="text-sm font-semibold text-[#0A0A0B]">
                {profile.degree} — {profile.specialization}
              </p>
              <p className="text-xs font-mono tabular-nums text-[#71717A]">
                Class of {profile.graduationYear}
              </p>
            </div>
            <p className="text-xs text-[#52525B] mt-0.5">
              {profile.institution} · {profile.cgpa}
            </p>
            <p className="text-xs text-[#71717A] mt-1">Coursework: {profile.coursework}</p>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-semibold text-[#1D4ED8] mb-2.5">Projects</h3>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p className="text-sm font-semibold text-[#0A0A0B]">
                      {proj.title}{' '}
                      <span className="font-normal text-[#71717A] text-xs">
                        · {proj.stack.slice(0, 6).join(', ')}
                      </span>
                    </p>
                    <span className="text-xs font-mono tabular-nums text-[#71717A]">
                      {proj.year}
                    </span>
                  </div>
                  <p className="text-xs text-[#52525B] mt-0.5 leading-relaxed">{proj.tagline}</p>
                  {proj.engineeringHighlights.length > 0 && (
                    <ul className="list-disc pl-4 mt-1.5 space-y-1 text-xs text-[#52525B] leading-relaxed">
                      {proj.engineeringHighlights.slice(0, 3).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {(proj.liveUrl || proj.repoUrl) && (
                    <p className="text-[11px] font-mono text-[#71717A] mt-1">
                      {[proj.repoUrl && `GitHub: ${proj.repoUrl}`, proj.liveUrl && `Live: ${proj.liveUrl}`]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-semibold text-[#1D4ED8] mb-2">Technical skills</h3>
            <div className="space-y-1.5 text-xs leading-relaxed">
              {SKILL_GROUPS.map((group) => (
                <p key={group.number} className="text-[#52525B]">
                  <span className="font-semibold text-[#0A0A0B]">{group.domain}:</span>{' '}
                  {group.skills}
                </p>
              ))}
            </div>
          </div>

          {/* Learning Pathway */}
          <div className="pt-3 border-t border-[#E4E4E7]">
            <h3 className="text-xs font-semibold text-[#1D4ED8] mb-1.5">
              Certifications &amp; learning pathway
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-xs text-[#52525B]">
              {profile.certifications.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
