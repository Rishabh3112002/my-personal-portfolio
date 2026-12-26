import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./About.css";
import aboutFigure from "../../assets/about-figure.webp";

const Spline = lazy(() => import("@splinetool/react-spline"));

function About() {
  const [shouldLoad3d, setShouldLoad3d] = useState(false);
  const [figureReady, setFigureReady] = useState(false);
  const figureRef = useRef(null);

  useEffect(() => {
    const container = figureRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const saveData =
      navigator.connection && navigator.connection.saveData === true;

    // Keep the lightweight poster on touch devices, reduced-motion, and
    // data-saver sessions instead of downloading the WebGL runtime.
    if (prefersReducedMotion || !hasFinePointer || saveData) {
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    let observer;
    let timer;
    let waitingForLoad = false;

    const startWatching = () => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setShouldLoad3d(true);
              observer.disconnect();
            }
          });
        },
        { rootMargin: "200px 0px" }
      );
      observer.observe(container);
    };

    const scheduleWatch = () => {
      timer = window.setTimeout(startWatching, 900);
    };

    if (document.readyState === "complete") {
      scheduleWatch();
    } else {
      waitingForLoad = true;
      window.addEventListener("load", scheduleWatch, { once: true });
    }

    return () => {
      if (waitingForLoad) window.removeEventListener("load", scheduleWatch);
      if (timer) window.clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section id="about" className="about-main section" aria-labelledby="about-title">
      <div className="site-container">
        <header className="section-header">
          <h2 id="about-title" className="section-title">
            About
          </h2>
        </header>

        <div className="about">
          <div
            ref={figureRef}
            className={`about-image-container${figureReady ? " is-ready" : ""}`}
            aria-hidden="true"
          >
            <img
              className="about-figure-poster"
              src={aboutFigure}
              alt=""
              width="836"
              height="836"
              decoding="async"
            />
            {shouldLoad3d && (
              <div className="about-spline">
                <Suspense fallback={null}>
                  <Spline
                    scene="https://prod.spline.design/PH5mqG7HXkp3kme5/scene.splinecode"
                    onLoad={() => setFigureReady(true)}
                  />
                </Suspense>
              </div>
            )}
          </div>

          <div className="about-copy">
            <div className="about-text">
              <p>
                Hi, I&apos;m Rishabh, a software engineer and ML engineer based in Australia.
              </p>
              <p>
                I build AI systems from the model up to the product around it, with a focus
                on computer vision and natural language processing. I also build backends,
                web and mobile apps, and the occasional piece of hardware.
              </p>
              <p>
                I&apos;ve spent 3+ years doing this professionally, co-authored an IEEE paper
                on real-time pose estimation, and built a GPT-style language model from
                scratch to understand how it really works. I&apos;m also completing a Master
                of Computing at ANU.
              </p>
              <p>
                I like finding problems worth solving, then building the whole solution.
                Sometimes that means AI, and sometimes it means leaving AI out.
              </p>
              <p>
                It all started at age 5 with Dangerous Dave and Prince of Persia. These days,
                when I&apos;m not coding, I&apos;m usually 3D printing something, working with
                wood, or shooting hoops.
              </p>
            </div>

            <div className="about-resume">
              <a
                className="resume"
                href="/Rishabh-Kathiravan-Resume.pdf"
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
