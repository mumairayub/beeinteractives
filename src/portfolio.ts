import { getPermalink } from './utils/permalinks';
import type { Project } from './types';

/*
 * Portfolio content shared by the home page and /portfolio.
 *
 * To add a project: put its thumbnail in src/assets/images/portfolio/case-studies/<client>/
 * (16:10, e.g. 1280 x 800) and add an entry to `portfolioProjects`. The home page shows the
 * first HOME_PROJECT_COUNT entries; /portfolio shows them all.
 */

export const HOME_PROJECT_COUNT = 6;

/* The home page and /portfolio show the first HOME_CREATIVE_COUNT ad creatives; /social-media-creatives shows them all. */
export const HOME_CREATIVE_COUNT = 9;

export const portfolioProjects: Array<Project> = [
  {
    title: 'Family Medicine Austin',
    description:
      'Search, call and display campaigns for a healthcare clinic. The top campaign spent $64,289 for 23,410 clicks at a 4.00% CTR.',
    image: {
      src: '~/assets/images/portfolio/case-studies/family-medicine-austin/thumbnail.webp',
      alt: 'Family Medicine Austin brand creatives: hormone replacement therapy ad and health awareness posts',
    },
    tags: ['Healthcare', 'Google Ads'],
    result: 'Up to 10.05% CTR',
    href: getPermalink('/case-studies/family-medicine-austin'),
    linkText: 'Read the case study',
  },
  {
    title: 'Ghosheh Law Firm',
    description:
      'Search campaigns for accident reports, car crash reports and immigration services in English and Spanish.',
    image: {
      src: '~/assets/images/portfolio/case-studies/ghosheh/thumbnail.webp',
      alt: 'Ghosheh Law Firm case study: 941 qualified leads from Google Ads at $87.64 per lead',
    },
    tags: ['Legal', 'Search'],
    result: '8.68% CTR on Car Crash Report',
    href: getPermalink('/case-studies/ghosheh-law-firm'),
    linkText: 'Read the case study',
  },
  {
    title: 'BioTherm Solutions',
    description:
      'Meta lead campaigns for a greenhouse heating and dissolved oxygen company, using free-guide offers to reach commercial growers.',
    image: {
      src: '~/assets/images/portfolio/case-studies/biotherm/thumbnail.webp',
      alt: 'BioTherm Solutions case study: 533 grower leads from Meta Ads at $13.38 per lead',
    },
    tags: ['Agriculture B2B', 'Meta Ads'],
    result: '533 leads at $13.38 each',
    href: getPermalink('/case-studies/biotherm-solutions'),
    linkText: 'Read the case study',
  },
  {
    title: 'UpBrainery',
    description:
      'Traffic and lead campaigns for an education platform: free tutoring sessions, educational kits and summer camps.',
    image: {
      src: '~/assets/images/portfolio/case-studies/upbrainery/thumbnail.webp',
      alt: 'UpBrainery brand creatives: K-12 career exploration website and event and summer camp promotions',
    },
    tags: ['Education', 'Google Ads'],
    result: '7.65% CTR on Free Tutoring Sessions',
    href: getPermalink('/case-studies/upbrainery'),
    linkText: 'Read the case study',
  },
  {
    title: 'OneDesignPro',
    description: 'Search campaigns for logo design and website design and development services.',
    image: {
      src: '~/assets/images/portfolio/case-studies/onedesignpro/thumbnail.webp',
      alt: 'OneDesignPro landing pages for custom logo design and web design services',
    },
    tags: ['Agency', 'Search'],
    result: '6.52% CTR on Logo Search',
    href: getPermalink('/case-studies/onedesignpro-google-ads'),
    linkText: 'Read the case study',
  },
  {
    title: 'StrideIQ App',
    description:
      'Meta app promotion campaigns for an iOS AI running coach app, with four creative concepts across Facebook, Instagram and Threads.',
    image: {
      src: '~/assets/images/portfolio/case-studies/strideiq/thumbnail.webp',
      alt: 'StrideIQ case study: 115 iOS app installs from Meta Ads at $11.72 per install',
    },
    tags: ['iOS App', 'Meta Ads'],
    result: '115 installs at $11.72 each',
    href: getPermalink('/case-studies/strideiq-app'),
    linkText: 'Read the case study',
  },
  {
    title: 'Xperti',
    description:
      'Google Search campaigns for a tech talent hub, reaching Java and software developers searching for US jobs.',
    image: {
      src: '~/assets/images/portfolio/case-studies/xperti/thumbnail.webp',
      alt: 'Xperti case study: 550 conversions from Google Ads at $1.21 per click',
    },
    tags: ['Recruitment', 'Google Ads'],
    result: '550 conversions at $1.21 per click',
    href: getPermalink('/case-studies/xperti'),
    linkText: 'Read the case study',
  },
  {
    title: 'ROI Staffing',
    description:
      'Facebook and Instagram recruitment campaigns for roles in the US and Dubai, using lead forms and role-specific creatives.',
    image: {
      src: '~/assets/images/portfolio/case-studies/arthur-lawrence/thumbnail.webp',
      alt: 'ROI Staffing case study: 4K leads from Meta Ads, 2.24M people reached on $22K ad spend',
    },
    tags: ['Recruitment', 'Meta Ads'],
    result: '4K leads, 2.24M people reached',
    href: getPermalink('/case-studies/arthur-lawrence'),
    linkText: 'Read the case study',
  },
  {
    title: 'OneContentPro',
    description:
      'Google Search, Display and remarketing campaigns for a content and blog writing agency, with seasonal offers.',
    image: {
      src: '~/assets/images/portfolio/case-studies/onecontentpro/thumbnail.webp',
      alt: 'OneContentPro case study: 990 leads from Google Ads, 10.9K clicks and 3.67M impressions',
    },
    tags: ['Content Services', 'Google Ads'],
    result: '990 leads from 10.9K clicks',
    href: getPermalink('/case-studies/onecontentpro'),
    linkText: 'Read the case study',
  },
  {
    title: "That's Handy",
    description:
      'Meta lead, traffic and engagement campaigns for a Bermuda service-provider marketplace app, on a small budget.',
    image: {
      src: '~/assets/images/portfolio/case-studies/thats-handy/thumbnail.webp',
      alt: "That's Handy case study: 81 leads from Meta Ads from $2.78 per lead on a $752 budget",
    },
    tags: ['Home Services', 'Meta Ads'],
    result: '81 leads from $2.78 each',
    href: getPermalink('/case-studies/thats-handy'),
    linkText: 'Read the case study',
  },
  {
    title: 'Vista Book Writing',
    description:
      'Microsoft Ads (Bing) search campaigns for a ghostwriting and publishing company and its sister brands.',
    image: {
      src: '~/assets/images/portfolio/case-studies/vista-book-writing/thumbnail.webp',
      alt: 'Vista Book Writing case study: 825 conversions from Microsoft Ads at $11.68 each',
    },
    tags: ['Publishing', 'Microsoft Ads'],
    result: '825 conversions at $11.68 each',
    href: getPermalink('/case-studies/vista-book-writing'),
    linkText: 'Read the case study',
  },
];

