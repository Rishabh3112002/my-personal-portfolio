import "./Experience.css";

function LocationPinIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
      />
    </svg>
  );
}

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
              <span className="experience-pin" aria-hidden="true">
                <LocationPinIcon className="experience-pin-icon" />
              </span>
              <article className="experience-card">
                <div className="experience-meta">
                  <h3 className="experience-company">{slide.company}</h3>
                  <p className="experience-role">{slide.role}</p>
                  <p className="experience-duration">{slide.duration}</p>
                  {slide.location && (
                    <p className="experience-location">
                      <LocationPinIcon className="experience-location-icon" />
                      {slide.location}
                    </p>
                  )}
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
