import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

const Main = () => (
  <section id="main" className="relative flex min-h-[calc(100svh-76px)] items-center border-b border-[var(--line)]">
    <div className="container-wide grid items-center gap-14 py-20 lg:grid-cols-[1fr_260px] lg:py-28">
      <div className="max-w-[800px]">
        <div className="mb-8 flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8da96c] opacity-40" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#6f8e4d]" />
          </span>
          <span className="eyebrow">Software developer · Zagreb, Croatia</span>
        </div>

        <h1 className="max-w-[900px] font-[var(--display)] text-[clamp(3.35rem,9vw,7.8rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-[var(--ink)]">
          Building for the <span className="font-normal italic text-[#75866b]">web</span>, with purpose.
        </h1>

        <div className="mt-9 grid gap-8 md:grid-cols-[minmax(0,470px)_1fr] md:items-end">
          <p className="max-w-[470px] text-base leading-[1.85] text-[var(--muted)] md:text-lg">
            I&apos;m Goran — a developer focused on the craft of creating useful, considered digital experiences. I work across frontend and full-stack projects, turning ideas into responsive applications.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href="#projects" className="button-primary">Explore my work <FiArrowUpRight aria-hidden="true" /></a>
            <a href="#contact" className="button-secondary">Get in touch</a>
          </div>
        </div>
      </div>

      <aside className="hidden border-l border-[var(--line)] pl-7 lg:block">
        <p className="eyebrow">Currently focused on</p>
        <ul className="mt-5 space-y-4 text-sm font-medium text-[var(--ink)]">
          <li className="flex items-center justify-between gap-3">Frontend engineering <span className="text-[#81966e]">01</span></li>
          <li className="flex items-center justify-between gap-3">Full-stack applications <span className="text-[#81966e]">02</span></li>
          <li className="flex items-center justify-between gap-3">Product-minded UX <span className="text-[#81966e]">03</span></li>
        </ul>
        <div className="mt-12 flex items-center gap-4 border-t border-[var(--line)] pt-5">
          <a href="https://github.com/gox1997" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"><FiGithub size={19} /></a>
          <a href="https://www.linkedin.com/in/goran-%C5%A1kaljac-0167432b4" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="text-[var(--muted)] transition-colors hover:text-[var(--ink)]"><FiLinkedin size={19} /></a>
        </div>
      </aside>

      <a href="#projects" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-medium uppercase tracking-[.16em] text-[var(--muted)] lg:flex">
        Scroll to explore <FiArrowDownRight aria-hidden="true" />
      </a>
    </div>
  </section>
)