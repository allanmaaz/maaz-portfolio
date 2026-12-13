
import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./AliveIcons";

export function ChapterRadio() {
  const [copied, setCopied] = useState(false);
  const email = "allanmaazimdad@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="bg-[#0A0A0C] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
          Let&apos;s <span className="text-[#D2FF00]">Work Together</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
          Looking for a fast-moving engineer? Grab my resume or reach out directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/Mohammed_Maaz_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#D2FF00] px-6 py-3 text-xs font-bold text-[#0A0A0C] transition-transform hover:scale-[1.03]"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-xs font-medium text-white hover:border-[#D2FF00]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#D2FF00]" />
                Email Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#D2FF00]" />
                {email}
              </>
            )}
          </button>

          <a
            href="https://www.linkedin.com/in/allanmaaz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-zinc-300 hover:border-white/40 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>

          <a
            href="https://github.com/allanmaaz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-zinc-300 hover:border-white/40 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <p className="mt-12 text-xs text-zinc-600">
          Mohammed Maaz · @allanmaaz
        </p>
      </div>
    </section>
  );
}
