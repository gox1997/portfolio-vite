import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { TechnologyIcon } from "./TechnologyIcon";

const ProjectItem = ({ number, slug, category, title, description, img, techStack, liveUrl, repoUrl, featured = false }) => (
  <article className={`project-card ${featured ? "project-card-featured md:col-span-2 lg:col-span-3" : ""}`}>
    <a
      href={`/projects/${slug}`}
      className="project-card-visual group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      aria-label={`Read the ${title} project case study`}
    >
      <div className="project-browser-bar" aria-hidden="true">
        <span className="project-browser-dot" />
        <span className="project-browser-dot" />
        <span className="project-browser-dot" />
        <span className="project-browser-label">{title} / interface preview</span>
      </div>
      <div className="project-card-image">
        <img src={img} alt={`${title} project interface screenshot`} loading="lazy" decoding="async" />
      </div>
      <div className="project-card-caption">
        <span>{number} / 04</span>
        <span>Explore case study <FiArrowUpRight aria-hidden="true" /></span>
      </div>
    </a>

    <div className="project-card-content flex flex-col gap-4 pt-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-[520px]">
        <p className="eyebrow">{category}</p>
        <h3 className="mt-2 font-[var(--display)] text-2xl font-bold tracking-[-.04em] text-[var(--ink)]">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {techStack.map((tech) => <li key={tech} className="technology-chip"><TechnologyIcon name={tech} className="technology-chip-icon" /><span>{tech}</span></li>)}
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
