import { personalInfo } from "@/data/personal";

export function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 pt-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-300/60 pt-8 text-xs text-slate-500 dark:border-slate-700/50 dark:text-slate-400 sm:flex-row">
        <p>
          &copy; 2026 {personalInfo.name} &bull; {personalInfo.education.major},{" "}
          {personalInfo.education.institution}
        </p>

        <div className="flex flex-wrap items-center gap-5 font-mono">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Email
          </a>
          <a
            href="#top"
            className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Back to Top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
