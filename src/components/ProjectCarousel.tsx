"use client";

import { useState, useEffect, useCallback, useRef, type CSSProperties } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  ArrowUpRight,
  Maximize2,
  Layers,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { GithubIcon } from "./icons";
import { ProjectGallery } from "./ProjectGallery";

interface ProjectCarouselProps {
  projects: Project[];
}

const CATEGORIES: Array<{ label: string; value: string }> = [
  { label: "All", value: "All" },
  { label: "AI / CV", value: "AI / Computer Vision" },
  { label: "Deep Learning", value: "Deep Learning" },
  { label: "Machine Learning", value: "Machine Learning" },
  { label: "Web Apps", value: "Web Applications" },
];

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});
  const [galleryProjectId, setGalleryProjectId] = useState<string | null>(null);

  const swipeStartXRef = useRef<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const total = filteredProjects.length;
  const safeActiveIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;

  const stepSlide = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (galleryProjectId !== null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        return;
      }
      if (e.key === "ArrowLeft") stepSlide(-1);
      if (e.key === "ArrowRight") stepSlide(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stepSlide, galleryProjectId]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const getImageIndex = (projectId: string) => imageIndices[projectId] ?? 0;

  const setProjectImageIndex = (projectId: string, idx: number) => {
    setImageIndices((prev) => ({ ...prev, [projectId]: idx }));
  };

  const handleViewportPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
  };

  const handleViewportPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const diff = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(diff) > 55) {
      stepSlide(diff < 0 ? 1 : -1);
    }
  };

  const galleryProject = galleryProjectId
    ? projects.find((p) => p.id === galleryProjectId) ?? null
    : null;

  return (
    <>
      {/* Header + Category Filter Pills */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full bg-sky-500/10 px-3 py-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
            02 / FEATURED PROJECTS
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Technical Work &amp; Applications
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-300">
            Interactive showcase across computer vision, deep learning, machine learning, and web platforms. Use the arrows, swipe, or click adjacent cards.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(cat.value)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
                  isSelected
                    ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                    : "clay-pill text-slate-700 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Coverflow Stage */}
      <div className="relative mt-8">
        <div
          onPointerDown={handleViewportPointerDown}
          onPointerUp={handleViewportPointerUp}
          className="coverflow-viewport relative h-[615px] w-full sm:h-[600px]"
        >
          <div className="relative h-full w-full">
            {filteredProjects.map((project, idx) => {
              let offset = idx - safeActiveIndex;
              if (total > 2) {
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;
              }

              const isCenter = offset === 0;
              const isAdjacent = offset === -1 || offset === 1;

              let cardStyle: CSSProperties;
              if (isCenter) {
                cardStyle = {
                  transform:
                    "translate(-50%, -50%) translateX(0%) scale(1) rotateY(0deg)",
                  opacity: 1,
                  zIndex: 30,
                  filter: "blur(0px)",
                  pointerEvents: "auto",
                  cursor: "default",
                };
              } else if (isAdjacent) {
                const dir = offset;
                cardStyle = {
                  transform: `translate(-50%, -50%) translateX(${dir * 62}%) scale(0.86) rotateY(${-dir * 14}deg)`,
                  opacity: 0.72,
                  zIndex: 20,
                  filter: "blur(0.4px)",
                  pointerEvents: "auto",
                  cursor: "pointer",
                };
              } else {
                const dir = offset > 0 ? 1 : -1;
                cardStyle = {
                  transform: `translate(-50%, -50%) translateX(${dir * 124}%) scale(0.72) rotateY(${-dir * 24}deg)`,
                  opacity: 0,
                  zIndex: 10,
                  pointerEvents: "none",
                };
              }

              const currentImgIdx = getImageIndex(project.id);
              const hasImages = project.images.length > 0;
              const currentImage = hasImages
                ? project.images[currentImgIdx % project.images.length]
                : null;

              return (
                <article
                  key={project.id}
                  style={cardStyle}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                  className="coverflow-card clay-card rounded-[28px] p-5 sm:p-6"
                >
                  {/* Screenshot Preview Stage */}
                  {hasImages && currentImage && (
                    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 dark:border-white/10 dark:bg-slate-900/80">
                      <div
                        onClick={(e) => {
                          if (!isCenter) return;
                          e.stopPropagation();
                          setGalleryProjectId(project.id);
                        }}
                        className={`relative aspect-16/9 w-full overflow-hidden ${
                          isCenter ? "cursor-pointer" : ""
                        }`}
                      >
                        <Image
                          src={currentImage}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 640px) 92vw, 520px"
                          draggable={false}
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />

                        {isCenter && (
                          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/35 opacity-0 transition-opacity group-hover:opacity-100">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-white shadow">
                              <Maximize2 className="h-3.5 w-3.5" />
                              <span>Inspect Screenshot</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Multi-view Image Switcher */}
                      {project.images.length > 1 && (
                        <div className="flex items-center justify-between border-t border-slate-200/70 bg-white/70 px-3 py-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/70">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            <Layers className="h-3 w-3" />
                            <span>
                              {(currentImgIdx % project.images.length) + 1} /{" "}
                              {project.images.length} views
                            </span>
                          </span>

                          <div className="flex items-center gap-1.5">
                            {project.images.map((_, imgIdx) => (
                              <button
                                key={imgIdx}
                                type="button"
                                aria-label={`View ${project.title} screenshot ${imgIdx + 1}`}
                                onClick={(e) => {
                                  if (!isCenter) return;
                                  e.stopPropagation();
                                  setProjectImageIndex(project.id, imgIdx);
                                }}
                                className={`h-1.5 rounded-full transition-all ${
                                  imgIdx === currentImgIdx % project.images.length
                                    ? "w-4 bg-indigo-600 dark:bg-indigo-400"
                                    : "w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Metadata & Copy */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {String(idx + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {project.tagline}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Badges */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl bg-slate-900/5 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:bg-white/10 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3.5 dark:border-white/10">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            if (!isCenter) e.preventDefault();
                          }}
                          tabIndex={isCenter ? 0 : -1}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-500 px-3.5 py-2 font-mono text-xs font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:opacity-95"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3 w-3 opacity-85" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (!isCenter) e.preventDefault();
                        }}
                        tabIndex={isCenter ? 0 : -1}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 font-mono text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400 dark:hover:text-white"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>{project.liveUrl ? "GitHub" : "GitHub Repo"}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-75" />
                      </a>
                    </div>

                    {hasImages && (
                      <button
                        type="button"
                        tabIndex={isCenter ? 0 : -1}
                        onClick={(e) => {
                          if (!isCenter) return;
                          e.stopPropagation();
                          setGalleryProjectId(project.id);
                        }}
                        className="font-mono text-xs font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                      >
                        Inspect ({project.images.length})
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Coverflow Controls Bar */}
        <div className="mt-2 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => stepSlide(-1)}
            disabled={total <= 1}
            aria-label="Previous project"
            className="clay-pill flex h-12 w-12 items-center justify-center rounded-2xl text-slate-800 transition hover:scale-105 hover:bg-indigo-600 hover:text-white active:scale-95 disabled:opacity-40 disabled:hover:scale-100 dark:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {filteredProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to ${project.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === safeActiveIndex
                      ? "w-8 bg-indigo-600 dark:bg-indigo-400"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {String(safeActiveIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => stepSlide(1)}
            disabled={total <= 1}
            aria-label="Next project"
            className="clay-pill flex h-12 w-12 items-center justify-center rounded-2xl text-slate-800 transition hover:scale-105 hover:bg-indigo-600 hover:text-white active:scale-95 disabled:opacity-40 disabled:hover:scale-100 dark:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal for Active Card */}
      {galleryProject && (
        <ProjectGallery
          isOpen={true}
          onClose={() => setGalleryProjectId(null)}
          images={galleryProject.images}
          currentIndex={
            getImageIndex(galleryProject.id) % galleryProject.images.length
          }
          onIndexChange={(idx) => setProjectImageIndex(galleryProject.id, idx)}
          projectTitle={galleryProject.title}
        />
      )}
    </>
  );
}
