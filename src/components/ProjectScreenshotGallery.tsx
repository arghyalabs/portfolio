"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { ProjectScreenshot } from "@/data/portfolio";
import { usePortfolio } from "./PortfolioContext";

interface ProjectScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
  projectName: string;
}

export function ProjectScreenshotGallery({ screenshots, projectName }: ProjectScreenshotGalleryProps) {
  const { openLightbox } = usePortfolio();

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          Verified Application Screenshots ({screenshots.length})
        </h2>
        <button
          type="button"
          onClick={() => openLightbox(screenshots, 0, projectName)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline-strong bg-surface hover:border-clinical font-mono text-[11px] text-ink cursor-pointer"
        >
          <Maximize2 className="w-3 h-3 text-clinical" />
          <span>View Gallery Full Screen</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {screenshots.map((shot, index) => (
          <figure key={shot.src} className="border border-hairline bg-surface overflow-hidden group">
            <div className="relative">
              <button
                type="button"
                onClick={() => openLightbox(screenshots, index, projectName)}
                className="block w-full text-left cursor-zoom-in"
                aria-label={`Open ${shot.caption} in full screen`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1280}
                  height={720}
                  className="w-full h-56 object-cover object-top block"
                />
              </button>

              <button
                type="button"
                onClick={() => openLightbox(screenshots, index, projectName)}
                className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 bg-neutral-950/85 hover:bg-neutral-950 text-white border border-neutral-700 font-mono text-[10px] cursor-pointer"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Full Screen</span>
              </button>
            </div>

            <figcaption className="px-3.5 py-2.5 border-t border-hairline font-mono text-[11px] text-ink-muted">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
