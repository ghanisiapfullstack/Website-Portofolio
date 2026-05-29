import SectionHeading from './ui/SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected Projects"
          title="Things I've built"
          description="A mix of backend systems, applied machine learning, and design work. Each one a small lesson in shipping."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
