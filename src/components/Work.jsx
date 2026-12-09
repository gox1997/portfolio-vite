const Work = () => (
  <section id="background" className="section bg-[var(--paper)]">
    <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <span className="section-kicker">A little context</span>
        <h2 className="section-title">The path behind the work.</h2>
        <p className="section-copy mt-6">My foundation in web development comes from structured front-end training and independent, hands-on projects.</p>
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
      </div>
    </div>
  </section>
);

export default Work;