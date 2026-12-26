import { useState, useEffect } from "react";
import "./Home.css";
import Loading from "../../components/Loading/Loading";
import Navbar from "../../components/Navbar/Navbar";
import Landing from "../../components/Landing/Landing";
import About from "../../components/About/About";
import Projects from "../../components/Projects/Projects";
import Skills from "../../components/Skills/Skills";
import Experience from "../../components/Experience/Experience";
import Education from "../../components/Education/Education";
import projects from "../../models/projects";
import experiences from "../../models/experiences";
import education from "../../models/education";
import Contacts from "../../components/Contacts/Contacts";
import SocialFab from "../../components/SocialFab/SocialFab";
import SEO from "../../components/SEO/SEO";

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setLoading(false);
      return undefined;
    }

    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO
        title="Rishabh Kathiravan | Software Engineer & ML Engineer"
        description="Rishabh Kathiravan is an Australian-based Software Engineer & ML Engineer specializing in computer vision, natural language processing and deep learning. Explore his projects, skills and work experience building scalable AI models and software."
      />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {loading ? (
        <Loading />
      ) : (
        <div className="home-page-main">
          <Navbar />
          <SocialFab />
          <main id="main-content" className="home-page" tabIndex={-1}>
            <Landing />
            <About />
            <Experience slides={experiences} />
            <Education items={education} />
            <Skills />
            <Projects slides={projects} />
            <Contacts />
          </main>
        </div>
      )}
    </>
  );
}

export default Home;
