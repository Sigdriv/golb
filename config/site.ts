export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: 'Golb',
  description: 'Blogs that make a difference.',
  navItems: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Blogs',
      href: '/blogs',
    },
    {
      label: 'New Blog',
      href: '/blogs/new',
    },
  ],
  navMenuItems: [
    // {
    //   label: 'Profile',
    //   href: '/profile',
    // },
    // {
    //   label: 'Dashboard',
    //   href: '/dashboard',
    // },
    // {
    //   label: 'Projects',
    //   href: '/projects',
    // },
    // {
    //   label: 'Team',
    //   href: '/team',
    // },
    // {
    //   label: 'Calendar',
    //   href: '/calendar',
    // },
    // {
    //   label: 'Settings',
    //   href: '/settings',
    // },
    // {
    //   label: 'Help & Feedback',
    //   href: '/help-feedback',
    // },
    // {
    //   label: 'Logout',
    //   href: '/logout',
    // },
  ],
  links: {
    github: 'https://github.com/Sigdriv/golb',
    blog: '/blogs',
    // twitter: 'https://twitter.com/hero_ui',
    // docs: 'https://heroui.com',
    // discord: 'https://discord.gg/9b6yyZKmH4',
    // sponsor: 'https://patreon.com/jrgarciadev',
  },
};
