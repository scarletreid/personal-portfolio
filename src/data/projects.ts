export interface Project {
  slug: string;
  name: string;
  year: number;
  tag: string;
  title: string;
  /**
   * Horizontal offset of the folder tab, in px, at desktop width. Mixed left and right rather than a staircase;
   * keep it 72+ so the tab's slanted side clears the folder's rounded left corner.
   */
  tabOffset: number;
  /** Preview image shown beside the cursor on hover. */
  image: string;
  /** Not finished yet: left out of the homepage, All Projects and case pages until this is removed. */
  hidden?: boolean;
  /** The case page needs the password (see src/middleware.ts); every other case is open to everyone. */
  locked?: boolean;
  /**
   * The project as a short story, shown in the open homepage folder: my role, the problem,
   * what I did, and the result. Keep each to one or two sentences; the case page has the details.
   */
  story?: { role: string; problem: string; did: string; result: string };
}

const allProjects: Project[] = [
  // Newest first (by when each project ended). The Chinese text in src/data/zh/projects.ts follows this order.
  {
    slug: 'smart-purchasing',
    locked: true,
    name: 'Smart Purchasing',
    year: 2026,
    tag: 'AI Purchasing',
    title: 'Turning AI milk-order recommendations into clear decisions for cafés and drink shops',
    tabOffset: 72,
    image: '/images/projects/smart-purchasing-cover-v2.webp',
    story: {
      role: 'Product Designer, all pages · Me + 1 engineer · 2 weeks',
      problem: 'The AI could recommend how much milk each shop should order, but the screens were flooded with numbers and gave no direction on what to do next.',
      did: 'Redesigned every page on both the supplier and shop sides around tables and one clear decision per recommendation, iterating fast with Claude and the Figma MCP.',
      result: 'A working prototype in two weeks that turns each AI recommendation into a decision. Still ongoing with the client.',
    },
  },
  {
    slug: 'pos-tablet',
    name: 'POS Tablet Redesign',
    year: 2026,
    tag: 'Tablet POS',
    title: 'Redesigning our POS as a simple tablet app for food & beverage and retail stores',
    tabOffset: 420,
    image: '/images/projects/pos-tablet-cover-v2.webp',
    story: {
      role: 'Product Designer · Me + 1 front-end engineer',
      problem: 'Store owners wanted a simple POS on a tablet, and it had to work for both food & beverage and retail stores.',
      did: 'Questioned the common POS layouts instead of copying them, and designed one tablet app with a separate vertical layout for retail.',
      result: 'In internal testing, the team completed sales without much of a learning curve.',
    },
  },
  {
    slug: 'supermarket-app',
    name: 'Supermarket App',
    year: 2026,
    tag: 'LINE App',
    title: 'Moving a supermarket app into LINE, from home to checkout, tickets and account',
    tabOffset: 150,
    image: '/images/projects/fengkang-cover-redeem-v3.webp',
    story: {
      role: 'Product Designer, whole customer side · 4 months · 2–3 engineers',
      problem: 'The old app was hard to use, felt dated, had to be maintained twice for iOS and Android, and many shoppers are older.',
      did: 'Moved shopping into a LINE app with no download, redesigned home to checkout, tickets and account, and split tickets from one-time orders.',
      result: 'Launched January 2026 with faster checkout and quicker access to barcodes; the most confusing part of the old app is now clear. The client was happy with it.',
    },
  },
  {
    slug: 'golf-self-checkout',
    name: 'Golf Self-Checkout',
    year: 2025,
    tag: 'Kiosk',
    title: 'A self-checkout kiosk that golfers of every age can finish without getting stuck',
    tabOffset: 300,
    image: '/images/projects/golf-cover-v1.webp',
    // The case isn't finished (Prototyping and the wrap-up are still to write). Delete this line to show it.
    hidden: true,
  },
  {
    slug: 'goods-receiving',
    locked: true,
    name: 'Receiving Inspection System',
    year: 2025,
    tag: 'Warehouse',
    title: 'Checking every delivery against its order, item by item',
    tabOffset: 560,
    image: '/images/projects/goods-receiving-cover-v1.webp',
    story: {
      role: 'Product Designer · Me + 1 engineer',
      problem: 'Staff need to check that every delivered item and quantity matches the order, and I had never worked in receiving.',
      did: 'Learned the domain from scratch through competitor apps, interviews and AI research, then designed the full flow from incoming delivery to confirming each item.',
      result: 'A complete, tested design. The company chose not to sell it, so the case focuses on the process and decisions.',
    },
  },
  {
    slug: 'company-website',
    name: 'Company Official Website',
    year: 2024,
    tag: 'Web Design',
    title: 'One website that explains three very different businesses, and leaves an impression',
    tabOffset: 260,
    // npm run cover -- scripts/covers/company-website-card.json
    image: '/images/projects/company-website-cover-v1.webp',
    story: {
      role: 'Product Designer and front-end developer · Solo',
      problem: 'The old site made a 40-year company look like it had stopped moving, and had to explain three very different businesses.',
      did: 'Simplified the structure, gave every product the same layout, then designed it in Figma and built it myself with Astro and Tailwind.',
      result: 'Live for over a year; prices and content are now quick to update, and I keep adding pages.',
    },
  },
  {
    slug: 'online-order-system',
    name: 'Online Order System',
    year: 2024,
    tag: 'Web Ordering',
    title: 'A more modern, more guiding way to order from food & beverage stores',
    tabOffset: 480,
    image: '/images/projects/online-order-cover-v1.webp',
    story: {
      role: 'Product Designer + front-end CSS · Me + 3 engineers',
      problem: 'The existing ordering system looked dated and didn\'t guide customers through each step.',
      did: 'Redesigned every step from menu to order tracking with a clear next action on each page, and wrote the responsive CSS myself.',
      result: 'My first complex system: a more modern flow that guides customers to finish their order on any screen size.',
    },
  },
];

