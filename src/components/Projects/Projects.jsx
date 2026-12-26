import { useState } from "react";
import "./Projects.css";

function ProjectLink({ href, label, title }) {
  if (!href) return null;

  return (
    <a
      className="project-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <span className="sr-only"> for {title}</span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}

function ProjectCard({ slide }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showImage = slide.imageUrl && !failed;

  return (
    <article className="project-card">
      {showImage && (
        <div className={`project-media${loaded ? " is-loaded" : ""}`}>
          <img
            className="project-image"
            src={slide.imageUrl}
            alt={`${slide.title} project preview`}
            width="960"
            height="960"
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </div>
      )}

      <div className="project-body">
        <h3 className="project-title">{slide.title}</h3>
        <p className="project-desc">{slide.content}</p>

        {slide.tech?.length > 0 && (
          <ul className="skill-tags project-tags">
            {slide.tech.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="project-links">
          <ProjectLink href={slide.liveUrl} label={slide.liveLabel || "View project"} title={slide.title} />
          <ProjectLink href={slide.gitUrl} label={slide.gitLabel || "View code"} title={slide.title} />
        </div>
      </div>
    </article>
  );
}

const Projects = ({ slides }) => {
  return (
    <section id="proj" className="project-main section" aria-labelledby="projects-title">
      <div className="site-container">
        <header className="section-header">
          <h2 id="projects-title" className="section-title">
            Projects
          </h2>
        </header>

        <div className="projects-grid">
          {slides.map((slide) => (
            <ProjectCard key={slide.title} slide={slide} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;