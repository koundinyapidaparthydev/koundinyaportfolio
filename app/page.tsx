import { resumeData } from "../data/resume";

// Also rendered to static HTML by scripts/build-portfolio.cjs, so keep this file
// free of hooks, client JavaScript and inline styles (Hosting CSP blocks both).
// Styles live in app/folio.css.
export default function Home() {
  const { personalInfo, experience, education, skills, projects } = resumeData;
  const current = experience.find((exp) => exp.endDate === "Present");
  const email = `mailto:${personalInfo.email}`;
  const linkedin = `https://${personalInfo.linkedin}`;
  const github = "https://github.com/koundinyapidaparthydev";
  const phone = `tel:${personalInfo.phone.replace(/\D/g, "")}`;
  const number = (index: number) => String(index + 1).padStart(2, "0");

  return (
    <div className="folio" id="top">
      <a className="skip" href="#main">Skip to content</a>

      <header className="bar">
        <div className="wrap">
          <a className="monogram" href="#top" aria-label={`${personalInfo.name}, back to top`}>KP.</a>
          <nav aria-label="Sections">
            <a href="#projects">Selected work</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="hero wrap">
          <div className="intro">
            <p className="eyebrow">{personalInfo.location}</p>
            <h1><span>Koundinya</span> <span>Pidaparthy</span></h1>
            <p className="role">Software Engineer</p>
            <p className="lede">I build AI-assisted developer tools for repository reviews, safer support workflows, and product data.</p>
            <div className="actions">
              <a className="button solid" href="#projects">See selected work</a>
              <a className="button" href={email}>Email me</a>
              <a className="quiet" href={linkedin}>LinkedIn ↗</a>
              <a className="quiet" href={github}>GitHub ↗</a>
            </div>
            {current && (
              <p className="now">Currently {current.role} at {current.companyName}</p>
            )}
          </div>

          <nav className="index" aria-label="Projects">
            <p className="eyebrow">Index</p>
            <ol>
              {projects.map((project, index) => (
                <li key={project.id}>
                  <a href={`#${project.id}`}>
                    <span className="num" aria-hidden="true">{number(index)}</span>
                    <span className="name">{project.name}</span>
                    <span className="tech">{project.stack.slice(0, 2).join(" · ")}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <section id="projects" className="wrap" aria-labelledby="projects-title">
          <h2 id="projects-title">Selected work</h2>
          <div className="showcase">
            {projects.map((project, index) => {
              const demo = project.website;
              return (
                <article key={project.id} id={project.id} className={index ? "card" : "card featured"}>
                  <div className="media">
                    <div className="chrome" aria-hidden="true">
                      <i /><i /><i />
                      {demo && <span>{new URL(demo.url).host}</span>}
                    </div>
                    {project.image !== "" ? (
                      <a className="preview" href={demo?.url} target="_blank" rel="noopener noreferrer">
                        {/* Screenshot: replace public/work/<lowercase name>.jpg to update it. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`${process.env.NEXT_PUBLIC_GITHUB_PAGES === "1" ? "/koundinyaportfolio" : ""}${project.image || `/work/${project.name.toLowerCase()}.jpg`}`} width="1100" height="720" alt={`Open ${project.name} demo`} loading={index ? "lazy" : "eager"} decoding="async" />
                      </a>
                    ) : (
                      <div className="placeholder" aria-hidden="true">
                        <div className="wave">
                          {Array.from({ length: 27 }, (_, bar) => <b key={bar} />)}
                        </div>
                        <strong>{project.name}</strong>
                      </div>
                    )}
                  </div>
                  <div className="body">
                    <p className="meta"><span aria-hidden="true">{number(index)} / </span>{project.date}</p>
                    <h3>{project.name}</h3>
                    <p className="summary">{project.description}</p>
                    <ul className="points">
                      {project.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <ul className="chips" aria-label={`${project.name} technologies`}>
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="links">
                      {demo && <a className="button solid" href={demo.url} target="_blank" rel="noopener noreferrer" aria-label={`${demo.text} of ${project.name}`}>{demo.text} ↗</a>}
                      {project.github && <a className="button" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`}>GitHub ↗</a>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="experience" className="wrap split" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <ol className="timeline">
            {experience.map((exp) => (
              <li key={exp.id} className={exp.endDate === "Present" ? "active" : undefined}>
                <p className="when">{exp.date}</p>
                <div>
                  <h3>{exp.role}</h3>
                  <p>{exp.companyName} · {exp.location}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="wrap split" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <ul className="schools">
            {education.map((edu) => (
              <li key={edu.id}>
                <p className="when">{edu.graduationDate}</p>
                <h3>{edu.institution}</h3>
                <p>{edu.degree} in {edu.field}</p>
                <p className="place">{edu.location}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="wrap split" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <dl className="skillset">
            {skills.map((category) => (
              <div key={category.id}>
                <dt>{category.title}</dt>
                <dd>
                  <ul>
                    {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <a className="mail" href={email}>{personalInfo.email}</a>
          <address>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href={github}>GitHub ↗</a>
            <a href={phone}>{personalInfo.phone}</a>
            <span>{personalInfo.location}</span>
          </address>
          <div className="colophon">
            <p>© {new Date().getFullYear()} {personalInfo.name}</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
