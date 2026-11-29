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
    description: project.caption ?? [project.detail].flat()[0],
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

function ProjectMediaItem({ item, linkToImage = false }) {
  if (item.type === "video") return <ProjectEmbed item={item} />;

  const image = (
    <Image
      className={!linkToImage && item.width < item.height ? "project-slide portrait-slide" : "project-slide"}
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
    />
  );

  return linkToImage ? <a href={item.src} aria-label={`View full-size ${item.alt}`}>{image}</a> : image;
}

function ProjectMedia({ section }) {
  const brochure = section.layout === "brochure";

  return (
    <section className={brochure ? "project-media project-brochure" : "project-media"}>
      <h2>{section.title}</h2>
      {section.preview && <ProjectMediaItem item={section.preview} linkToImage />}
      {section.rows
        ? section.rows.map((row) => (
            <div className="project-media-row" key={row[0].src}>
              {row.map((item) => <ProjectMediaItem item={item} linkToImage={brochure} key={item.src} />)}
            </div>
          ))
        : section.items.map((item) => <ProjectMediaItem item={item} key={item.src} />)}
    </section>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const summary = project.overviewSummary ?? project.caption;

  return (
    <article className="frame project-detail">
      <a className="project-back" href="/#work">Back to portfolio</a>
      <header className="project-heading">
        <h1>{project.title}</h1>
        <p>{project.discipline}</p>
      </header>

      <div className="study-image project-artwork" style={{ aspectRatio: project.artworkRatio }}>
        <Image src={project.image} alt={project.alt} fill loading="eager" fetchPriority="high" />
      </div>

      {(summary || project.detail) && (
        <section className="project-overview" aria-labelledby="project-overview-title">
          <h2 id="project-overview-title">Overview</h2>
          <div>
            {summary && <p className="project-summary">{summary}</p>}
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
        <ProjectMedia section={section} key={section.title} />
      ))}
    </article>
  );
}
