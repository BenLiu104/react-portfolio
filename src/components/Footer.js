import React from 'react';
import githubIcon from '../images/github-sign.png';
import linkedinIcon from '../images/001-linkedin.png';
import twitterIcon from '../images/twitter.svg';
import emailIcon from '../images/email-icon.png';

const links = [
  { href: 'mailto:liumanben1990@gmail.com', icon: emailIcon, label: 'Email' },
  { href: 'https://github.com/BenLiu104', icon: githubIcon, label: 'GitHub' },
  {
    href: 'https://www.linkedin.com/in/benliu04/',
    icon: linkedinIcon,
    label: 'LinkedIn',
  },
  { href: 'https://twitter.com/liumanpan', icon: twitterIcon, label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container py-4 text-center">
        <p className="fw-semibold mb-3">Let's connect</p>
        <div className="d-flex justify-content-center gap-3 mb-3">
          {links.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              className="social-link"
              aria-label={label}
              title={label}
              {...(href.startsWith('http')
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
            >
              <img src={icon} width="24" height="24" alt="" />
            </a>
          ))}
        </div>
        <small className="text-secondary">
          © {new Date().getFullYear()} Ben Liu
        </small>
      </div>
    </footer>
  );
}
