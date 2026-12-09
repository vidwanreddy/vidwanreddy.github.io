import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Home } from './pages/Home';
import { Resume } from './pages/Resume';
import { LinterStory } from './pages/LinterStory';
import { PROFILE } from './data/content';

export type Page = 'home' | 'resume' | 'linter-story';

function getPageFromHash(): Page {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'resume' || hash === 'myresume') return 'resume';
  if (hash === 'linter-story') return 'linter-story';
  return 'home';
}

export function App() {
  const [page, setPage] = useState<Page>(getPageFromHash);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target: Page) => {
    const nextHash = target === 'home' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setPage(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#/"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              navigate('home');
            }}
          >
            {PROFILE.name}
            <span className="brand-dot">.</span>
          </a>

          <nav className="nav" aria-label="Primary">
            <a
              href="#/"
              className={`nav-link ${page === 'home' ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
            >
              Home
            </a>
            <a
              href="#/resume"
              className={`nav-link ${page === 'resume' ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                navigate('resume');
              }}
            >
              Resume
            </a>
            <a
              href="#/linter-story"
              className={`nav-link ${page === 'linter-story' ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                navigate('linter-story');
              }}
            >
              Linter Story
            </a>
            <button
              type="button"
              className="theme-toggle"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </nav>
        </div>
      </header>

      <main className="site-main">
        {page === 'home' && <Home onNavigate={navigate} />}
        {page === 'resume' && <Resume onNavigate={navigate} />}
        {page === 'linter-story' && <LinterStory onNavigate={navigate} />}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`}>Email</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
