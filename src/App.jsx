import { lazy, Suspense } from "react";
import "./App.css";

const RobotScene = lazy(() => import("./components3d/RobotScene"));
function App() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToRobot = () => {
    document.querySelector(".hero")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="site">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          NEXORA<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#technology">Technology</a>
        </div>

        <button
          className="nav-button"
          onClick={scrollToRobot}
        >
          Explore 3D
        </button>
      </nav>


      {/* HERO */}
      <section className="hero">

        <div className="hero-content">

          <div className="eyebrow">
            <span className="status-dot"></span>
            NEXT-GENERATION ROBOTICS
          </div>

          <h1>
            BUILD
            <br />
            THE <span>FUTURE.</span>
          </h1>

          <p>
            Intelligent machines designed to move,
            learn and interact with the world around us.
          </p>

          <div className="hero-actions">

            <button
              className="primary-button"
              onClick={() => scrollToSection("technology")}
            >
              Explore Experience
              <span>↗</span>
            </button>

            <button
              className="secondary-button"
              onClick={() => scrollToSection("technology")}
            >
              Discover Technology
            </button>

          </div>

          <div className="hero-meta">

            <div>
              <strong>01</strong>
              <span>Interactive 3D</span>
            </div>

            <div>
              <strong>02</strong>
              <span>AI Powered</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Human Focused</span>
            </div>

          </div>

        </div>


        {/* 3D ROBOT */}
        <div className="robot-container">

          <div className="robot-glow"></div>

          <Suspense
  fallback={
    <div className="robot-loading">
      LOADING 3D...
    </div>
  }
>
  <RobotScene />
</Suspense>

          <div className="robot-label">
            <span>MODEL_01</span>
            <span>ACTIVE</span>
          </div>

        </div>


        <div className="scroll-indicator">
          <span></span>
          SCROLL TO EXPLORE
        </div>

      </section>


      {/* ABOUT */}
      <section className="content-section" id="about">

        <div className="section-number">
          01
        </div>

        <div>

          <p className="section-label">
            ABOUT NEXORA
          </p>

          <h2>
            Technology that
            <br />
            feels <span>alive.</span>
          </h2>

          <p className="section-text">
            We create intelligent robotic experiences that combine
            advanced technology with thoughtful human-centered design.
          </p>

        </div>

      </section>


      {/* CAPABILITIES */}
      <section
        className="capabilities"
        id="capabilities"
      >

        <div className="section-heading">

          <p className="section-label">
            CAPABILITIES
          </p>

          <h2>
            Designed to
            <br />
            <span>adapt.</span>
          </h2>

        </div>


        <div className="capability-grid">

          <article>
            <span>01</span>

            <h3>
              Computer Vision
            </h3>

            <p>
              Understand environments and interact
              intelligently with the world.
            </p>
          </article>


          <article>
            <span>02</span>

            <h3>
              Machine Intelligence
            </h3>

            <p>
              Adaptive systems designed to learn
              from real-world experiences.
            </p>
          </article>


          <article>
            <span>03</span>

            <h3>
              Human Interaction
            </h3>

            <p>
              Natural interfaces designed around
              people and their needs.
            </p>
          </article>

        </div>

      </section>


      {/* TECHNOLOGY */}
      <section
        className="technology"
        id="technology"
      >

        <div className="technology-content">

          <p className="section-label">
            THE TECHNOLOGY
          </p>

          <h2>
            A new generation
            <br />
            of <span>interaction.</span>
          </h2>

          <p>
            Explore our interactive 3D experience and discover
            how robotics, artificial intelligence and design
            come together.
          </p>

          <button
            className="primary-button"
            onClick={scrollToRobot}
          >
            Experience 3D
            <span>↗</span>
          </button>

        </div>


        <div className="tech-orbit">

          <div className="orbit-ring"></div>

          <div className="orbit-ring ring-two"></div>

          <span>AI</span>

        </div>

      </section>


      {/* CTA */}
      <section className="cta">

        <p className="section-label">
          READY?
        </p>

        <h2>
          LET'S BUILD
          <br />
          WHAT'S <span>NEXT.</span>
        </h2>

        <button
          className="primary-button"
          onClick={() => scrollToSection("about")}
        >
          Start Exploring
          <span>↗</span>
        </button>

      </section>


      {/* FOOTER */}
      <footer>

        <div className="logo">
          NEXORA<span>.</span>
        </div>

        <p>
          Interactive robotics experience.
        </p>

        <span>
          © 2026 NEXORA
        </span>

      </footer>

    </main>
  );
}

export default App;