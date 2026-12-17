import React from 'react';

export default function Project({ title, description, url, image, repo, skills }) {
  return (
    <div className="col">
      <article className="card project-card h-100">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="project-thumb"
          aria-label={`Open ${title} live demo (opens in new tab)`}
        >
          <img src={image} alt={`Screenshot of ${title}`} loading="lazy" />
        </a>
        <div className="card-body d-flex flex-column">
          <h3 className="h5 card-title">{title}</h3>
          {description && (
            <p className="card-text text-secondary">{description}</p>
          )}
          <ul className="skill-list mb-4">
            {skills.map((skill) => (
              <li key={skill} className="skill-badge">
                {skill}
              </li>
            ))}
          </ul>
          <div className="d-flex gap-2 mt-auto">
            <a
              href={url}
              className="btn btn-accent btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              Live demo ↗
            </a>
            <a
              href={repo}
              className="btn btn-outline-dark btn-sm"
              target="_blank"
              rel="noreferrer"
            >
              Source code
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
