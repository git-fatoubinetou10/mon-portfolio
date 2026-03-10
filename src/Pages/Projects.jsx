import projects from "../data/projects"
import ProjectCard from "../Components/ProjectCard"

export default function Projects() {
  return (
    <section className="pt-20 max-w-6xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-10 text-center text-indigo-600">Mes Projets</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
        {projects.map(project => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  )
}