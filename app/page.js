import Image from "next/image";
import { projects } from "./projects";

export default function Home() {
  const [featured, ...studies] = projects;

  return (
    <article className="frame showcase">
      <h1>Material<span> Studies</span></h1>
      <div className="overview">
        <div className="overview-info">
          <dl className="facts">
            <div><dt>Format</dt><dd>Concept series</dd></div>
            <div><dt>Discipline</dt><dd>Art direction & image-making</dd></div>
            <div><dt>Focus</dt><dd>Light, surface & form</dd></div>
          </dl>
          <nav className="overview-links" aria-label="Explore this series">
            <a href="#work">View studies</a>
            <a href="#about">About the series</a>
          </nav>
        </div>
        <figure className="cover" id={featured.slug}>
          <div className="cover-image">
            <Image src={featured.image} alt={featured.alt} fill loading="eager" fetchPriority="high" />
          </div>
          <figcaption>
            <strong>{featured.title}</strong>
            <span>{featured.discipline}</span>
          </figcaption>
        </figure>
      </div>

      <section className="series-notes" id="about" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">About the series</h2>
          <p className="intro">Four visual experiments in how light changes the way we see a material.</p>
          <p>Metal, plaster, and glass respond to light in different ways. Each study isolates one of those responses, from the reflected edges of a chrome object to the shifting blues of layered acrylic.</p>
          <p>{featured.caption} {featured.detail}</p>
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
        <div className="gallery-heading">
          <h2 id="gallery-title">More studies</h2>
          <a href={`#${featured.slug}`}>Featured study</a>
        </div>
        <div className="study-grid">
          {studies.map((study) => (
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
