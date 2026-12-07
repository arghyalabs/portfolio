"use client";

import React from "react";
import { ExternalLink, Mic, Radio } from "lucide-react";
import { PODCAST_NOTES } from "@/data/portfolio";

export function FieldNotesModule() {
  return (
    <section id="field-notes" className="border-b border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="border border-hairline bg-surface p-5 sm:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                <span className="text-clinical font-semibold">{PODCAST_NOTES.moduleCode}</span>
                <span className="text-ink-muted">/</span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <Mic className="w-3 h-3" />
                  FIELD NOTES — SPOKEN COMMUNICATION
                </span>
                <span className="px-2 py-0.5 border border-amber-signal/40 bg-amber-soft text-amber-signal">
                  {PODCAST_NOTES.statusLabel}
                </span>
              </div>

              <h2 className="font-serif text-2xl text-ink">{PODCAST_NOTES.showName}</h2>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                {PODCAST_NOTES.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {PODCAST_NOTES.spotifyUrl && (
                <a
                  href={PODCAST_NOTES.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-hairline-strong bg-canvas hover:border-clinical font-mono text-xs text-ink"
                >
                  <Radio className="w-3.5 h-3.5 text-emerald-signal" />
                  <span>Spotify</span>
                  <ExternalLink className="w-3 h-3 text-ink-muted" />
                </a>
              )}

              {PODCAST_NOTES.appleUrl && (
                <a
                  href={PODCAST_NOTES.appleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-hairline-strong bg-canvas hover:border-clinical font-mono text-xs text-ink"
                >
                  <Radio className="w-3.5 h-3.5 text-clinical" />
                  <span>Apple Podcasts</span>
                  <ExternalLink className="w-3 h-3 text-ink-muted" />
                </a>
              )}
            </div>
          </div>

          {/* Official Spotify Embedded Player / Optional Local MP3 */}
          {PODCAST_NOTES.audioClipUrl ? (
            <audio controls preload="none" className="w-full h-10">
              <source src={PODCAST_NOTES.audioClipUrl} type="audio/mpeg" />
            </audio>
          ) : PODCAST_NOTES.spotifyEmbedUrl ? (
            <div className="border border-hairline bg-canvas p-2">
              <iframe
                title={`Spotify Embed: ${PODCAST_NOTES.featuredEpisodeTitle}`}
                src={PODCAST_NOTES.spotifyEmbedUrl}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="block w-full border-0 rounded-md"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
