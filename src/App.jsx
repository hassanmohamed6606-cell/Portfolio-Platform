import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import Footer from "./components/Footer";
import initialProjects from "./data/projects";

import "./styles/App.css";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");

  function addProject(project) {
    setProjects([
      ...projects,
      {
        ...project,
        id: Date.now(),
      },
    ]);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <Hero />

      <main className="container">
        <SearchBar search={search} setSearch={setSearch} />

        <AddProjectForm addProject={addProject} />

        <ProjectList projects={filteredProjects} />
      </main>

      <Footer />
    </>
  );
}

export default App;