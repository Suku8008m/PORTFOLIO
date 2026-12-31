import { ExternalLink } from 'lucide-react';
import type { FresherProfile } from '../data/portfolioData';

interface HeroShowcaseProps {
  profile: FresherProfile;
  configuredCount: number;
}

export function HeroShowcase({ profile, configuredCount }: HeroShowcaseProps) {
  const verifiedLinks = [
    { label: 'GitHub', url: profile.githubUrl },
    { label: 'LinkedIn', url: profile.linkedinUrl },
    ...(profile.leetcodeUrl ? [{ label: 'LeetCode', url: profile.leetcodeUrl }] : []),
  ].filter((l) => Boolean(l.url));

  return (
    <aside
      className="h-full bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_1px_3px_rgba(10,10,11,0.04)]"
      aria-label="Candidate summary"
    >
      <div className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#E4E4E7]">
          <span className="text-xs font-medium text-[#1D4ED8]">Candidate summary</span>
          <span className="text-xs font-mono tabular-nums text-[#71717A]">
            Class of {profile.graduationYear}
          </span>
        </div>

        <dl className="divide-y divide-[#F4F4F5] text-sm">
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
            <dt className="text-xs text-[#71717A] shrink-0">Education</dt>
            <dd className="font-medium text-[#0A0A0B] sm:text-right">
              B.Tech CSE ({profile.specialization})
            </dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
            <dt className="text-xs text-[#71717A] shrink-0">CGPA</dt>
            <dd className="font-mono text-xs sm:text-sm font-medium text-[#0A0A0B] tabular-nums sm:text-right">
              {profile.cgpa}
            </dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
            <dt className="text-xs text-[#71717A] shrink-0">Languages</dt>
            <dd className="font-medium text-[#0A0A0B] sm:text-right">
              C++ · JavaScript · Python
            </dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
            <dt className="text-xs text-[#71717A] shrink-0">Primary stack</dt>
            <dd className="font-medium text-[#0A0A0B] sm:text-right">
              MongoDB · Express · React · Node.js
            </dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
            <dt className="text-xs text-[#71717A] shrink-0">Location</dt>
            <dd className="font-medium text-[#0A0A0B] sm:text-right">
              Nellore, AP · {profile.relocation}
            </dd>
          </div>
          <div className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
            <dt className="text-xs text-[#71717A] shrink-0">Availability</dt>
            <dd className="font-medium text-[#0A0A0B] sm:text-right">
              {profile.availability}
              {configuredCount > 0 && ` · ${configuredCount} live`}
            </dd>
          </div>
        </dl>
      </div>

      {/* Verified Profile Links */}
      <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#71717A]">Verified profiles</span>
        <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
          {verifiedLinks.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#0A0A0B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
