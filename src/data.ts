/* All site content in one place, carried over from the live cdfmac.com. */

export const LINKS = {
  linkedin: 'https://www.linkedin.com/company/connecting-dreams-foundation-mac-chapter/',
  instagram: 'https://instagram.com/cdfmac',
  youtube: 'https://www.youtube.com/@ConnectingDreamsFoundationMAC/',
  calendly: 'https://calendly.com/cdf-mac-du',
  email: 'cdf.mac.du@gmail.com',
  impactReport: 'https://www.linkedin.com/feed/update/urn:li:activity:7493735810815393793',
  maps: 'https://maps.google.com/?q=Maharaja+Agrasen+College+Delhi',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.8892450124087!2d77.31724561508876!3d28.606899982429473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4e9d0e99aef%3A0xc766f5294f0a8974!2sMaharaja%20Agrasen%20College!5e0!3m2!1sen!2sin!4v1647887842012!5m2!1sen!2sin',
};

export const SLIDES = [
  {
    image: '/images/slides/1.jpg',
    title: 'A student-run incubator for social impact',
    description: 'Innovating for a better tomorrow',
  },
  {
    image: '/images/slides/1.png',
    title: 'Driving change',
    description: 'Creating sustainable solutions',
  },
  {
    image: '/images/slides/3.jpg',
    title: 'Building the future',
    description: 'Together we achieve more',
  },
];

/* gallery/1.jpg is the SDG wordmark; 2.png to 18.png are goals 1 to 17 */
export const SDG_LOGO = '/images/gallery/1.jpg';
export const SDGS = Array.from({ length: 17 }, (_, i) => `/images/gallery/${i + 2}.png`);

export const SCOPE = [
  {
    key: 'gtm',
    title: 'Go-to-market strategy',
    items: [
      {
        name: 'Market research',
        icon: 'search',
        text: 'We conduct research and use advanced data mining techniques to identify and build comprehensive databases of qualified POCs.',
      },
      {
        name: 'Targeted outreach campaigns',
        icon: 'send',
        text: 'We design and deploy multi-channel campaigns, including sophisticated email and professional messaging, structured to start engagement and build a pipeline of viable opportunities.',
      },
    ],
  },
  {
    key: 'media',
    title: 'Digital media and copywriting',
    items: [
      {
        name: 'Content management',
        icon: 'calendar',
        text: 'Management of content across social media platforms, including strategic content planning, scheduling and performance analysis.',
      },
      {
        name: 'Creative asset production',
        icon: 'palette',
        text: 'Our team handles professional copywriting and the creation of all visual assets, so every piece is high quality, on brand and says what it means to.',
      },
    ],
  },
  {
    key: 'community',
    title: 'Community engagement',
    items: [
      {
        name: 'Network mobilization',
        icon: 'team',
        text: 'We use our student database and the internal CDF network for effective community outreach, building collaboration and shared objectives.',
      },
      {
        name: 'Strategic engagement initiatives',
        icon: 'collab',
        text: 'Our community management works online and in person. We run programs that build strong community ties and raise the overall value of the network.',
      },
    ],
  },
];

