import "./Hero.css";
import profile from "../../assets/images/profile.png";

function Hero() {
  return (
    <section className="hero" id="home">
    
      <div className="hero-content">

        <h1 className="hero-name">Roman Mushtaq</h1>

        <h2>
  Frontend Developer | React JS Learner | IT Student
</h2>

       <p>
  I am a Final Year BS Information Technology student passionate about
  Frontend Development and creating modern, responsive websites using
  React JS.

  <br /><br />

  Currently gaining practical experience through my internship at
  Pakistan Telecommunication Authority (PTA), while improving my skills
  in JavaScript, React, Linux, Docker, Kubernetes and MySQL.

  <br /><br />

  I enjoy learning new technologies and building clean, user-friendly
  web applications.
</p>

        <a href="#contact" className="contact-btn">
          Contact Me
        </a>

      </div>

      <div className="hero-image">

        <img src={profile} alt="Roman Mushtaq" />

      </div>

    </section>
   
  );
  <section className="about" id="about"></section>

}

export default Hero;