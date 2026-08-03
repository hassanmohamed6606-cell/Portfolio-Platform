import { useState } from "react";

function AddProjectForm({ addProject }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    technologies: "",
    github: "",
    live: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    addProject(formData);

    setFormData({
      title: "",
      description: "",
      image: "",
      technologies: "",
      github: "",
      live: "",
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>

      <input
        type="text"
        name="title"
        placeholder="Project Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Project Description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="technologies"
        placeholder="Technologies"
        value={formData.technologies}
        onChange={handleChange}
        required
      />

      <input
        type="url"
        name="github"
        placeholder="GitHub Link"
        value={formData.github}
        onChange={handleChange}
        required
      />

      <input
        type="url"
        name="live"
        placeholder="Live Demo Link"
        value={formData.live}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default AddProjectForm;