import { Briefcase, Calendar, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-14">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          03 / EXPERIENCE
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Work &amp; Internships
        </h2>
      </div>

      <div className="grid gap-5">
        {experiences.map((exp) => (
          <article
            key={exp.id}
            className="clay-card clay-card-hover rounded-[28px] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 dark:border-white/10 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                  <Briefcase className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
                      {exp.company}
                    </h3>
                    <span className="rounded-full bg-indigo-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                      {exp.type}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {exp.role}{" "}
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      &bull; {exp.division}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/5 px-3 py-1.5 dark:bg-white/10">
                  <Calendar className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{exp.period}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{exp.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>

                <ul className="space-y-2.5">
                  {exp.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-2xl bg-slate-900/[0.03] p-5 dark:bg-white/[0.04] lg:col-span-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Technologies Applied
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl bg-white/80 px-2.5 py-1 font-mono text-xs text-slate-700 shadow-xs dark:bg-white/10 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {exp.certificateUrl && (
                  <a
                    href={exp.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400 dark:hover:text-white"
                  >
                    <span>Internship Certificate (PDF)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
