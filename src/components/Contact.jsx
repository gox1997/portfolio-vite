import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const Contact = () => (
  <section id="contact" className="section bg-[var(--surface)] text-[var(--ink)]">
    <div className="container-wide">
      <span className="section-kicker">The next chapter</span>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className="max-w-[760px] font-[var(--display)] text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[.98] tracking-[-.07em]">Have a good problem to solve?</h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-[var(--muted)]">I&apos;m open to opportunities where I can contribute, keep learning and build thoughtful software with a team.</p>
        </div>
        <a href="mailto:goran.skaljac97@gmail.com?subject=Let's%20connect" className="inline-flex min-h-14 items-center justify-center gap-4 bg-[var(--accent)] px-6 text-sm font-bold text-[var(--on-accent)] transition-transform hover:-translate-y-1 hover:bg-[var(--accent-strong)]">
          <FiMail aria-hidden="true" /> Start a conversation <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className="mt-20 flex flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <a href="mailto:goran.skaljac97@gmail.com" className="text-sm text-[var(--ink)] hover:text-[var(--accent)] hover:underline">goran.skaljac97@gmail.com</a>
        <div className="flex items-center gap-6">
          <a href="https://github.com/gox1997" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--accent)]"><FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/goran-%C5%A1kaljac-0167432b4" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--accent)]"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;