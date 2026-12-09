import { FiArrowUpRight, FiGithub } from "react-icons/fi";

const ProjectItem = ({ number, slug, category, title, description, img, techStack, liveUrl, repoUrl, featured = false }) => (
  <article className={featured ? "md:col-span-2" : ""}>
    <a href={`/projects/${slug}`} className="group relative block overflow-hidden bg-[var(--surface-raised)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]" aria-label={`Read the ${title} project case study`}>
      <div className={featured ? "aspect-[16/8] sm:aspect-[16/7]" : "aspect-[16/10]"}>
        <img src={img} alt={`${title} project preview`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]" />
      </div>
      <span className="absolute left-4 top-4 bg-[var(--surface)] px-3 py-2 font-[var(--mono)] text-[10px] text-[var(--ink)]">{number} / 04</span>
      <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center bg-[var(--accent)] text-[var(--on-accent)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"><FiArrowUpRight size={20} aria-hidden="true" /></span>
    </a>

    <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-[520px]">
        <p className="eyebrow">{category}</p>
        <h3 className="mt-2 font-[var(--display)] text-2xl font-bold tracking-[-.04em] text-[var(--ink)]">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {techStack.map((tech) => <li key={tech} className="border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-[var(--mono)] text-[10px] text-[var(--muted)]">{tech}</li>)}
        </ul>
        <a href={`/projects/${slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] hover:text-[var(--accent-strong)]">
          Read project breakdown <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="flex shrink-0 items-center gap-4 pt-1">
        <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`View ${title} source code on GitHub`}><FiGithub aria-hidden="true" /> Code</a>
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">Live <FiArrowUpRight aria-hidden="true" /></a>
      </div>
    </div>
  </article>
);

export default ProjectItem;