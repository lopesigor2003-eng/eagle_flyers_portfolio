import React, { useState } from 'react';
import { DesignerProfileData } from '../types/portfolio';
import { buildEmailInquiry } from '../utils/portfolioCalculators';
import {
  Mail,
  Send,
  Copy,
  Check,
  Instagram,
  ExternalLink,
  ShieldCheck,
  Globe,
} from 'lucide-react';

interface ContactSectionProps {
  profile: DesignerProfileData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [clientName, setClientName] = useState('');
  const [currentWebsite, setCurrentWebsite] = useState('');
  const [industry, setIndustry] = useState('Food & Dining');
  const [projectScope, setProjectScope] = useState('Full Business Website');
  const [messageText, setMessageText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<{
    mailtoHref: string;
    plainSummary: string;
  } | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyBrief = () => {
    if (!submittedBrief) return;
    navigator.clipboard.writeText(submittedBrief.plainSummary).catch(() => {});
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setFormError('Please enter your name or business name before sending.');
      return;
    }

    setFormError('');
    const result = buildEmailInquiry({
      recipientEmail: profile.email,
      clientName,
      currentWebsite,
      industry,
      projectScope,
      details: messageText,
    });

    setSubmittedBrief(result);

    // Trigger native mail client safely via anchor click (avoids blocked window.open popups)
    const link = document.createElement('a');
    link.href = result.mailtoHref;
    link.click();
  };

