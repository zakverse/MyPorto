import { Code2, Brain, Layers, Database, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";

const CATEGORY_THEMES = [
  {
    icon: Code2,
    titleClass: "text-indigo-600 dark:text-indigo-400",
    pillBg: "bg-indigo-500/12 text-indigo-600 dark:text-indigo-400",
    chipBg: "bg-indigo-500/10 text-indigo-800 dark:text-indigo-200",
    accentBar: "from-indigo-500 to-sky-500",
  },
  {
    icon: Brain,
    titleClass: "text-rose-600 dark:text-rose-400",
    pillBg: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
    chipBg: "bg-rose-500/10 text-rose-800 dark:text-rose-200",
    accentBar: "from-rose-500 to-orange-500",
  },
  {
    icon: Layers,
    titleClass: "text-sky-600 dark:text-sky-400",
    pillBg: "bg-sky-500/12 text-sky-600 dark:text-sky-400",
    chipBg: "bg-sky-500/10 text-sky-800 dark:text-sky-200",
    accentBar: "from-sky-500 to-cyan-500",
  },
  {
    icon: Database,
    titleClass: "text-emerald-600 dark:text-emerald-400",
    pillBg: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
    chipBg: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
    accentBar: "from-emerald-500 to-teal-500",
  },
  {
    icon: Wrench,
    titleClass: "text-amber-600 dark:text-amber-400",
    pillBg: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
    chipBg: "bg-amber-500/10 text-amber-800 dark:text-amber-200",
    accentBar: "from-amber-500 to-orange-500",
  },
];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-14">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-violet-500/10 px-3 py-1 font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
          04 / TECHNICAL STACK
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Skills &amp; Toolchains
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-300">
          Proficiencies across algorithmic programming, deep learning architectures, backend services, and development toolchains.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const theme = CATEGORY_THEMES[index % CATEGORY_THEMES.length];
          const Icon = theme.icon;
          const isWide = index === skillCategories.length - 1;

          return (
            <div
              key={category.title}
              className={`clay-card clay-card-hover relative overflow-hidden rounded-[26px] p-6 flex flex-col justify-between ${
                isWide ? "sm:col-span-2" : ""
              }`}
            >
              {/* Subtle Top Color Accent Bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.accentBar} opacity-80`}
              />

              <div>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${theme.pillBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className={`font-display text-lg font-bold ${theme.titleClass}`}>
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {category.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-xl px-3 py-1.5 font-medium ${theme.chipBg}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
