import { experienceData } from '../data/experience';

export default function Experience() {
  return (
    <div className="page-width section-space">
      <div className="section-heading">
        <p className="eyebrow">Employment history</p>
        <h2 id="experience-heading">Experience</h2>
      </div>
      <div className="experience-list">
        {experienceData.map(
          (
            { company, shortCompany, location, role, period, highlights },
            index
          ) => (
            <article className="experience-row" key={company}>
              <div className="experience-company">
                <h3>{shortCompany || company}</h3>
                <p>{period}</p>
                <p>{location}</p>
              </div>
              <div className="experience-detail">
                <h4>{role}</h4>
                {index === 0 && (
                  <p className="experience-team">
                    Fulfill to Promise · Supply Chain Optimization Technologies
                  </p>
                )}
                <ul>
                  {highlights.slice(0, 2).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {highlights.length > 2 && (
                  <details className="quiet-details">
                    <summary>Additional contributions</summary>
                    <ul>
                      {highlights.slice(2).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </article>
          )
        )}
      </div>
    </div>
  );
}
