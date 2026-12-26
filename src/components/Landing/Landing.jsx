import "./Landing.css";

function Landing() {
  return (
    <section id="land" className="landing" aria-labelledby="hero-title">
      <div className="landing-content site-container">
        <div className="landing-name-wrap">
          <div className="landing-orbs" aria-hidden="true">
            <div className="landing-orb landing-orb-orange"></div>
            <div className="landing-orb landing-orb-grey"></div>
          </div>
          <h1 id="hero-title" className="landing-name">
            <span>Rishabh</span>
            <span>Kathiravan</span>
          </h1>
        </div>

        <p className="landing-role">
          Software Developer
          <span className="landing-slash" aria-hidden="true">
            /
          </span>
          ML Engineer
        </p>

        <p className="landing-status">
          <span className="landing-status-dot" aria-hidden="true"></span>
          Available for work
        </p>
      </div>

      <a href="#about" className="scroll-cue">
        <span>Explore more</span>
        <svg
          className="scroll-cue-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}

export default Landing;
