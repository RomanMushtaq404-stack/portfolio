import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">Roman.</div>

      <ul className="nav-links">

        <li><a href="#home">Home</a></li>

        <li><a href="#about">About</a></li>

        <li><a href="#education">Education</a></li>

        <li><a href="#skills">Skills</a></li>

        <li><a href="#projects">Projects</a></li>

        <li><a href="#contact">Contact</a></li>

      </ul>

      <a href="/cv.pdf" download className="cv-btn">
        Download CV
      </a>

    </nav>
  );
}

export default Navbar;