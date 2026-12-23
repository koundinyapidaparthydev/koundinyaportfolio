import { resumeData } from "../data/resume";

export default function Home() {
  const { personalInfo, experience, education, skills, projects } = resumeData;

  return (
    <main className="folio">
      <header>
        <div className="monogram" aria-hidden="true">KP.</div>
        <h1>Koundinya<br/>Pidaparthy</h1>
        <p className="role">Software Engineer</p>
        <p>I build tools for engineering teams to review code, delegate tickets and check product data.</p>
        <nav>
          <a href="#projects">Selected work</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
        </nav>
        <address>
          <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
          <a href={`https://${personalInfo.linkedin}`}>LinkedIn ↗</a>
          <a href="https://github.com/koundinyapidaparthydev">GitHub ↗</a>
          <a href={`tel:${personalInfo.phone.replace(/\D/g,"")}`}>{personalInfo.phone}</a>
          <span>{personalInfo.location}</span>
        </address>
      </header>
      <div className="work">
      <section id="projects">
        <h2>Selected work</h2>
        {projects.map((project,index)=>(
          <article key={project.id}>
            <div className="title">
              <h3>{project.name}</h3>
              <div className="links">
                <a href={project.website?.url} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.name}`}>Live demo ↗</a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`}>GitHub ↗</a>
              </div>
            </div>
            <p>{project.description}</p>
            <a className="preview" href={project.website?.url} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/work/${project.name.toLowerCase()}.jpg`} width="1100" height="720" alt={`Open ${project.name} demo`} loading={index?'lazy':'eager'}/>
            </a>
            <ul>{project.points.map(point=><li key={point}>{point}</li>)}</ul>
            <small>{project.stack.join("  /  ")}</small>
          </article>
        ))}
      </section>
      {/* Experience */}
      <section id="experience" className="mb-8">
        <h2 className="mb-4 text-lg font-bold uppercase tracking-wide text-slate-950">
          Experience
        </h2>
        <ul className="space-y-5">
          {experience.map((exp) => (
            <li key={exp.id}>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-semibold text-slate-900">{exp.role}</h3>
                <span className="text-sm text-slate-500">{exp.date}</span>
              </div>
              <p className="text-sm text-slate-700">
                {exp.companyName} · {exp.location}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section id="education" className="mb-8">
        <h2 className="mb-4 text-lg font-bold uppercase tracking-wide text-slate-950">
          Education
        </h2>
        <ul className="space-y-4">
          {education.map((edu) => (
            <li key={edu.id}>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-semibold text-slate-900">
                  {edu.institution}
                </h3>
                <span className="text-sm text-slate-500">
                  {edu.graduationDate}
                </span>
              </div>
              <p className="text-sm text-slate-700">
                {edu.degree} in {edu.field} · {edu.location}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section id="skills" className="mb-8">
        <h2 className="mb-4 text-lg font-bold uppercase tracking-wide text-slate-950">
          Skills
        </h2>
        <ul className="space-y-2">
          {skills.map((category) => (
            <li key={category.id} className="text-sm text-slate-700">
              <span className="font-semibold text-slate-900">
                {category.title}:
              </span>{" "}
              {category.skills.join(", ")}
            </li>
          ))}
        </ul>
      </section>

      </div>
    </main>
  );
}
