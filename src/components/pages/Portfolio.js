import React from 'react';
import Project from '../Project';

import project1 from '../../images/project1.png';
import project2 from '../../images/project2.png';
import project3 from '../../images/project3.png';

const projects = [
  {
    title: 'Will B Hangry – Burger Shop',
    description:
      'Team-built MERN app for ordering and paying for burger meals online.',
    url: 'https://will-b-hangry.herokuapp.com',
    image: project3,
    repo: 'https://github.com/hannahhue/will-b-hangry',
    skills: ['MERN', 'GraphQL', 'Redux', 'Stripe', 'JWT', 'Bootstrap', 'Heroku'],
  },
  {
    title: 'Your Store – Online Clothes Store',
    description: 'Full stack e-commerce store with sessions and a SQL backend.',
    url: 'https://your-store-01.herokuapp.com',
    image: project2,
    repo: 'https://github.com/Iva416/yourStore',
    skills: ['Handlebars', 'Express', 'MySQL', 'Sequelize', 'Bootstrap', 'Heroku'],
  },
  {
    title: 'Flight Searching',
    description: 'Search and plan flights using third-party travel APIs.',
    url: 'https://benliu104.github.io/Project01-FlightPlanner/',
    image: project1,
    repo: 'https://github.com/BenLiu104/Project01-FlightPlanner',
    skills: ['JavaScript', 'jQuery', 'Third-party API', 'Foundation'],
  },
  {
    title: 'Code Quiz',
    description: 'Timed JavaScript quiz with a persistent high-score board.',
    url: 'https://benliu104.github.io/Code-Quiz/',
    image:
      'https://github.com/BenLiu104/Code-Quiz/blob/main/assets/images/Step1.png?raw=true',
    repo: 'https://github.com/BenLiu104/Code-Quiz',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Note Taker',
    description: 'Create, save and delete notes backed by an Express API.',
    url: 'https://as1-note-taker.herokuapp.com/',
    image:
      'https://github.com/BenLiu104/NoteTaker/blob/main/image/step1.png?raw=true',
    repo: 'https://github.com/BenLiu104/NoteTaker',
    skills: ['JavaScript', 'Express', 'REST API'],
  },
  {
    title: 'Weather Dashboard',
    description: 'Current weather and 5-day forecast for any city.',
    url: 'https://benliu104.github.io/Weather-Dashboard/',
    image:
      'https://github.com/BenLiu104/Weather-Dashboard/blob/main/assets/images/step1.png?raw=true',
    repo: 'https://github.com/BenLiu104/Weather-Dashboard',
    skills: ['JavaScript', 'jQuery', 'Bootstrap', 'Third-party API'],
  },
  {
    title: 'Workday Scheduler',
    description: 'Hour-by-hour daily planner with color-coded time blocks.',
    url: 'https://benliu104.github.io/Work-Day-Scheduler/',
    image:
      'https://github.com/BenLiu104/Work-Day-Scheduler/blob/main/Assets/step1.png?raw=true',
    repo: 'https://github.com/BenLiu104/Work-Day-Scheduler',
    skills: ['JavaScript', 'jQuery', 'Bootstrap'],
  },
];

export default function Portfolio() {
  return (
    <section className="container section">
      <h2 className="section-title">Portfolio</h2>
      <p className="section-subtitle">
        A selection of projects I've built, from team full stack apps to
        front-end utilities.
      </p>
      <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
