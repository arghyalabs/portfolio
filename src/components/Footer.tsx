import React from "react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="no-print bg-canvas py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-serif text-lg text-ink">{PROFILE.name}</p>
          <p className="font-mono text-[11px] text-ink-muted">
            {PROFILE.altTagline} • {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-ink-secondary">
          <a href="#pipeline" className="hover:text-ink transition-colors">
            Pipeline
          </a>
          <a href="#ledger" className="hover:text-ink transition-colors">
            Ledger
          </a>
          <a href="#credentials" className="hover:text-ink transition-colors">
            Credentials
          </a>
          <a
            href="/resume/arghya-ghosh-cv.pdf"
            download
            className="text-clinical hover:underline transition-colors"
          >
            Resume PDF
          </a>
          {PROFILE.email && (
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-ink transition-colors"
            >
              Email
            </a>
          )}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
