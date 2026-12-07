import { projects } from "@/data/projects";
import { ProjectCarousel } from "./ProjectCarousel";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-14">
      <ProjectCarousel projects={projects} />
    </section>
  );
}
