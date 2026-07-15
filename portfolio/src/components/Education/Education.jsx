import "./Education.css";

function Education() {
  return (
    <section className="education">

      <h2>Education & Experience</h2>

      <div className="education-container">

        <div className="edu-card">

          <h3>🎓 Bachelor of Information Technology</h3>

          <h4>Final Year Student</h4>

          <p>
            Currently pursuing BS Information Technology with focus on
            Web Development, Databases, Software Engineering,
            Operating Systems and Networking.
          </p>

        </div>

        <div className="edu-card">

          <h3>💼 Internship</h3>

          <h4>Pakistan Telecommunication Authority (PTA)</h4>

          <p>
            Worked on QA Testing, Database Basics, Linux (Ubuntu),
            Docker, Kubernetes, DNS and GIS Overview.
          </p>

        </div>

        <div className="edu-card">

          <h3>🎯 Career Goal</h3>

          <h4>Frontend / Full Stack Developer</h4>

          <p>
            My goal is to become a professional React JS Developer
            and build modern, responsive and user-friendly web applications.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Education;