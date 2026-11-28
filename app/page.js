import Image from "next/image";
import Link from "next/link";
import { projects } from "./projects";

export default function Home() {
  const featured = projects[0];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="accent-line" /> Visual design & art direction</p>
          <h1 id="hero-title">Cao<br />Yuting<span>.</span></h1>
          <div className="hero-bottom">
            <p>Explorations in form, material, and image-making.</p>
            <a href="#work" className="text-link">Explore work</a>
          </div>
        </div>
        <Link href={`/work/${featured.slug}/`} className="hero-art" aria-label={`View ${featured.title}`}>
          <Image src={featured.image} alt={featured.alt} fill priority sizes="(max-width: 720px) 100vw, 57vw" />
          <span className="hero-caption">{featured.title}<span>Featured study</span></span>
        </Link>
      </section>

      <section className="work section-pad" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work<span>.</span></h2>
          <p className="eyebrow">Concept studies</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.slug}>
              <Link href={`/work/${project.slug}/`} className="project-card">
                <div className="project-image">
                  <Image src={project.image} alt={project.alt} fill sizes="(max-width: 720px) 100vw, 48vw" />
                </div>
                <div className="project-label">
                  <h3>{project.title}</h3>
                  <p>{project.discipline}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-pad" id="about" aria-labelledby="about-title">
        <h2 id="about-title" className="eyebrow">About this portfolio</h2>
        <p>A collection of visual studies that look closely at how light, surface, and composition change the way we see an object.</p>
      </section>
    </>
  );
}
