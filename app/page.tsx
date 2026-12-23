import { resumeData } from "../data/resume";

export default function Home() {
  const { personalInfo, experience, education, skills, projects } = resumeData;

  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-white px-6 py-12 text-slate-900">
      {/* Header */}
      <header className="mb-8 border-b border-slate-200 pb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">
          {personalInfo.name}
        </h1>
        <p className="mt-1 text-lg font-medium text-slate-700">
          Software Engineer
        </p>

        <address className="mt-4 not-italic">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
            <li>{personalInfo.location}</li>
            <li>
              <a
                href={`mailto:${personalInfo.email}`}
                className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
              >
                {personalInfo.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${personalInfo.phone.replace(/\D/g, "")}`}
                className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
              >
                {personalInfo.phone}
              </a>
            </li>
            <li>
              <a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`https://github.com/koundinyapidaparthydev`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
              >
                GitHub
              </a>
            </li>
          </ul>
        </address>
      </header>

      {/* Summary */}
      <section className="mb-8">
        <h2 className="mb-3 text-lg font-bold uppercase tracking-wide text-slate-950">
          Summary
        </h2>
        <p className="text-sm leading-relaxed text-slate-700">
          {personalInfo.summary}
        </p>
      </section>

      <section id="projects" className="mb-12">
        <h2 className="mb-5 text-2xl font-bold tracking-tight">Selected projects</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.id} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold tracking-tight">{project.name}</h3>
                <span aria-hidden="true" className="font-mono text-sm text-teal-800">0{index + 1}</span>
              </div>
              <p className="mt-1 font-medium text-teal-800">{project.description}</p>
              <ul className="my-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 marker:text-teal-600">
                {project.points.map(point => <li key={point}>{point}</li>)}
              </ul>
              <p className="mt-auto text-xs font-medium leading-6 text-slate-600">{project.stack.join(" · ")}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.website && <a href={project.website.url} target="_blank" rel="noopener noreferrer"
                  aria-label={`Live demo of ${project.name}`}
                  className="rounded-lg bg-teal-800 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-950">Live demo ↗</a>}
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  aria-label={`${project.name} on GitHub`}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold hover:border-teal-800">GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-8">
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
      <section className="mb-8">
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
      <section className="mb-8">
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

    </main>
  );
}
