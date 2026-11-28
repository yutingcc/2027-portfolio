import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "../../projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} — Cao Yuting`,
    description: project.caption,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="frame project-detail">
      <a className="project-back" href="/#work">Back to portfolio</a>
      <header className="project-heading">
        <h1>{project.title}</h1>
        <p>{project.discipline}</p>
      </header>

      <div className="study-image project-artwork">
        <Image src={project.image} alt={project.alt} fill loading="eager" fetchPriority="high" />
      </div>

      <section className="project-overview" aria-labelledby="project-overview-title">
        <h2 id="project-overview-title">Overview</h2>
        <div>
          <p className="project-summary">{project.caption}</p>
          <p>{project.detail}</p>
        </div>
      </section>
    </article>
  );
}
