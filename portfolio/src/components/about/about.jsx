import "./About.css";

function About() {
  return (
    <section className="about">

      <h2>About Me</h2>

      <div className="about-container">

        <div className="about-card">

          <h3>👩 Who Am I?</h3>

          <p>
            I am a BS Information Technology student passionate about web development and software engineering. I enjoy building responsive websites and solving real-world problems using modern technologies like React and Python
          </p>

        </div>

        <div className="about-card">

          <h3>💼 Internship</h3>

          <p>
            Currently doing an internship at Pakistan Telecommunication
            Authority (PTA), where I am learning QA, Databases,
            Linux, Docker and Kubernetes.
          </p>

        </div>

        <div className="about-card">

          <h3>🎯 Career Goal</h3>

          <p>
            My goal is to become a Full Stack React Developer and build
            modern web applications with attractive UI and strong backend
            skills.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;