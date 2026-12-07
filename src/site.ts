/** Central site identity, metadata, social links, and primary navigation. */
export const SITE = {
  name: 'Rayne Mowatt',
  role: 'BSc in Computing Student',
  title: 'Rayne Mowatt — BSc in Computing Student',
  description:
    'Personal website and portfolio of Rayne Mowatt, a Computer Science student ' +
    'at the University of Technology, Jamaica. Showcasing projects, skills, and ' +
    'professional background.',
  url: 'https://ethanisnew.github.io/personal-website',
  tagline: 'Building software, tinkering with hardware, and solving problems.',
  location: 'Kingston, Jamaica',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Ethanisnew' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rayne-mowatt-a336a329a',
    },
    { label: 'Email', href: 'mailto:raynemowattnew@gmail.com' },
    { label: 'YouTube', href: 'https://youtu.be/qUO_bQSszxo' },
  ],
  nav: [
    { label: 'Projects', href: '/work' },
    { label: 'Journey', href: '/journey' },
    { label: 'Dream', href: '/dream' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const withBase = (path: string): string =>
  `${baseUrl}${path.replace(/^\/+/, '')}`;

export type NavItem = (typeof SITE.nav)[number];
