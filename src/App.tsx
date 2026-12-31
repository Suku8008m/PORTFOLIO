import { useState, useMemo, useEffect } from 'react';
import {
  ArrowUpRight,
  Copy,
  Check,
  Menu,
  X,
  Plus,
  Pencil,
  ExternalLink,
} from 'lucide-react';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECT_SLOTS,
  CONCEPT_IDEAS,
  PROFILE_STORAGE_KEY,
  PROJECTS_STORAGE_KEY,
  SKILL_GROUPS,
  BUILD_PRINCIPLES,
  type FresherProfile,
  type ProjectCategory,
  type ProjectSlot,
} from './data/portfolioData';
import { HeroShowcase } from './components/HeroShowcase';
import { ProjectVisual } from './components/ProjectVisuals';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactDrawer } from './components/ContactDrawer';
import { ProjectEditorModal, ProfileEditorModal } from './components/ProjectEditorModal';

const FILTERS: ProjectCategory[] = [
  'All',
  'MERN Stack',
  'Frontend & UI/UX',
  'Core CS & APIs',
];

function loadStoredProfile(): FresherProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<FresherProfile>) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadStoredProjects(): ProjectSlot[] {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROJECT_SLOTS;
    const parsed = JSON.parse(raw) as ProjectSlot[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PROJECT_SLOTS;
  } catch {
    return DEFAULT_PROJECT_SLOTS;
  }
}

