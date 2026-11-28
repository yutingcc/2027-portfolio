import Image from "next/image";
import { projects } from "./projects";

export default function Home() {
  return (
    <article className="frame">
      <section className="series-notes" id="about" aria-labelledby="about-title">
        <div>
          <h1 id="about-title">About the series</h1>
          <p className="intro">Three visual experiments in how light changes the way we see a material.</p>
          <p>Metal, plaster, and glass respond to light in different ways. Each study isolates one of those responses, from the reflected edges of a chrome object to the shifting blues of layered acrylic.</p>
        </div>
        <nav aria-label="Study index">
          <h2>Index</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.slug}><a href={`#${project.slug}`}>{project.title}</a></li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="gallery" id="work" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="gallery-heading">Studies</h2>
        <div className="study-grid">
          {projects.map((study) => (
            <figure className="study" id={study.slug} key={study.slug}>
              <div className="study-image">
                <Image src={study.image} alt={study.alt} fill />
              </div>
              <figcaption>
                <div className="study-title">
                  <h3>{study.title}</h3>
                  <span>{study.discipline}</span>
                </div>
                <p>{study.caption} {study.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
}
