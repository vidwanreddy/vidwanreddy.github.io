import { ArrowRight, Linkedin, Mail, Phone, Printer } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILLS } from '../data/content';
import type { Page } from '../App';

interface ResumeProps {
  onNavigate: (page: Page) => void;
}

export function Resume({ onNavigate }: ResumeProps) {
  return (
    <div className="container">
      {/* Header */}
      <header className="resume-header">
        <div>
          <p className="eyebrow">Curriculum Vitae</p>
          <h1 className="resume-name">{PROFILE.name}</h1>
          <p className="resume-subtitle">{PROFILE.role} · Developer Documentation &amp; AI Workflows</p>
          <div className="resume-contacts">
            <a href={`mailto:${PROFILE.email}`}>
              <Mail size={14} /> {PROFILE.email}
            </a>
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
              <Phone size={14} /> {PROFILE.phone}
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={14} /> LinkedIn Profile
            </a>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-secondary no-print"
          onClick={() => window.print()}
        >
          <Printer size={15} />
          Print / Save PDF
        </button>
      </header>

      {/* About */}
      <section className="resume-section">
        <h2 className="resume-section-title">About</h2>
        <p className="about-copy">{PROFILE.about}</p>
      </section>

      {/* Key Projects */}
      <section className="resume-section">
        <h2 className="resume-section-title">
          Key Projects — AI Automation &amp; Writing Workflow Innovations
        </h2>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.name} className="project-card">
              <span className="project-tag">{project.tag}</span>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.description}</p>
              {project.storyLink && (
                <a
                  href="#/linter-story"
                  className="project-link no-print"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('linter-story');
                  }}
                >
                  Read my linter story <ArrowRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="resume-section">
        <h2 className="resume-section-title">Experience</h2>
        <div className="timeline">
          {EXPERIENCE.map((role) => (
            <article key={`${role.company}-${role.period}`} className="role-item">
              <div className="role-period">{role.period}</div>
              <div>
                <h3 className="role-title">{role.title}</h3>
                <p className="role-company">{role.company}</p>
                <ul className="role-bullets">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tools & Skills */}
      <section className="resume-section">
        <h2 className="resume-section-title">Tools &amp; Skills</h2>
        <div className="skills-grid">
          {SKILLS.map((group) => (
            <div key={group.category} className="skill-group">
              <h3 className="skill-group-title">{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="resume-section">
        <h2 className="resume-section-title">Education</h2>
        <div className="edu-list">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="edu-item">
              <div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-school">{edu.school}</div>
              </div>
              <div className="edu-years">{edu.years}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
