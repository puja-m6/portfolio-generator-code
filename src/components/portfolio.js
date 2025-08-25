import React from "react";
import "./portfolio.css";

function Portfolio({
  personalInfo,
  contactInfo,
  description,
  skills,
  certificates,
  projects,
  education,
  workExperience
}) {
  return (
    <div id="portfolio">
      {/* Header */}
      <header>
        <h1>{personalInfo.name}</h1>
        <h3>{personalInfo.tagline}</h3>
        <h4>{personalInfo.jobRole}</h4>
      </header>

      {/* Contact Info */}
      <section>
        <h2>Contact</h2>
        <p>Email: {contactInfo.email}</p>
        <p>LinkedIn: {contactInfo.linkedin}</p>
        <p>GitHub: {contactInfo.github}</p>
      </section>

      {/* About Me */}
      <section>
        <h2>About Me</h2>
        <p>{description}</p>
      </section>

      {/* Skills */}
      <section>
        <h2>Skills</h2>
        <ul>
          {skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </section>

      {/* Work Experience */}
      <section>
        <h2>Work Experience</h2>
        <p>{workExperience}</p>
      </section>

      {/* Education */}
      <section>
        <h2>Education</h2>
        <h4>Class X</h4>
        <p>
          {education.classX.school} | {education.classX.year} |{" "}
          {education.classX.percentage}%
        </p>
        <h4>Class XII</h4>
        <p>
          {education.classXII.school} | {education.classXII.year} |{" "}
          {education.classXII.percentage}%
        </p>
      </section>

      {/* Certifications */}
      <section>
        <h2>Certifications</h2>
        <ul>
          {certificates.map((cert, i) => (
            <li key={i}>{cert}</li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section>
        <h2>Projects</h2>
        {projects.map((proj, i) => (
          <div key={i} className="project">
            <h4>{proj.title}</h4>
            <p>{proj.description}</p>
            {proj.link && (
              <p>
                Link: <a href={proj.link} target="_blank" rel="noreferrer">{proj.link}</a>
              </p>
            )}
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}'s Portfolio</p>
      </footer>
    </div>
  );
}

export default Portfolio;