export const TESTIMONIALS = [2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/images/logo/${n}.png`);

export const PODCASTS = [
  { title: "Scholar's Weekly #1", guest: 'Ayush Mangal', image: '/images/resources/7.jpg', link: 'https://open.spotify.com/episode/2P9MrY9lbrb9BjH8oRLxOx' },
  { title: "Scholar's Weekly #2", guest: 'Utkarsh Singh', image: '/images/resources/8.jpg', link: 'https://open.spotify.com/episode/4CTe4IOm6wqFP9hXeankLw' },
  { title: "Scholar's Weekly #3", guest: 'Afreen Sharif', image: '/images/resources/9.jpg', link: 'https://open.spotify.com/episode/0k5UAkt6DpqNYSPiqTS4HI' },
  { title: "Scholar's Weekly #4", guest: 'Dhruv Goel', image: '/images/resources/10.jpg', link: 'https://open.spotify.com/episode/00brj8aCEiiR8psJUTzD4M' },
  { title: "Scholar's Weekly #5", guest: 'Angana Parasher Sarma', image: '/images/resources/11.jpg', link: 'https://open.spotify.com/episode/3MfoksQKSNLg6PtuZTrF7a' },
];

export const RESOURCES = [
  { title: 'Cognitive Science Labs Database', kind: 'Database', image: '/images/resources/1.png', link: 'https://erratic-forgery-cfc.notion.site/144bc6c4752580c2a3f3d72c28f37791?v=144bc6c47525812bac73000c764b3d25&pvs=4' },
  { title: 'Podcasts', kind: 'Collection', image: '/images/resources/2.png', link: 'https://erratic-forgery-cfc.notion.site/143bc6c475258074a0fdf006515d1589?v=144bc6c475258186b1a3000cf0dc82e2&pvs=74' },
  { title: 'Parliament of India', kind: 'Policy', image: '/images/resources/3.png', link: 'https://pine-torta-f08.notion.site/1417d6434fdd808f811de1a0afcbba6c?v=1417d6434fdd818a962d000cf1f002b9&pvs=74' },
  { title: 'Toolkit', kind: 'Tools', image: '/images/resources/4.png', link: 'https://erratic-forgery-cfc.notion.site/144bc6c4752580638e60fe654621476d?v=144bc6c4752581bf9f98000c26af42a3&pvs=74' },
  { title: 'Invest India', kind: 'Reports', image: '/images/resources/5.png', link: 'https://erratic-forgery-cfc.notion.site/161bc6c47525806e921bdf684af5923e?v=161bc6c475258196a4be000c27e64e9a' },
  { title: 'NITI Aayog', kind: 'Reports', image: '/images/resources/6.png', link: 'https://erratic-forgery-cfc.notion.site/161bc6c47525801e9198ef39bf3fd048?v=161bc6c475258154b30c000cfe56fcd3&pvs=4' },
];

export type Person = { name: string; position: string; image: string; linkedin: string; email: string };

export const TEAM: Person[] = [
  { name: 'Yuvraj Bhardwaj', position: 'Co-President', image: '/images/team/9.png', linkedin: 'https://www.linkedin.com/in/yuvrajbhardwaj27/', email: 'yuvrajexcelhere@gmail.com' },
  { name: 'Medhansh Singh', position: 'Co-President', image: '/images/team/10.png', linkedin: 'https://www.linkedin.com/in/medhansh-singh-3a9842315/', email: 'medhansh318@gmail.com' },
  { name: 'Adarsh Mishra', position: 'General Secretary', image: '/images/team/11.png', linkedin: 'https://www.linkedin.com/in/adarsh-mishra-360d/', email: 'adarshmishramac@gmail.com' },
  { name: 'Palak Kasana', position: 'Head of Marketing Operations', image: '/images/team/12.jpg', linkedin: 'https://www.linkedin.com/in/palak-kasana-435898275/', email: 'palakkasanaworks@gmail.com' },
  { name: 'Adaana Darjee', position: 'Associate, Strategy', image: '/images/team/13.jpeg', linkedin: 'https://www.linkedin.com/in/adaana-darjee-50523931b/', email: 'adaanadarjee@gmail.com' },
  { name: 'Manya Malhotra', position: 'Associate, Marketing', image: '/images/team/14.jpeg', linkedin: 'https://www.linkedin.com/in/manya-malhotra-a5b0a9252/', email: 'manyamalhotra0706@gmail.com' },
  { name: 'Krish Bansal', position: 'Associate, Operations', image: '/images/team/15.jpeg', linkedin: 'https://www.linkedin.com/in/krish-bansal-739063333/', email: 'bansal27krish.org@gmail.com' },
  { name: 'Anshu Singh', position: 'Associate, Production', image: '/images/team/16.jpg', linkedin: 'https://www.linkedin.com/in/anshu-singh-bb2086332/', email: 'anshusin089@gmail.com' },
  { name: 'Kushal Raj', position: 'Analyst', image: '/images/team/17.jpg', linkedin: 'https://www.linkedin.com/in/kushal-r-7a9653253/', email: 'kushalraj.work@gmail.com' },
  { name: 'Amey Makkar', position: 'Analyst', image: '/images/team/18.jpg', linkedin: 'https://www.linkedin.com/in/amey-makkar-8486a9346/', email: 'ameymakkar187@gmail.com' },
];

export const FOUNDERS: { leadership: Person[]; core: Person[] } = {
  leadership: [
    { name: 'Siddhant', position: 'Co-President', image: '/images/team/1.jpg', linkedin: 'https://www.linkedin.com/in/siddhant-singh-49a84a292', email: 'siddhantsinghw10@gmail.com' },
    { name: 'Pratik', position: 'Co-President', image: '/images/team/2.jpg', linkedin: 'https://www.linkedin.com/in/pratik-mitra-450a69257', email: 'pratik.mitra256@gmail.com' },
    { name: 'Paras', position: 'General Secretary', image: '/images/team/3.jpg', linkedin: 'https://www.linkedin.com/in/paras-jain-02474124b', email: 'parasjain3048@gmail.com' },
  ],
  core: [
    { name: 'Aizah', position: 'Head of Marketing Operations', image: '/images/team/4.jpg', linkedin: 'https://www.linkedin.com/in/aizah-tabassum-689695307', email: 'aizahtabassum26@gmail.com' },
    { name: 'Joydev', position: 'Senior Analyst', image: '/images/team/6.jpg', linkedin: 'https://www.linkedin.com/in/joydev-%E2%80%8E-a639b328a/', email: 'joydevrockstar@gmail.com' },
    { name: 'Yuvraj', position: 'Senior Analyst', image: '/images/team/7.jpg', linkedin: 'https://www.linkedin.com/in/yuvraj-kampani-79847b295', email: 'yuvrajkampani16@gmail.com' },
    { name: 'Abhishek Maurya', position: 'Senior Analyst', image: '/images/team/8.jpeg', linkedin: 'https://www.linkedin.com/in/abhishek-kumar-maurya-998b712a6/', email: 'mgs2abhishek@gmail.com' },
    { name: 'Ritesh', position: 'Associate', image: '/images/team/5.jpg', linkedin: 'https://www.linkedin.com/in/ritesh-kumar-410377299', email: 'ritesh90428@gmail.com' },
  ],
};

export const NAV = {
  knowledge: [
    { to: '/podcast', label: 'Podcast', sub: "Scholar's Weekly", icon: 'podcast' },
    { to: '/impact-report', label: 'Impact Report', sub: 'Our work and impact', icon: 'report' },
    { to: '/resources', label: 'Resources', sub: 'Databases, tools and reports', icon: 'library' },
  ],
  about: [
    { to: '/about-cdf', label: 'About CDF', sub: 'The foundation', icon: 'org' },
    { to: '/about-us', label: 'About Us', sub: 'Meet our chapter', icon: 'team' },
    { to: '/the-founding-team', label: 'The Founding Team', sub: 'Where it all began', icon: 'seed' },
  ],
} as const;
