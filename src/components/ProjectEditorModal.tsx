import { useEffect, useState, type FormEvent } from 'react';
import { X, Trash2 } from 'lucide-react';
import type { FresherProfile, ProjectCategory, ProjectSlot } from '../data/portfolioData';

interface ProjectEditorModalProps {
  open: boolean;
  project: ProjectSlot | null;
  isNew: boolean;
  onClose: () => void;
  onSave: (project: ProjectSlot) => void;
  onDelete?: (id: string) => void;
}

const CATEGORIES: Exclude<ProjectCategory, 'All'>[] = [
  'MERN Stack',
  'Frontend & UI/UX',
  'Core CS & APIs',
];

export function ProjectEditorModal({
  open,
  project,
  isNew,
  onClose,
  onSave,
  onDelete,
}: ProjectEditorModalProps) {
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<Exclude<ProjectCategory, 'All'>>('MERN Stack');
  const [year, setYear] = useState('');
  const [role, setRole] = useState('Solo Developer');
  const [teamType, setTeamType] = useState('Individual');
  const [stackText, setStackText] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [solutionApproach, setSolutionApproach] = useState('');
  const [uxText, setUxText] = useState('');
  const [engText, setEngText] = useState('');
  const [outcome, setOutcome] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open || !project) return;
    setTitle(project.isConfigured ? project.title : '');
    setTagline(project.isConfigured ? project.tagline : '');
    setCategory(project.category);
    setYear(project.year === 'Add year' ? new Date().getFullYear().toString() : project.year);
    setRole(project.role);
    setTeamType(project.teamType);
    setStackText(project.isConfigured ? project.stack.join(', ') : '');
    setProblemStatement(project.isConfigured ? project.problemStatement : '');
    setSolutionApproach(project.isConfigured ? project.solutionApproach : '');
    setUxText(project.isConfigured ? project.uxDecisions.join('\n') : '');
    setEngText(project.isConfigured ? project.engineeringHighlights.join('\n') : '');
    setOutcome(project.isConfigured ? project.outcome : '');
    setRepoUrl(project.repoUrl);
    setLiveUrl(project.liveUrl);
    setError('');
  }, [open, project]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || !project) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter your real project name before saving.');
      return;
    }
    if (!tagline.trim()) {
      setError('Please add a concise 1-line summary describing what the project does.');
      return;
    }

    const parsedStack = stackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedUx = uxText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedEng = engText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...project,
      id: project.id,
      slotLabel: project.slotLabel,
      isConfigured: true,
      title: title.trim(),
      tagline: tagline.trim(),
      category,
      year: year.trim() || new Date().getFullYear().toString(),
      role: role.trim() || 'Developer',
      teamType: teamType.trim() || 'Completed Build',
      stack: parsedStack.length > 0 ? parsedStack : ['Add stack'],
      problemStatement:
        problemStatement.trim() || 'Describe the problem this project solves and who it helps.',
      solutionApproach:
        solutionApproach.trim() || 'Explain your technical design, key trade-offs, and architecture.',
      uxDecisions: parsedUx,
      engineeringHighlights: parsedEng,
      challenges: project.challenges ?? [],
      outcome: outcome.trim() || 'Completed & documented',
      repoUrl: repoUrl.trim(),
      liveUrl: liveUrl.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0A0B]/55 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-editor-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E4E4E7] rounded-2xl my-4 sm:my-8 overflow-hidden animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E4E4E7]">
          <div>
            <h2 id="project-editor-title" className="font-display text-lg font-semibold text-[#0A0A0B]">
              {isNew ? 'Add your project' : `Edit ${project.slotLabel}`}
            </h2>
            <p className="text-xs text-[#71717A]">
              Saved only in your browser — recruiters see your real work clearly.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project editor"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="proj-title" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Project name (required)
              </label>
              <input
                id="proj-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your actual project name"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="proj-tagline" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                One-line recruiter summary (required)
              </label>
              <input
                id="proj-tagline"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="What problem does it solve and for whom? Keep it scannable."
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-cat" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Discipline
              </label>
              <select
                id="proj-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<ProjectCategory, 'All'>)}
                className="w-full h-11 px-3 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] focus:border-[#1D4ED8] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="proj-year" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Year
              </label>
              <input
                id="proj-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-role" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Your role
              </label>
              <input
                id="proj-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Full-Stack Developer"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-team" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Team size
              </label>
              <input
                id="proj-team"
                type="text"
                value={teamType}
                onChange={(e) => setTeamType(e.target.value)}
                placeholder="Solo / Team of 3"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="proj-stack" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Tech stack (comma-separated)
              </label>
              <input
                id="proj-stack"
                type="text"
                value={stackText}
                onChange={(e) => setStackText(e.target.value)}
                placeholder="React, TypeScript, Node.js, PostgreSQL"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-[#E4E4E7]">
            <div>
              <label htmlFor="proj-problem" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Problem statement
              </label>
              <textarea
                id="proj-problem"
                rows={2}
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="Why did you build this? What friction or gap did you identify?"
                className="w-full p-3 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label htmlFor="proj-solution" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Solution &amp; architecture approach
              </label>
              <textarea
                id="proj-solution"
                rows={2}
                value={solutionApproach}
                onChange={(e) => setSolutionApproach(e.target.value)}
                placeholder="Briefly describe how the app works, data flow, and key technical choices."
                className="w-full p-3 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label htmlFor="proj-ux" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                UI/UX decisions (one point per line)
              </label>
              <textarea
                id="proj-ux"
                rows={2}
                value={uxText}
                onChange={(e) => setUxText(e.target.value)}
                placeholder="Mobile-first responsive layout&#10;Clear inline validation errors"
                className="w-full p-3 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label htmlFor="proj-eng" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Engineering highlights &amp; challenges solved (one point per line)
              </label>
              <textarea
                id="proj-eng"
                rows={2}
                value={engText}
                onChange={(e) => setEngText(e.target.value)}
                placeholder="Designed normalized SQL schema with indexed lookups&#10;Handled API failures with retry states"
                className="w-full p-3 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label htmlFor="proj-outcome" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Outcome, feedback, or key takeaway
              </label>
              <input
                id="proj-outcome"
                type="text"
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="e.g., Deployed live · Tested with 15 peers · Finalist in campus showcase"
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-[#E4E4E7]">
            <div>
              <label htmlFor="proj-repo" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                GitHub repository URL
              </label>
              <input
                id="proj-repo"
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-live" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Live demo URL
              </label>
              <input
                id="proj-live"
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-[#B91C1C]" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#E4E4E7]">
            {!isNew && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(project.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] rounded-lg transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear slot
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#52525B] hover:text-[#0A0A0B] rounded-lg border border-[#E4E4E7] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
              >
                Save project
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ProfileEditorModalProps {
  open: boolean;
  profile: FresherProfile;
  onClose: () => void;
  onSave: (profile: FresherProfile) => void;
}

export function ProfileEditorModal({ open, profile, onClose, onSave }: ProfileEditorModalProps) {
  const [form, setForm] = useState<FresherProfile>(profile);
  const [certText, setCertText] = useState('');

  useEffect(() => {
    if (open) {
      setForm(profile);
      setCertText(profile.certifications.join('\n'));
    }
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const update = (key: keyof FresherProfile, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const certs = certText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    onSave({
      ...form,
      name: form.name.trim() || profile.name,
      email: form.email.trim() || profile.email,
      certifications: certs.length > 0 ? certs : profile.certifications,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0A0B]/55 backdrop-blur-[2px] p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-editor-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E4E4E7] rounded-2xl my-4 sm:my-8 overflow-hidden animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E4E4E7]">
          <div>
            <h2 id="profile-editor-title" className="font-display text-lg font-semibold text-[#0A0A0B]">
              Edit your fresher profile
            </h2>
            <p className="text-xs text-[#71717A]">
              Updates your portfolio and printable resume automatically.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close profile editor"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pf-name" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Full name
              </label>
              <input
                id="pf-name"
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-email" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Email address
              </label>
              <input
                id="pf-email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-role" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Target role
              </label>
              <input
                id="pf-role"
                type="text"
                value={form.targetRole}
                onChange={(e) => update('targetRole', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-avail" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Joining availability
              </label>
              <input
                id="pf-avail"
                type="text"
                value={form.availability}
                onChange={(e) => update('availability', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-loc" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Current location
              </label>
              <input
                id="pf-loc"
                type="text"
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-langs" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Primary languages
              </label>
              <input
                id="pf-langs"
                type="text"
                value={form.primaryLanguages}
                onChange={(e) => update('primaryLanguages', e.target.value)}
                placeholder="Java, TypeScript, Python"
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-[#E4E4E7]">
            <div className="sm:col-span-2">
              <label htmlFor="pf-degree" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Degree &amp; branch
              </label>
              <input
                id="pf-degree"
                type="text"
                value={form.degree}
                onChange={(e) => update('degree', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="pf-inst" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                College / University
              </label>
              <input
                id="pf-inst"
                type="text"
                value={form.institution}
                onChange={(e) => update('institution', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-grad" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Graduation year
              </label>
              <input
                id="pf-grad"
                type="text"
                value={form.graduationYear}
                onChange={(e) => update('graduationYear', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-cgpa" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                CGPA / Percentage
              </label>
              <input
                id="pf-cgpa"
                type="text"
                value={form.cgpa}
                onChange={(e) => update('cgpa', e.target.value)}
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-dsa" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                DSA problems solved
              </label>
              <input
                id="pf-dsa"
                type="text"
                value={form.dsaSolved}
                onChange={(e) => update('dsaSolved', e.target.value)}
                placeholder="e.g., 250+"
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-contest" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                Coding rating / highlight
              </label>
              <input
                id="pf-contest"
                type="text"
                value={form.contestStanding}
                onChange={(e) => update('contestStanding', e.target.value)}
                placeholder="Optional"
                className="w-full h-11 px-3.5 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 pt-3 border-t border-[#E4E4E7]">
            <div>
              <label htmlFor="pf-gh" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                GitHub URL
              </label>
              <input
                id="pf-gh"
                type="url"
                value={form.githubUrl}
                onChange={(e) => update('githubUrl', e.target.value)}
                placeholder="https://github.com/..."
                className="w-full h-10 px-3 text-xs border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-li" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                LinkedIn URL
              </label>
              <input
                id="pf-li"
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => update('linkedinUrl', e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="w-full h-10 px-3 text-xs border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="pf-lc" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                LeetCode URL
              </label>
              <input
                id="pf-lc"
                type="url"
                value={form.leetcodeUrl}
                onChange={(e) => update('leetcodeUrl', e.target.value)}
                placeholder="https://leetcode.com/..."
                className="w-full h-10 px-3 text-xs border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pf-certs" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
              Certifications, hackathons &amp; achievements (one per line)
            </label>
            <textarea
              id="pf-certs"
              rows={3}
              value={certText}
              onChange={(e) => setCertText(e.target.value)}
              className="w-full p-3 text-sm border border-[#E4E4E7] rounded-lg focus:border-[#1D4ED8] focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#E4E4E7]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#52525B] hover:text-[#0A0A0B] rounded-lg border border-[#E4E4E7]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
            >
              Save profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
