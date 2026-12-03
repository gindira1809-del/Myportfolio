
import './App.css'

import heroImg from './assets/hero.png'

import image1 from './assets/JavaScript-Logo.png'
import image2 from './assets/HTML5_logo_and_wordmark.svg.webp'
import image3 from './assets/css-3.svg'

import project1 from './assets/images.jpg'
import project2 from './assets/cyber.jpg'
import photo from './assets/photo.jpeg'

function App() {

  return (
    <>
      <div className="container">

        {/* HEADER */}

        <div className="main">
          <h1>🌿 PORTFOLIO</h1>
        </div>


        {/* INTRODUCTION */}

        <div className="hero">

          <div className="hero-text">
            <h3>HELLO, I'M</h3>
            <h1>Priyadarshini</h1>
            <h2>Frontend Developer</h2>

            <p>
               A passionate Computer
              Science graduate interested in creating modern,
              responsive, and user-friendly web experiences.
              I enjoy transforming ideas into clean and
              interactive websites using HTML, CSS,
              JavaScript, and React.
            </p>

            
          </div>

          <div className="hero-image">
            <img src={photo} alt="Priya" />
          </div>

        </div>


      


        {/* EDUCATION */}

        <div className="edu">

          <div className="edu-left">
            <h1>🎓 Education</h1>
            <h2>My Academic Journey</h2>

            <p>
              A dedicated learner with a strong foundation
              in Computer Science and Engineering.
            </p>
          </div>


          <div className="edu-right">

            <div className="eduinfo">
              <h3>B.Tech – Computer Science and Engineering</h3>
              <p>College: BVRIT, Narsapur</p>
              <p>CGPA: 8.06</p>
            </div>

            <div className="eduinfo">
              <h3>Diploma – Computer Science</h3>
              <p>College: Government Women's Polytechnic College</p>
              <p>Year: 2020–2023</p>
              <p>CGPA: 8.47</p>
            </div>

            <div className="eduinfo">
              <h3>Schooling – CBSE</h3>
              <p>School: Kendriya Vidyalaya</p>
              <p>Year: 2020</p>
              <p>CGPA: 8.01</p>
            </div>

          </div>

        </div>


        {/* SKILLS */}

        <div className="skills">

          <h1>🌿 My Skills 🌿</h1>

          <div className="skill-list">

            <div className="skill-card">
              <img src={image2} alt="HTML5" />
              <p>HTML5</p>
            </div>

            <div className="skill-card">
              <img src={image3} alt="CSS3" />
              <p>CSS3</p>
            </div>

            <div className="skill-card">
              <img src={image1} alt="JavaScript" />
              <p>JavaScript</p>
            </div>

          </div>

        </div>


        {/* PROJECTS */}

        <div className="projects" id="projects">

          <h1>🌿 My Projects 🌿</h1>

          <div className="projects-list">

            {/* PROJECT 1 */}

            <div className="project-card">

              <img src={project1} alt="FridgeMate Smart Refrigerator" />

              <div className="project-content">
                <h2>FridgeMate – Smart Refrigerator</h2>

                <p>
                  A smart refrigerator website concept that
                  helps users manage food items, monitor
                  expiry dates, and organize groceries.
                </p>

                <h4>HTML · CSS · JavaScript</h4>
              </div>

            </div>


            {/* PROJECT 2 */}

            <div className="project-card">

              <img src={project2} alt="CyberScope" />

              <div className="project-content">
                <h2>CyberScope</h2>

                <p>
                  An interactive cybersecurity learning
                  platform that simulates security incidents
                  and helps users understand detection
                  and response.
                </p>

                <h4>HTML · CSS · JavaScript</h4>
              </div>

            </div>

          </div>

        </div>


        {/* FOOTER */}

        <div className="footer">
          <p>
            © 2026 Priya. Let's connect! &nbsp; | &nbsp;
            Email &nbsp; | &nbsp;
            LinkedIn &nbsp; | &nbsp;
            GitHub
          </p>
        </div>

      </div>
    </>
  )
}

export default App
