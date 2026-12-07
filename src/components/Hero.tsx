import { ArrowDown, Mail } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { GithubIcon } from "./icons";
import { LanyardCard } from "./LanyardCard";

export function Hero() {
  return (
    <section className="grid min-h-[82vh] items-center gap-10 py-6 lg:grid-cols-12 lg:gap-8">
      {/* Left Column: Editorial Headline & Actions */}
      <div className="space-y-6 lg:col-span-7">
        <div className="clay-pill inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-2 font-mono text-xs text-slate-600 dark:text-slate-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span>Undergraduate @ {personalInfo.education.institution}</span>
          <span className="opacity-40">&bull;</span>
          <span>{personalInfo.location}</span>
          <span className="opacity-40">&bull;</span>
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            GPA {personalInfo.education.gpa}
          </span>
        </div>

        <h1 className="font-display text-5xl font-extrabold leading-[1.03] tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
          DZAKI{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent">
            KHOTHIR
          </span>
        </h1>

        <p className="font-display text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
          {personalInfo.role} <span className="text-indigo-500">&bull;</span> AI / ML{" "}
          <span className="text-sky-500">&bull;</span> Software Engineering
        </p>

        <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {personalInfo.bioHero}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span>View Projects</span>
            <ArrowDown className="h-4 w-4" />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={`mailto:${personalInfo.email}?subject=Curriculum%20Vitae%20Request%20-%20Dzaki%20Khothir`}
            className="clay-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <Mail className="h-4 w-4" />
            <span>Request CV</span>
          </a>
        </div>

        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Interactive 3D Badge: Drag, swing, or double-click to inspect key parameters.
        </p>
      </div>

      {/* Right Column: Interactive 3D Elastic Lanyard */}
      <div className="lg:col-span-5">
        <LanyardCard />
      </div>
    </section>
  );
}
