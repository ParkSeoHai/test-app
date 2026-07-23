const projects = [
  {
    title: "Deploy Dashboard",
    description: "A clean dashboard concept for tracking app releases and environment status.",
  },
  {
    title: "Studio Portfolio",
    description: "A responsive portfolio layout for showcasing selected client projects.",
  },
  {
    title: "API Health Page",
    description: "A lightweight status page for service uptime and deployment checks.",
  },
];

const skills = ["Next.js", "React", "TypeScript", "Docker", "UI Design", "Deployment"];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top">Minh Portfolio</a>
        <div className="navLinks">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="heroContent">
          <p className="eyebrow">Frontend Developer</p>
          <h1>Building simple, fast, deployment-ready web experiences.</h1>
          <p className="intro">
            A minimal portfolio landing page made with Next.js, ready to run locally or inside Docker Compose.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">View Projects</a>
            <a className="button secondary" href="#contact">Get In Touch</a>
          </div>
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">About</p>
          <h2>Focused on clean interfaces and reliable delivery.</h2>
        </div>
        <p>
          I create practical frontend products that are easy to maintain, simple to deploy, and pleasant to use.
          This page is intentionally compact so it works well as a deployment smoke test.
        </p>
      </section>

      <section id="skills" className="section">
        <p className="eyebrow">Skills</p>
        <h2>Tech stack</h2>
        <div className="skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <p className="eyebrow">Projects</p>
        <h2>Selected work</h2>
        <div className="projectGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="eyebrow">Contact</p>
        <h2>Ready for the next build.</h2>
        <p>Use this project to test your deployment flow, then replace the content with your real portfolio.</p>
        <a className="button primary" href="mailto:hello@example.com">hello@example.com</a>
      </section>
    </main>
  );
}
