import Image from "next/image";
import { projects } from "./projects";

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
        <div className="study-grid">
          {projects.map((study) => (
            <a className="study" href={`/work/${study.slug}/`} aria-labelledby={`${study.slug}-title`} key={study.slug}>
              <figure id={study.slug}>
                <div className="study-image">
                  <Image src={study.image} alt={study.alt} fill style={study.thumbnailFit ? { objectFit: study.thumbnailFit } : undefined} />
                </div>
                <figcaption>
                  <div className="study-title">
                    <h3 id={`${study.slug}-title`}>{study.title}</h3>
                    <span>{study.discipline}</span>
                  </div>
                  <p>{study.caption}</p>
                </figcaption>
              </figure>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
