// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Stephen Murdoch';
export const SITE_DESCRIPTION = 'Programmer in Largs, Scotland. Travel industry by day, side projects by night.';
export const SITE_IMAGE = '/blog-placeholder-about.jpg';

export const SITE_LOCATION = 'largs, scotland';
export const SITE_BIRTH_YEAR = '1978 AD';

export const HERO_SUB = 'programmer  ·  largs, scotland  ·  est. 1978 AD';

export const BIO = [
  'I build software for the travel industry by day, and side projects with AI coding tools by night. I live by the sea in Largs, on the west coast of Scotland.',
];

export type Project = {
  name: string;
  href: string;
  desc: string;
  status: string;
};

export const PROJECTS: Project[] = [
  {
    name: 'youtube.com/@oddtrolley',
    href: 'https://www.youtube.com/@oddtrolley',
    desc: 'strange stories from a very strange world. odd inventions, curious moments in history, and things that happened and probably shouldn’t have.',
    status: 'live',
  },
  {
    name: 'largsweb.com',
    href: 'https://largsweb.com',
    desc: 'websites for small businesses in Largs, Ayrshire and beyond. clear prices, sensible running costs, and one person from start to finish.',
    status: 'live',
  },
  {
    name: 'digitalic.net',
    href: 'https://digitalic.net',
    desc: 'printable games on Etsy, with Woodland Friends and more children’s coloring books coming soon. thoughtful design, a playful spirit.',
    status: 'live',
  },
  {
    name: 'staycraft.co.uk',
    href: 'https://staycraft.co.uk',
    desc: 'direct-booking websites for independent holiday lets along the Clyde coast.',
    status: 'live',
  },
  {
    name: 'rogueprocess.tv',
    href: 'https://rogueprocess.tv',
    desc: 'a documentary series about the moments technology slipped its leash. every system fails. usually it is a person.',
    status: 'live',
  },
  {
    name: 'forcepull.com',
    href: 'https://forcepull.com',
    desc: 'a job board built around relevance, not volume. no upsells, no email walls, no horseshit.',
    status: 'live',
  },
];

export const GITHUB_URL = 'https://github.com/murdoch';
export const EMAIL = 'stephen@murdo.ch';
