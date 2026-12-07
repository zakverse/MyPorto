"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { TechBrandLogo, type TechBrandKey } from "./TechBrandLogos";

interface FloatingBadgeItem {
  brand: TechBrandKey;
  label: string;
  x: number;
  y: number;
  size: number;
  depth: number;
  duration: number;
  amplitude: string;
  rotation: string;
  hideOnMobile?: boolean;
}

const FLOATING_BADGES: FloatingBadgeItem[] = [
  { brand: "python", label: "Python", x: 4, y: 12, size: 56, depth: 0.032, duration: 9.4, amplitude: "-14px", rotation: "-6deg" },
  { brand: "go", label: "Go", x: 89, y: 11, size: 58, depth: 0.026, duration: 11.2, amplitude: "-12px", rotation: "7deg" },
  { brand: "fastapi", label: "FastAPI", x: 11, y: 27, size: 46, depth: 0.02, duration: 10.8, amplitude: "-10px", rotation: "-4deg", hideOnMobile: true },
  { brand: "nextjs", label: "Next.js", x: 85, y: 26, size: 50, depth: 0.024, duration: 8.2, amplitude: "-11px", rotation: "5deg", hideOnMobile: true },
  { brand: "react", label: "React", x: 3.5, y: 44, size: 58, depth: 0.028, duration: 10.4, amplitude: "-15px", rotation: "8deg" },
  { brand: "typescript", label: "TypeScript", x: 91, y: 41, size: 54, depth: 0.036, duration: 8.8, amplitude: "-16px", rotation: "-5deg", hideOnMobile: true },
  { brand: "javascript", label: "JavaScript", x: 9, y: 58, size: 48, depth: 0.022, duration: 7.6, amplitude: "-12px", rotation: "-6deg", hideOnMobile: true },
  { brand: "pytorch", label: "PyTorch", x: 88, y: 59, size: 54, depth: 0.034, duration: 9.2, amplitude: "-13px", rotation: "-7deg" },
  { brand: "docker", label: "Docker", x: 4.5, y: 74, size: 56, depth: 0.025, duration: 12.0, amplitude: "-11px", rotation: "5deg", hideOnMobile: true },
  { brand: "git", label: "Git", x: 84, y: 74, size: 48, depth: 0.021, duration: 10.1, amplitude: "-12px", rotation: "6deg", hideOnMobile: true },
  { brand: "tailwindcss", label: "Tailwind CSS", x: 10, y: 88, size: 50, depth: 0.022, duration: 11.5, amplitude: "-12px", rotation: "6deg" },
  { brand: "flutter", label: "Flutter", x: 78, y: 89, size: 48, depth: 0.025, duration: 9.8, amplitude: "-12px", rotation: "6deg", hideOnMobile: true },
  { brand: "laravel", label: "Laravel", x: 92, y: 85, size: 52, depth: 0.03, duration: 10.0, amplitude: "-14px", rotation: "-8deg", hideOnMobile: true },
];

export function FloatingTechBg() {
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX - window.innerWidth / 2;
      targetY = e.clientY - window.innerHeight / 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      for (let i = 0; i < FLOATING_BADGES.length; i++) {
        const node = badgeRefs.current[i];
        if (!node) continue;
        const depth = FLOATING_BADGES[i].depth;
        node.style.transform = `translate3d(${(-currentX * depth).toFixed(2)}px, ${(-currentY * depth).toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="tech-float-wrap" aria-hidden="true">
      {FLOATING_BADGES.map((item, idx) => {
        const innerStyle = {
          "--dur": `${item.duration}s`,
          "--delay": `${(-idx * 0.85).toFixed(2)}s`,
          "--amp": item.amplitude,
          "--rot": item.rotation,
        } as CSSProperties;

        return (
          <div
            key={item.brand}
            ref={(el) => {
              badgeRefs.current[idx] = el;
            }}
            className={`tech-badge opacity-80 dark:opacity-65 ${
              item.hideOnMobile ? "hidden md:flex" : "flex"
            }`}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              width: `${item.size}px`,
              height: `${item.size}px`,
            }}
            title={item.label}
          >
            <div
              className="tech-badge-inner flex h-full w-full items-center justify-center p-2.5"
              style={innerStyle}
            >
              <TechBrandLogo
                brand={item.brand}
                className="h-full w-full object-contain drop-shadow-xs"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
