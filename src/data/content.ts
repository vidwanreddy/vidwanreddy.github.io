export interface Project {
  name: string;
  tag: string;
  description: string;
  storyLink?: boolean;
}

export interface Role {
  title: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  years: string;
}

export const PROFILE = {
  name: 'Vidwan Reddy',
  role: 'Technical Publications Professional',
  tagline:
    'I write developer documentation and build AI-assisted tools that take the friction out of technical writing.',
  email: 'vidwanreddy.p@gmail.com',
  phone: '+91 9513681888',
  linkedin: 'https://www.linkedin.com/in/vidwan-reddy/',
  about:
    "With over five years of experience in technical communication, I specialize in creating high-quality developer documentation that empowers teams and drives product engagement. As a Technical Publications Professional at Amdocs, I contribute to the TechPubs team by leveraging AI-powered tools to streamline documentation workflows, enhance content consistency, and support the organization's mission of delivering cutting-edge technology solutions. I primarily focus on maintaining and improving technical documentation for MPDK and Observability products.",
};

export const PROJECTS: Project[] = [
  {
    name: 'Amdocs Linter',
    tag: 'VS Code Extension',
    description:
      'A Visual Studio Code extension that flags Markdown formatting issues per Amdocs style guidelines in real time and allows users to fix them using GitHub Copilot.',
    storyLink: true,
  },
  {
    name: 'Capability Index Updater',
    tag: 'Flask Web App',
    description:
      'A Flask-based web application with a responsive UI that identifies whether a capability is new, updated, or removed in a repository by parsing information across two other repositories.',
  },
  {
    name: 'File Renaming Tool',
    tag: 'Python Utility',
    description:
      'A Python-based utility that resolves a legacy issue of duplicate file and image names across folders by finding, renaming, and consolidating them into a flat hierarchy.',
  },
  {
    name: 'Cursor Agent Skills',
    tag: 'AI Workflow Automation',
    description:
      'A comprehensive set of Cursor agent skills that automate drafting of release notes and keep developer guides in sync with source code changes.',
  },
];

export const EXPERIENCE: Role[] = [
  {
    title: 'Technical Publications Professional',
    company: 'Amdocs',
    period: 'Sep 2023 – Present',
    bullets: [
      'Drafted, reviewed, and maintained developer documentation for MPDK and Observability products.',
      'Collaborated with developers, software architects, and DevOps professionals to source and validate information.',
      'Reduced documentation turnaround time by 30% by integrating generative AI into the writing and review workflow.',
      'Implemented AI-assisted tools into documentation workflows to accelerate first-draft creation, improve efficiency, and standardize content across developer guides.',
    ],
  },
  {
    title: 'Information Developer',
    company: 'Zeta',
    period: 'May 2022 – Sep 2023',
    bullets: [
      'Key member of the information development team creating credit product documentation.',
      'Created and maintained technical documentation for software products in a docs-as-code environment.',
      'Developed Support Center docs, API reference guides, and release notes.',
      'Participated in user testing of HDFC PayZapp 2.0 and provided usability feedback.',
      'Collaborated with UI/UX teams to customize content for India and US markets.',
      'Built comprehensive documentation for Rewards Center from scratch.',
      'Implemented version control for docs using Bitbucket.',
    ],
  },
  {
    title: 'Technical Writer',
    company: 'Finastra',
    period: 'Dec 2020 – May 2022',
    bullets: [
      'Single point of contact for documentation for a treasury and capital markets product.',
      'Key member of the product management team.',
      'Wrote, edited, and reviewed technical information to build various deliverables.',
      'Sourced information from business analysts and developers; conducted review meetings.',
      'Attended scrum and scrum-of-scrum meets to discuss documentation deadlines.',
    ],
  },
  {
    title: 'Online Editor',
    company: 'Travel Bulletin, Alain Charles Publishing',
    period: 'Aug 2018 – Mar 2020',
    bullets: [
      'Wrote and edited B2B travel news for the UK market.',
      'Wrote weekly features and interviewed industry leaders.',
      'Collaborated with London team to devise editorial strategies.',
    ],
  },
  {
    title: 'Senior Sub-Editor',
    company: 'International Business Times, Newsweek Media Group',
    period: 'May 2017 – Jul 2018',
    bullets: [
      'Edited news copies for the fast-paced online desk.',
      "Curated news for the website's home page.",
      'Mentored reporters and sub-editors; updated style guides.',
    ],
  },
  {
    title: 'Sub-Editor',
    company: 'The Hans India',
    period: 'Jul 2015 – Oct 2016',
    bullets: [
      'Edited news from district and city reporters across Telangana.',
      'Designed page layouts alongside designers.',
      'Held independent charge of Hyderabad, Nizamabad, and Warangal editions.',
    ],
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Authoring & Publishing',
    items: ['VS Code', 'MS Word', 'MadCap Flare', 'Hugo'],
  },
  {
    category: 'Generative AI Tools',
    items: ['GitHub Copilot', 'Microsoft Copilot', 'Cursor', 'Lovable'],
  },
  {
    category: 'CMS & Ticketing',
    items: ['Confluence', 'Jira', 'Bitbucket', 'Microsoft SharePoint'],
  },
  {
    category: 'Design & Video',
    items: ['SnagIt', 'Microsoft Clipchamp', 'MS Visio', 'Adobe Photoshop', 'Adobe InDesign'],
  },
  {
    category: 'Languages',
    items: ['HTML', 'Markdown'],
  },
  {
    category: 'Collaboration',
    items: ['Microsoft Teams', 'Zoom', 'Slack', 'Flock'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.Sc. Electronic Media',
    school: 'Pondicherry University',
    years: '2013 – 2015',
  },
  {
    degree: 'B.A. Mass Communication',
    school: 'Osmania University',
    years: '2010 – 2013',
  },
];
