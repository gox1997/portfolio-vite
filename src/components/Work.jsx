const milestones = [
    {
        period: "2012—2016",
        label: "Education",
        title: "XI Gymnasium",
        detail: "Completed secondary education in Zagreb.",
    },
    {
        period: "Before tech",
        label: "Professional experience",
        title: "A practical foundation",
        detail: "Before focusing on web development, I worked across logistics and warehouse operations, retail, and automotive manufacturing. These environments gave me first-hand experience with structured processes, accuracy, responsibility, and the importance of dependable work.",
    },
    {
        period: "02/2023—10/2023",
        label: "Professional training",
        title: "Front-End Developer Program",
        detail: "Algebra University, Zagreb. Completed structured front-end training and developed a foundation in web technologies and modern interface development.",
    },
    {
        period: "Today",
        label: "Independent development",
        title: "Learning by building",
        detail: "I continue to develop that foundation through hands-on projects—from responsive React interfaces to full-stack applications using Next.js, TypeScript, and Supabase. Each project is an opportunity to improve my engineering judgment, not just add another item to a portfolio.",
    },
];

const Work = () => (
    <section id="background" className="section bg-[var(--paper)]">
        <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
                <span className="section-kicker">Beyond the code</span>
                <h2 className="section-title">
                    A practical path into web development.
                </h2>
                <p className="section-copy mt-6">
                    My route into technology has not been linear. Before
                    choosing web development, I gained experience in hands-on
                    roles outside the tech industry. That background shaped a
                    practical approach: understand the task, pay attention to
                    detail, follow through, and keep improving the result.
                </p>
                <p className="section-copy mt-4">
                    I later turned my interest in the web into a focused
                    learning path. Today, I combine formal front-end training
                    with independent projects and a strong commitment to getting
                    better through building.
                </p>
                <div className="mt-8 border-l-2 border-[var(--accent)] pl-4">
                    <p className="font-[var(--mono)] text-[10px] uppercase tracking-[.13em] text-[var(--muted)]">
                        Based in
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                        Zagreb, Croatia
                    </p>
                </div>
            </div>

            <div className="border-t border-[var(--line)]">
                {milestones.map((item) => (
                    <article
                        key={item.title}
                        className="grid gap-3 border-b border-[var(--line)] py-6 sm:grid-cols-[132px_1fr] sm:gap-6"
                    >
                        <div className="pt-1">
                            <p className="font-[var(--mono)] text-xs text-[var(--accent)]">
                                {item.period}
                            </p>
                        </div>
                        <div>
                            <p className="eyebrow">{item.label}</p>
                            <h3 className="mt-2 font-[var(--display)] text-xl font-bold tracking-tight text-[var(--ink)]">
                                {item.title}
                            </h3>
                            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)]">
                                {item.detail}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default Work;
