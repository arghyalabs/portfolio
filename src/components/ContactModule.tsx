"use client";

import React, { useState } from "react";
import { CheckCircle2, Copy, ExternalLink, GitBranch, Mail, MapPin, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactModule() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (!name.trim() || !senderEmail.trim() || !subject.trim() || !message.trim()) {
      setError("Please complete all required inquiry fields (Name, Email, Subject, Message).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail.trim())) {
      setError("Please provide a valid email address.");
      return;
    }

    const formattedBody = `Name: ${name.trim()}\nReply-To: ${senderEmail.trim()}\n\n${message.trim()}`;

    if (PROFILE.email) {
      const mailtoUrl = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(
        subject.trim()
      )}&body=${encodeURIComponent(formattedBody)}`;
      window.location.href = mailtoUrl;
      setFeedback("Opened your email client with the pre-filled inquiry draft.");
      return;
    }

    try {
      await navigator.clipboard.writeText(`Subject: ${subject.trim()}\n${formattedBody}`);
      setFeedback(
        "Direct email is not yet configured on this static site. Your formatted message was copied to your clipboard—please paste it in a LinkedIn message to connect directly."
      );
    } catch {
      setFeedback(
        "Direct email is not yet configured on this static site. Please reach out directly via LinkedIn using the button on the left."
      );
    }
  };

  return (
    <section id="contact" className="border-b border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                <span className="text-clinical font-semibold">MOD-05</span>
                <span>/</span>
                <span>CORRESPONDENCE</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-ink tracking-tight">
                Let&apos;s Connect
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                I am interested in opportunities, collaborations and research-oriented work involving bioinformatics, computational biology, pharmaceutical sciences and scientific software development.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-hairline bg-canvas p-3.5 hover:border-clinical transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <GitBranch className="w-4 h-4 text-clinical" />
                  <div>
                    <p className="text-xs font-semibold text-ink">GitHub</p>
                    <p className="font-mono text-[11px] text-ink-muted">github.com/arghyalabs</p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover:text-clinical" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-hairline bg-canvas p-3.5 hover:border-clinical transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 text-clinical fill-current"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <div>
                    <p className="text-xs font-semibold text-ink">LinkedIn</p>
                    <p className="font-mono text-[11px] text-ink-muted">in/arghya007</p>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover:text-clinical" />
              </a>

              {PROFILE.email ? (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between border border-hairline bg-canvas p-3.5 hover:border-clinical transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-emerald-signal" />
                    <div>
                      <p className="text-xs font-semibold text-ink">Email</p>
                      <p className="font-mono text-[11px] text-ink-muted">{PROFILE.email}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover:text-clinical" />
                </a>
              ) : (
                <div className="flex items-center justify-between border border-hairline bg-canvas p-3.5">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-ink-muted" />
                    <div>
                      <p className="text-xs font-semibold text-ink">Professional Email</p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        Pending email assignment in{" "}
                        <code className="text-ink">src/data/portfolio.ts</code>
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 border border-hairline text-ink-muted">
                    SLOT READY
                  </span>
                </div>
              )}

              <div className="flex items-center gap-3 border border-hairline bg-canvas p-3.5">
                <MapPin className="w-4 h-4 text-ink-muted" />
                <div>
                  <p className="text-xs font-semibold text-ink">Location</p>
                  <p className="font-mono text-[11px] text-ink-muted">{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-hairline bg-canvas p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  INQUIRY COMPOSER — {PROFILE.email ? "MAILTO DISPATCH" : "CLIPBOARD + LINKEDIN BRIDGE"}
                </span>
                <span className="font-mono text-[10px] text-emerald-signal">VALIDATED INPUTS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="block font-mono text-[11px] text-ink-secondary">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. / Recruiter Name"
                    className="w-full px-3 py-2 border border-hairline-strong bg-surface text-sm text-ink focus:outline-none focus:border-clinical"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="contact-email" className="block font-mono text-[11px] text-ink-secondary">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@organization.org"
                    className="w-full px-3 py-2 border border-hairline-strong bg-surface text-sm text-ink focus:outline-none focus:border-clinical"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-subject" className="block font-mono text-[11px] text-ink-secondary">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Bioinformatics / Research Collaboration / QA / AI Evaluation Inquiry"
                  className="w-full px-3 py-2 border border-hairline-strong bg-surface text-sm text-ink focus:outline-none focus:border-clinical"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-message" className="block font-mono text-[11px] text-ink-secondary">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, research problem, or collaboration scope..."
                  className="w-full px-3 py-2 border border-hairline-strong bg-surface text-sm text-ink focus:outline-none focus:border-clinical resize-y"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-mono">
                  {error}
                </p>
              )}

              {feedback && (
                <div
                  role="status"
                  className="border border-emerald-signal/40 bg-emerald-soft p-3 flex items-start gap-2 text-xs text-emerald-signal"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-mono text-[10px] text-ink-muted">
                  {PROFILE.email
                    ? "Submits via your local email client—never silently discarded."
                    : "Copies formatted inquiry to clipboard for direct LinkedIn dispatch until email is added."}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-medium cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    backgroundColor: "var(--accent-clinical)",
                    color: "var(--bg-surface)",
                  }}
                >
                  {PROFILE.email ? <Send className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{PROFILE.email ? "Draft Email" : "Prepare & Copy Inquiry"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
