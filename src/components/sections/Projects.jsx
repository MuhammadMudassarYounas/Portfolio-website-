import { useState } from "react";
import { categories, concepts, flagship, projects } from "../../data/projects";
import FlagshipProject from "../projects/FlagshipProject";
import ConceptCard from "../projects/ConceptCard";
import ProjectCard from "../projects/ProjectCard";
import Section from "../ui/Section";
import "./Projects.css";

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const matches = (project) => filter === "all" || project.categories.includes(filter);
  const visibleProjects = projects.filter(matches);
  const visibleConcepts = concepts.filter(matches);

  return (
    <Section id="projects" title="Projects" lead="Salesforce platform work first, then the web and AI applications.">
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>

      {matches(flagship) && <FlagshipProject project={flagship} />}

      {visibleProjects.length > 0 && (
        <div className="cards">
          {visibleProjects.map((project, i) => <ProjectCard key={`${filter}-${project.title}`} project={project} index={i} />)}
        </div>
      )}

      {visibleConcepts.length > 0 && (
        <div className="concepts">
          <h3>Salesforce CRM concepts</h3>
          <ul>
            {visibleConcepts.map((concept, i) => <ConceptCard key={concept.title} concept={concept} index={i} />)}
          </ul>
        </div>
      )}
    </Section>
  );
};

export default Projects;
