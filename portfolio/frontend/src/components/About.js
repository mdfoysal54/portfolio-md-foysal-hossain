import React from 'react';
import './About.css';

const stats = [
  { val: '4+',   lbl: 'Projects Built' },
  { val: 'fresher',   lbl: 'Years Work Exp.' },
  { val: '2026', lbl: 'Graduating' },
  { val: '2',    lbl: 'Certifications' },
];

const edu = [
  { year: '2021–26', degree: 'B.Sc. Computer Science & Engineering', school: 'Stamford University Bangladesh', gpa: 'CGPA: 2.85 / 4.00' },
  { year: '2017–19', degree: 'Higher Secondary (Science)', school: 'Comilla Govt. City College', gpa: 'GPA: 3.67 / 5.00' },
  { year: '2015–16', degree: 'Secondary School (Science)', school: 'Gazimura Kamil Madrasha', gpa: 'GPA: 4.67 / 5.00' },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <p className="eyebrow reveal">Who I am</p>
        <h2 className="sec-title reveal d1">About Me</h2>

        <div className="about__layout">
          <div>
            <div className="about__text">
              <p className="reveal d1">
                I'm a final-year <strong>Computer Science & Engineering</strong> student
                at Stamford University Bangladesh, on track to graduate with only my
                thesis remaining.
              </p>
              <p className="reveal d2">
                My thesis project is an <em>IoT-based intelligent real-time traffic
                management and automation system</em> — combining hardware sensors,
                data processing, and smart signal control.
              </p>
              <p className="reveal d3">
                Before shifting to tech full-time, I worked as an Executive at{' '}
                <strong>Bdex International Ltd</strong> and{' '}
                <strong>Trust Air International</strong>, building strong communication
                and teamwork foundations. I also co-founded{' '}
                <strong>Rokter Orbindu</strong>, a blood donation club.
              </p>
            </div>

            <div className="about__meta reveal d3">
              <div className="about__meta-item">
                <span className="about__meta-label">Location</span>
                <span className="about__meta-value">Dhaka, Bangladesh</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Email</span>
                <span className="about__meta-value">
                  <a href="mailto:faisalhasan494@gmail.com">faisalhasan494@gmail.com</a>
                </span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Languages</span>
                <span className="about__meta-value">Bengali, English</span>
              </div>
              <div className="about__meta-item">
                <span className="about__meta-label">Phone</span>
                <span className="about__meta-value">+880 1851-219120</span>
              </div>
            </div>

            <div className="about__badge reveal d4">
              <span className="about__badge-dot" />
              Open to entry-level opportunities
            </div>
          </div>

          <div>
            <div className="about__stats reveal d1">
              {stats.map(s => (
                <div className="about__stat" key={s.lbl}>
                  <div className="about__stat-val">{s.val}</div>
                  <div className="about__stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>

            <div className="about__edu reveal d2">
              <h3 className="about__edu-heading">Education</h3>
              {edu.map(e => (
                <div className="about__edu-item" key={e.year}>
                  <span className="about__edu-year">{e.year}</span>
                  <div>
                    <div className="about__edu-degree">{e.degree}</div>
                    <div className="about__edu-school">{e.school}</div>
                    <div className="about__edu-gpa">{e.gpa}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
