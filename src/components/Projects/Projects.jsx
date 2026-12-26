import "./Projects.css";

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
            <article key={slide.title} className="project-card">
              <div className="project-media">
                <img
                  className="project-image"
                  src={slide.imageUrl}
                  alt={`${slide.title} project preview`}
                  loading="lazy"
                />
              </div>

              <div className="project-body">
                <h3 className="project-title">{slide.title}</h3>
                <p className="project-desc">{slide.content}</p>
                <a
                  className="project-link"
                  href={slide.gitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View
                  <span className="sr-only"> for {slide.title}</span>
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
