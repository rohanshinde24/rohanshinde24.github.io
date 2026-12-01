import { useCallback, useRef, useState } from 'react';
import { additionalProjects, featuredProjects } from '../data/projects';
import ProjectFigure from '../components/ProjectFigure';
import ProjectModal from '../components/ProjectModal';

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);
  const openProject = (project, trigger) => {
    triggerRef.current = trigger;
    setSelected(project);
  };
  const closeProject = useCallback(() => {
    setSelected(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);
  const projectRow = (project) => (
    <article className="project-row" key={project.name}>
      <div>
        <h4>{project.name}</h4>
        <p className="project-row-category">{project.category}</p>
      </div>
      <p>{project.description}</p>
      <button
        type="button"
        className="text-link"
        aria-haspopup="dialog"
        aria-label={`Read about ${project.name}`}
        onClick={(event) => openProject(project, event.currentTarget)}
      >
        Details
      </button>
    </article>
  );
  return (
    <div className="page-width section-space selected-work">
      <div className="section-heading project-section-heading">
        <div>
          <p className="eyebrow">Independent work</p>
          <h2 id="projects-heading">Selected projects</h2>
        </div>
        <p>
          Distributed scheduling, marketplace operations, and replicated
          storage.
        </p>
      </div>
      <div className="case-studies">
        {featuredProjects.map((project) => (
          <article
            className={`case-study case-${project.id}`}
            key={project.id}
            aria-labelledby={`${project.id}-title`}
          >
            <div className="case-main">
              <p className="project-category">{project.category}</p>
              <h3 id={`${project.id}-title`}>{project.name}</h3>
              <p className="project-headline">{project.headline}</p>
              <p className="project-description">{project.description}</p>
              <p className="project-tech">{project.tech}</p>
              <div className="project-actions">
                <a
                  className="text-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source
                </a>
                <a
                  className="text-link"
                  href={project.evidence}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.evidenceLabel}
                </a>
              </div>
            </div>
            <ProjectFigure id={project.id} />
            <div className="case-bottom">
              <div className="project-finding">
                <strong>{project.metric}</strong>
                <span>{project.metricLabel}</span>
              </div>
              <details className="case-details">
                <summary>
                  Implementation and results
                  <span className="disclosure-mark" aria-hidden="true" />
                </summary>
                <div className="case-detail-body">
                  {[
                    ['Context', project.problem],
                    ['Implementation', project.decision],
                    ['Test results', project.result],
                    ['Limitations', project.limitation],
                  ].map(([label, text]) => (
                    <div key={label}>
                      <h4>{label}</h4>
                      <p>{text}</p>
                    </div>
                  ))}
                  <a
                    className="text-link"
                    href={project.evidence}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.evidenceLabel}
                  </a>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
      <div className="other-projects">
        <div className="other-projects-heading">
          <h3>Additional projects</h3>
          <a
            className="text-link"
            href="https://github.com/rohanshinde24?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            All repositories
          </a>
        </div>
        {additionalProjects.slice(0, 5).map(projectRow)}
        <details className="project-archive">
          <summary>
            Earlier projects
            <span className="disclosure-mark" aria-hidden="true" />
          </summary>
          <div>{additionalProjects.slice(5).map(projectRow)}</div>
        </details>
      </div>
      <ProjectModal project={selected} onClose={closeProject} />
    </div>
  );
}
