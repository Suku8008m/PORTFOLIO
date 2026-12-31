import { useState } from 'react';
import type { ProjectSlot } from '../data/portfolioData';
import { ShieldCheck, Calendar, Lock, Layers } from 'lucide-react';

interface ProjectVisualProps {
  project: ProjectSlot;
  featured?: boolean;
}

type PreviewTab = 'patient' | 'doctor' | 'admin' | 'flow';

export function ProjectVisual({ project, featured = false }: ProjectVisualProps) {
  const [tab, setTab] = useState<PreviewTab>('patient');

  if (project.id === 'bookmydoctor') {
    return (
      <div
        className={`relative w-full ${
          featured ? 'h-full min-h-[340px] sm:min-h-[400px]' : 'h-72 sm:h-80'
        } bg-[#F4F4F5] overflow-hidden flex flex-col justify-between p-5 sm:p-6 select-none`}
        style={{
          backgroundImage:
            'radial-gradient(rgba(10, 10, 11, 0.08) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        {/* Interactive Role Switcher inside the project frame */}
        <div className="flex flex-wrap items-center justify-between gap-2 z-10">
          <span className="text-[11px] font-medium text-[#52525B]">
            Interactive flow preview
          </span>
          <div
            className="inline-flex items-center gap-0.5 p-1 bg-white border border-[#E4E4E7] rounded-lg"
            role="tablist"
            aria-label="BookMyDoctor workflow preview"
            onClick={(e) => e.stopPropagation()}
          >
            {[
              { id: 'patient' as const, label: 'Patient' },
              { id: 'doctor' as const, label: 'Doctor' },
              { id: 'admin' as const, label: 'Admin' },
              { id: 'flow' as const, label: 'Architecture' },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTab(item.id);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0A0A0B] text-white'
                      : 'text-[#52525B] hover:text-[#0A0A0B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Crisp Elevated Application Frame */}
        <div
          className="my-4 w-full max-w-lg mx-auto bg-white border border-[#E4E4E7] rounded-xl overflow-hidden shadow-[0_8px_24px_-12px_rgba(10,10,11,0.12)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimal window bar */}
          <div className="px-4 py-2.5 border-b border-[#F4F4F5] flex items-center justify-between text-[11px]">
            <span className="font-display font-semibold text-[#0A0A0B]">BookMyDoctor</span>
            <span className="font-mono text-[#71717A] tabular-nums">
              {tab === 'patient' && '/appointments/book'}
              {tab === 'doctor' && '/doctor/schedule'}
              {tab === 'admin' && '/admin/overview'}
              {tab === 'flow' && 'MERN · Render'}
            </span>
          </div>

          <div className="p-4 sm:p-5 min-h-[210px] flex flex-col justify-center">
            {tab === 'patient' && (
              <div className="space-y-4 animate-settle">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#0A0A0B]">
                      Specialty filter &amp; booking
                    </p>
                    <p className="text-[11px] text-[#71717A]">
                      Guided discovery with AI assistant support
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-[#1D4ED8] font-medium">
                    7-day slots
                  </span>
                </div>

                {/* Specialty text strip (zero pills) */}
                <div className="flex items-center gap-3 text-[11px] border-b border-[#F4F4F5] pb-2.5">
                  <span className="font-semibold text-[#0A0A0B] underline underline-offset-4 decoration-[#1D4ED8]">
                    Cardiology
                  </span>
                  <span className="text-[#71717A]">Dermatology</span>
                  <span className="text-[#71717A]">Pediatrics</span>
                  <span className="text-[#71717A]">General</span>
                </div>

                {/* Slot selection preview */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { time: '10:00 AM', state: 'Open' },
                    { time: '10:30 AM', state: '15m hold' },
                    { time: '11:00 AM', state: 'Open' },
                  ].map((slot) => {
                    const held = slot.state === '15m hold';
                    return (
                      <div
                        key={slot.time}
                        className={`p-2.5 rounded-lg border text-center ${
                          held
                            ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.05]'
                            : 'border-[#E4E4E7] bg-[#FAFAFA]'
                        }`}
                      >
                        <p className="font-mono text-[11px] font-medium text-[#0A0A0B] tabular-nums">
                          {slot.time}
                        </p>
                        <p
                          className={`text-[10px] mt-0.5 ${
                            held ? 'text-[#1D4ED8] font-medium' : 'text-[#71717A]'
                          }`}
                        >
                          {slot.state}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#52525B]">
                    <Lock className="w-3 h-3 text-[#1D4ED8]" />
                    Temporary lock prevents double-booking
                  </span>
                  <span className="font-medium text-[#0A0A0B]">Razorpay</span>
                </div>
              </div>
            )}

            {tab === 'doctor' && (
              <div className="space-y-3.5 animate-settle">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#0A0A0B] inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    7-day availability window
                  </p>
                  <span className="text-[10px] font-mono text-[#71717A]">Role: Doctor</span>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                    <div
                      key={day}
                      className={`py-2 rounded-md border ${
                        idx < 5
                          ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/[0.04] text-[#0A0A0B] font-medium'
                          : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#71717A]'
                      }`}
                    >
                      {day}
                    </div>
                  ))}
                </div>

                <div className="divide-y divide-[#F4F4F5] border-y border-[#F4F4F5] text-[11px]">
                  {[
                    { row: 'Morning schedule', detail: 'Slot validation active' },
                    { row: 'Temporary reservation', detail: 'Auto-cleanup after 15 min' },
                    { row: 'Confirmed bookings', detail: 'Synced via MongoDB' },
                  ].map((item) => (
                    <div key={item.row} className="py-2 flex items-center justify-between gap-2">
                      <span className="font-medium text-[#0A0A0B]">{item.row}</span>
                      <span className="text-[#71717A]">{item.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'admin' && (
              <div className="space-y-3.5 animate-settle">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#0A0A0B] inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    Security &amp; platform controls
                  </p>
                  <span className="text-[10px] font-mono text-[#71717A]">Role: Admin</span>
                </div>

                <div className="space-y-2 text-[11px]">
                  {[
                    { title: 'Role-Based Access Control', spec: 'HTTP-only JWT cookies' },
                    { title: 'Email OTP Verification', spec: 'Brevo · 3-min expiry' },
                    { title: 'Endpoint Protection', spec: 'Request rate limiting' },
                    { title: 'Media Management', spec: 'Cloudinary integration' },
                  ].map((control) => (
                    <div
                      key={control.title}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7]/80"
                    >
                      <span className="font-medium text-[#0A0A0B]">{control.title}</span>
                      <span className="font-mono text-[10px] text-[#52525B]">{control.spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'flow' && (
              <div className="space-y-3.5 animate-settle">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#0A0A0B] inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    Full-stack request lifecycle
                  </p>
                  <span className="text-[10px] font-mono text-[#71717A]">MERN Stack</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  {[
                    { step: '01 Client', title: 'React.js + Vite', sub: 'Dashboards & chatbot' },
                    { step: '02 Guard', title: 'Auth Middleware', sub: 'JWT cookie + rate limit' },
                    { step: '03 Server', title: 'Node + Express API', sub: '15m TTL slot locking' },
                    { step: '04 Data', title: 'MongoDB + Services', sub: 'Mongoose · Razorpay · Brevo' },
                  ].map((node, idx) => (
                    <div
                      key={node.step}
                      className={`p-2.5 rounded-lg border ${
                        idx === 2
                          ? 'border-[#1D4ED8]/50 bg-[#1D4ED8]/[0.04]'
                          : 'border-[#E4E4E7] bg-[#FAFAFA]'
                      }`}
                    >
                      <p className="font-mono text-[10px] text-[#1D4ED8]">{node.step}</p>
                      <p className="font-semibold text-[#0A0A0B] mt-0.5">{node.title}</p>
                      <p className="text-[10px] text-[#71717A]">{node.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="flex items-center justify-between text-[11px] text-[#71717A] z-10">
          <span>Click tabs to inspect role workflows</span>
          <span className="font-mono tabular-nums">2026</span>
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
