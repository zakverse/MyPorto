"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RotateCw, RotateCcw, Mail, Check, Copy } from "lucide-react";
import { personalInfo } from "@/data/personal";

interface SpringState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  dragging: boolean;
  startX: number;
  startY: number;
  baseX: number;
  baseY: number;
}

const BARCODE_HEIGHTS = [
  "h-full w-1",
  "h-5 w-0.5",
  "h-full w-1.5",
  "h-6 w-1",
  "h-full w-0.5",
  "h-full w-2",
  "h-5 w-1",
  "h-full w-0.5",
  "h-7 w-1.5",
  "h-full w-1",
  "h-5 w-0.5",
  "h-full w-1.5",
  "h-6 w-1",
  "h-full w-2",
  "h-5 w-0.5",
  "h-full w-1",
];

export function LanyardCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const strapPathRef = useRef<SVGPathElement>(null);
  const strapShadowRef = useRef<SVGPathElement>(null);
  const strapStitchRef = useRef<SVGPathElement>(null);

  const springRef = useRef<SpringState>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const rawDt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = springRef.current;

      if (prefersReduced) {
        s.x = s.tx;
        s.y = s.ty;
        s.vx = 0;
        s.vy = 0;
      } else {
        const subSteps = 3;
        const dt = rawDt / subSteps;
        const stiffness = s.dragging ? 240 : 145;
        const damping = s.dragging ? 20 : 10.5;
        const idleSway = s.dragging ? 0 : Math.sin(now * 0.0016) * 4.5;

        for (let i = 0; i < subSteps; i++) {
          const ax = (s.tx + idleSway - s.x) * stiffness - s.vx * damping;
          const ay = (s.ty - s.y) * stiffness - s.vy * damping;
          s.vx += ax * dt;
          s.vy += ay * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
        }
      }

      const rotZ = Math.max(-22, Math.min(22, -s.x * 0.14 - s.vx * 0.012));
      const rotY = Math.max(-24, Math.min(24, s.x * 0.16));
      const rotX = Math.max(-18, Math.min(18, -s.y * 0.15));

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      }

      const endX = 200 + s.x;
      const endY = 112 + s.y;
      const ctrlX = 200 + s.x * 0.42;
      const ctrlY = 58 + Math.max(0, s.y * 0.5);
      const d = `M 200 10 Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`;
      const shadowD = `M 204 12 Q ${(ctrlX + 5).toFixed(2)} ${(ctrlY + 4).toFixed(2)} ${(endX + 4).toFixed(2)} ${(endY + 4).toFixed(2)}`;

      strapPathRef.current?.setAttribute("d", d);
      strapStitchRef.current?.setAttribute("d", d);
      strapShadowRef.current?.setAttribute("d", shadowD);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;

    const s = springRef.current;
    s.dragging = true;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.baseX = s.x;
    s.baseY = s.y;

    e.currentTarget.setPointerCapture(e.pointerId);
    if (glareRef.current) glareRef.current.style.opacity = "1";
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / rect.width) * 100;
    const gy = ((e.clientY - rect.top) / rect.height) * 100;

    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255,255,255,0.52), transparent 62%)`;
    }

    const s = springRef.current;
    if (!s.dragging) return;

    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    s.tx = Math.max(-130, Math.min(130, s.baseX + dx * 0.85));
    s.ty = Math.max(-55, Math.min(115, s.baseY + dy * 0.78));
  };

  const releaseDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = springRef.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.tx = 0;
    s.ty = 0;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  const handleToggleFlip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped((prev) => !prev);
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(personalInfo.email);
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <div className="lanyard-stage relative flex h-[476px] w-full items-start justify-center">
      {/* Dynamic SVG Elastic Strap (1 SVG unit = 1px, centered with card) */}
      <svg
        className="pointer-events-none absolute left-1/2 top-0 h-[476px] w-[400px] -translate-x-1/2 overflow-visible"
        viewBox="0 0 400 476"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lanyardStrapGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="10" r="8" fill="#64748B" opacity="0.55" />
        <circle cx="200" cy="10" r="4" fill="#F8FAFC" />
        <path
          ref={strapShadowRef}
          d="M 204 12 Q 205 62 204 116"
          stroke="rgba(15,23,42,0.16)"
          strokeWidth="18"
          fill="none"
          strokeLinecap="round"
        />
        <path
          ref={strapPathRef}
          d="M 200 10 Q 200 58 200 112"
          stroke="url(#lanyardStrapGrad)"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />
        <path
          ref={strapStitchRef}
          d="M 200 10 Q 200 58 200 112"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          fill="none"
        />
      </svg>

      {/* Physics-Driven 3D ID Card */}
      <div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={releaseDrag}
        onPointerCancel={releaseDrag}
        onDoubleClick={() => setIsFlipped((prev) => !prev)}
        className="lanyard-card-3d relative mt-[106px] h-[354px] w-[268px]"
      >
        {/* Metallic Clip & Grommet */}
        <div className="pointer-events-none absolute -top-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center">
          <div className="h-5 w-7 rounded-t-lg border border-slate-300 bg-gradient-to-b from-slate-200 to-slate-400 shadow-md dark:border-slate-500 dark:from-slate-500 dark:to-slate-700" />
          <div className="h-2 w-12 rounded-full bg-slate-800/80 dark:bg-slate-200/80" />
        </div>

        <div className={`lanyard-flipper ${isFlipped ? "is-flipped" : ""}`}>
          {/* FRONT FACE */}
          <div className="lanyard-face clay-card flex flex-col justify-between p-4">
            <div
              ref={glareRef}
              className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.52), transparent 65%)",
              }}
            />

            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-semibold text-indigo-600 dark:text-indigo-300">
                TELKOM UNIV
              </span>
              <span>ID &bull; 2026</span>
            </div>

            {/* Real Profile Photo */}
            <div className="relative my-2.5 h-44 w-full overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
              <Image
                src={personalInfo.photoUrl || "/potoaing.jpeg"}
                alt={`${personalInfo.name} portrait`}
                fill
                sizes="268px"
                priority
                draggable={false}
                className="object-cover object-[center_46%] select-none"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold leading-tight text-slate-900 dark:text-white">
                  {personalInfo.name}
                </h2>
                <button
                  type="button"
                  onClick={handleToggleFlip}
                  aria-label="Flip ID card to back"
                  className="inline-flex items-center gap-1 rounded-xl bg-slate-900/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700 transition hover:bg-indigo-500 hover:text-white dark:bg-white/10 dark:text-slate-200"
                >
                  <span>Flip</span>
                  <RotateCw className="h-3 w-3" />
                </button>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Informatics Engineering &bull; Telkom Univ
              </p>
              <div className="flex items-center justify-between pt-1.5 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open for Internship
                </span>
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  GPA 3.65 / 4.00
                </span>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="lanyard-face lanyard-face-back clay-card flex flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Key Parameters
              </span>
              <button
                type="button"
                onClick={handleToggleFlip}
                aria-label="Flip ID card to front"
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700 transition hover:bg-indigo-500 hover:text-white dark:bg-white/10 dark:text-slate-200"
              >
                <span>Front</span>
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            <dl className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1.5 dark:border-slate-700/60">
                <dt className="text-slate-400">Focus</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-100">
                  AI/ML &amp; Software Eng.
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1.5 dark:border-slate-700/60">
                <dt className="text-slate-400">Location</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-100">
                  Purwokerto, ID
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-200/70 pb-1.5 dark:border-slate-700/60">
                <dt className="text-slate-400">Stack</dt>
                <dd className="text-right font-semibold text-slate-800 dark:text-slate-100">
                  Python, Go, PHP, TS
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">Status</dt>
                <dd className="text-right font-semibold text-emerald-600 dark:text-emerald-400">
                  Open for Internship
                </dd>
              </div>
            </dl>

            {/* Quick Email + Decorative Barcode */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 font-mono text-[11px] font-semibold text-white shadow-sm transition hover:bg-indigo-500"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Quick Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900/5 px-2.5 py-2 font-mono text-[11px] font-semibold text-slate-700 transition hover:bg-slate-900/10 dark:bg-white/10 dark:text-slate-200"
                >
                  {emailCopied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="space-y-1.5 rounded-2xl bg-slate-900/5 p-2.5 dark:bg-white/5">
                <div className="flex h-7 items-end justify-between gap-[2px]">
                  {BARCODE_HEIGHTS.map((cls, i) => (
                    <span
                      key={i}
                      className={`${cls} bg-slate-800/85 dark:bg-slate-200/85`}
                    />
                  ))}
                </div>
                <p className="text-center font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  github.com/zakverse
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
