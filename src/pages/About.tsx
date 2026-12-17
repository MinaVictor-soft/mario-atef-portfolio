import { site } from "../lib/data";
import { useDocumentTitle } from "../lib/router";
import { Artwork } from "../components/Artwork";
import { ContactSection, SkillsSection } from "../components/sections";
import { CvButton, DemoTag, Reveal } from "../components/ui";

export function About() {
  useDocumentTitle(`About — ${site.name}`);
  const { about } = site;
  return (
    <>
      <section className="wrap about">
        <header className="page-head">
          <p className="eyebrow">About</p>
          <h1 className="page-title page-title--statement">{about.statement}</h1>
        </header>
        <div className="about__grid">
          <Reveal className="about__photo">
            <Artwork image={{ alt: "Portrait placeholder for Mario Atef", aspect: "portrait", art: { motif: "portrait", colors: ["#F4F2ED", "#0F0F10", "#FF4B2B", "#2F4BFF"] } }} />
            <p className="mono about__cap">Portrait placeholder</p>
          </Reveal>
          <div className="about__text">
            <Reveal>
              {about.bio.map((p) => <p key={p} className="body-lg">{p}</p>)}
              <CvButton variant="solid" />
            </Reveal>
            <Reveal delay={100}>
              <dl className="facts facts--stack">
                <div>
                  <dt className="mono">Education <DemoTag>Placeholder</DemoTag></dt>
                  <dd>
                    {about.education.program}
                    <br />
                    {about.education.school} · {about.education.period}
                  </dd>
                </div>
                <div>
                  <dt className="mono">Design interests</dt>
                  <dd>{about.interests.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="mono">Professional objective</dt>
                  <dd>{about.objective}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>
      <SkillsSection />
      <ContactSection />
    </>
  );
}
