function ProjectCard({ project }) {
  return (
    <div className="card">
      <img src={project.image} alt={project.title} />

      <div className="card-content">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <p>
          <strong>Tech:</strong> {project.technologies}
        </p>

        <div className="links">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;