/* Search and social metadata for every page. Used by the build-time
   prerender (static HTML per route) and by <Seo /> on client navigation. */
import { FOUNDERS, LINKS, PODCASTS, TEAM } from './data';

export const SITE = {
  url: 'https://cdfmac.com',
  name: 'Connecting Dreams Foundation MAC Chapter',
  short: 'CDF MAC',
  image: 'https://cdfmac.com/images/og/cdfmac-og.jpg',
  locale: 'en_IN',
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  crumb: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: number;
  jsonld?: () => object[];
};

const ORG_ID = `${SITE.url}/#organization`;

const people = (list: { name: string; position: string; linkedin: string }[]) =>
  list.map((p) => ({
    '@type': 'Person',
    name: p.name,
    jobTitle: p.position,
    sameAs: [p.linkedin],
    memberOf: { '@id': ORG_ID },
  }));

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'CDF MAC | Connecting Dreams Foundation, Maharaja Agrasen College',
    description:
      'CDF MAC is the Maharaja Agrasen College (University of Delhi) chapter of Connecting Dreams Foundation, a student-run incubator for social impact working on the UN SDGs.',
    crumb: 'Home',
    changefreq: 'monthly',
    priority: 1,
  },
  {
    path: '/about-cdf',
    title: 'About Connecting Dreams Foundation | CDF MAC',
    description:
      'Connecting Dreams Foundation is a not-for-profit that empowers young changemakers to build sustainable solutions to real-world problems, inspired by the UN Sustainable Development Goals.',
    crumb: 'About CDF',
    changefreq: 'yearly',
    priority: 0.8,
  },
  {
    path: '/about-us',
    title: 'Our Team | CDF MAC, Maharaja Agrasen College',
    description:
      'Meet the student team running the Connecting Dreams Foundation chapter at Maharaja Agrasen College, University of Delhi: co-presidents, strategy, marketing, operations and analysts.',
    crumb: 'About Us',
    changefreq: 'monthly',
    priority: 0.9,
    jsonld: () => [{ '@type': 'ItemList', name: 'CDF MAC team', itemListElement: people(TEAM).map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: p })) }],
  },
  {
    path: '/the-founding-team',
    title: 'Founding Team | CDF MAC',
    description:
      'The founders and core team who started the Connecting Dreams Foundation MAC Chapter at Maharaja Agrasen College and led it through its first years.',
    crumb: 'The Founding Team',
    changefreq: 'yearly',
    priority: 0.7,
    jsonld: () => [
      {
        '@type': 'ItemList',
        name: 'CDF MAC founding team',
        itemListElement: people([...FOUNDERS.leadership, ...FOUNDERS.core]).map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: p })),
      },
    ],
  },
  {
    path: '/podcast',
    title: "Scholar's Weekly Podcast | CDF MAC",
    description:
      "Scholar's Weekly, the CDF MAC podcast: conversations with changemakers on social impact, consulting and careers. Listen to every episode on Spotify.",
    crumb: 'Podcast',
    changefreq: 'monthly',
    priority: 0.8,
    jsonld: () => [
      {
        '@type': 'PodcastSeries',
        name: "Scholar's Weekly",
        url: `${SITE.url}/podcast`,
        publisher: { '@id': ORG_ID },
        hasPart: PODCASTS.map((p) => ({ '@type': 'PodcastEpisode', name: `${p.title}: ${p.guest}`, url: p.link })),
      },
    ],
  },
  {
    path: '/impact-report',
    title: 'Impact Report | CDF MAC',
    description:
      'Read the CDF MAC Chapter impact report: a review of our strategy, content and capacity-building work with partner organisations.',
    crumb: 'Impact Report',
    changefreq: 'yearly',
    priority: 0.8,
  },
  {
    path: '/resources',
    title: 'Resources | CDF MAC Knowledge Hub',
    description:
      'Free resources curated by CDF MAC: a cognitive science labs database, podcast list, Parliament of India, NITI Aayog and Invest India reports, and a toolkit.',
    crumb: 'Resources',
    changefreq: 'monthly',
    priority: 0.7,
  },
  {
    path: '/contact',
    title: 'Contact CDF MAC | Maharaja Agrasen College, Delhi',
    description:
      'Get in touch with the Connecting Dreams Foundation MAC Chapter at Maharaja Agrasen College, Vasundhara Enclave, Delhi: email, phone, or book a meeting.',
    crumb: 'Contact',
    changefreq: 'yearly',
    priority: 0.8,
  },
];

export const NOT_FOUND: PageMeta = {
  path: '/404',
  title: 'Page not found | CDF MAC',
  description: 'This page does not exist. Go back to the CDF MAC home page.',
  crumb: 'Not found',
  changefreq: 'yearly',
  priority: 0,
};

export const pageFor = (path: string) => PAGES.find((p) => p.path === path) ?? NOT_FOUND;

/* Site-wide structured data: the chapter as an NGO, plus the website. */
export const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'NGO',
      '@id': ORG_ID,
      name: SITE.name,
      alternateName: ['CDF MAC', 'CDF-MAC', 'CDF MAC Chapter', 'Connecting Dreams Foundation Maharaja Agrasen College'],
      url: SITE.url,
      logo: `${SITE.url}/images/logo/1.png`,
      image: SITE.image,
      description:
        'The student-run Maharaja Agrasen College chapter of Connecting Dreams Foundation, working on entrepreneurial solutions to social problems.',
      email: LINKS.email,
      telephone: '+91-97170-62028',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Maharaja Agrasen College, Ganpati Mandir Marg, Vasundhara Enclave',
        addressLocality: 'Delhi',
        postalCode: '110096',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
      parentOrganization: { '@type': 'NGO', name: 'Connecting Dreams Foundation' },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Maharaja Agrasen College, University of Delhi',
        url: 'https://mac.du.ac.in/',
      },
      sameAs: [LINKS.linkedin, LINKS.instagram, LINKS.youtube],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      alternateName: 'CDF MAC',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-IN',
    },
  ],
};

export function pageJsonld(p: PageMeta) {
  const graph: object[] = [
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}${p.path}#webpage`,
      url: `${SITE.url}${p.path}`,
      name: p.title,
      description: p.description,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': ORG_ID },
    },
  ];
  if (p.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: p.crumb, item: `${SITE.url}${p.path}` },
      ],
    });
  }
  if (p.jsonld) graph.push(...p.jsonld());
  return { '@context': 'https://schema.org', '@graph': graph };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c');

/* The <head> tags for one page, as an HTML string (used at build time). */
export function headTags(p: PageMeta) {
  const url = `${SITE.url}${p.path === '/' ? '/' : p.path}`;
  const noindex = p === NOT_FOUND;
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${SITE.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(SITE.name)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${SITE.image}" />`,
    `<script type="application/ld+json">${json(ORG_JSONLD)}</script>`,
    noindex ? '' : `<script type="application/ld+json">${json(pageJsonld(p))}</script>`,
    p.path === '/' ? '<link rel="preload" as="image" href="/images/slides/1.jpg" fetchpriority="high" />' : '',
  ]
    .filter(Boolean)
    .join('\n    ');
}
