import { marked } from 'marked';

export interface ParsedMarkdown {
  frontmatter: Record<string, string>;
  body: string;
  html: string;
  readingTimeMinutes: number;
}

export function stripFrontmatter(raw: string): {
  frontmatter: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) {
    return { frontmatter: {}, body: raw };
  }

  const frontmatter: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx !== -1) {
      const key = line.slice(0, idx).trim();
      const value = line.slice(idx + 1).trim();
      frontmatter[key] = value;
    }
  }

  return {
    frontmatter,
    body: raw.slice(match[0].length).trimStart(),
  };
}

export function parseMarkdown(
  raw: string,
  options?: { stripLeadingHeading?: boolean }
): ParsedMarkdown {
  const { frontmatter, body: initialBody } = stripFrontmatter(raw);
  let body = initialBody;

  if (options?.stripLeadingHeading) {
    body = body.replace(/^#{1,2}\s+.+\r?\n+/, '');
  }

  const words = body.split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.round(words / 220));

  const renderer = new marked.Renderer();
  const originalLink = renderer.link.bind(renderer);

  renderer.link = (token) => {
    let href = token.href || '';
    if (href === 'linter-story.md' || href === '/linter-story/' || href === '/linter-story') {
      href = '#/linter-story';
    } else if (href === 'resume.md' || href === '/myresume/' || href === '/resume') {
      href = '#/resume';
    }

    const html = originalLink({ ...token, href });
    if (/^https?:\/\//i.test(href)) {
      return html.replace('<a ', '<a target="_blank" rel="noopener noreferrer" ');
    }
    return html;
  };

  const html = marked.parse(body, {
    renderer,
    gfm: true,
    breaks: false,
  }) as string;

  return {
    frontmatter,
    body,
    html,
    readingTimeMinutes,
  };
}
