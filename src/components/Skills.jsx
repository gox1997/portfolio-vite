const groups = [
  { label: "Frontend", items: ["JavaScript", "React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { label: "Backend & data", items: ["Supabase", "PostgreSQL", "REST APIs", "Authentication"] },
  { label: "Tools & workflow", items: ["TypeScript", "Git", "GitHub", "Vite", "VS Code"] },
];

const Skills = () => (
  <section id="skills" className="section bg-[var(--surface)]">
    <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <span className="section-kicker">Tools of the trade</span>
        <h2 className="section-title">A practical, growing toolkit.</h2>
        <p className="section-copy mt-6">The technologies I use across my projects. I focus on understanding the fundamentals behind the tools, not just listing frameworks.</p>
      </div>

      <div className="border-t border-[var(--line)]">
        {groups.map((group, index) => (
          <div key={group.label} className="grid gap-4 border-b border-[var(--line)] py-7 sm:grid-cols-[150px_1fr]">
            <div className="flex items-start gap-3">
              <span className="font-[var(--mono)] text-[10px] text-[var(--accent)]">0{index + 1}</span>
              <h3 className="text-sm font-semibold text-[var(--ink)]">{group.label}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => <li key={item} className="bg-[var(--surface-raised)] px-3 py-2 text-xs font-medium text-[var(--muted)] ring-1 ring-inset ring-[var(--line)]">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;