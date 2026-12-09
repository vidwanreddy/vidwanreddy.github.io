import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import linterStoryRaw from '../../linter-story.md?raw';
import { parseMarkdown } from '../utils/markdown';
import type { Page } from '../App';

interface LinterStoryProps {
  onNavigate: (page: Page) => void;
}

export function LinterStory({ onNavigate }: LinterStoryProps) {
  const [progress, setProgress] = useState(0);

  const parsed = useMemo(
    () => parseMarkdown(linterStoryRaw, { stripLeadingHeading: true }),
    []
  );

  const title =
    parsed.frontmatter.title ||
    "I Don't Know How to Code. I Built a VS Code Extension Anyway.";

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <article className="container container--narrow">
        <header className="essay-header">
          <p className="eyebrow">Essay · AI &amp; Technical Writing</p>
          <h1 className="essay-title">{title}</h1>
          <div className="essay-byline">
            <span>By Vidwan Reddy</span>
            <span>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={13} /> {parsed.readingTimeMinutes} min read
            </span>
          </div>
        </header>

        <div className="prose" dangerouslySetInnerHTML={{ __html: parsed.html }} />

        <footer className="essay-footer">
          <a
            href="#/"
            className="btn btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <ArrowLeft size={15} /> Back to Home
          </a>
          <a
            href="#/resume"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('resume');
            }}
          >
            View Resume <ArrowRight size={15} />
          </a>
        </footer>
      </article>
    </>
  );
}
