/**
 * Site-wide profile and settings. Everything personal that is not a
 * publication, project, news item or service entry lives here.
 * Empty strings hide the corresponding link.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  unit?: string;
  url?: string;
  period: string;
  note?: string;
  thesis?: string;
}

export interface Interest {
  id: string;
  title: string;
  text: string;
  link?: { label: string; url: string };
  illustration: string;
  tint: 'peach' | 'heather' | 'cactus' | 'oat' | 'sky';
}

export interface Product {
  id: string;
  name: string;
  kind: string;
  description: string;
  href: string;
  repo: string;
  license: string;
  status: string;
}

/** The CV, linked from the navigation (and so the footer). */
const cv = '/assets/CV_en.pdf';

export const site = {
  name: 'Endong Liu',
  url: 'https://zzpolariszz.github.io',
  locale: 'en-GB',
  description:
    'Endong Liu is a PhD student at the University of Birmingham working on blockchain forensics, privacy enhancing technologies, and AI for compliance and privacy.',

  role: 'PhD student',
  stage: 'Third-year PhD student',
  location: 'London, UK',
  email: 'zzpolariszz.research@outlook.com',

  affiliation: {
    university: 'University of Birmingham',
    universityUrl: 'https://www.birmingham.ac.uk/',
    unit: 'Centre for Cyber Security and Privacy',
    unitShort: 'UoB-CCSP',
    unitUrl: 'https://www.birmingham.ac.uk/research/centre-for-cyber-security-and-privacy/index.aspx',
  },

  supervisors: [
    { name: 'Dr. Pascal Berrang', url: 'https://pascal-berrang.de/' },
    { name: 'Prof. Mark Dermot Ryan', url: 'https://www.cs.bham.ac.uk/~mdr/' },
  ],

  vision: 'Too much privacy for criminals. Too little privacy for ordinary users.',
  motto: 'Driven by Interest. Make it Possible.',

  links: {
    github: 'https://github.com/ZzPoLariszZ',
    /** Your LinkedIn profile, e.g. 'https://www.linkedin.com/in/…'. Empty hides the link. */
    linkedin: 'https://www.linkedin.com/in/endong-liu/',
    cv,
    /** Your Google Scholar profile, once you have one. Until then the button searches Scholar for your name. */
    scholar: '',
    orcid: '',
    dblp: '',
  },

  /** The name in the header links home, so there is no Home item. */
  nav: [
    { label: 'Publications', href: '/publications/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Service', href: '/service/' },
    { label: 'Misc', href: '/misc/' },
    { label: 'CV', href: cv },
  ] satisfies NavItem[],

  education: [
    {
      degree: 'PhD',
      institution: 'University of Birmingham',
      unit: 'Centre for Cyber Security and Privacy',
      url: 'https://www.birmingham.ac.uk/',
      period: '2024 – present',
    },
    {
      degree: 'MSc Information Security',
      institution: 'University College London',
      url: 'https://www.ucl.ac.uk/',
      period: '2021 – 2022',
      note: 'Distinction',
      thesis: 'Autonomous Network Defence using Reinforcement Learning',
    },
    {
      degree: 'BSc Computer Science',
      institution: 'Lancaster University College at Beijing Jiaotong University',
      period: '2016 – 2020',
      note: 'Upper Second Class Honours',
      thesis: 'Enhancing Geographic Routing in Vehicular Delay Tolerant Network',
    },
  ] satisfies EducationEntry[],

  products: [
    {
      id: 'obsidian-snowflake-method',
      name: 'Snowflake Method',
      kind: 'Obsidian plugin',
      description:
        'Plan and write a novel with the ten-step Snowflake Method, in any of eight languages. Build characters, scenes and worlds, lay out the story on boards and timelines, and draft it as one continuous manuscript.',
      href: '/misc/obsidian-snowflake-method/',
      repo: 'https://github.com/ZzPoLariszZ/obsidian-snowflake-method',
      license: 'MIT',
      status: 'In active development',
    },
  ] satisfies Product[],

  interests: [
    {
      id: 'cooking',
      title: 'Cooking & tasting',
      text: 'I enjoy cooking, tasting, and dining at restaurants in the MICHELIN Guide.',
      link: { label: 'MICHELIN Guide', url: 'https://guide.michelin.com/gb/en' },
      illustration: 'pan',
      tint: 'peach',
    },
    {
      id: 'harmonica',
      title: 'Chromatic harmonica',
      text: 'Currently practising the chromatic harmonica — a tiny instrument that fits in your hands, yet has a full chromatic range.',
      link: { label: 'About the instrument', url: 'https://en.wikipedia.org/wiki/Chromatic_harmonica' },
      illustration: 'harmonica',
      tint: 'heather',
    },
    {
      id: 'swimming',
      title: 'Swimming',
      text: 'Planning to learn the freestyle stroke.',
      illustration: 'goggles',
      tint: 'sky',
    },
  ] satisfies Interest[],
} as const;

export type Site = typeof site;

/** The Google Scholar link: your profile if set, otherwise a search for your name (placeholder). */
export const scholarUrl =
  site.links.scholar || `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${site.name}"`)}`;
