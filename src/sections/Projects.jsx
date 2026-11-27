export default function Projects() {
  const projects = [
    {
      name: "Supply Chain Management Dashboard",
      description: "Business performance dashboard created using Excel.",
      tech: "Excel, Data Visualization"
    },
    {
      name: "GlobalMart Business Analytics",
      description: "Business operations and analytics case study.",
      tech: "Business Analytics"
    },
    {
      name: "Personal Portfolio",
      description: "Responsive portfolio website built using React.",
      tech: "React, CSS, JavaScript"
    }
  ];

  return (
    <section id="projects" className="section">
      <p className="eyebrow">MY WORK</p>
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <span>{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}