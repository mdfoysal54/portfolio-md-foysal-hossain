import React from 'react';
import './Skills.css';

const groups = [
  {
    title: 'Programming', icon: '{ }', color: 'blue',
    skills: [
      { name: 'Python', pct: 85 },
      { name: 'Java', pct: 74 },
      { name: 'C / C++', pct: 65 },
    ],
  },
  {
    title: 'Web Development', icon: '</', color: 'purple',
    skills: [
      { name: 'Django', pct: 80 },
      { name: 'HTML & CSS', pct: 85 },
      { name: 'Flutter (familiar)', pct: 44 },
    ],
  },
  {
    title: 'ML & Data', icon: '∑', color: 'green',
    skills: [
      { name: 'NumPy & Pandas', pct: 76 },
      { name: 'Supervised ML', pct: 72 },
      { name: 'Unsupervised ML', pct: 62 },
    ],
  },
  {
    title: 'Soft Skills', icon: '★', color: 'amber',
    skills: [
      { name: 'Teamwork', pct: 92 },
      { name: 'Communication', pct: 86 },
      { name: 'Problem-solving', pct: 82 },
    ],
  },
];

const certs = [
  { title: 'Machine Learning with Python', desc: 'Supervised & unsupervised algorithms, model evaluation, data processing' },
  { title: 'ML-Integrated Web Apps', desc: 'Built ML-integrated web applications using the Django framework' },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <p className="eyebrow reveal">What I know</p>
        <h2 className="sec-title reveal d1">Skills & Expertise</h2>

        <div className="skills__grid">
          {groups.map((g, gi) => (
            <div className={`skills__card reveal d${gi + 1}`} key={g.title}>
              <div className="skills__card-head">
                <div className={`skills__card-icon skills__card-icon--${g.color}`}>{g.icon}</div>
                <span className="skills__card-title">{g.title}</span>
              </div>
              <div className="skills__bars">
                {g.skills.map(s => (
                  <div className="skills__bar" key={s.name}>
                    <div className="skills__bar-top">
                      <span>{s.name}</span>
                      <span className="skills__bar-pct">{s.pct}%</span>
                    </div>
                    <div className="skills__bar-track">
                      <div
                        className={`skills__bar-fill skills__bar-fill--${g.color}`}
                        style={{ '--w': `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills__certs">
          {certs.map((c, i) => (
            <div className={`skills__cert reveal d${i + 1}`} key={c.title}>
              <div className="skills__cert-badge">Cert</div>
              <div>
                <div className="skills__cert-title">{c.title}</div>
                <div className="skills__cert-desc">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
