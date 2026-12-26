import "./Experience.css";

const Experience = ({ slides }) => {
  return (
    <section id="exp" className="experience-main section" aria-labelledby="experience-title">
      <div className="site-container">
        <header className="section-header">
          <h2 id="experience-title" className="section-title">
            Work Experience
          </h2>
        </header>

        <ol className="experience-list">
          {slides.map((slide) => (
            <li key={`${slide.company}-${slide.duration}`} className="experience-item">
              <article className="experience-card">
                <div className="experience-meta">
                  <h3 className="experience-company">{slide.company}</h3>
                  <p className="experience-role">{slide.role}</p>
                  <p className="experience-duration">{slide.duration}</p>
                </div>

                <ul className="experience-desc">
                  {slide.content.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
