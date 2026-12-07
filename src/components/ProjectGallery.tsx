"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onIndexChange: (index: number) => void;
  projectTitle: string;
}

export function ProjectGallery({
  isOpen,
  onClose,
  images,
  currentIndex,
  onIndexChange,
  projectTitle,
}: ProjectGalleryProps) {
  const handlePrev = useCallback(() => {
    onIndexChange((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onIndexChange]);

  const handleNext = useCallback(() => {
    onIndexChange((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onIndexChange]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        e.stopPropagation();
        handlePrev();
      }
      if (e.key === "ArrowRight") {
        e.stopPropagation();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot preview`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="mb-3 flex w-full items-center justify-between px-1 text-slate-200">
          <div className="flex items-center gap-3">
            <span className="font-display text-base font-bold text-white">
              {projectTitle}
            </span>
            {images.length > 1 && (
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs text-slate-200">
                {currentIndex + 1} / {images.length}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex max-h-[75vh] w-full items-center justify-center overflow-hidden rounded-[24px] border border-white/15 bg-slate-900/90 shadow-2xl">
          <Image
            src={currentImage}
            alt={`${projectTitle} screenshot ${currentIndex + 1}`}
            width={1440}
            height={900}
            unoptimized
            className="h-auto max-h-[75vh] w-auto max-w-full select-none object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-slate-900/80 p-2.5 text-white backdrop-blur-sm transition hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-slate-900/80 p-2.5 text-white backdrop-blur-sm transition hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Thumbnail Strip */}
        {images.length > 1 && (
          <div className="mt-4 flex max-w-full items-center justify-center gap-2.5 overflow-x-auto py-1">
            {images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => onIndexChange(idx)}
                aria-label={`Select screenshot ${idx + 1}`}
                className={`relative h-12 w-18 overflow-hidden rounded-xl border transition-all ${
                  idx === currentIndex
                    ? "border-indigo-400 ring-2 ring-indigo-400"
                    : "border-white/20 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${projectTitle} thumbnail ${idx + 1}`}
                  fill
                  sizes="72px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
