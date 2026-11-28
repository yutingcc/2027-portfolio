import Image from "next/image";
import { projectGroups } from "./projects";

export default function Home() {
  return (
    <article className="frame">
      <div className="intro-screen">
        <header className="site-header">
          <a href="/" className="wordmark">Cao Yuting</a>
          <p className="portfolio-subtitle">Portfolio</p>
        </header>
        <section className="profile" id="about" aria-labelledby="about-title">
          <div className="bio">
            <h1 id="about-title">About me</h1>
            <p className="intro">I’m Cao Yuting, a graphic designer interested in how typography, imagery, and layout work together.</p>
            <p>I enjoy developing visual identities and editorial layouts, from early sketches to the details that tie a design together. My personal projects explore how color, texture, and composition can change the mood of an image.</p>
          </div>
          <section aria-labelledby="skills-title">
            <h2 id="skills-title">Skills</h2>
            <ul role="list">
              <li>Typography</li>
              <li>Visual identity</li>
              <li>Editorial layout</li>
              <li>Art direction</li>
              <li>Print and digital design</li>
            </ul>
          </section>
          <section aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <dl className="contact-details">
              <div>
                <dt>Email</dt>
                <dd>you@example.com</dd>
              </div>
              <div>
                <dt>Behance</dt>
                <dd>@yourhandle</dd>
              </div>
            </dl>
          </section>
        </section>
      </div>

      <section className="gallery" id="work" aria-labelledby="gallery-title">
        <h2 id="gallery-title" className="gallery-heading">Portfolio</h2>
        <nav className="portfolio-categories" aria-label="Portfolio categories">
          {projectGroups.map(({ id, title }) => <a href={`#${id}`} key={id}>{title}</a>)}
        </nav>
        {projectGroups.map(({ id, title, projects }) => (
          <section className="portfolio-group" id={id} aria-labelledby={`${id}-title`} key={id}>
            <h3 id={`${id}-title`}>{title}</h3>
            <div className="study-grid">
              {projects.map((study) => (
                <a className="study" href={`/work/${study.slug}/`} aria-labelledby={`${study.slug}-title`} key={study.slug}>
                  <figure id={study.slug}>
                    {study.image && (
                      <div className="study-image">
                        <Image src={study.image} alt={study.alt} fill style={study.thumbnailFit ? { objectFit: study.thumbnailFit } : undefined} />
                      </div>
                    )}
                    <figcaption>
                      <div className="study-title">
                        <h4 id={`${study.slug}-title`}>{study.title}</h4>
                        <span>{study.discipline}</span>
                      </div>
                      {study.caption && <p>{study.caption}</p>}
                    </figcaption>
                  </figure>
                </a>
              ))}
            </div>
          </section>
        ))}
      </section>
    </article>
  );
}
