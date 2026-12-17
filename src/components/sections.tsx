import { site } from "../lib/data";
import { href } from "../lib/router";
import { CopyEmail, CvButton, DemoTag, Icon, Reveal, SectionHead } from "./ui";

export function SkillsSection() {
  return (
    <section className="section wrap skills">
      <SectionHead index="03 — Skills & tools" title={<>What I <em>work with</em></>} aside={<DemoTag>Confirm list</DemoTag>} />
      <div className="skills__grid">
        <Reveal>
          <h3 className="mini-title mono">Disciplines</h3>
          <ol className="skills__list">
            {site.skills.map((s, i) => (
              <li key={s}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={120}>
          <h3 className="mini-title mono">Software</h3>
          <ul className="tools">
            {site.software.map((t) => (
              <li key={t.name} className="tool">
                <span className="tool__code">{t.code}</span>
                <span className="tool__name">{t.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection({ page = false }: { page?: boolean }) {
  return (
    <section className={`contact ${page ? "contact--page" : ""}`}>
      <div className="wrap contact__inner">
        <p className="eyebrow eyebrow--light">{page ? "Contact" : "04 — Contact"}</p>
        <h2 className="contact__title">
          Let's make <em>something</em> good together.
        </h2>
        <a className="contact__mail" href={`mailto:${site.email}`}>
          {site.email}
          <Icon name="up" size={32} />
        </a>
        <div className="contact__actions">
          <CopyEmail variant="light" />
          <CvButton variant="light" />
          {!page && (
            <a className="btn btn--light" href={href("/contact")}>
              All contact details <Icon name="arrow" />
            </a>
          )}
        </div>
        <ul className="contact__links">
          {site.social.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer noopener">
                <span className="mono">{s.label}</span>
                <span>{s.handle}</span>
                <Icon name="up" size={18} />
              </a>
            </li>
          ))}
          <li>
            <span className="contact__static">
              <span className="mono">Location</span>
              <span>{site.location}</span>
            </span>
          </li>
        </ul>
        <p className="mono contact__note">Demo contact details — replace in src/data/site.json</p>
      </div>
    </section>
  );
}