export default function App() {
  const [profile, setProfile] = useState<FresherProfile>(loadStoredProfile);
  const [projects, setProjects] = useState<ProjectSlot[]>(loadStoredProjects);

  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectSlot | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);

  const [profileEditorOpen, setProfileEditorOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerCopied, setFooterCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage errors
    }
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter, projects]);

  const selectedProject = useMemo(
    () => (selectedProjectId ? projects.find((p) => p.id === selectedProjectId) ?? null : null),
    [selectedProjectId, projects]
  );

  const handleStepProject = (direction: -1 | 1) => {
    if (!selectedProjectId || filteredProjects.length <= 1) return;
    const idx = filteredProjects.findIndex((p) => p.id === selectedProjectId);
    const safeIdx = idx === -1 ? 0 : idx;
    const nextIdx = (safeIdx + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  };

  const handleOpenAddProject = () => {
    const nextNumber = String(projects.length + 1).padStart(2, '0');
    const blank: ProjectSlot = {
      id: `proj-${Date.now()}`,
      slotLabel: nextNumber,
      isConfigured: false,
      title: '',
      tagline: '',
      category: 'MERN Stack',
      year: new Date().getFullYear().toString(),
      role: 'Full-Stack Developer',
      teamType: 'Completed Build',
      stack: [],
      problemStatement: '',
      solutionApproach: '',
      uxDecisions: [],
      engineeringHighlights: [],
      challenges: [],
      outcome: '',
      repoUrl: '',
      liveUrl: '',
    };
    setIsAddingProject(true);
    setEditingProject(blank);
  };

  const handleEditProject = (project: ProjectSlot) => {
    setIsAddingProject(false);
    setEditingProject(project);
  };

  const handleSaveProject = (saved: ProjectSlot) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      if (exists) {
        return prev.map((p) => (p.id === saved.id ? { ...p, ...saved } : p));
      }
      return [...prev, saved];
    });
  };

  const handleDeleteProject = (id: string) => {
    if (projects.length <= 1) return;
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleCopyFooterEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setFooterCopied(true);
      window.setTimeout(() => setFooterCopied(false), 2200);
    } catch {
      setFooterCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0B] flex flex-col">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/92 backdrop-blur-md border-b border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#0A0A0B] whitespace-nowrap shrink-0"
          >
            {profile.name}
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
            aria-label="Primary navigation"
          >
            <a
              href="#projects"
              className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Skills
            </a>
            <a
              href="#education"
              className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Education
            </a>
            <button
              onClick={() => setResumeOpen(true)}
              className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Resume
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setContactOpen(true)}
              className="px-4 py-2 text-xs font-medium text-white bg-[#0A0A0B] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </button>
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#0A0A0B] bg-white"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-[#E4E4E7] bg-white px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#52525B]"
            aria-label="Mobile navigation"
          >
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#0A0A0B]">
              Projects
            </a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#0A0A0B]">
              Skills
            </a>
            <a href="#education" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#0A0A0B]">
              Education
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
              className="py-1.5 text-left hover:text-[#0A0A0B]"
            >
              Resume
            </button>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 1. Hero Section */}
        <section className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch animate-settle">
              <div className="lg:col-span-7 flex flex-col justify-center py-2">
                <p className="text-xs font-medium text-[#52525B] mb-5">
                  B.Tech CSE (AI &amp; ML) · 2027 · {profile.targetRole}
                </p>

                <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#0A0A0B] text-balance mb-6">
                  {profile.headline}
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#52525B] max-w-[56ch] mb-9">
                  {profile.bio}
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    View BookMyDoctor
                  </a>
                  <button
                    onClick={() => setResumeOpen(true)}
                    className="py-2 text-sm font-medium text-[#0A0A0B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#D4D4D8] hover:decoration-[#1D4ED8]"
                  >
                    Resume PDF
                  </button>
                  <button
                    onClick={() => setProfileEditorOpen(true)}
                    className="py-2 text-sm font-medium text-[#52525B] hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
                  >
                    Edit profile
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroShowcase profile={profile} configuredCount={projects.length} />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Completed Projects Showcase (Flagship BookMyDoctor + scalable grid) */}
        <section id="projects" className="py-20 sm:py-24 border-t border-[#E4E4E7] bg-white">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8] mb-2.5">Completed work</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                  Shipped full-stack project &amp; engineering brief.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
                {projects.length > 1 && (
                  <div
                    className="inline-flex items-center gap-1 p-1 bg-[#F4F4F5] border border-[#E4E4E7] rounded-lg overflow-x-auto max-w-full"
                    role="tablist"
                    aria-label="Filter projects"
                  >
                    {FILTERS.map((filter) => {
                      const active = activeFilter === filter;
                      return (
                        <button
                          key={filter}
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveFilter(filter)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white text-[#0A0A0B] shadow-xs'
                              : 'text-[#52525B] hover:text-[#0A0A0B]'
                          }`}
                        >
                          {filter}
                        </button>
                      );
                    })}
                  </div>
                )}

                <button
                  onClick={handleOpenAddProject}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0A0A0B] bg-white border border-[#E4E4E7] hover:border-[#0A0A0B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add project
                </button>
              </div>
            </div>

            {/* Project Cards: First flagship spans full width as a rich split editorial plate */}
            <div className="space-y-6">
              {filteredProjects.map((project, idx) => {
                const isFeatured = idx === 0 && project.isFlagship;

                if (isFeatured) {
                  return (
                    <article
                      key={project.id}
                      className="group bg-[#FAFAFA] border border-[#E4E4E7] hover:border-[#A1A1AA] rounded-2xl overflow-hidden grid lg:grid-cols-12 items-stretch transition-colors shadow-[0_1px_3px_rgba(10,10,11,0.03)]"
                    >
                      <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#E4E4E7]">
                        <ProjectVisual project={project} featured />
                      </div>

                      <div className="lg:col-span-6 p-7 sm:p-9 bg-white flex flex-col justify-between gap-7">
                        <div>
                          <div className="flex items-center justify-between gap-3 text-xs text-[#71717A] mb-3">
                            <span>
                              Flagship project · {project.category} ·{' '}
                              <span className="font-mono tabular-nums">{project.year}</span>
                            </span>
                            <span className="font-mono text-[#1D4ED8] font-medium">Live</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProjectId(project.id)}
                            className="text-left group/title w-full"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0B] group-hover/title:text-[#1D4ED8] transition-colors">
                                {project.title}
                              </h3>
                              <ArrowUpRight className="w-5 h-5 text-[#A1A1AA] group-hover/title:text-[#1D4ED8] shrink-0 mt-1.5 transition-colors" />
                            </div>
                          </button>

                          <p className="text-sm sm:text-[15px] leading-relaxed text-[#52525B] mt-3">
                            {project.tagline}
                          </p>

                          {/* Verified Architecture Highlight Trio */}
                          <div className="grid grid-cols-3 gap-4 my-6 py-4 border-y border-[#E4E4E7]">
                            <div>
                              <p className="font-display text-lg sm:text-xl font-semibold text-[#0A0A0B] tabular-nums">
                                3 Roles
                              </p>
                              <p className="text-[11px] text-[#71717A] mt-0.5">
                                Patient · Doctor · Admin
                              </p>
                            </div>
                            <div>
                              <p className="font-display text-lg sm:text-xl font-semibold text-[#0A0A0B] tabular-nums">
                                15-min
                              </p>
                              <p className="text-[11px] text-[#71717A] mt-0.5">
                                Slot hold &amp; cleanup
                              </p>
                            </div>
                            <div>
                              <p className="font-display text-lg sm:text-xl font-semibold text-[#0A0A0B] tabular-nums">
                                3-min
                              </p>
                              <p className="text-[11px] text-[#71717A] mt-0.5">
                                Brevo OTP + JWT
                              </p>
                            </div>
                          </div>

                          <p className="text-xs font-mono text-[#71717A]">
                            {project.stack.slice(0, 8).join(' · ')}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-[#F4F4F5] space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-medium">
                            <div className="flex flex-wrap items-center gap-4">
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                              >
                                Live app <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#0A0A0B] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                              >
                                GitHub <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>

                            <div className="flex items-center gap-4">
                              <button
                                onClick={() => handleEditProject(project)}
                                className="inline-flex items-center gap-1 text-[#71717A] hover:text-[#0A0A0B] whitespace-nowrap shrink-0"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                Edit
                              </button>
                              <button
                                onClick={() => setSelectedProjectId(project.id)}
                                className="text-[#0A0A0B] hover:text-[#1D4ED8] underline underline-offset-4 decoration-[#D4D4D8] hover:decoration-[#1D4ED8] whitespace-nowrap shrink-0"
                              >
                                Read case study
                              </button>
                            </div>
                          </div>
                          {project.backendUrl && (
                            <p className="text-[11px] text-[#71717A]">
                              Hosted on Render free tier — first request may take ~30s to wake up.
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.id}
                    className="group bg-white border border-[#E4E4E7] hover:border-[#A1A1AA] rounded-2xl overflow-hidden grid md:grid-cols-12 items-stretch transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#E4E4E7]"
                    >
                      <ProjectVisual project={project} />
                    </button>
                    <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#71717A] mb-2">
                          {project.category} · <span className="font-mono tabular-nums">{project.year}</span>
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#0A0A0B]">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#52525B] mt-2 leading-relaxed">
                          {project.tagline}
                        </p>
                        <p className="text-xs font-mono text-[#71717A] mt-3">
                          {project.stack.join(' · ')}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#F4F4F5] flex items-center justify-between gap-4 text-xs font-medium">
                        <div className="flex items-center gap-4">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
                            >
                              Live <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#0A0A0B] hover:text-[#1D4ED8]"
                            >
                              GitHub <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <button
                          onClick={() => setSelectedProjectId(project.id)}
                          className="text-[#52525B] hover:text-[#0A0A0B]"
                        >
                          Case study
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Clearly Labeled Exploring / Upcoming Project Concepts */}
            <div className="mt-16 pt-12 border-t border-[#E4E4E7]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                <h3 className="font-display text-xl font-semibold text-[#0A0A0B]">
                  Upcoming concepts &amp; areas being explored
                </h3>
                <p className="text-xs text-[#71717A]">
                  Shortlisted design concepts (not yet built or deployed)
                </p>
              </div>
              <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
                {CONCEPT_IDEAS.map((idea) => (
                  <div
                    key={idea.index}
                    className="py-4 px-2 -mx-2 rounded-lg grid sm:grid-cols-12 gap-2 sm:gap-4 items-baseline text-sm transition-colors hover:bg-[#FAFAFA]"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#1D4ED8]">
                        {idea.index}
                      </span>
                      <span className="font-medium text-[#0A0A0B]">{idea.name}</span>
                    </div>
                    <p className="sm:col-span-6 text-[#52525B]">{idea.summary}</p>
                    <span className="sm:col-span-2 sm:text-right text-xs text-[#71717A]">
                      {idea.domain}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Technical Skills: Languages, MERN, Security/Integrations & CS Core */}
        <section id="skills" className="py-20 sm:py-24 border-t border-[#E4E4E7]">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#1D4ED8] mb-2.5">Technical stack</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                  MERN stack, security practices, and CS fundamentals.
                </h2>
              </div>
              <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#52525B]">
                Grounded in C++ problem-solving, core computer science coursework, and practical
                full-stack architecture deployed in production.
              </p>
            </div>

            <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.number}
                  className="py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-[#1D4ED8] shrink-0">
                      {group.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0A0A0B]">
                        {group.domain}
                      </h3>
                      <p className="text-xs text-[#71717A] mt-0.5">{group.subtitle}</p>
                    </div>
                  </div>
                  <p className="md:col-span-8 text-sm sm:text-[15px] leading-relaxed text-[#52525B]">
                    {group.skills}
                  </p>
                </div>
              ))}
            </div>

            {/* Concise 4-Step Engineering Approach */}
            <div className="mt-16 pt-12 border-t border-[#E4E4E7]">
              <p className="text-xs font-medium text-[#71717A] mb-7">Engineering approach</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {BUILD_PRINCIPLES.map((item) => (
                  <div key={item.step}>
                    <span className="font-mono text-xs tabular-nums text-[#1D4ED8]">
                      {item.step}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#0A0A0B] mt-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#52525B] mt-1.5">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Education, Learning Pathway & Verified Profiles */}
        <section id="education" className="py-20 sm:py-24 border-t border-[#E4E4E7] bg-white">
          <div className="max-w-6xl mx-auto px-6 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <p className="text-xs font-medium text-[#1D4ED8] mb-2.5">Education</p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                    Academic background &amp; specialization.
                  </h2>
                </div>

                <div className="border-y border-[#E4E4E7] py-6 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-display text-xl font-semibold text-[#0A0A0B]">
                      {profile.degree} ({profile.specialization})
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-[#71717A]">
                      Class of {profile.graduationYear}
                    </span>
                  </div>
                  <p className="text-sm text-[#52525B]">
                    {profile.institution} · {profile.cgpa}
                  </p>
                  <p className="text-xs leading-relaxed text-[#71717A] pt-1">
                    {profile.coursework}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#71717A]">
                    Learning pathway &amp; credentials
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#52525B]">
                    {profile.certifications.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-xs text-[#71717A] mt-0.5 shrink-0">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-2xl p-6 sm:p-7 space-y-5">
                  <p className="text-xs font-medium text-[#1D4ED8]">
                    Verified profiles &amp; readiness
                  </p>
                  <div className="space-y-2">
                    <p className="text-[11px] text-[#71717A]">Primary languages</p>
                    <p className="text-sm leading-relaxed font-medium text-[#0A0A0B]">
                      {profile.primaryLanguages}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E4E4E7] space-y-2.5 text-xs">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between text-[#0A0A0B] hover:text-[#1D4ED8] transition-colors py-1"
                    >
                      <span className="font-medium">GitHub · Suku8008m</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between text-[#0A0A0B] hover:text-[#1D4ED8] transition-colors py-1"
                    >
                      <span className="font-medium">LinkedIn · sukumar-kamapalli</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    {profile.leetcodeUrl && (
                      <a
                        href={profile.leetcodeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between text-[#0A0A0B] hover:text-[#1D4ED8] transition-colors py-1"
                      >
                        <span className="font-medium">LeetCode profile</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="bg-[#F4F4F5] border border-[#E4E4E7] rounded-2xl p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0A0A0B]">One-page resume</p>
                    <p className="text-xs text-[#52525B] mt-0.5">
                      Ready to print or save as PDF.
                    </p>
                  </div>
                  <button
                    onClick={() => setResumeOpen(true)}
                    className="px-4 py-2 text-xs font-medium text-[#0A0A0B] bg-white border border-[#E4E4E7] hover:border-[#0A0A0B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Open PDF view
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Footer CTA */}
      <footer className="border-t border-[#E4E4E7] bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E4E4E7]">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#1D4ED8] mb-2.5">Opportunities</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0A0A0B] text-balance">
                Open to SDE Intern, Backend, and MERN Full-Stack roles.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => setContactOpen(true)}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Contact me
              </button>
              <button
                onClick={handleCopyFooterEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0A0A0B] bg-white border border-[#E4E4E7] hover:border-[#A1A1AA] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {footerCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1D4ED8]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#52525B]" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
            <p>© {new Date().getFullYear()} {profile.name} · Nellore, Andhra Pradesh, India.</p>
            <div className="flex flex-wrap items-center gap-6 font-medium text-[#52525B]">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
              >
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
              >
                LinkedIn
              </a>
              <button
                onClick={() => setResumeOpen(true)}
                className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
              >
                Resume
              </button>
              <button
                onClick={() => setProfileEditorOpen(true)}
                className="hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
              >
                Edit profile
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrev={() => handleStepProject(-1)}
        onNext={() => handleStepProject(1)}
        onEdit={handleEditProject}
        showNav={filteredProjects.length > 1}
      />

      <ProjectEditorModal
        open={Boolean(editingProject)}
        project={editingProject}
        isNew={isAddingProject}
        onClose={() => setEditingProject(null)}
        onSave={handleSaveProject}
        onDelete={projects.length > 1 ? handleDeleteProject : undefined}
      />

      <ProfileEditorModal
        open={profileEditorOpen}
        profile={profile}
        onClose={() => setProfileEditorOpen(false)}
        onSave={setProfile}
      />

      <ResumeModal
        open={resumeOpen}
        profile={profile}
        projects={projects}
        onClose={() => setResumeOpen(false)}
        onEditProfile={() => setProfileEditorOpen(true)}
      />

      <ContactDrawer
        open={contactOpen}
        profile={profile}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
