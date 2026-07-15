import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>Roman Mushtaq</h2>

      <p>
        Final Year BS Information Technology Student
      </p>

      <div className="social-links">

  <a
    href="https://linkedin.com/in/YOUR-LINKEDIN"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn
  </a>

  <a
    href="https://github.com/YOUR-GITHUB"
    target="_blank"
    rel="noreferrer"
  >
    GitHub
  </a>

  <a href="mailto:youremail@gmail.com">
    Email
  </a>

</div>

      <hr />

      <p className="copyright">
        © 2026 Roman Mushtaq | Built with React JS ❤️
      </p>

    </footer>
  );
}

export default Footer;