export default function Resume() {
  return (
    <section id="resume" className="section">
      <p className="eyebrow">MY EXPERIENCE</p>
      <h2>My Resume</h2>

      <p>
        Download my resume to explore my education,
        experience and technical skills.
      </p>

      <div className="resume-buttons">
        <a
          href="/Akanksha%20Malgaonkar.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          View Resume
        </a>

        <a
          href="/Akanksha%20Malgaonkar.pdf"
          download="Akanksha_Malgaonkar_Resume.pdf"
          className="btn"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}