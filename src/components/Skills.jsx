import { FiArrowUpRight } from "react-icons/fi";
import { TechnologyIcon } from "./TechnologyIcon";

const groups = [
  {
    label: "Used across projects",
    description: "Technologies I have repeatedly used to build and refine interfaces.",
    items: ["JavaScript", "React", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
    evidence: [{ label: "E-commerce Interface", href: "/projects/e-commerce-interface" }, { label: "Weather Dashboard", href: "/projects/weather-dashboard" }],
  },
  {
    label: "Applied in full-stack work",
    description: "Technologies I have used together to implement an end-to-end application.",
    items: ["Next.js", "TypeScript", "Supabase Auth", "PostgreSQL", "Zod", "Vitest"],
    evidence: [{ label: "Property Booking Manager case study", href: "/projects/property-booking-manager" }],
  },
  {
    label: "Development workflow",
    description: "Tools used to manage source code, local development and project delivery.",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
    evidence: [{ label: "Browse source repositories", href: "https://github.com/gox1997", external: true }],
  },
];

const Skills = () => (
  <section id="skills" className="section bg-[var(--surface)]">
    <div className="container-wide grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <span className="section-kicker">Tools of the trade</span>
        <h2 className="section-title">A toolkit backed by projects.</h2>
        <p className="section-copy mt-6">I separate technologies I have used directly in projects from the tools and concepts I am continuing to deepen. Each group links to examples of that work.</p>
      </div>

      <div className="border-t border-[var(--line)]">
        {groups.map((group, index) => (
          <article key={group.label} className="grid gap-4 border-b border-[var(--line)] py-7 sm:grid-cols-[170px_1fr]">
            <div className="flex items-start gap-3">
              <span className="font-[var(--mono)] text-[10px] text-[var(--accent)]">0{index + 1}</span>
              <h3 className="text-sm font-semibold text-[var(--ink)]">{group.label}</h3>
            </div>
            <div>
              <p className="mb-4 text-sm leading-6 text-[var(--muted)]">{group.description}</p>
              <ul className="flex flex-wrap gap-2" aria-label={`${group.label} technologies`}>
                {group.items.map((item) => <li key={item} className="technology-chip"><TechnologyIcon name={item} className="technology-chip-icon" /><span>{item}</span></li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {group.evidence.map((link) => (
                  <a key={link.href} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)]">
                    {link.label} <FiArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;