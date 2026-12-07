import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { GithubIcon, LinkedinIcon } from "./icons";
import { CopyEmailButton } from "./CopyEmailButton";

export function Contact() {
  const whatsappUrl = `https://wa.me/62${personalInfo.phone.replace(/^0/, "")}`;

  return (
    <section id="contact" className="scroll-mt-24 py-14">
      <div className="mb-6">
        <span className="inline-block rounded-full bg-rose-500/10 px-3 py-1 font-mono text-xs font-semibold text-rose-600 dark:text-rose-400">
          06 / CONTACT
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Get In Touch
        </h2>
        <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-300">
          Currently open to AI engineering and software development internship opportunities, technical collaborations, or project inquiries.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Email Bento Tile */}
        <div className="clay-card clay-card-hover flex flex-col justify-between rounded-[26px] p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-400">
                <Mail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-slate-400">Primary Email</p>
                <p className="mt-0.5 truncate font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {personalInfo.email}
                </p>
              </div>
            </div>

            <CopyEmailButton email={personalInfo.email} />
          </div>

          <div className="mt-4 border-t border-slate-200/70 pt-3 dark:border-white/10">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-400"
            >
              <span>Compose Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* LinkedIn Bento Tile */}
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="clay-card clay-card-hover flex flex-col justify-between rounded-[26px] p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
                <LinkedinIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Professional Network
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  LinkedIn &mdash; {personalInfo.name}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-slate-400" />
          </div>

          <p className="mt-4 border-t border-slate-200/70 pt-3 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            linkedin.com/in/dzaki-khothir-393b49315
          </p>
        </a>

        {/* GitHub Bento Tile */}
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="clay-card clay-card-hover flex flex-col justify-between rounded-[26px] p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900/10 text-slate-800 dark:bg-white/10 dark:text-white">
                <GithubIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono text-xs text-slate-400">
                  Source Code &amp; Repositories
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  github.com/zakverse
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-slate-400" />
          </div>

          <p className="mt-4 border-t border-slate-200/70 pt-3 font-mono text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            Explore source code, commits, and ML pipelines
          </p>
        </a>

        {/* Direct Phone / WhatsApp Bento Tile */}
        <div className="clay-card clay-card-hover flex flex-col justify-between rounded-[26px] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-xs text-slate-400">
                Direct Contact &bull; {personalInfo.location}
              </p>
              <p className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {personalInfo.phoneFormatted}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4 border-t border-slate-200/70 pt-3 font-mono text-xs dark:border-white/10">
            <a
              href={`tel:${personalInfo.phone}`}
              className="inline-flex items-center gap-1 font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
            >
              <span>Call</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <span className="text-slate-300 dark:text-slate-700">&bull;</span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