/** Slugs of the cases that need the password. */
export const lockedSlugs = new Set(allProjects.filter((p) => p.locked).map((p) => p.slug));

/** The projects that are shown (unfinished ones are hidden). */
export const projects: Project[] = allProjects.filter((p) => !p.hidden);

export interface FavoriteProject {
  slug: string;
  category: string;
  name: string;
  image: string;
}

export const favorites: FavoriteProject[] = [
  { slug: 'supermarket-app', category: 'Line App', name: 'Supermarket App', image: '/images/projects/fengkang-cover-redeem-v3.webp' },
  { slug: 'pos-tablet', category: 'System', name: 'POS Tablet Redesign', image: '/images/projects/pos-tablet-cover-v2.webp' },
  { slug: 'smart-purchasing', category: 'System', name: 'Smart Purchasing', image: '/images/projects/smart-purchasing-cover-v2.webp' },
  { slug: 'goods-receiving', category: 'System', name: 'Receiving Inspection System', image: '/images/projects/goods-receiving-cover-v1.webp' },
];

export const site = {
  owner: 'Medelin Oslo',
  yearRange: '23-26',
  /** Date of the latest git commit, set at build time in astro.config.mjs. */
  updatedOn: __SITE_UPDATED__,
  /**
   * Where the contact form sends messages. Create a free form at https://formspree.io
   * and paste its endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'.
   * While empty, the form tells visitors it isn't connected yet.
   */
  contactFormEndpoint: '',
  /** Instagram profile link for the About Me page, e.g. 'https://www.instagram.com/yourname'. Hidden while empty. */
  instagram: '',
};

// ---- Language versions (the Chinese text is in src/data/zh/projects.ts) ----
import { localize, type Lang } from '../i18n';
import { zhFavorites, zhProjects } from './zh/projects';

// The Chinese text lines up with allProjects by position, so hidden projects are dropped after localizing.
export const projectsFor = (lang: Lang) =>
  lang === 'zh' ? localize(allProjects, zhProjects, 'projects').filter((_, i) => !allProjects[i].hidden) : projects;
export const favoritesFor = (lang: Lang) => (lang === 'zh' ? localize(favorites, zhFavorites, 'favorites') : favorites);
