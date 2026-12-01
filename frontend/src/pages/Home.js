export default function Home() {
  return (
    <div className="page-width hero">
      <div className="hero-intro">
        <p className="eyebrow">Software engineer · Los Angeles</p>
        <h1 id="home-heading">
          Rohan Shinde<span className="name-period">.</span>
        </h1>
        <p className="hero-lead">
          Backend services, distributed systems, and internal applications.
        </p>
        <p className="hero-description">
          At Amazon, I developed Java services for investigating order
          fulfillment issues. I’m completing an M.S. in Computer Science at USC
          in December 2026.
        </p>
        <div className="hero-links">
          <a className="button-primary" href="#projects">
            View projects
          </a>
          <a
            className="text-link"
            href="https://github.com/rohanshinde24"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a className="text-link" href="mailto:rohanshi@usc.edu">
            Email me
          </a>
        </div>
      </div>
      <figure className="hero-photo">
        <img
          src="/images/seattle-hike.jpeg"
          alt="Rohan hiking in the mountains near Seattle"
          width="420"
          height="460"
          fetchPriority="high"
        />
        <figcaption>A hike in the Pacific Northwest.</figcaption>
      </figure>
      <div className="hero-index">
        <span>Experience and selected work</span>
        <p>
          Professional experience, project implementations, and test results.
        </p>
      </div>
    </div>
  );
}