  return (
    <section id="contact" className="relative py-16 md:py-24 px-4 md:px-8 border-t border-neutral-800/80 bg-black overflow-hidden">
      {/* Background electric blue ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-35" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] glow-spot-neon-blue pointer-events-none -z-10 blur-3xl opacity-25" />

      <div className="max-w-7xl mx-auto w-full">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            Let&apos;s Build Your Website
          </span>
          <h2 className="font-['Big_Shoulders_Display'] text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white">
            GET IN{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 drop-shadow-[0_0_25px_rgba(37,99,235,0.65)]">
              TOUCH
            </span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto">
            Ready to launch a custom, mobile-first website for your business? Reach out directly by email and I&apos;ll reply promptly with a tailored proposal.
          </p>
        </div>

        {/* Contact Split: Left Direct Email + Instagram, Right Email Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Direct Email & Instagram Only */}
          <div className="lg:col-span-5 space-y-6">

            <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 shadow-xl">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
                DIRECT CONTACT
              </h3>

              <div className="space-y-3">

                {/* Primary Email Card with Copy Button */}
                <div className="p-4 rounded-xl bg-neutral-900/90 border border-blue-500/40 text-neutral-200 shadow-[0_0_20px_rgba(37,99,235,0.18)] space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}?subject=Website%20Design%20Inquiry`}
                      className="flex items-center gap-3 min-w-0 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-600/15 text-blue-400 border border-blue-500/40 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors block">
                          Direct Email
                        </span>
                        <span className="text-xs text-blue-400 font-mono truncate block">
                          {profile.email}
                        </span>
                      </div>
                    </a>

                    <a
                      href={`mailto:${profile.email}?subject=Website%20Design%20Inquiry`}
                      aria-label={`Send email to ${profile.email}`}
                      className="p-2 rounded-lg text-neutral-400 hover:text-blue-400 hover:bg-neutral-800 transition-colors shrink-0"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-neutral-800/90">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 hover:border-blue-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-blue-400" />
                          <span className="text-blue-400">Email Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-neutral-300" />
                          <span>Copy Email Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Instagram */}
                <a
                  href={`https://www.instagram.com/${profile.instagram}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-blue-500 text-neutral-200 transition-all group hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors block">
                        Instagram
                      </span>
                      <span className="text-xs text-neutral-400 font-mono truncate block">
                        @{profile.instagram}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-blue-400 transition-colors shrink-0" />
                </a>

              </div>

              {/* Project Guarantees */}
              <div className="mt-6 pt-4 border-t border-neutral-800/80 space-y-2.5 text-xs text-neutral-400">
                <div className="flex items-center gap-2 text-neutral-300">
                  <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Custom mobile-first design with dedicated revision rounds included.</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-300">
                  <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Available for clients worldwide with fast, clear email replies.</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Email Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 shadow-xl">

              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-1">
                  Start Your Project
                </span>
                <h3 className="font-['Big_Shoulders_Display'] text-3xl font-extrabold uppercase text-white">
                  REQUEST A WEBSITE QUOTE
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Tell me about your business below to compose a prefilled email directly to{' '}
                  <span className="text-neutral-200 font-mono">{profile.email}</span>.
                </p>
              </div>

              <form onSubmit={handleSendInquiry} noValidate className="space-y-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Your Name or Business Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Carter / Lumina Clinic"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 focus:border-blue-500 focus:shadow-[0_0_15px_rgba(37,99,235,0.3)] focus:outline-none text-xs text-white placeholder-neutral-500 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-website"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Current Website or Social Link (Optional)
                    </label>
                    <input
                      id="contact-website"
                      type="text"
                      placeholder="yourbusiness.com"
                      value={currentWebsite}
                      onChange={(e) => setCurrentWebsite(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 focus:border-blue-500 focus:shadow-[0_0_15px_rgba(37,99,235,0.3)] focus:outline-none text-xs text-white placeholder-neutral-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-industry"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Business Industry
                    </label>
                    <select
                      id="contact-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 focus:border-blue-500 focus:outline-none text-xs text-white transition-all"
                    >
                      <option value="Food & Dining">Food & Dining</option>
                      <option value="Health & Beauty">Health & Beauty</option>
                      <option value="Business & Law">Business & Law</option>
                      <option value="Fitness & Wellness">Fitness & Wellness</option>
                      <option value="Pets & Local Retail">Pets & Local Retail</option>
                      <option value="Other Business">Other Business</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-scope"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-scope"
                      value={projectScope}
                      onChange={(e) => setProjectScope(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 focus:border-blue-500 focus:outline-none text-xs text-white transition-all"
                    >
                      <option value="Full Business Website">Full Business Website</option>
                      <option value="High-Converting Landing Page">High-Converting Landing Page</option>
                      <option value="Website Redesign">Website Redesign</option>
                      <option value="Mobile-First Showcase Site">Mobile-First Showcase Site</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    Project Goals & Details
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    placeholder="Share your business goals, pages needed, or reference styles you like..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-black border border-neutral-800 focus:border-blue-500 focus:shadow-[0_0_15px_rgba(37,99,235,0.3)] focus:outline-none text-xs text-white placeholder-neutral-500 transition-all"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-rose-400 font-medium">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(37,99,235,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Send Inquiry via Email</span>
                </button>

                {submittedBrief && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-neutral-900 border border-blue-500/40 space-y-2.5"
                  >
                    <p className="text-xs text-neutral-200 font-medium">
                      Your email draft to <span className="text-blue-400 font-mono">{profile.email}</span> is ready. If your mail app didn&apos;t open automatically, copy the inquiry below or click Open Email Draft.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={submittedBrief.mailtoHref}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                      >
                        Open Email Draft
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors cursor-pointer"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-400" />
                            <span className="text-blue-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-center text-neutral-500">
                  Clicking opens your default email app addressed to {profile.email}.
                </p>

              </form>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <footer className="mt-20 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-neutral-900 border border-blue-500/50 flex items-center justify-center font-['Big_Shoulders_Display'] text-xs font-bold text-blue-400 shadow-[0_0_8px_rgba(37,99,235,0.4)]">
              IW
            </div>
            <span>© 2026 Igor · Website Designer · All rights reserved.</span>
          </div>

          <div className="flex items-center gap-3 text-neutral-400">
            <span className="text-neutral-300">Mobile-First Design</span>
            <span aria-hidden="true">·</span>
            <span className="text-neutral-300">Custom Websites</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${profile.email}`}
              className="text-blue-400 hover:text-blue-300 transition-colors font-mono"
            >
              {profile.email}
            </a>
          </div>
        </footer>

      </div>
    </section>
  );
};
