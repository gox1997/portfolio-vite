import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const EMAIL = "goran.skaljac97@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const input = document.createElement("textarea");
        input.value = EMAIL;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(input);
        if (!successful) throw new Error("Clipboard copy was unsuccessful");
      }

      window.clearTimeout(resetTimer.current);
      setCopied(true);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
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
          <div className="flex flex-col items-start gap-3 md:items-end">
            <a href="mailto:goran.skaljac97@gmail.com?subject=Let%27s%20talk%20about%20a%20project" className="inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--on-accent)] transition-transform hover:-translate-y-1 hover:bg-[var(--accent-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
              <FiMail aria-hidden="true" /> Email me <FiArrowUpRight aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-9 items-center gap-2 rounded-full text-sm text-[var(--muted)] transition-colors duration-200 hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              aria-live="polite"
              aria-label={copied ? "Email address copied" : "Copy email address"}
            >
              <span className="transition-transform duration-200" aria-hidden="true">
                {copied ? <FiCheck /> : <FiCopy />}
              </span>
              <span className="transition-opacity duration-200">{copied ? "Copied!" : "Copy email address"}</span>
            </button>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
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
