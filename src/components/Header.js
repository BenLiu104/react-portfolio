import React from 'react';
import avatar from '../images/avatar.jpeg';
import { RESUME_URL } from '../data/resume';

export default function Header() {
  return (
    <header className="hero">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-md-7 order-2 order-md-1 text-center text-md-start">
            <p className="hero-eyebrow mb-2">Hi, I'm</p>
            <h1 className="hero-title">Ben Liu</h1>
            <p className="hero-subtitle">
              Cloud Infrastructure &amp; DevOps Specialist
            </p>
            <p className="hero-meta">
              Azure · AWS · Terraform · CI/CD · Burnaby, BC
            </p>
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start mt-4">
              <a href="#portfolio" className="btn btn-accent btn-lg">
                View my work
              </a>
              <a href={RESUME_URL} download className="btn btn-outline-light btn-lg">
                Download resume
              </a>
            </div>
          </div>
          <div className="col-md-5 order-1 order-md-2 text-center">
            <img src={avatar} alt="Ben Liu" className="hero-avatar" />
          </div>
        </div>
      </div>
    </header>
  );
}
