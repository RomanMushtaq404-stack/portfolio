import "./projects.css";

function Projects() {
  const projects = [
    "House of Glamour (React)",
    "Instagram Clone (React)",
    "Personal Portfolio (React)",
    "AI Chatbot (Python + Flask)",
    "C++ Quiz Game",
    "Traffic Signal Simulator (Arduino)",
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
            <h3>{project}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;