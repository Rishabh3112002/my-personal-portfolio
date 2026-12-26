import "./Education.css";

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

const Education = ({ items }) => {
  return (
    <section
      id="education"
      className="education-main section"
      aria-labelledby="education-title"
    >
      <div className="site-container">
        <header className="section-header">
          <h2 id="education-title" className="section-title">
            Education
          </h2>
        </header>

        <ol className="education-list">
          {items.map((item) => (
            <li
              key={`${item.institution}-${item.duration}`}
              className="education-item"
            >
              <article className="education-card">
                <div className="education-meta">
                  <h3 className="education-institution">{item.institution}</h3>
                  <p className="education-degree">{item.degree}</p>
                  <p className="education-duration">{item.duration}</p>
                  {item.location && (
                    <p className="education-location">
                      <LocationPinIcon className="education-location-icon" />
                      {item.location}
                    </p>
                  )}
                </div>

                {item.content && item.content.length > 0 && (
                  <ul className="education-desc">
                    {item.content.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Education;
