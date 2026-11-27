export default function Contact() {
  return (
    <section id="contact" className="section">
      <p className="eyebrow">LET'S CONNECT</p>
      <h2>Contact Me</h2>

      <p>Let's connect and explore opportunities!</p>

      <a
        href="mailto:your-email@example.com"
        className="btn"
      >
        Send Me an Email
      </a>

      <div className="social-links">
        <a href="https://github.com/your-username"
           target="_blank" rel="noreferrer">
          GitHub
        </a>

        <a href="https://linkedin.com/in/your-profile"
           target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}