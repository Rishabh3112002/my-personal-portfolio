import "./About.css";
import Spline from "@splinetool/react-spline";

function About() {
  return (
    <section id="about" className="about-main section" aria-labelledby="about-title">
      <div className="site-container">
        <header className="section-header">
          <h2 id="about-title" className="section-title">
            About
          </h2>
        </header>

        <div className="about">
          <div className="about-image-container" aria-hidden="true">
            <Spline scene="https://prod.spline.design/PH5mqG7HXkp3kme5/scene.splinecode" />
          </div>

          <div className="about-copy">
            <p className="about-text">
              Hi, I'm Rishabh, a software developer and AI engineer based in Australia.
              I build AI systems from the model up to the product around it, with a focus on computer vision and natural language processing. I've spent 3+ years doing this professionally, co-authored an IEEE paper on real-time pose estimation, and built a GPT-style language model from scratch to understand how it really works. I'm also completing a Master of Computing at ANU.
              I care about using AI where it solves a real problem, and leaving it out where it doesn't.
              It all started at age 5 with Dangerous Dave and Prince of Persia. These days, when I'm not coding, I'm usually 3D printing something, working with wood, or shooting hoops.
            </p>

            <div className="about-resume">
              <a
                className="resume"
                href="https://drive.google.com/file/d/1uAf8DEjCimInpoEXN6NTlfawlx7EaKD3/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                View my resume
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
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
