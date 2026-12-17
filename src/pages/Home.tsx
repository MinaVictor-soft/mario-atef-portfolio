import { featuredProjects, site } from "../lib/data";
import { href, useDocumentTitle } from "../lib/router";
import { Artwork } from "../components/Artwork";
import { Marquee } from "../components/Marquee";
import { ProjectCard } from "../components/ProjectCard";
import { ContactSection, SkillsSection } from "../components/sections";
import { CvButton, DemoTag, Icon, Reveal, SectionHead } from "../components/ui";

function Hero() {
  const [first, ...rest] = site.name.split(" ");
  const collage = featuredProjects.slice(0, 3);
  return (
    <section className="hero wrap">
      <div className="hero__top mono">
        <span className="status">
          <i aria-hidden="true" />
          {site.availability}
        </span>
        <span>{site.location}</span>
      </div>
      <h1 className="hero__title" aria-label={site.name}>
        <span className="hero__line">{first}</span>
        <span className="hero__line hero__line--accent">
          {rest.join(" ")}
          <i className="hero__dot" aria-hidden="true" />
        </span>
      </h1>
      <div className="hero__copy">
        <p className="hero__role">{site.role}</p>
        <p className="hero__intro">{site.intro}</p>
        <div className="hero__cta">
          <a className="btn btn--solid" href={href("/work")}>
            View portfolio <Icon name="arrow" />
          </a>
          <CvButton variant="ghost" />
        </div>
      </div>
      <div className="collage" aria-label="Selected demo artwork">
        {collage.map((p, i) => (
          <a key={p.slug} className={`collage__item collage__item--${i + 1}`} href={href(`/work/${p.slug}`)} aria-label={`Open ${p.title}`}>
            <Artwork image={p.cover} eager />
          </a>
        ))}
        <p className="collage__cap mono">Fig. 01 — Demo artwork</p>
        <ul className="swatches" aria-hidden="true">
          <li style={{ background: "var(--ink)" }} />
          <li style={{ background: "var(--signal)" }} />
          <li style={{ background: "var(--cobalt)" }} />
          <li style={{ background: "var(--paper-2)" }} />
        </ul>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section className="section wrap">
      <SectionHead
        index="01 — Selected work"
        title={<>Projects that show <em>the craft</em></>}
        aside={
          <a className="link-arrow" href={href("/work")}>
            All work <Icon name="arrow" />
          </a>
        }
      />
      <div className="featured">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 120} className={`featured__item featured__item--${p.cover.aspect}`}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutTeaser() {
  const { about } = site;
  return (
    <section className="section wrap about-teaser">
      <SectionHead index="02 — About" title={<>The designer <em>behind the work</em></>} aside={<DemoTag>Sample copy</DemoTag>} />
      <div className="about-teaser__grid">
        <Reveal className="about-teaser__photo">
          <Artwork image={{ alt: "Portrait placeholder for Mario Atef", aspect: "portrait", art: { motif: "portrait", colors: ["#F4F2ED", "#0F0F10", "#FF4B2B", "#2F4BFF"] } }} />
        </Reveal>
        <Reveal delay={120} className="about-teaser__text">
          <p className="statement">{about.statement}</p>
          <p className="body-lg">{about.bio[0]}</p>
          <dl className="facts">
            <div>
              <dt className="mono">Education</dt>
              <dd>{about.education.program}, {about.education.school}</dd>
            </div>
            <div>
              <dt className="mono">Interests</dt>
              <dd>{about.interests.join(" · ")}</dd>
            </div>
          </dl>
          <div className="row-actions">
            <a className="btn btn--solid" href={href("/about")}>
              More about me <Icon name="arrow" />
            </a>
            <CvButton variant="ghost" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Home() {
  useDocumentTitle(`${site.name} — ${site.role}`);
  return (
    <>
      <Hero />
      <Marquee />
      <SelectedWork />
      <AboutTeaser />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
