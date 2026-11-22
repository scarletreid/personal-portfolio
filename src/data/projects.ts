export interface Project {
  slug: string;
  name: string;
  year: number;
  tag: string;
  title: string;
  /** Horizontal offset of the folder tab, in px, at desktop width. */
  tabOffset: number;
  /** Preview image shown beside the cursor on hover. */
  image: string;
  /** Not finished yet: left out of the homepage, All Projects and case pages until this is removed. */
  hidden?: boolean;
}

const allProjects: Project[] = [
  {
    slug: 'online-order-system',
    name: 'Online Order System',
    year: 2024,
    tag: 'Web Ordering',
    title: 'A more modern, more guiding way to order from food & beverage stores',
    tabOffset: 68,
    image: '/images/projects/online-order-cover-v1.webp',
  },
  {
    slug: 'company-website',
    name: 'Company Official Website',
    year: 2024,
    tag: 'Web Design',
    title: 'One website that explains three very different businesses, and leaves an impression',
    tabOffset: 218,
    // npm run cover -- scripts/covers/company-website-card.json
    image: '/images/projects/company-website-cover-v1.webp',
  },
  {
    slug: 'golf-self-checkout',
    name: 'Golf Self-Checkout',
    year: 2025,
    tag: 'Kiosk',
    title: 'A self-checkout kiosk that golfers of every age can finish without getting stuck',
    tabOffset: 398,
    image: '/images/projects/golf-cover-v1.webp',
    // The case isn't finished (Prototyping and the wrap-up are still to write). Delete this line to show it.
    hidden: true,
  },
];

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
  yearRange: '24-26',
  updatedOn: '2026/09/18',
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