/*
 * Ad and social media designs. Each one has a category; /social-media-creatives groups them
 * under CREATIVE_CATEGORIES in this order. To add a category, add it to CREATIVE_CATEGORIES.
 */
export const CREATIVE_CATEGORIES = [
  'Recruitment',
  'Education',
  'Digital Services',
  'Ebook Publishing',
  'Healthcare',
  'Home Services',
  'Awareness Days',
] as const;

export type CreativeCategory = (typeof CREATIVE_CATEGORIES)[number];

const creatives: Array<{ file: string; caption: string; category: CreativeCategory }> = [
  { file: 'ad-01.jpg', caption: 'Arthur Lawrence — recruitment ad', category: 'Recruitment' },
  { file: 'ad-02.jpg', caption: 'Arthur Lawrence — recruitment ad', category: 'Recruitment' },
  { file: 'ad-03.png', caption: 'Arthur Lawrence — hiring campaign, Texas', category: 'Recruitment' },
  { file: 'ad-04.png', caption: 'ROI Staffing — hiring ad', category: 'Recruitment' },
  { file: 'ad-05.jpg', caption: 'ROI Staffing — career campaign', category: 'Recruitment' },
  { file: 'ad-06.jpg', caption: 'Xperti — hot jobs', category: 'Recruitment' },
  { file: 'ad-07.jpg', caption: 'Xperti — hot jobs', category: 'Recruitment' },
  { file: 'ad-08.jpg', caption: "OneContentPro — Women's Day offer", category: 'Digital Services' },
  { file: 'ad-09.jpg', caption: 'OneContentPro — Easter sale', category: 'Digital Services' },
  { file: 'ad-10.jpg', caption: 'OneContentPro — Halloween offer', category: 'Digital Services' },
  { file: 'ad-11.png', caption: 'OneContentPro — SEO services', category: 'Digital Services' },
  { file: 'ad-12.jpg', caption: 'Vista Book Writing — book trailers', category: 'Ebook Publishing' },
  { file: 'ad-13.jpg', caption: 'Vista Book Writing — ghostwriting', category: 'Ebook Publishing' },
  { file: 'ad-14.png', caption: 'UpBrainery — K-12 career exploration', category: 'Education' },
  { file: 'ad-15.jpg', caption: 'UpBrainery — event promotion', category: 'Education' },
  { file: 'ad-16.png', caption: 'UpBrainery — Summer 2022 offer', category: 'Education' },
  { file: 'ad-17.jpg', caption: 'UpBrainery — summer camp', category: 'Education' },
  { file: 'ad-18.jpg', caption: 'UpBrainery — Summer Symposium', category: 'Education' },
  { file: 'ad-19.jpg', caption: "That's Handy — service providers", category: 'Home Services' },
  { file: 'ad-20.png', caption: "That's Handy — job ad", category: 'Recruitment' },
  { file: 'ad-21.jpg', caption: 'Seasonal social post', category: 'Awareness Days' },
  { file: 'ad-22.png', caption: 'Arthur Lawrence — Human Rights Day', category: 'Awareness Days' },
  { file: 'ad-23.jpg', caption: 'Family Medicine Austin — World Yoga Day', category: 'Healthcare' },
  { file: 'ad-24.jpg', caption: 'UpBrainery — educational social post', category: 'Education' },
  { file: 'ad-25.png', caption: 'Family Medicine Austin — National Cancer Prevention Month', category: 'Healthcare' },
  { file: 'ad-26.png', caption: "Family Medicine Austin — International Women's Day", category: 'Healthcare' },
  {
    file: 'ad-27.jpg',
    caption: 'American Book Publisher — Halloween $99 publishing package',
    category: 'Ebook Publishing',
  },
  {
    file: 'ad-28.jpg',
    caption: 'American Book Publisher — publishing, branding and marketing',
    category: 'Ebook Publishing',
  },
  { file: 'ad-29.jpg', caption: 'American Book Publisher — audiobook narration', category: 'Ebook Publishing' },
  { file: 'ad-30.jpg', caption: "American Book Publisher — children's book publishing", category: 'Ebook Publishing' },
  { file: 'ad-31.jpg', caption: 'American Book Publisher — publishing strategy', category: 'Ebook Publishing' },
  {
    file: 'ad-32.jpg',
    caption: 'American Book Publisher — self-published to traditionally published',
    category: 'Ebook Publishing',
  },
  {
    file: 'ad-33.jpg',
    caption: 'American Book Publisher — manuscript to global shelves',
    category: 'Ebook Publishing',
  },
  { file: 'ad-34.jpg', caption: 'American Book Publisher — publish on 50+ platforms', category: 'Ebook Publishing' },
];

