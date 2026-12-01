import { education } from '../data/education';

export default function About() {
  return (
    <div className="page-width section-space about-layout">
      <div className="section-heading">
        <p className="eyebrow">Background</p>
        <h2 id="about-heading">About me</h2>
      </div>
      <div className="about-content">
        <p className="about-lead">
          I’m a software engineer with experience at Amazon, USC, and DMI
          Finance, working across backend services, internal applications, and
          machine learning systems.
        </p>
        <p>
          I’m completing an M.S. in Computer Science at USC in December 2026. My
          independent work includes distributed job scheduling, marketplace
          operations tooling, and replicated storage.
        </p>
        <div className="education-list">
          {education.map(({ institution, degree, period, gpa }) => (
            <article key={institution}>
              <h3>{institution}</h3>
              <p>{degree}</p>
              <div className="education-meta">
                <span>{period}</span>
                <span>
                  GPA {gpa.toFixed(2)}
                  {gpa < 4 ? ' / 4.00' : ' / 10.00'}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
