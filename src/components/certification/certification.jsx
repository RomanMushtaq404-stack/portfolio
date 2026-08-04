import "./Certification.css";

function Certification() {
  const certificates = [
    "MS Excel",
    "C Programming",
    "PTA Internship Certificate",
  ];

  return (
    <section className="certification" id="certification">
      <h2>Certifications</h2>

      <p>
        Professional certifications and training completed during my learning journey.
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