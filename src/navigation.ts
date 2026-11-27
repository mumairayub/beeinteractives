import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  // Menu items jump to sections of the home page (src/pages/index.astro).
  links: [
    { text: 'Home', href: getPermalink('/') },
    {
      text: 'Services',
      links: [
        { text: 'Google Ads', href: getPermalink('/google-ads-services') },
        { text: 'Meta Ads', href: getPermalink('/meta-ads-services') },
        { text: 'Microsoft Ads', href: getPermalink('/microsoft-ads-services') },
        { text: 'SEO', href: getPermalink('/seo-services') },
        { text: 'Amazon PPC', href: getPermalink('/amazon-ppc-services') },
        { text: 'All services →', href: getPermalink('/services') },
      ],
    },
    { text: 'Portfolio', href: getPermalink('/portfolio') },
    {
      text: 'Case Studies',
      links: [
        {
          text: 'Google Ads',
          links: [
            { text: 'Ghosheh Law Firm', href: getPermalink('/case-studies/ghosheh-law-firm') },
            { text: 'BioTherm Solutions', href: getPermalink('/case-studies/biotherm-solutions-google-ads') },
            { text: 'Xperti', href: getPermalink('/case-studies/xperti') },
            { text: 'OneContentPro', href: getPermalink('/case-studies/onecontentpro') },
            { text: 'OneDesignPro', href: getPermalink('/case-studies/onedesignpro-google-ads') },
            { text: 'Family Medicine Austin', href: getPermalink('/case-studies/family-medicine-austin') },
            { text: 'UpBrainery', href: getPermalink('/case-studies/upbrainery') },
          ],
        },
        {
          text: 'Meta Ads',
          links: [
            { text: 'StrideIQ App', href: getPermalink('/case-studies/strideiq-app') },
            { text: 'BioTherm Solutions', href: getPermalink('/case-studies/biotherm-solutions') },
            { text: 'ROI Staffing', href: getPermalink('/case-studies/arthur-lawrence') },
            { text: "That's Handy", href: getPermalink('/case-studies/thats-handy') },
            { text: 'OneDesignPro', href: getPermalink('/case-studies/onedesignpro-meta-ads') },
          ],
        },
        {
          text: 'Microsoft Ads',
          links: [{ text: 'Vista Book Writing', href: getPermalink('/case-studies/vista-book-writing') }],
        },
        { text: 'All case studies →', href: getPermalink('/case-studies') },
      ],
    },
    { text: 'Blog', href: getBlogPermalink() },
    { text: 'Contact', href: getPermalink('/#contact') },
  ],
  actions: [{ variant: 'primary' as const, text: 'Free PPC Audit', href: getPermalink('/#contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Explore',
      links: [
        { text: 'Results', href: getPermalink('/#results') },
        { text: 'Portfolio', href: getPermalink('/#portfolio') },
        { text: 'Services', href: getPermalink('/#services') },
        { text: 'Blog', href: getBlogPermalink() },
      ],
    },
    {
      title: 'Resources',
      links: [
        { text: 'Documentation', href: 'https://github.com/arthelokyo/astrowind#readme' },
        { text: 'Skills for AI agents', href: 'https://github.com/arthelokyo/astrowind/tree/main/.agents/skills' },
        { text: 'Releases', href: 'https://github.com/arthelokyo/astrowind/releases' },
        { text: 'Discussions', href: 'https://github.com/arthelokyo/astrowind/discussions' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Report an issue', href: 'https://github.com/arthelokyo/astrowind/issues' },
        { text: 'License', href: 'https://github.com/arthelokyo/astrowind/blob/main/LICENSE.md' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/beeinteractives/' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/beeinteractives/' },
    { ariaLabel: 'X (Twitter)', icon: 'tabler:brand-x', href: '#' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://arthelokyo.com"> Arthelokyo</a> · All rights reserved.
  `,
};
