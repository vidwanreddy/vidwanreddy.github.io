import { ArrowRight, ArrowUpRight, BookOpen, FileText, Mail, Phone, Linkedin } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/content';
import type { Page } from '../App';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="container">
      {/* Hero */}
      <section className="hero">
        <p className="eyebrow">Technical Writer · AI Workflow Builder</p>
        <h1 className="hero-title">
          Clear documentation, <em>smarter</em> writing workflows.
        </h1>
        <p className="hero-lead">
          I&apos;m {PROFILE.name}, a Technical Publications Professional at Amdocs. I craft developer
          documentation for MPDK and Observability products—and build AI-assisted tools that help
          writers spend less time fighting formatting and more time thinking.
        </p>
        <div className="hero-actions">
          <a
            href="#/linter-story"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('linter-story');
            }}
          >
            <BookOpen size={16} />
            Read the Linter Story
          </a>
          <a
            href="#/resume"
            className="btn btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('resume');
            }}
          >
            <FileText size={16} />
            View Resume
          </a>
        </div>
      </section>

      {/* Featured Writing */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Featured Essay</h2>
          <a
            href="#/linter-story"
            className="section-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('linter-story');
            }}
          >
            Read full story <ArrowRight size={15} />
          </a>
        </div>

        <a
          href="#/linter-story"
          className="featured-card"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('linter-story');
          }}
        >
          <div className="featured-meta">
            <span className="pill">Case Study</span>
            <span>6 min read</span>
            <span>·</span>
            <span>Vibe Coding &amp; Docs-as-Code</span>
          </div>
          <h3 className="featured-title">
            I Don&apos;t Know How to Code. I Built a VS Code Extension Anyway.
          </h3>
          <p className="featured-excerpt">
            How a weekend experiment with AI coding tools turned into a real-time Markdown linter
            used by a technical writing team—saving ~5 minutes of manual checking on every page,
            catching cross-page docs bugs, and shipping with auto-updates.
          </p>
          <span className="read-more">
            Continue reading <ArrowRight size={15} />
          </span>
        </a>
      </section>

      {/* Selected Projects */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">AI &amp; Workflow Projects</h2>
          <a
            href="#/resume"
            className="section-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('resume');
            }}
          >
            Full experience <ArrowRight size={15} />
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.name} className="project-card">
              <span className="project-tag">{project.tag}</span>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.description}</p>
              {project.storyLink && (
                <a
                  href="#/linter-story"
                  className="project-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('linter-story');
                  }}
                >
                  Read the story behind it <ArrowRight size={14} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Get in Touch</h2>
        </div>

        <div className="contact-grid">
          <a href={`mailto:${PROFILE.email}`} className="contact-card">
            <Mail size={18} className="contact-icon" />
            <div>
              <span className="contact-label">Email</span>
              <span className="contact-value">{PROFILE.email}</span>
            </div>
          </a>

          <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="contact-card">
            <Phone size={18} className="contact-icon" />
            <div>
              <span className="contact-label">Phone</span>
              <span className="contact-value">{PROFILE.phone}</span>
            </div>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <Linkedin size={18} className="contact-icon" />
            <div>
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">
                vidwan-reddy <ArrowUpRight size={13} style={{ display: 'inline' }} />
              </span>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
