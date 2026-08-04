import "./projects.css";

function Projects() {
  const projects = [
    {
      title: "AI Chatbot",
      tech: "Python, Flask",
      status: "Completed",
      description:
        "A Flask-based AI chatbot that answers basic technical questions through an interactive web interface.",
      github: "#",
      demo: "#",
    },

    {
      title: "C++ Quiz Game",
      tech: "C++",
      status: "Completed",
      description:
        "Console-based quiz game with MCQs, score calculation and result display.",
      github: "#",
      demo: "#",
    },

    {
      title: "Personal Portfolio",
      tech: "React JS",
      status: "Completed",
      description:
        "Responsive portfolio website built using React JS with smooth UI and animations.",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <p className="projects-subtitle">
        Projects I have developed during my learning journey.
      </p>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>

            <div className="tech-badge">{project.tech}</div>

            <span className="status">{project.status}</span>

            <p>{project.description}</p>

            <div className="project-buttons">
              <a href={project.demo}>
                <button className="demo-btn">Live Demo</button>
              </a>

              <a href={project.github}>
                <button className="github-btn">GitHub</button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;