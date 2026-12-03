import './App.css'

import photo from './assets/photo.jpeg'

import html from './assets/HTML5_logo_and_wordmark.svg.webp'
import css from './assets/css-3.svg'
import javascript from './assets/JavaScript-Logo.png'

import project1 from './assets/images.jpg'
import project2 from './assets/cyber.jpg'

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">Portfolio<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-left">
          <p className="hero-label"></p>

          <h1>
            Frontend
            <span>Developer</span>
          </h1>

          <p className="hero-intro">
            I'm a frontend developer
            creating clean, thoughtful
            digital experiences.
          </p>

          <div className="hero-bottom">
            

            <div className="hero-line"></div>

            <p className="hero-description">
              A Computer Science graduate interested
              in building modern and responsive
              websites.
            </p>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-right-content">
            <p className="small-label">A LITTLE ABOUT ME</p>
            <h2>Priyadarshini.</h2>
            <p className="hero-tagline">
              Designing with purpose.<br />
              Developing with passion.
            </p>
          </div>

          <div className="portrait">
            <div className="portrait-ring">
              <img src={photo} alt="Priyadarshini" />
            </div>
            <span className="sparkle sparkle-one">✦</span>
            <span className="sparkle sparkle-two">✧</span>
          </div>

          <div className="portrait-caption">
            <span>THE PERSON BEHIND THE WORK</span>
            <span>01 / 05</span>
          </div>
        </div>

      </section>

      {/* EDUCATION */}
      <section className="education section" id="education">

        <div className="section-intro">
          <p className="section-label">01 — THE FOUNDATION</p>
          <h2>My Education<span>.</span></h2>
          <p>A journey of learning and growing.</p>

          <div className="education-decoration">🎓</div>
        </div>

        <div className="education-cards">

          <div className="education-card">
            <div className="education-icon">🎓</div>
            <p className="education-label">GRADUATE</p>
            <h3>B.Tech</h3>
            <p>Computer Science and Engineering</p>
            <small>BVRIT, Narsapur</small>
            <div className="cgpa">8.06 <span>CGPA</span></div>
          </div>

          <div className="education-card">
            <div className="education-icon">📖</div>
            <p className="education-label">DIPLOMA</p>
            <h3>Diploma</h3>
            <p>Computer Science</p>
            <small>Government Women's Polytechnic</small>
            <div className="cgpa">8.47 <span>CGPA</span></div>
          </div>

          <div className="education-card">
            <div className="education-icon">🏫</div>
            <p className="education-label">SCHOOLING</p>
            <h3>CBSE</h3>
            <p>School Education</p>
            <small>Kendriya Vidyalaya · 2020</small>
            <div className="cgpa">8.01 <span>CGPA</span></div>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section className="skills section" id="skills">

        <div className="section-intro">
          <p className="section-label">02 — MY CREATIVE TOOLKIT</p>
          <h2>Tools &<br />Technologies<span>.</span></h2>
          <p>Technologies I use to bring ideas to life.</p>
        </div>

        <div className="skills-display">

          <div className="skill-tile">
            <div className="skill-logo">
              <img src={html} alt="HTML5" />
            </div>
            <h3>HTML5</h3>
          </div>

          <div className="skill-tile">
            <div className="skill-logo">
              <img src={css} alt="CSS3" />
            </div>
            <h3>CSS3</h3>
          </div>

          <div className="skill-tile">
            <div className="skill-logo">
              <img src={javascript} alt="JavaScript" />
            </div>
            <h3>JavaScript</h3>
          </div>

          <div className="skill-tile">
            <div className="skill-logo react-logo">⚛</div>
            <h3>React</h3>
          </div>

          <div className="skill-tile">
            <div className="skill-logo bootstrap-logo">B</div>
            <h3>Bootstrap</h3>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">

        <div className="section-intro">
          <p className="section-label">03 — A FEW THINGS I'VE MADE</p>
          <h2>Selected<br />Projects<span>.</span></h2>
          <p>Ideas turned into real experiences.</p>
        </div>

        <div className="project-list">

          <article className="project-card">
            <img src={project1} alt="FridgeMate project" />

            <div className="project-overlay">
              <span className="project-count">01 / 02</span>
              <div>
                <p>SMART REFRIGERATOR CONCEPT</p>
                <h3>FridgeMate <span>↗</span></h3>
                <p className="project-description">
                  A smart refrigerator website to
                  manage food items and expiry dates.
                </p>
                <div className="project-tags">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                </div>
              </div>
            </div>
          </article>

          <article className="project-card">
            <img src={project2} alt="CyberScope project" />

            <div className="project-overlay">
              <span className="project-count">02 / 02</span>
              <div>
                <p>CYBERSECURITY PLATFORM</p>
                <h3>CyberScope <span>↗</span></h3>
                <p className="project-description">
                  An interactive cybersecurity learning
                  platform.
                </p>
                <div className="project-tags">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">

        <div className="contact-heading">
          <p className="section-label">04 — LET'S CONNECT</p>
          <h2>
            Let's create<br />
            something <span>meaningful.</span>
          </h2>
        </div>

        <div className="contact-middle">
          <p>
            I'm always interested in learning,
            collaborating and exploring new
            opportunities.
          </p>
        </div>

        <a href="gindira1809gmail.com" className="contact-button">
          Get in Touch <span>↗</span>
        </a>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo"><span></span></a>
        <p>© 2026 Priyadarshini. All rights reserved.</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </div>
  )
}

export default App