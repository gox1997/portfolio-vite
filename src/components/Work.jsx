const Work = () => (
  <section id="background" className="section bg-[var(--paper)]">
    <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <span className="section-kicker">A little context</span>
        <h2 className="section-title">The path behind the work.</h2>
        <p className="section-copy mt-6">My route into software development combines structured technical learning, independent projects and experience in operational environments.</p>
      </div>

      <div className="border-t border-[var(--line)]">
        <article className="grid gap-3 border-b border-[var(--line)] py-7 sm:grid-cols-[150px_1fr]">
          <p className="eyebrow pt-1">Education</p>
          <div>
            <h3 className="font-[var(--display)] text-xl font-bold tracking-tight text-[var(--ink)]">Front-End Developer Program</h3>
            <p className="mt-1 text-sm text-[var(--accent)]">Algebra University</p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--muted)]">Completed structured training in front-end development, building a foundation in web technologies and modern interface development.</p>
          </div>
        </article>
        <article className="grid gap-3 border-b border-[var(--line)] py-7 sm:grid-cols-[150px_1fr]">
          <p className="eyebrow pt-1">Dec 2022 — Apr 2023</p>
          <div>
            <h3 className="font-[var(--display)] text-xl font-bold tracking-tight text-[var(--ink)]">CNC Operator</h3>
            <p className="mt-1 text-sm text-[var(--accent)]">TPV Automotive · Brežice, Slovenia</p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--muted)]">Worked in an automotive manufacturing environment where precision, process discipline and attention to detail mattered every day.</p>
          </div>
        </article>
        <article className="grid gap-3 border-b border-[var(--line)] py-7 sm:grid-cols-[150px_1fr]">
          <p className="eyebrow pt-1">Dec 2018 — May 2019</p>
          <div>
            <h3 className="font-[var(--display)] text-xl font-bold tracking-tight text-[var(--ink)]">Retail Sales Associate</h3>
            <p className="mt-1 text-sm text-[var(--accent)]">TIHI TOBACCO · Zagreb, Croatia</p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[var(--muted)]">Developed customer-facing communication and day-to-day problem-solving skills in a retail setting.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default Work;