"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, Minimize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { usePortfolio } from "./PortfolioContext";

export function ImageLightbox() {
  const { lightbox, setLightboxIndex, closeLightbox } = usePortfolio();
  const [nativeZoom, setNativeZoom] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          closeLightbox();
        }
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex(lightbox.index - 1);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex(lightbox.index + 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, setLightboxIndex, closeLightbox]);

  useEffect(() => {
    const onFsChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  if (!lightbox) return null;

  const current = lightbox.images[lightbox.index];
  const total = lightbox.images.length;

  const handleToggleBrowserFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API may be restricted in some embedded previews; overlay remains full-viewport.
    }
  };

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen screenshot viewer for ${lightbox.projectName}`}
      className="no-print fixed inset-0 z-[70] bg-neutral-950/96 text-neutral-100 flex flex-col select-none"
      onClick={() => closeLightbox()}
    >
      {/* Top Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-neutral-800 bg-neutral-950/90"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-teal-400">
            <span>{lightbox.projectName}</span>
            <span className="text-neutral-600">•</span>
            <span>
              {lightbox.index + 1} / {total}
            </span>
            <span className="text-neutral-600">•</span>
            <span className="text-neutral-400">LOSSLESS ORIGINAL PNG</span>
          </div>
          <p className="text-xs sm:text-sm text-neutral-200 truncate mt-0.5">{current.caption}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setNativeZoom((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-neutral-700 bg-neutral-900 hover:border-teal-400 font-mono text-[11px] text-neutral-100 cursor-pointer"
            title="Toggle between Fit Screen and 1:1 Original Pixel Resolution"
          >
            {nativeZoom ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <span>{nativeZoom ? "Fit Screen" : "1:1 Native"}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleBrowserFullscreen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-neutral-700 bg-neutral-900 hover:border-teal-400 font-mono text-[11px] text-neutral-100 cursor-pointer"
            title="Toggle OS / Browser Fullscreen"
          >
            {isNativeFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isNativeFullscreen ? "Exit OS Fullscreen" : "OS Fullscreen"}</span>
          </button>

          <a
            href={current.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-neutral-700 bg-neutral-900 hover:border-teal-400 font-mono text-[11px] text-neutral-100"
            title="Open raw PNG file in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Raw PNG</span>
          </a>

          <button
            type="button"
            onClick={() => closeLightbox()}
            aria-label="Close full-screen viewer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-neutral-700 bg-neutral-900 hover:border-red-400 font-mono text-[11px] text-neutral-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Main High-Resolution Canvas */}
      <div
        className={`relative flex-1 flex items-center justify-center p-3 sm:p-6 ${
          nativeZoom ? "overflow-auto items-start justify-start" : "overflow-hidden"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {total > 1 && (
          <button
            type="button"
            onClick={() => setLightboxIndex(lightbox.index - 1)}
            aria-label="Previous screenshot"
            className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 p-2.5 border border-neutral-700 bg-neutral-900/90 hover:border-teal-400 text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.alt}
          className={
            nativeZoom
              ? "max-w-none max-h-none block mx-auto shadow-2xl border border-neutral-800"
              : "max-w-full max-h-full w-auto h-auto object-contain block shadow-2xl border border-neutral-800"
          }
        />

        {total > 1 && (
          <button
            type="button"
            onClick={() => setLightboxIndex(lightbox.index + 1)}
            aria-label="Next screenshot"
            className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 p-2.5 border border-neutral-700 bg-neutral-900/90 hover:border-teal-400 text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip */}
      {total > 1 && (
        <div
          className="border-t border-neutral-800 bg-neutral-950 px-4 py-2.5 flex items-center justify-center gap-2 overflow-x-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {lightbox.images.map((shot, idx) => {
            const active = idx === lightbox.index;
            return (
              <button
                key={shot.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                className={`shrink-0 border overflow-hidden transition-all cursor-pointer ${
                  active ? "border-teal-400 ring-1 ring-teal-400" : "border-neutral-700 opacity-55 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.src} alt="" className="w-20 h-12 object-cover object-top block" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
