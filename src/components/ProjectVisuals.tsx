import type { ProjectSlot } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectSlot;
  featured?: boolean;
}

export function ProjectVisual({ project, featured = false }: ProjectVisualProps) {
  if (project.id === 'bookmydoctor') {
    return (
      <div
        className={`relative w-full ${
          featured ? 'h-full min-h-[280px] sm:min-h-[340px]' : 'h-56'
        } bg-[#F4F4F5] overflow-hidden flex items-center justify-center p-5 sm:p-7 select-none`}
        aria-hidden="true"
      >
        <div className="w-full max-w-lg bg-white border border-[#E4E4E7] rounded-xl p-4 sm:p-5 space-y-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F4F4F5]">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-sm font-semibold text-[#0A0A0B]">
                BookMyDoctor
              </span>
              <span className="text-[11px] text-[#71717A]">3 role dashboards</span>
            </div>
            <span className="text-[11px] font-mono text-[#1D4ED8] font-medium">
              MERN · Live
            </span>
          </div>

          {/* 3-Role Dashboard Strip */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { role: 'Patient', note: 'Filter · AI chat · Book' },
              { role: 'Doctor', note: '7-day slots · Schedule' },
              { role: 'Admin', note: 'Oversight · Manage' },
            ].map((item, idx) => (
              <div
                key={item.role}
                className={`p-2.5 rounded-lg border ${
                  idx === 0
                    ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/[0.04]'
                    : 'border-[#E4E4E7] bg-[#FAFAFA]'
                }`}
              >
                <p
                  className={`text-[11px] font-semibold ${
                    idx === 0 ? 'text-[#1D4ED8]' : 'text-[#0A0A0B]'
                  }`}
                >
                  {item.role}
                </p>
                <p className="text-[10px] text-[#71717A] mt-0.5 leading-snug">{item.note}</p>
              </div>
            ))}
          </div>

          {/* Safeguards & Integration Flow */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7]/80 text-[11px]">
              <span className="font-medium text-[#0A0A0B]">Slot reservation lock</span>
              <span className="font-mono tabular-nums text-[#1D4ED8]">15m TTL cleanup</span>
            </div>
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7]/80 text-[11px]">
              <span className="font-medium text-[#0A0A0B]">Auth &amp; OTP verification</span>
              <span className="font-mono tabular-nums text-[#52525B]">JWT Cookie · 3m OTP</span>
            </div>
          </div>

          {/* Service Footer */}
          <div className="pt-2.5 border-t border-[#F4F4F5] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#71717A]">
            <span>MongoDB · Express · React · Node</span>
            <span>Razorpay · Cloudinary</span>
          </div>
        </div>
      </div>
    );
  }

  const { category, slotLabel, isConfigured } = project;

  if (category === 'Frontend & UI/UX') {
    return (
      <div
        className="relative w-full h-48 bg-[#F4F4F5] overflow-hidden flex items-center justify-center p-5 select-none"
        aria-hidden="true"
      >
        <div className="w-full max-w-[250px] bg-white border border-[#E4E4E7] rounded-xl p-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
          <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#F4F4F5]">
            <span className="font-display text-lg font-semibold text-[#0A0A0B]">Aa</span>
            <span className="text-[10px] font-mono text-[#71717A]">
              {isConfigured ? 'UI / UX' : `Slot ${slotLabel}`}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 mb-3">
            <div className="h-6 rounded-sm bg-[#FAFAFA] border border-[#E4E4E7]" />
            <div className="h-6 rounded-sm bg-[#E4E4E7]" />
            <div className="h-6 rounded-sm bg-[#0A0A0B]" />
            <div className="h-6 rounded-sm bg-[#1D4ED8]" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 bg-[#E4E4E7] rounded-xs" />
            <div className="h-2 w-3/5 bg-[#F4F4F5] rounded-xs" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-48 bg-[#F4F4F5] overflow-hidden flex items-center justify-center p-5 select-none"
      aria-hidden="true"
    >
      <div className="w-full max-w-[260px] bg-white border border-[#E4E4E7] rounded-xl p-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#F4F4F5]">
          <span className="text-[11px] font-medium text-[#0A0A0B]">MERN Architecture</span>
          <span className="text-[10px] font-mono text-[#71717A]">
            {isConfigured ? category : `Slot ${slotLabel}`}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
          {[
            { name: 'React', role: 'UI', accent: false },
            { name: 'Node.js', role: 'Runtime', accent: false },
            { name: 'Express', role: 'REST API', accent: true },
            { name: 'MongoDB', role: 'Schema', accent: false },
          ].map((node) => (
            <div
              key={node.name}
              className={`px-2.5 py-2 rounded-md border flex items-center justify-between ${
                node.accent
                  ? 'border-[#1D4ED8]/50 bg-[#1D4ED8]/[0.04]'
                  : 'border-[#E4E4E7] bg-[#FAFAFA]'
              }`}
            >
              <span className={node.accent ? 'text-[#1D4ED8] font-medium' : 'text-[#0A0A0B]'}>
                {node.name}
              </span>
              <span className="text-[#71717A]">{node.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
