import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const EMAIL = "goran.skaljac97@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const input = document.createElement("textarea");
        input.value = EMAIL;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(input);
        if (!successful) throw new Error("Clipboard copy was unsuccessful");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section bg-[var(--surface)] text-[var(--ink)]">
      <div className="container-wide">
        <span className="section-kicker">The next chapter</span>
        <div className="mt-8 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 className="max-w-[760px] font-[var(--display)] text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[.98] tracking-[-.07em]">Have a good problem to solve?</h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-[var(--muted)]">I&apos;m open to opportunities where I can contribute, keep learning and build thoughtful software with a team.</p>
          </div>
          <a href={`${GMAIL_COMPOSE}&su=${encodeURIComponent("Let's talk about a project")}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--on-accent)] transition-transform hover:-translate-y-1 hover:bg-[var(--accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
            <FiMail aria-hidden="true" /> Start a conversation <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <a href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--ink)] hover:text-[var(--accent)] hover:underline">{EMAIL}</a>
            <button type="button" onClick={copyEmail} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--line)] px-3 text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" aria-label="Copy email address">
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              {copied ? "Copied" : "Copy email"}
            </button>
            <span className="sr-only" aria-live="polite">{copied ? "Email address copied to clipboard." : ""}</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/gox1997" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--accent)]"><FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/goran-%C5%A1kaljac-0167432b4" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--accent)]"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
