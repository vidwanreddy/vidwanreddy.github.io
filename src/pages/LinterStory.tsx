import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import type { Page } from '../App';

interface LinterStoryProps {
  onNavigate: (page: Page) => void;
}

const FIRST_RULE_SNIPPET = `if (line > 0) {
    const prevText = document.lineAt(line - 1).text.trim();
    if (prevText !== '') {
        diagnostics.push(
            new vscode.Diagnostic(
                new vscode.Range(line, 0, line, text.length),
                'Paragraph should have a blank line before it.',
                vscode.DiagnosticSeverity.Warning
            )
        );
    }
}`;

export function LinterStory({ onNavigate }: LinterStoryProps) {
  const [progress, setProgress] = useState(0);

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
          <h1 className="essay-title">
            I Don&apos;t Know How to Code. I Built a VS Code Extension Anyway.
          </h1>
          <div className="essay-byline">
            <span>By Vidwan Reddy</span>
            <span>·</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={13} /> 6 min read
            </span>
          </div>
        </header>

        <div className="prose">
          <p>
            Every technical writer knows the feeling. You&apos;ve finished a page, the content is
            solid, and then the review comes back with fifteen comments, none of them about the
            content. &ldquo;Add a blank line before this image.&rdquo; &ldquo;This list needs three
            spaces after the asterisk, not one.&rdquo; &ldquo;This note block isn&apos;t indented
            correctly, so it won&apos;t render.&rdquo; &ldquo;This link is broken.&rdquo;
          </p>

          <p>
            I spent a lot of time writing those comments, and receiving them. Eventually I decided a
            machine should do it instead. This is the story of how a weekend experiment became a VS
            Code extension that, by my estimate, saves a writer about 5 minutes of manual checking
            on every page.
          </p>

          <p>
            There&apos;s one thing you should know up front: I&apos;m a technical writer, and I
            don&apos;t know how to code. I&apos;ve never written TypeScript, and I couldn&apos;t
            have written a single rule in this extension by hand. All of it was vibe coded. I
            described what I wanted in plain English, first to GitHub Copilot and later to Cursor,
            and the AI wrote the code. I tested it against real documents and kept asking until it
            was right.
          </p>

          <blockquote className="pull-quote">
            A few years ago, a tool like this would have meant a ticket in a developer team&apos;s
            backlog, waiting behind product work. This time, the person who knew exactly what the
            tool should do was also the person who built it.
          </blockquote>

          <h2>The gap that markdownlint didn&apos;t cover</h2>

          <p>
            We already used{' '}
            <a
              href="https://github.com/DavidAnson/markdownlint"
              target="_blank"
              rel="noopener noreferrer"
            >
              markdownlint
            </a>
            , and it&apos;s excellent. But our documentation follows a house style built on
            MkDocs-style admonitions (<code>!!! note</code>, <code>!!! warning</code>), strict list
            spacing, and a <code>SUMMARY.md</code> file that acts as the table of contents for every
            docs site. markdownlint knows nothing about those conventions.
          </p>

          <p>So the gaps added up:</p>

          <ul>
            <li>
              It doesn&apos;t know that a list inside a <code>!!! note</code> block needs specific
              indentation, or the page renders as a mess.
            </li>
            <li>
              It checks that same-page anchors exist, but not whether a link to <em>another</em> file
              actually points to a real heading.
            </li>
            <li>
              It can&apos;t tell you that a page exists in the folder but nobody linked it from{' '}
              <code>SUMMARY.md</code>, which makes it invisible to readers.
            </li>
          </ul>

          <p>
            Each of those rules was being enforced by humans squinting at whitespace. That&apos;s
            slow, and as anyone who&apos;s tried to tell two spaces from three by eye knows,
            unreliable.
          </p>

          <h2>Day 1: a Friday night scaffold</h2>

          <p>
            The first commit landed on 18 July 2025. It was the stock VS Code extension scaffold:
            TypeScript, esbuild, a &ldquo;Hello World&rdquo; command, and a 461-line{' '}
            <code>test.md</code> I&apos;d filled with every formatting mistake I could think of.
          </p>

          <p>
            The first real rule came later that night, at 11:42 PM. It was a simple check that every
            paragraph has a blank line before and after it. It was about 50 lines of TypeScript that
            looped over each line of the document and pushed a warning when the neighbours
            weren&apos;t blank:
          </p>

          <pre>
            <code>{FIRST_RULE_SNIPPET}</code>
          </pre>

          <p>
            Seeing that first yellow squiggle appear in my editor was the hook. The tool was clearly{' '}
            <em>possible</em>, and it wasn&apos;t even hard.
          </p>

          <h2>Day 2: &ldquo;push&rdquo;, &ldquo;push&rdquo;, &ldquo;push&rdquo;, &ldquo;so far so good&rdquo;</h2>

          <p>
            If you read the commit history from the next day, you&apos;ll find three commits in a
            row with the message <code>push</code>, followed by one called{' '}
            <code>so far so good</code>.
          </p>

          <p>
            I&apos;m not proud of those commit messages, but I like what they capture. That was the
            day I stopped planning and just built. In a single Saturday I added rules for blank
            lines around images and around admonitions, and a 200-line rule for list marker spacing,
            the one I&apos;d wanted most. Our style says unordered lists get three spaces after the{' '}
            <code>*</code> and ordered lists get two after <code>1.</code>. Now the editor said so
            too.
          </p>

          <p>
            That first paragraph rule didn&apos;t survive, by the way. It turned out to be too broad
            and flagged things that were perfectly fine. A few weeks later I deleted it in favour of
            more targeted rules. It was the first of several lessons in <em>what not to lint</em>.
          </p>

          <h2>The summer sprint</h2>

          <p>
            The next evening, Sunday 20 July, was the most productive few hours of the whole
            project. Between 7 PM and midnight I added:
          </p>

          <ol>
            <li>
              Internal link validation, including checking that <code>file.md#some-heading</code>{' '}
              actually matches a heading in <code>file.md</code>.
            </li>
            <li>
              External link validation, which sends a real HTTP request to every{' '}
              <code>http(s)://</code> link.
            </li>
            <li>
              A cache and a rate limiter for those external checks, so I wasn&apos;t hammering
              anyone&apos;s server every time I typed a character.
            </li>
            <li>An indentation rule for content inside admonitions.</li>
          </ol>

          <p>
            Over the next two months the rule count kept growing: broken image links, table
            formatting, code blocks without a language tag, blank lines around code blocks inside
            admonitions. I even named the branch <code>9th-rule-and-so-on</code>, because by then
            I&apos;d accepted it wasn&apos;t going to stop at nine.
          </p>

          <p>
            In August I gave it a proper identity: a logo, an MIT license, a README, and two files
            I&apos;d recommend to anyone building a linter, <code>EXAMPLES.md</code> and{' '}
            <code>BAD_EXAMPLES.md</code>. They show exactly what each rule accepts and rejects, and
            they became the tool&apos;s living specification.
          </p>

          <h2>Real documents fight back</h2>

          <p>
            Testing a linter on your own carefully crafted <code>test.md</code> is one thing.
            Running it against real documentation is humbling.
          </p>

          <p>Most of my commits in August and September weren&apos;t new rules. They were exceptions:</p>

          <ul>
            <li>
              <strong>Template variables.</strong> Our docs use placeholders like{' '}
              <code>{'{~ var.product_name ~}'}</code> that get substituted at build time. My link
              checkers were dutifully reporting every one of them as broken.
            </li>
            <li>
              <strong>Special files.</strong> <code>SUMMARY.md</code> uses its own list style on
              purpose, and <code>README.md</code> files follow different conventions. Both needed to
              be skipped by certain rules.
            </li>
            <li>
              <strong>Text next to images.</strong> A short caption within a few spaces of an image
              isn&apos;t a missing blank line, it&apos;s a layout choice.
            </li>
            <li>
              <strong>Subjective rules.</strong> On 15 September I removed a diagnostic entirely. It
              flagged indentation that was <em>unusual</em> but not <em>wrong</em>, and writers were
              rightly ignoring it.
            </li>
          </ul>

          <blockquote className="pull-quote">
            A linter that cries wolf trains people to ignore it. Every false positive costs you
            trust, and trust is the whole product.
          </blockquote>

          <h2>Someone else&apos;s pull request</h2>

          <p>
            On 8 October 2025, a teammate opened a pull request that improved how internal links
            were validated. It was a small change, one file, but it meant a lot to me. Until then
            this was my side project. After that it was <em>our</em> tool. Someone had cared enough
            to read the code, find the rough edges, and fix them. It was also quiet proof that
            AI-written code can take contributors.
          </p>

          <h2>Thinking at the level of the whole site</h2>

          <p>
            By early 2026 the per-page rules were stable, and I started noticing a different class of
            problem, one that only shows up when you look <em>across</em> pages:
          </p>

          <ul>
            <li>
              A page exists in the folder but isn&apos;t listed in <code>SUMMARY.md</code>, so no
              reader can navigate to it.
            </li>
            <li>
              <code>SUMMARY.md</code> says &ldquo;Getting Started&rdquo; but the page&apos;s title
              says &ldquo;Introduction&rdquo;.
            </li>
            <li>
              A link says &ldquo;Setup Instructions&rdquo; but lands on a heading called
              &ldquo;Installation Steps&rdquo;.
            </li>
          </ul>

          <p>
            In March 2026 I added rules for all three. This was a shift in thinking: the linter
            stopped looking at a page in isolation and started understanding the docs site as a
            connected structure.
          </p>

          <p>
            I also built, and on the same day deleted, a rule that checked for dead links in{' '}
            <code>SUMMARY.md</code>. The existing internal link rule already caught those. Two
            warnings for the same problem is noise, so it went.
          </p>

          <h2>What vibe coding actually looks like for a writer</h2>

          <p>
            People sometimes assume &ldquo;the AI wrote it&rdquo; means I pressed a button and
            walked away. It didn&apos;t work like that. My process for every rule looked like this:
          </p>

          <ol>
            <li>
              Write a few examples of correct and incorrect markdown, exactly as I would for a style
              guide.
            </li>
            <li>Describe the rule to the AI in plain language, with those examples.</li>
            <li>Open my test files and see what gets flagged.</li>
            <li>
              When it flagged something it shouldn&apos;t, or missed something it should, explain
              why and ask for a fix.
            </li>
          </ol>

          <p>
            That fourth step was most of the work, and it&apos;s where being a writer helped. I
            didn&apos;t know how a regular expression works, but I knew exactly what a correct page
            in our style looks like. The AI knew the code and I knew the domain. Neither of us could
            have built this alone.
          </p>

          <p>
            In early 2026 I moved to Cursor, and I did something that felt very natural for a
            writer: I documented the project for the AI. I wrote down its conventions in rule files
            the AI reads automatically: one file per rule, always skip fenced code blocks, every
            message ends with <code>[amdocs-linter]</code>, every rule gets a test. I also wrote
            reusable &ldquo;skills&rdquo; for the two things I did most often, scaffolding a new
            lint rule and packaging the extension. After that, adding a rule went from a long
            back-and-forth to describing the behaviour and reviewing the result.
          </p>

          <p>
            It turns out that clear, structured instructions are exactly what AI tools need, and
            writing them is what technical writers do for a living.
          </p>

          <h2>Not waiting for the dev team</h2>

          <p>
            I want to be clear about what changed for me, because I think it applies to a lot of
            writers.
          </p>

          <p>
            Before AI coding tools, every tool I wanted came with a dependency on someone else. I
            would file a request, explain the problem to a developer who didn&apos;t feel the pain,
            and wait behind product work that would always matter more. Most of those tools never
            got built.
          </p>

          <p>
            With this extension, I was never blocked. When a writer reported a false positive on
            Monday, the fix could be in their editor the same week. I didn&apos;t need a sprint slot
            or a developer to translate my requirements. I was the person with the requirements, and
            now I could act on them.
          </p>

          <p>
            That doesn&apos;t make developers less important. My teammate&apos;s pull request
            improved the tool, and I&apos;d welcome more. But the gap between &ldquo;I wish we had a
            tool that...&rdquo; and actually having it is now much smaller than most technical
            writers think.
          </p>

          <h2>Shipping it to people who aren&apos;t me</h2>

          <p>
            A tool only helps if people are actually running the latest version. For months,
            updating meant asking colleagues to download a <code>.vsix</code> file and install it by
            hand, and most of them didn&apos;t.
          </p>

          <p>
            So in May 2026 I built auto-update. Once a day the extension quietly checks for a newer
            version. If it finds one, it shows the changelog and an <strong>Update Now</strong>{' '}
            button that downloads and installs the update for you. If anything goes wrong, such as
            no network or no VPN, it fails silently. Linting is never affected.
          </p>

          <p>
            Versions 1.1.0, 1.2.0 and 1.3.0 all went out on 21 May. They added auto-update,
            empty-page detection, duplicate-entry detection in <code>SUMMARY.md</code>, and a
            setting to skip link checks for internal domains that sit behind single sign-on. Four
            days later, version 1.3.1 fixed a network edge case in the updater itself, which is
            exactly the kind of fix that auto-update made easy to roll out.
          </p>

          <h2>What I&apos;d tell anyone starting a tool like this</h2>

          <ol>
            <li>
              <strong>You don&apos;t need to know how to code.</strong> If you can describe the
              problem precisely, with examples, an AI tool can write the code.
            </li>
            <li>
              <strong>Start on a Friday night with one rule.</strong> You don&apos;t need a design
              document to find out whether an idea works.
            </li>
            <li>
              <strong>Keep a file of bad examples.</strong> It&apos;s your test suite, your spec and
              your demo all at once.
            </li>
            <li>
              <strong>Delete rules without regret.</strong> A redundant or subjective rule makes
              every other rule less trustworthy.
            </li>
            <li>
              <strong>Write down your conventions.</strong> Future you, your teammates and your AI
              assistant all benefit.
            </li>
            <li>
              <strong>Solve distribution early.</strong> It doesn&apos;t help if someone is running
              last year&apos;s version.
            </li>
          </ol>

          <p>
            It started with three commits called <code>push</code>. It&apos;s still growing, and
            I&apos;m still writing commit messages I&apos;m not proud of.
          </p>
        </div>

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
