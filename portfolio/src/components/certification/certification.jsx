import "./Certification.css";

function Certification() {

  const certificates = [
    "MS Office",
    "Web Development",
    "Graphic Designing",
    "PTA Internship",
    "React JS (Learning)",
    "Linux & Docker"
  ];

  return (
    <section className="certification" id="certification">

      <h2>Certification & Training</h2>

      <p>
        Courses, certifications and training completed during my academic journey.
      </p>

      <div className="certificate-container">

        {certificates.map((certificate, index) => (

          <div className="certificate-card" key={index}>

            <h3>{certificate}</h3>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Certification;
