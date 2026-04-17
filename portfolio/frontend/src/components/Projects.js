import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Projects.css';

const STATIC = [
  {
    id: 1,
    title: 'E-Commerce Web App',
    description: 'Full-stack e-commerce platform with user authentication, product management, shopping cart, and payment integration.',
    tech_stack: 'Django,Python,HTML,CSS,SQLite',
    github_url: 'https://github.com/mdfoysal54',
    live_url: null,
  },
  {
    id: 2,
    title: 'House Price Prediction',
    description: 'ML regression model predicting house prices from key features, with data cleaning, EDA, and model evaluation pipeline.',
    tech_stack: 'Python,NumPy,Pandas,Scikit-learn',
    github_url: 'https://github.com/mdfoysal54',
    live_url: null,
  },
  {
    id: 3,
    title: 'Classification Models',
    description: 'Suite of classification algorithms with full evaluation metrics — accuracy, precision, recall, and F1-score benchmarks.',
    tech_stack: 'Python,Pandas,NumPy,Scikit-learn',
    github_url: 'https://github.com/mdfoysal54',
    live_url: null,
  },
  {
    id: 4,
    title: 'IoT Traffic Management System',
    description: 'Thesis project: intelligent real-time traffic management powered by IoT sensors, edge data processing, and adaptive signal control.',
    tech_stack: 'Python,IoT,Django,REST API',
    github_url: null,
    live_url: null,
    featured: true,
  },
];

const GitHubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);
const LinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
const FolderIcon = () => (
  <svg className="pcard__folder" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>
);

export default function Projects() {
  const [projects, setProjects] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/projects/')
      .then(res => { if (res.data?.length) setProjects(res.data); else setProjects(STATIC); })
      .catch(() => setProjects(STATIC));
  }, []);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <p className="eyebrow reveal">What I've built</p>
        <h2 className="sec-title reveal d1">Projects</h2>

        {!projects ? (
          <div className="projects__skel">
            {[1,2,3,4].map(i => <div className="pcard pcard--skel" key={i} />)}
          </div>
        ) : (
          <div className="projects__grid">
            {projects.map((p, i) => {
              const tags = p.tech_stack?.split(',').map(t => t.trim()) ?? [];
              return (
                <div className={`pcard reveal d${(i % 2) + 1}${p.featured ? ' pcard--featured' : ''}`} key={p.id}>
                  {p.featured && <span className="pcard__badge">Thesis</span>}
                  <div className="pcard__top">
                    <FolderIcon />
                    <div className="pcard__links">
                      {p.github_url && (
                        <a href={p.github_url} target="_blank" rel="noreferrer" className="pcard__link" aria-label="GitHub">
                          <GitHubIcon />
                        </a>
                      )}
                      {p.live_url && (
                        <a href={p.live_url} target="_blank" rel="noreferrer" className="pcard__link" aria-label="Live">
                          <LinkIcon />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="pcard__title">{p.title}</h3>
                  <p className="pcard__desc">{p.description}</p>
                  <div className="pcard__tags">
                    {tags.map(t => <span className="pcard__tag" key={t}>{t}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
