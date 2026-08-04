import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaMicrosoft,
} from "react-icons/fa";

import {
  SiMysql,
  SiLinux,
  SiKubernetes,
} from "react-icons/si";

import "./Skills.css";

function Skills() {
  const skills = [
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3Alt />, name: "CSS3" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaReact />, name: "React JS" },
    { icon: <FaPython />, name: "Python" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiLinux />, name: "Linux" },
    { icon: <FaDocker />, name: "Docker" },
    { icon: <SiKubernetes />, name: "Kubernetes" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaGitAlt />, name: "GitHub" },
    { icon: <FaMicrosoft />, name: "MS Office" },
  ];

  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <p className="skills-subtitle">
        Technologies and tools I have learned during my studies and internship.
      </p>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;