import { useEffect, useState, type FormEvent } from 'react';
import { X, Copy, Check, ArrowUpRight } from 'lucide-react';
import type { FresherProfile } from '../data/portfolioData';

interface ContactDrawerProps {
  open: boolean;
  profile: FresherProfile;
  onClose: () => void;
}

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  sentAt: string;
}

const STORAGE_KEY = 'portfolio_inquiries_v1';

export function ContactDrawer({ open, profile, onClose }: ContactDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and a brief note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const entry: SavedInquiry = {
      id: `note-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      message: message.trim(),
      sentAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SavedInquiry[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing].slice(0, 5)));
    } catch {
      // Ignore storage errors
    }

    setError('');
    setSubmitted(entry);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  const profileLinks = [
    { label: 'GitHub', url: profile.githubUrl },
    { label: 'LinkedIn', url: profile.linkedinUrl },
    { label: 'LeetCode', url: profile.leetcodeUrl },
  ].filter((l) => Boolean(l.url));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white border-l border-[#E4E4E7] flex flex-col animate-slide-right overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E4E4E7]">
          <h2 id="contact-drawer-title" className="font-display text-lg font-semibold text-[#0A0A0B]">
            Get in touch
          </h2>
          <button
            onClick={onClose}
            aria-label="Close contact panel"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex-1 space-y-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#0A0A0B]">{profile.targetRole}</p>
            <p className="text-xs text-[#52525B]">
              {profile.availability} · {profile.relocation}
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] text-[#71717A] mb-0.5">Direct email</p>
              <p className="text-sm font-mono text-[#0A0A0B] truncate">{profile.email}</p>
            </div>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#E4E4E7] bg-white text-[#0A0A0B] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          {submitted ? (
            <div className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-5 space-y-3 animate-settle">
              <p className="text-xs font-medium text-[#1D4ED8]">Message saved locally</p>
              <h3 className="font-display text-lg font-semibold text-[#0A0A0B]">
                Thanks for reaching out, {submitted.name}.
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Your note regarding {submitted.company ? `${submitted.company} ` : 'an opening '}
                was saved on {submitted.sentAt}. Click below to send directly via email.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    `Interview / Role Opportunity — ${submitted.company || submitted.name}`
                  )}&body=${encodeURIComponent(submitted.message)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Open email client
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setSubmitted(null)}
                  className="text-xs font-medium text-[#52525B] hover:text-[#0A0A0B]"
                >
                  New message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hiring manager or recruiter name"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                  Work email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                  Company / Role (optional)
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="SDE-1 / Frontend Engineer"
                  className="w-full h-11 px-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#0A0A0B] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details or interview schedule..."
                  className="w-full p-3.5 text-sm bg-white border border-[#E4E4E7] rounded-lg text-[#0A0A0B] placeholder:text-[#A1A1AA] focus:border-[#1D4ED8] focus:outline-none resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#B91C1C]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-11 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
              >
                Save &amp; prepare email
              </button>
            </form>
          )}

          {profileLinks.length > 0 && (
            <div className="pt-5 border-t border-[#E4E4E7] flex flex-wrap items-center gap-6 text-xs font-medium text-[#52525B]">
              {profileLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0A0A0B] inline-flex items-center gap-1"
                >
                  {link.label} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
