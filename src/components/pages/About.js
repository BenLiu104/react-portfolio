import React from 'react';

const highlights = [
  {
    title: 'Cloud Platforms',
    text: 'Enterprise Azure and AWS environments, from App Service and Front Door to EKS and CloudFront.',
  },
  {
    title: 'DevOps & IaC',
    text: 'CI/CD pipelines with Azure DevOps, Terraform and Spacelift for consistent, reliable deployments.',
  },
  {
    title: 'Identity & Security',
    text: 'Azure AD B2C, SAML, OIDC and SSO, plus Key Vault secret and certificate management.',
  },
];

export default function About() {
  return (
    <section className="container section">
      <h2 className="section-title">About Me</h2>
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <p className="lead-text">
            I'm a cloud and infrastructure specialist with experience across
            Azure, AWS, enterprise systems and application operations. I
            deliver CI/CD automation, identity integration, cloud migration and
            production support for both internal platforms and client-facing
            services.
          </p>
          <p className="lead-text">
            My background spans cloud platforms, virtualization, software
            development, backup and recovery, storage and systems integration
            for enterprise environments. I'm currently a Senior System Support
            Engineer at Kaleris in Burnaby, BC, and hold the Microsoft Azure
            Solutions Architect Expert certification.
          </p>
          <p className="lead-text">
            I also earned a Full Stack Web Development certificate from the
            University of Toronto. The projects in my portfolio come from that
            work.
          </p>
        </div>
      </div>
      <div className="row g-4 mt-2">
        {highlights.map(({ title, text }) => (
          <div className="col-md-4" key={title}>
            <div className="info-card h-100">
              <h3 className="h5">{title}</h3>
              <p className="mb-0 text-secondary">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
