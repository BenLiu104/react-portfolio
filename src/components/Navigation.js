import React, { useState } from 'react';

export const PAGES = [
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'resume', label: 'Resume' },
];

export default function Navigation({ currentPage }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-md navbar-dark site-nav sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#about">
          Ben<span className="text-accent">.</span>Liu
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse${open ? ' show' : ''}`}
          id="main-nav"
        >
          <ul className="navbar-nav ms-auto">
            {PAGES.map(({ id, label }) => (
              <li className="nav-item" key={id}>
                <a
                  href={`#${id}`}
                  className={`nav-link px-3${
                    currentPage === id ? ' active' : ''
                  }`}
                  aria-current={currentPage === id ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
