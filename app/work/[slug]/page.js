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
    description: project.caption ?? `${project.title}, from Cao Yuting’s motion and video portfolio.`,
  };
}

function ProjectEmbed({ item }) {
  return (
    <div className="project-embed">
      {item.prototypeUrl && <a href={item.prototypeUrl}>Open {item.title.toLowerCase()}</a>}
      <iframe
        className="project-video"
        src={item.src}
        title={item.title}
        loading="lazy"
        allow="encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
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

      {project.video ? (
        <div className="project-artwork"><ProjectEmbed item={project.video} /></div>
      ) : (
        <div className="study-image project-artwork" style={{ aspectRatio: project.artworkRatio }}>
          <Image src={project.image} alt={project.alt} fill loading="eager" fetchPriority="high" />
        </div>
      )}

      {project.caption && (
        <section className="project-overview" aria-labelledby="project-overview-title">
          <h2 id="project-overview-title">Overview</h2>
          <div>
            <p className="project-summary">{project.caption}</p>
            {[project.detail].flat().filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {project.tools && <p className="project-tools">Tools · {project.tools.join(", ")}</p>}
            {project.links && (
              <div className="project-links">
                {project.links.map(({ url, label }) => <a href={url} key={url}>{label}</a>)}
              </div>
            )}
          </div>
        </section>
      )}

      {project.sections?.map((section) => (
        <section className="project-media" key={section.title}>
          <h2>{section.title}</h2>
          {section.items.map((item) =>
            item.type === "video" ? (
              <ProjectEmbed item={item} key={item.src} />
            ) : (
              <Image
                className={item.width < item.height ? "project-slide portrait-slide" : "project-slide"}
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
              />
            )
          )}
        </section>
      ))}
    </article>
  );
}