export const adCreatives = creatives.map(({ file, caption, category }) => ({
  src: `~/assets/images/portfolio/ads/${file}`,
  alt: caption,
  caption,
  category,
}));

/*
 * Case studies listed on /case-studies. To add one: create its page under
 * src/pages/case-studies/ and add an entry here (newest first). `industry` and
 * `services` drive the filter buttons; `stats` are the two numbers at the bottom of the card.
 */
export interface CaseStudy {
  client: string;
  subtitle: string;
  title: string;
  description: string;
  href: string;
  image: { src: string; alt: string };
  industry: string;
  services: Array<string>;
  tags: Array<string>;
  stats: [{ value: string; label: string }, { value: string; label: string }];
}

export const caseStudies: Array<CaseStudy> = [
  {
    client: 'UpBrainery',
    subtitle: 'K-12 career exploration & learning platform',
    title: '10.5K clicks at $0.69 each',
    description:
      'Google Ads for summer camps, free tutoring, online classes and educational kits, reaching parents at a $0.69 average CPC.',
    href: getPermalink('/case-studies/upbrainery'),
    image: {
      src: '~/assets/images/portfolio/case-studies/upbrainery/thumbnail.webp',
      alt: 'UpBrainery brand creatives: K-12 career exploration website and event and summer camp promotions',
    },
    industry: 'Education',
    services: ['Google Ads'],
    tags: ['Education', 'Search', 'Seasonal'],
    stats: [
      { value: '10.5K', label: 'Clicks' },
      { value: '$0.69', label: 'Average cost per click' },
    ],
  },
  {
    client: 'Family Medicine Austin',
    subtitle: 'Family medical clinic, Austin & Leander, TX',
    title: '41.5K conversions from Google Ads',
    description:
      'Google Search, Call and Display campaigns for a two-location family clinic, bringing in 48.6K clicks at a $2.75 average CPC.',
    href: getPermalink('/case-studies/family-medicine-austin'),
    image: {
      src: '~/assets/images/portfolio/case-studies/family-medicine-austin/thumbnail.webp',
      alt: 'Family Medicine Austin brand creatives: hormone replacement therapy ad and health awareness posts',
    },
    industry: 'Healthcare',
    services: ['Google Ads'],
    tags: ['Healthcare', 'Search', 'Call Ads'],
    stats: [
      { value: '41.5K', label: 'Conversions' },
      { value: '$2.75', label: 'Average cost per click' },
    ],
  },
  {
    client: 'OneDesignPro',
    subtitle: 'Custom logo & web design',
    title: '175 conversions from Google Ads',
    description:
      'Google Search campaigns for logo and web design, turning 862 clicks into 175 conversions with a 6.52% CTR on logo search.',
    href: getPermalink('/case-studies/onedesignpro-google-ads'),
    image: {
      src: '~/assets/images/portfolio/case-studies/onedesignpro/google/thumbnail.webp',
      alt: 'OneDesignPro case study: 175 conversions from Google Ads with a 6.52% CTR on logo search',
    },
    industry: 'Design Services',
    services: ['Google Ads'],
    tags: ['Design Services', 'Search', 'Landing Pages'],
    stats: [
      { value: '175', label: 'Conversions' },
      { value: '20.3%', label: 'Conversion rate' },
    ],
  },
  {
    client: 'OneDesignPro',
    subtitle: 'Custom logo & web design',
    title: '1,066 leads from Meta Ads',
    description:
      'Facebook and Instagram lead and Messenger campaigns for $24–$49 logo and web design offers, with leads from $5.32 each.',
    href: getPermalink('/case-studies/onedesignpro-meta-ads'),
    image: {
      src: '~/assets/images/portfolio/case-studies/onedesignpro/meta/thumbnail.webp',
      alt: 'OneDesignPro case study: 1,066 leads and 686 Messenger conversations from Meta Ads',
    },
    industry: 'Design Services',
    services: ['Meta Ads'],
    tags: ['Design Services', 'Meta Ads', 'Messenger'],
    stats: [
      { value: '1,066', label: 'Leads' },
      { value: '686', label: 'Messenger conversations' },
    ],
  },
  {
    client: 'Vista Book Writing',
    subtitle: 'Ghostwriting & book publishing, plus sister brands',
    title: '825 conversions from Microsoft Ads',
    description:
      'Bing search campaigns for a ghostwriting and publishing company and its sister brands, turning 3,450 clicks into 825 conversions.',
    href: getPermalink('/case-studies/vista-book-writing'),
    image: {
      src: '~/assets/images/portfolio/case-studies/vista-book-writing/thumbnail.webp',
      alt: 'Vista Book Writing case study: 825 conversions from Microsoft Ads at $11.68 each',
    },
    industry: 'Publishing',
    services: ['Microsoft Ads'],
    tags: ['Publishing', 'Bing Search', 'Multi-brand'],
    stats: [
      { value: '825', label: 'Conversions' },
      { value: '$11.68', label: 'Cost per conversion' },
    ],
  },
  {
    client: "That's Handy",
    subtitle: 'Service-provider marketplace app, Bermuda',
    title: '81 leads on a $752 budget',
    description:
      'Facebook and Instagram campaigns for a Bermuda service-provider app, signing up local providers with leads from $2.78 each.',
    href: getPermalink('/case-studies/thats-handy'),
    image: {
      src: '~/assets/images/portfolio/case-studies/thats-handy/thumbnail.webp',
      alt: "That's Handy case study: 81 leads from Meta Ads from $2.78 per lead on a $752 budget",
    },
    industry: 'Home Services',
    services: ['Meta Ads'],
    tags: ['Home Services', 'Meta Ads', 'Lead Forms'],
    stats: [
      { value: '81', label: 'Leads' },
      { value: '$2.78', label: 'Best cost per lead' },
    ],
  },
  {
    client: 'OneContentPro',
    subtitle: 'Content, blog & SEO writing agency',
    title: '990 leads from Google Ads',
    description:
      'Google Search, Display and remarketing campaigns for a content and blog writing agency, turning 3.67M impressions into 990 leads.',
    href: getPermalink('/case-studies/onecontentpro'),
    image: {
      src: '~/assets/images/portfolio/case-studies/onecontentpro/thumbnail.webp',
      alt: 'OneContentPro case study: 990 leads from Google Ads, 10.9K clicks and 3.67M impressions',
    },
    industry: 'Content Services',
    services: ['Google Ads'],
    tags: ['Content Services', 'Search', 'Remarketing'],
    stats: [
      { value: '990', label: 'Leads' },
      { value: '10.9K', label: 'Clicks' },
    ],
  },
  {
    client: 'ROI Staffing',
    subtitle: 'Recruitment & staffing, US and Middle East',
    title: '4K leads from Meta Ads',
    description:
      'Facebook and Instagram recruitment campaigns for roles in the US and Dubai, reaching 2.24M people with leads from $3.53 each.',
    href: getPermalink('/case-studies/arthur-lawrence'),
    image: {
      src: '~/assets/images/portfolio/case-studies/arthur-lawrence/thumbnail.webp',
      alt: 'ROI Staffing case study: 4K leads from Meta Ads, 2.24M people reached on $22K ad spend',
    },
    industry: 'Recruitment',
    services: ['Meta Ads'],
    tags: ['Recruitment', 'Meta Ads', 'Lead Forms'],
    stats: [
      { value: '4K', label: 'Leads' },
      { value: '2.24M', label: 'People reached' },
    ],
  },
  {
    client: 'Xperti',
    subtitle: 'Tech talent hub for Java & software developers',
    title: '550 conversions from Google Ads',
    description:
      'Google Search campaigns for a tech talent hub, reaching Java and software developers searching for US jobs at a $1.21 average cost per click.',
    href: getPermalink('/case-studies/xperti'),
    image: {
      src: '~/assets/images/portfolio/case-studies/xperti/thumbnail.webp',
      alt: 'Xperti case study: 550 conversions from Google Ads at $1.21 per click',
    },
    industry: 'Recruitment',
    services: ['Google Ads'],
    tags: ['Recruitment', 'Search', 'Tech Talent'],
    stats: [
      { value: '550', label: 'Conversions' },
      { value: '$1.21', label: 'Average cost per click' },
    ],
  },
  {
    client: 'BioTherm Solutions',
    subtitle: 'Greenhouse heating & dissolved oxygen systems',
    title: '533 grower leads from Meta Ads',
    description:
      'Meta lead campaigns for a greenhouse heating and dissolved oxygen company, using free-guide offers to reach commercial growers.',
    href: getPermalink('/case-studies/biotherm-solutions'),
    image: {
      src: '~/assets/images/portfolio/case-studies/biotherm/thumbnail.webp',
      alt: 'BioTherm Solutions case study: 533 grower leads from Meta Ads at $13.38 per lead',
    },
    industry: 'Agriculture B2B',
    services: ['Meta Ads'],
    tags: ['Agriculture B2B', 'Meta Ads', 'Lead Generation'],
    stats: [
      { value: '533', label: 'Leads & conversions' },
      { value: '$13.38', label: 'Average cost per lead' },
    ],
  },
  {
    client: 'BioTherm Solutions',
    subtitle: 'Greenhouse & hydronic heating systems',
    title: '57 leads from Google Ads',
    description:
      'How Google Search, Display and Performance Max campaigns generated 57 leads for BioTherm Solutions, a greenhouse heating company, at $15.55 per conversion and a 9.38% search CTR.',
    href: getPermalink('/case-studies/biotherm-solutions-google-ads'),
    image: {
      src: '~/assets/images/portfolio/case-studies/biotherm-google/brand-greenhouse-heaters.webp',
      alt: 'BioTherm heaters installed in a commercial greenhouse',
    },
    industry: 'Agriculture B2B',
    services: ['Google Ads'],
    tags: ['Agriculture B2B', 'Search', 'Display'],
    stats: [
      { value: '57', label: 'Conversions (leads)' },
      { value: '$15.55', label: 'Cost per conversion' },
    ],
  },
  {
    client: 'StrideIQ',
    subtitle: 'AI running coach app (iOS only)',
    title: '115 iOS app installs from Meta Ads',
    description:
      'Meta app promotion campaigns for an iOS AI running coach app, with four creative concepts across Facebook, Instagram and Threads.',
    href: getPermalink('/case-studies/strideiq-app'),
    image: {
      src: '~/assets/images/portfolio/case-studies/strideiq/thumbnail.webp',
      alt: 'StrideIQ case study: 115 iOS app installs from Meta Ads at $11.72 per install',
    },
    industry: 'iOS App',
    services: ['Meta Ads'],
    tags: ['iOS App', 'Meta Ads', 'App Installs'],
    stats: [
      { value: '115', label: 'iOS app installs' },
      { value: '$11.72', label: 'Cost per install' },
    ],
  },
  {
    client: 'Ghosheh Law Firm',
    subtitle: 'Accident & immigration attorneys, Georgia, US',
    title: '941 qualified leads from Google Ads',
    description:
      'Search campaigns for accident reports, car crash reports and immigration services in English and Spanish.',
    href: getPermalink('/case-studies/ghosheh-law-firm'),
    image: {
      src: '~/assets/images/portfolio/case-studies/ghosheh/thumbnail.webp',
      alt: 'Ghosheh Law Firm case study: 941 qualified leads from Google Ads at $87.64 per lead',
    },
    industry: 'Legal',
    services: ['Google Ads'],
    tags: ['Legal', 'Search', 'Spanish'],
    stats: [
      { value: '941', label: 'Conversions (leads)' },
      { value: '$87.64', label: 'Cost per lead' },
    ],
  },
];

