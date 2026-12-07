import { GraduationCap, Layers, Cpu } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";

export function About() {
  const liveDeploymentsCount = projects.filter((p) => Boolean(p.liveUrl)).length;

  return (
    <section id="about" className="scroll-mt-24 py-14">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          01 / ABOUT
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Engineering practical AI &amp; software systems.
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-12">
        {/* Main Bio Narrative */}
        <div className="clay-card rounded-[28px] p-6 sm:p-8 md:col-span-7 flex flex-col justify-between">
          <div className="space-y-4">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2 pt-5 border-t border-slate-200/70 dark:border-white/10">
            {personalInfo.focus.map((item) => (
              <span
                key={item}
                className="rounded-xl bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Bento Stack: Education + Quick Stats */}
        <div className="grid gap-5 md:col-span-5">
          {/* Telkom University Card */}
          <div className="clay-card clay-card-hover rounded-[28px] p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {personalInfo.education.period}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {personalInfo.education.institution}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {personalInfo.education.major} &bull; {personalInfo.education.degree}
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-2xl bg-amber-500/15 px-3 py-1.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                GPA {personalInfo.education.gpa}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-4 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
              {personalInfo.education.details.slice(0, 2).map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/70" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="clay-card clay-card-hover rounded-[24px] p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
                <Layers className="h-4 w-4" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {projects.length}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Verified Repositories ({liveDeploymentsCount} Live)
              </p>
            </div>

            <div className="clay-card clay-card-hover rounded-[24px] p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                <Cpu className="h-4 w-4" />
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                AI/SWE
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                Vision, ML &amp; Full-Stack
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
