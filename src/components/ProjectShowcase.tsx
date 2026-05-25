"use client";

import { useMemo, useState } from "react";
import {
  Boxes,
  CheckCircle2,
  Code2,
  ExternalLink,
  Filter,
  GitBranch,
  Server
} from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectShowcaseProps = {
  projects: Project[];
};

const allFilter = "Todos";

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState(allFilter);

  const filters = useMemo(() => {
    const uniqueTech = new Set(projects.flatMap((project) => project.stack));
    return [allFilter, ...Array.from(uniqueTech).sort()];
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === allFilter) {
      return projects;
    }

    return projects.filter((project) => project.stack.includes(activeFilter));
  }, [activeFilter, projects]);

  return (
    <div className="project-shell">
      <aside className="filter-panel" aria-label="Filtros por tecnología">
        <div className="filter-heading">
          <Filter aria-hidden="true" size={18} />
          <span>Filtrar por tecnología</span>
        </div>
        <div className="filter-list">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className="filter-chip"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="filter-status">
          <strong>{visibleProjects.length}</strong>
          <span>
            {visibleProjects.length === 1 ? "proyecto visible" : "proyectos visibles"}
          </span>
        </div>
      </aside>

      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <article
            className="project-card"
            data-accent={project.accent}
            key={project.slug}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="project-visual" aria-hidden="true">
              <div className="visual-topline">
                <span />
                <span />
                <span />
              </div>
              <div className="preview-screen">
                <span className="preview-label">{project.preview.label}</span>
                <strong>{project.preview.title}</strong>
                <div className="preview-bars">
                  {project.preview.items.map((item) => (
                    <span key={`${project.slug}-preview-${item}`}>{item}</span>
                  ))}
                </div>
              </div>
              <div className="visual-grid">
                {project.metrics.map((metric) => (
                  <div className="metric-tile" key={`${project.slug}-${metric.label}`}>
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </div>
                ))}
              </div>
              <div className="visual-pipeline">
                <Server size={16} />
                <span />
                <Boxes size={16} />
                <span />
                <Code2 size={16} />
              </div>
            </div>

            <div className="project-content">
              <div className="project-meta">
                <span>{project.eyebrow}</span>
                <span className="status-pill">
                  <CheckCircle2 aria-hidden="true" size={14} />
                  {project.status}
                </span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-impact">{project.impact}</p>
              <p>{project.description}</p>

              <div className="project-detail-grid">
                <div className="project-detail-block">
                  <span>Qué resuelve</span>
                  <strong>{project.problem}</strong>
                </div>
                <div className="project-detail-block">
                  <span>Mi aporte</span>
                  <strong>{project.contribution}</strong>
                </div>
                <div className="project-detail-block">
                  <span>Destacado técnico</span>
                  <strong>{project.technicalNote}</strong>
                </div>
              </div>

              <div className="stack-list" aria-label={`Tecnologías de ${project.title}`}>
                {project.stack.map((item) => (
                  <span key={`${project.slug}-${item}`}>{item}</span>
                ))}
              </div>

              <ul className="highlight-list">
                {project.highlights.map((highlight) => (
                  <li key={`${project.slug}-${highlight}`}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="project-actions">
              {project.demoUrl ? (
                <a
                  className="project-link"
                  href={project.demoUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <ExternalLink aria-hidden="true" size={17} />
                  Demo
                </a>
              ) : (
                <span className="project-link is-disabled">
                  <ExternalLink aria-hidden="true" size={17} />
                  Demo no disponible
                </span>
              )}

              {project.repoUrl ? (
                <a
                  className="project-link"
                  href={project.repoUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <GitBranch aria-hidden="true" size={17} />
                  Código
                </a>
              ) : (
                <span className="project-link is-disabled">
                  <GitBranch aria-hidden="true" size={17} />
                  Código
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
