import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
   <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <p className="contact-subtitle">
        Feel free to contact me for internships, projects or collaborations.
      </p>
      
      <div className="contact-container">

       <div className="info-box">
  <FaEnvelope className="contact-icon" />
  <h3>Email</h3>

  <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=mushtaqroman404@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Send Email
</a>
</div>
 
<div className="info-box">
  <FaPhoneAlt className="contact-icon" />
  <h3>Phone</h3>
  <p>+92 314 4760009</p>
</div>

          <div className="info-box">
            <h3>📍 Location</h3>
            <p>Pakistan, Wah Cantt</p>
          </div>

          <div className="info-box">
  <FaLinkedin className="contact-icon" />
  <h3>LinkedIn</h3>
  <p>linkedin.com/in/romanmushtaq</p>
</div>

<div className="info-box">
  <FaGithub className="contact-icon" />
  <h3>GitHub</h3>
  <p>github.com/romanmushtaq</p>
</div>
<form 
  className="contact-form"
  action="https://formsubmit.co/mushtaqroman404@gmail.com"
  method="POST"
>

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    required
  />

  <textarea
    name="message"
    rows="6"
    placeholder="Write your message..."
    required
  ></textarea>

  <input 
    type="hidden"
    name="_subject"
    value="New Portfolio Contact Message"
  />

  <input 
    type="hidden"
    name="_captcha"
    value="false"
  />

  <button type="submit">
    Send Message
  </button>

</form>

      </div>

    </section>
  );
}

export default Contact;