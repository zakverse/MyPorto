import { Award, ArrowUpRight, CheckCircle } from "lucide-react";
import { certifications } from "@/data/certifications";

const CERT_ACCENTS = [
  {
    pill: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    iconBg: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  },
  {
    pill: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
    iconBg: "bg-sky-500/12 text-sky-600 dark:text-sky-400",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 py-14">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
          05 / VERIFIED CREDENTIALS
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Professional Certifications
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-300">
          Accredited coursework and professional specializations in artificial intelligence and data analysis.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((cert, index) => {
          const accent = CERT_ACCENTS[index % CERT_ACCENTS.length];
          return (
            <article
              key={cert.id}
              className="clay-card clay-card-hover flex flex-col justify-between rounded-[28px] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accent.iconBg}`}
                    >
                      <Award className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-xl px-2.5 py-1 font-mono text-xs font-semibold ${accent.pill}`}
                    >
                      {cert.issuer} &bull; {cert.platform}
                    </span>
                  </div>

                  <span className="font-mono text-xs font-medium text-slate-400">
                    {cert.year}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {cert.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-xl bg-slate-900/5 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:bg-white/10 dark:text-slate-200"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200/70 pt-4 dark:border-white/10">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-400"
                  >
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <span>View Certificate PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-slate-400">
                    Verified Completion
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
