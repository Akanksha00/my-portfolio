export default function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React",
    "Python", "SQL", "Excel", "Power BI",
    "Git", "GitHub"
  ];

  return (
    <section id="skills" className="section">
      <p className="eyebrow">WHAT I KNOW</p>
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}