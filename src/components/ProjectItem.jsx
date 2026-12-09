import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { TechnologyIcon } from "./TechnologyIcon";

const ProjectItem = ({ number, slug, category, title, description, img, techStack, liveUrl, repoUrl, featured = false }) => (
  <article className={`project-card ${featured ? "md:col-span-2" : ""}`}>
    <a href={`/projects/${slug}`} className="project-card-visual group relative block overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]" aria-label={`Read the ${title} project case study`}>
      <div className="project-card-browser" aria-hidden="true">
        <span className="project-browser-dots"><i /><i /><i /></span>
        <span className="project-browser-address">Project preview / {title}</span>
        <span className="project-browser-indicator">VIEW CASE STUDY</span>
      </div>
      <div className={`project-card-image ${featured ? "project-card-image-featured" : ""}`}>
        <img src={img} alt={`${title} project interface screenshot`} loading="lazy" decoding="async" />
      </div>
      <span className="project-card-number">{number} / 04</span>
      <span className="project-card-open"><FiArrowUpRight size={20} aria-hidden="true" /></span>
    </a>

    <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-[520px]">
        <p className="eyebrow">{category}</p>
        <h3 className="mt-2 font-[var(--display)] text-2xl font-bold tracking-[-.04em] text-[var(--ink)]">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {techStack.map((tech) => <li key={tech} className="border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 font-[var(--mono)] text-[10px] text-[var(--muted)]"><TechnologyIcon name={tech} className="technology-chip-icon" /><span>{tech}</span></li>)}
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