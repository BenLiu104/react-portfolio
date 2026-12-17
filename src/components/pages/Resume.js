import React from 'react';
import {
  RESUME_URL,
  experience,
  skillGroups,
  education,
  certifications,
  languages,
} from '../../data/resume';

export default function Resume() {
  return (
    <section className="container section">
      <h2 className="section-title">Resume</h2>
      <div className="resume-cta">
        <p className="mb-0">Want the full details? Grab a copy of my resume.</p>
        <div className="d-flex flex-wrap gap-2">
          <a href={RESUME_URL} download className="btn btn-accent">
            Download PDF
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-dark"
          >
            View in browser ↗
          </a>
        </div>
      </div>

      <h3 className="resume-heading">Experience</h3>
      <ol className="timeline">
        {experience.map(({ company, role, location, period, points }) => (
          <li key={company} className="timeline-item">
            <div className="info-card">
              <div className="d-flex flex-wrap justify-content-between gap-2">
                <h4 className="h5 mb-0">{company}</h4>
                <span className="period-badge">{period}</span>
              </div>
              <p className="text-secondary mb-3">
                {role} · {location}
              </p>
              <ul className="resume-points">
                {points.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}:</strong> {text}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="resume-heading">Core Expertise</h3>
      <div className="row g-4">
        {skillGroups.map(({ title, skills }) => (
          <div className="col-md-6 col-xl-4" key={title}>
            <div className="info-card h-100">
              <h4 className="h6 mb-3">{title}</h4>
              <ul className="skill-list mb-0">
                {skills.map((skill) => (
                  <li key={skill} className="skill-badge">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mt-2">
        <div className="col-lg-4">
          <h3 className="resume-heading">Education</h3>
          <div className="info-card">
            {education.map(([school, program, years]) => (
              <div key={school} className="mb-3 last-mb-0">
                <strong>{school}</strong>
                <div className="text-secondary">{program}</div>
                <small className="text-secondary">{years}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-5">
          <h3 className="resume-heading">Certifications</h3>
          <div className="info-card">
            {certifications.map(([name, year]) => (
              <div
                key={name}
                className="d-flex justify-content-between gap-3 mb-2 last-mb-0"
              >
                <span>{name}</span>
                <small className="text-secondary">{year}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-3">
          <h3 className="resume-heading">Languages</h3>
          <div className="info-card">
            <ul className="list-unstyled mb-0">
              {languages.map((lang) => (
                <li key={lang} className="mb-1">
                  {lang}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