/*
 * Services listed on /services. `platform` and `campaignTypes` drive the filter
 * buttons; `stats` are the two numbers at the bottom of the card (taken from each
 * service page).
 */
export interface Service {
  name: string;
  subtitle: string;
  title: string;
  description: string;
  href: string;
  image: { src: string; alt: string };
  platform: string;
  campaignTypes: Array<string>;
  tags: Array<string>;
  stats: [{ value: string; label: string }, { value: string; label: string }];
}

export const services: Array<Service> = [
  {
    name: 'Google Ads',
    subtitle: 'Search, Display, Call & Performance Max',
    title: 'Google Ads Management Services',
    description:
      'Google Ads management by Umair Ayub: 10+ years running Search, Display, Call and Performance Max campaigns. Work directly with the specialist who builds, audits and optimises your account.',
    href: getPermalink('/google-ads-services'),
    image: {
      src: '~/assets/images/portfolio/services/google-ads-thumbnail.webp',
      alt: 'Google Ads management process',
    },
    platform: 'Google',
    campaignTypes: ['Search', 'Display', 'Call', 'Performance Max'],
    tags: ['Search', 'Display', 'Performance Max'],
    stats: [
      { value: '41.5K', label: 'Conversions in one Google Ads account' },
      { value: '10.05%', label: 'Top campaign CTR' },
    ],
  },
  {
    name: 'Meta Ads',
    subtitle: 'Facebook & Instagram',
    title: 'Meta Ads Management Services',
    description:
      'Facebook and Instagram ads management by Umair Ayub: clean tracking, a controllable account structure, disciplined creative testing and rule-based scaling for leads and sales.',
    href: getPermalink('/meta-ads-services'),
    image: {
      src: '~/assets/images/portfolio/services/meta-ads-thumbnail.webp',
      alt: 'Meta Ads management process',
    },
    platform: 'Meta',
    campaignTypes: ['Social', 'Lead Ads'],
    tags: ['Facebook', 'Instagram', 'Lead Ads'],
    stats: [
      { value: '$2.78', label: 'Leads from, per lead' },
      { value: '2.24M', label: 'People reached in one campaign' },
    ],
  },
  {
    name: 'Microsoft Ads',
    subtitle: 'Bing Search, Shopping & LinkedIn targeting',
    title: 'Microsoft Ads Management Services',
    description:
      'Microsoft Advertising (Bing Ads) management by Umair Ayub: intent-first search campaigns, LinkedIn profile targeting, Shopping and conversion tracking — run directly by a specialist with 10+ years of PPC experience.',
    href: getPermalink('/microsoft-ads-services'),
    image: {
      src: '~/assets/images/portfolio/services/microsoft-ads-thumbnail.webp',
      alt: 'Microsoft Ads management process',
    },
    platform: 'Microsoft',
    campaignTypes: ['Search', 'Shopping'],
    tags: ['Bing Search', 'Shopping', 'LinkedIn Targeting'],
    stats: [
      { value: '825', label: 'Conversions in one Microsoft Ads account' },
      { value: '391K', label: 'Impressions on Bing & partners' },
    ],
  },
  {
    name: 'SEO',
    subtitle: 'Technical, on-page, content & AI search',
    title: 'SEO Services',
    description:
      'Search engine optimisation that grows organic traffic and leads: technical SEO, keyword strategy, content, link building and optimisation for AI-powered search.',
    href: getPermalink('/seo-services'),
    image: {
      src: '~/assets/images/portfolio/services/seo-thumbnail.webp',
      alt: 'Search results mock-up with your business ranking number one',
    },
    platform: 'Organic search',
    campaignTypes: ['SEO', 'Local SEO'],
    tags: ['Technical SEO', 'Content', 'AI Search'],
    stats: [
      { value: '10+', label: 'Years of digital marketing experience' },
      { value: '12', label: 'Advanced SEO services' },
    ],
  },
  {
    name: 'Amazon PPC',
    subtitle: 'Sponsored Products, Brands & Display',
    title: 'Amazon PPC Management Services',
    description:
      'Amazon advertising managed for profit: campaign structure, keyword harvesting, negative keywords, bid optimisation and ACoS control across Sponsored ad types.',
    href: getPermalink('/amazon-ppc-services'),
    image: {
      src: '~/assets/images/portfolio/services/amazon-ppc-thumbnail.webp',
      alt: 'Sponsored product listing mock-up with lower ACoS, higher ROAS and more sales',
    },
    platform: 'Amazon',
    campaignTypes: ['Sponsored Products', 'Sponsored Brands', 'Sponsored Display'],
    tags: ['Sponsored Ads', 'ACoS', 'Marketplace'],
    stats: [
      { value: '10+', label: 'Years of PPC experience' },
      { value: '3', label: 'Sponsored ad types managed' },
    ],
  },
];
