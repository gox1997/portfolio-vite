import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

const Main = () => (
    <section
        id="main"
        className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#101820]"
    >
        <img
            src="/assets/hero.avif"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,15,22,.9)_0%,rgba(8,15,22,.74)_48%,rgba(8,15,22,.34)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(8,15,22,.5),transparent_48%)]" />

        <div className="container-wide grid w-full items-center gap-12 pb-16 pt-28 lg:grid-cols-[1fr_230px] lg:py-32">
            <div className="max-w-[850px]">
                <p className="mb-7 inline-flex items-center gap-3 font-[var(--mono)] text-[11px] uppercase tracking-[.16em] text-white/75">
                    <span className="h-px w-7 bg-[#c6f36a]" />
                    Web Developer · Zagreb, Croatia
                </p>

                <h1 className="font-[var(--display)] text-[clamp(3.2rem,8vw,7.4rem)] font-semibold leading-[.98] tracking-[-.075em] text-white">
                    Hi! I&apos;m Goran<span className="text-[#c6f36a]">.</span>
                </h1>

                <p className="mt-5 max-w-[760px] font-[var(--display)] text-[clamp(1.55rem,3.3vw,2.65rem)] font-medium leading-[1.2] tracking-[-.045em] text-white">
                    I build responsive web applications with React, Next.js and
                    TypeScript.
                </p>

                <p className="mt-7 max-w-[560px] text-base leading-[1.85] text-white/75 md:text-lg">
                    From accessible interfaces to full-stack workflows, I focus
                    on clear user experiences, reliable implementation and
                    learning through real projects.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                    <a
                        href="#projects"
                        className="inline-flex min-h-12 items-center gap-3 bg-[#c6f36a] px-5 text-sm font-bold text-[#101820] transition-transform hover:-translate-y-0.5"
                    >
                        Explore my work <FiArrowUpRight aria-hidden="true" />
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex min-h-12 items-center border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:border-[#c6f36a] hover:bg-white/10"
                    >
                        Get in touch
                    </a>
                </div>
            </div>

            <aside className="hidden border-l border-white/25 pl-6 text-white lg:block">
                <p className="font-[var(--mono)] text-[10px] uppercase tracking-[.15em] text-white/60">
                    Find me online
                </p>
                <div className="mt-5 flex items-center gap-5">
                    <a
                        href="https://github.com/gox1997"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="text-white/80 transition-colors hover:text-[#c6f36a]"
                    >
                        <FiGithub size={21} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/goran-%C5%A1kaljac-0167432b4"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="text-white/80 transition-colors hover:text-[#c6f36a]"
                    >
                        <FiLinkedin size={21} />
                    </a>
                </div>
                <p className="mt-10 font-[var(--mono)] text-[10px] uppercase leading-6 tracking-[.12em] text-white/55">
                    Frontend
                    <br />& full-stack
                    <br />
                    development
                </p>
            </aside>
        </div>
    </section>
);

export default Main;
