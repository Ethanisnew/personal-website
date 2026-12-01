export const SITE = {
  name: 'Rayne Mowatt',
  role: 'Computer Science Student',
  title: 'Rayne Mowatt — Computer Science Student',
  description:
    'Personal website and portfolio of Rayne Mowatt, a Computer Science student at the University of Technology, Jamaica. Showcasing projects, skills, and professional background.',
  url: 'https://mywebsite.com',
  tagline: 'Building software, tinkering with hardware, and solving problems.',
  location: 'Jamaica',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
    { label: 'Email', href: 'mailto:raynemowattnew@gmail.com' },
  ],
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Dream', href: '/dream' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export type NavItem = (typeof SITE.nav)[number];