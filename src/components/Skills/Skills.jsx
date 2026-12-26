import "./Skills.css";
import skills from "../../models/skills";

function Skills() {
  return (
    <section id="skill" className="skill-main section" aria-labelledby="skills-title">
      <div className="site-container">
        <header className="section-header">
          <h2 id="skills-title" className="section-title">
            Skills
          </h2>
        </header>

        <div className="skills-grid">
          {skills.map((group) => (
            <article key={group.title} className="skill-card">
              <h3 className="skill-card-title">{group.title}</h3>
              <ul className="skill-tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;