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
            <p className="intro">I am a dedicated and motivated designer, fan of lifelong learning, critical design thinker, implementer and finisher.</p>
            <p>High level of professionalism and passion for doing great work. Always try to make difficult things easy, and easy things fun. I have a passion for every new things: new technologies, new design trends, new techniques, and especially new ideas.</p>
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
                <dd><a href="mailto:yc518688@gmail.com">yc518688@gmail.com</a></dd>
              </div>
              <div>
                <dt>Mobile</dt>
                <dd><a href="tel:+64284597358">+64 284597358</a></dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd><a href="https://www.linkedin.com/in/yuting-cao-545196298/" aria-label="Yuting Cao on LinkedIn">Yuting Cao</a></dd>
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
