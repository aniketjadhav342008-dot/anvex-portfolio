import hero from "./assets/hero.png.png";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#home">AJ.</a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">AVAILABLE FOR WORK</p>

            <h1>
              I build digital <span>experiences.</span>
            </h1>

            <p className="hero-description">
              Hi, I’m Aniket Jadhav, a frontend developer creating modern and
              responsive websites with React.
            </p>

            <div className="hero-buttons">
              <a className="primary-btn" href="#projects">
                View Projects ↗
              </a>

              <a className="secondary-btn" href="#contact">
                Contact Me
              </a>
            </div>
          </div>

          <div className="profile-card">
            <img
              className="profile-image"
              src={hero}
              alt="Aniket Jadhav"
            />

            <h3>Aniket Jadhav</h3>
            <p>Frontend Developer</p>
            <small>React · JavaScript · CSS</small>
          </div>
        </section>

        <section id="about" className="section">
          <p className="eyebrow">ABOUT ME</p>
          <h2>Turning ideas into clean interfaces.</h2>

          <p className="section-text">
            I enjoy designing and developing simple, responsive and useful
            digital experiences.
          </p>
        </section>

        <section id="skills" className="section dark-section">
          <p className="eyebrow">MY SKILLS</p>
          <h2>Technologies I work with.</h2>

          <div className="skills">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>GitHub</span>
          </div>
        </section>

        <section id="projects" className="section">
          <p className="eyebrow">MY WORK</p>
          <h2>Selected work.</h2>

          <div className="projects">
            <article className="project-card">
              <div className="project-header">
                <span>01</span>
                <span className="project-status">Featured</span>
              </div>

              <h3>Neoring</h3>

              <p>
                A modern web experience built with a clean interface,
                responsive layouts and a focused visual system.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

              <div className="project-actions">
                <a href="mailto:aniketjadhav342008@gmail.com?subject=Neoring project details">
                  Request details ↗
                </a>

                <span className="project-note">
                  Case study coming soon
                </span>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p className="eyebrow">CONTACT</p>
          <h2>Let’s work together.</h2>

          <a
            className="primary-btn"
            href="mailto:aniketjadhav342008@gmail.com"
          >
            aniketjadhav342008@gmail.com ↗
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Aniket Jadhav</p>
      </footer>
    </div>
  );
}

export default App;