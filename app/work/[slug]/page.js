import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.caption };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="detail section-pad">
      <Link href="/#work" className="text-link">All work</Link>
      <div className="detail-heading">
        <h1>{project.title}<span>.</span></h1>
        <p className="eyebrow">{project.discipline}</p>
      </div>
      <div className="detail-image">
        <Image src={project.image} alt={project.alt} fill priority sizes="100vw" />
      </div>
      <div className="detail-copy">
        <h2>{project.caption}</h2>
        <p>{project.detail}</p>
      </div>
      <Link href={`/work/${next.slug}/`} className="next-project">
        <span className="eyebrow">Next project</span>
        <strong>{next.title}</strong>
      </Link>
    </article>
  );
}
