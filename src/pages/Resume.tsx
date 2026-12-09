import { useMemo } from 'react';
import { Linkedin, Mail, Phone, Printer } from 'lucide-react';
import resumeRaw from '../../resume.md?raw';
import { PROFILE } from '../data/content';
import { parseMarkdown } from '../utils/markdown';
import type { Page } from '../App';

interface ResumeProps {
  onNavigate: (page: Page) => void;
}

export function Resume({ onNavigate: _onNavigate }: ResumeProps) {
  const parsed = useMemo(() => {
    // Strip the top contact bullets from resume.md since they are displayed in the header
    const withoutTopContact = resumeRaw.replace(
      /(^---\r?\n[\s\S]*?\r?\n---\r?\n)\s*(?:- Write to me[\s\S]*?LinkedIn Profile\]\([^)]+\)\r?\n*)/,
      '$1'
    );
    return parseMarkdown(withoutTopContact);
  }, []);

  return (
    <div className="container container--narrow">
      <header className="resume-header">
        <div>
          <p className="eyebrow">Curriculum Vitae</p>
          <h1 className="resume-name">{PROFILE.name}</h1>
          <p className="resume-subtitle">
            {PROFILE.role} · Developer Documentation &amp; AI Workflows
          </p>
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

      <div
        className="prose resume-prose"
        dangerouslySetInnerHTML={{ __html: parsed.html }}
      />
    </div>
  );
}
