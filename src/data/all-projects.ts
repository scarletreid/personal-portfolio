import type { ImageMetadata } from 'astro';
import researchImage from '../assets/cases/research.png';
import introHeader from '../assets/cases/intro-header.jpg';
import { favoritesFor, projects, projectsFor } from './projects';
import { writtenFor } from './cases';
import { href, type Lang } from '../i18n';

export type ProjectCategory = 'App Design' | 'Web Design';

export interface ProjectCard {
  name: string;
  date: string;
  category: ProjectCategory;
  /** Case page; hobby projects without one leave it out. */
  href?: string;
  /**
   * The first image is the card cover. Hovering a card shows the rest in the other
   * card slots (6 images max); slots without an image are hidden.
   * Use an imported asset or a path under /public.
   */
  images: (ImageMetadata | string)[];
}

// Placeholder galleries of different lengths, so the hover preview can be seen
// with 6, 4, 3 and 2 images. Swap in each project's real screenshots.
const gallery = (cover: string, count: number) =>
  [researchImage, cover, introHeader, cover, researchImage, introHeader].slice(0, count);

// Real images for cases that have them: cover first, then one image per main screen
// (made with scripts/covers/*-card.json, swapping the screen).
const caseImages: Record<string, string[]> = {
  'supermarket-app': [
    '/images/projects/fengkang-cover-redeem-v3.webp',
    '/images/projects/fengkang-card-line-v2.webp',
    '/images/projects/fengkang-card-shop.webp',
  ],
  'pos-tablet': ['/images/projects/pos-tablet-cover-v2.webp', '/images/projects/pos-tablet-card-delivery.webp'],
  'smart-purchasing': ['/images/projects/smart-purchasing-cover-v2.webp', '/images/projects/smart-purchasing-card-products.webp'],
  'goods-receiving': ['/images/projects/goods-receiving-cover-v1.webp', '/images/projects/goods-receiving-card-incoming.webp'],
  'company-website': ['/images/projects/company-website-cover-v1.webp'],
  'golf-self-checkout': ['/images/projects/golf-cover-v1.webp'],
  'online-order-system': ['/images/projects/online-order-cover-v1.webp', '/images/projects/online-order-card-phone.webp'],
};

// Each card's date comes from its case's TIMELINE; while that's still [to be added], the case year shows.
const dateOf = (lang: Lang, slug: string) => {
  const c = writtenFor(lang).find((w) => w.slug === slug);
  const i = writtenFor('en').find((w) => w.slug === slug)?.meta.findIndex((m) => m.label === 'TIMELINE') ?? -1;
  const t = i >= 0 ? c?.meta[i]?.value : undefined;
  return t && !t.startsWith('[') ? t : String(c?.year ?? '');
};

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * When a case ended, as a sortable number (YYYYMMDD), read from its English TIMELINE, e.g.
 * "Jun 4 – Oct 23, 2024", "Nov 1 – 13, 2026" or "Oct 2025 – Jan 2026". Falls back to the case year.
 */
const endedOn = (slug: string) => {
  const c = writtenFor('en').find((w) => w.slug === slug);
  const timeline = c?.meta.find((m) => m.label === 'TIMELINE')?.value ?? '';
  const [start, end = start] = timeline.split(/\s+[–-]\s+/);
  const monthIn = (s: string) => MONTHS.findIndex((m) => s.toLowerCase().includes(m));
  const year = Number(end.match(/\d{4}/)?.[0] ?? start.match(/\d{4}/)?.[0] ?? c?.year ?? 0);
  const month = monthIn(end) >= 0 ? monthIn(end) : Math.max(0, monthIn(start));
  const day = Number(end.replace(/\d{4}/, '').match(/\b\d{1,2}\b/)?.[0] ?? 28);
  return year * 10000 + (month + 1) * 100 + day;
};

/** UI/UX work: the homepage projects plus the favorites, each linking to its case, newest first. */
export const workProjectsFor = (lang: Lang): ProjectCard[] => {
  const slugOf = (card: ProjectCard) => card.href?.split('/cases/')[1] ?? '';
  const home = projectsFor(lang);
  return ([
    ...home.map((p, i) => ({
      name: p.name,
      date: dateOf(lang, p.slug),
      // Web projects (English tag mentions Web) go under Web Design.
      category: (/web/i.test(projects[i].tag) ? 'Web Design' : 'App Design') as ProjectCategory,
      href: href(lang, `/cases/${p.slug}`),
      images: caseImages[p.slug] ?? gallery(p.image, [6, 4, 3, 6, 2, 5][i % 6]),
    })),
    // Favorites that aren't on the homepage list (each case appears once).
    ...favoritesFor(lang)
      .filter((f) => !home.some((p) => p.slug === f.slug))
      .map((f, i) => ({
        name: f.name,
        date: dateOf(lang, f.slug),
        category: (f.category === 'Web' ? 'Web Design' : 'App Design') as ProjectCategory,
        href: href(lang, `/cases/${f.slug}`),
        images: caseImages[f.slug] ?? gallery(f.image, [3, 6, 4, 2][i % 4]),
      })),
  ] as ProjectCard[]).sort((a, b) => endedOn(slugOf(b)) - endedOn(slugOf(a)));
};

/** Fun / hobby projects shown in the "Others" tab. Placeholders until filled in. */
export const otherProjects: ProjectCard[] = Array.from({ length: 6 }, (_, i) => ({
  name: `Side Project ${i + 1}`,
  date: 'January 2025',
  category: 'App Design',
  images: gallery(projects[i % projects.length].image, [4, 2, 6, 3, 5, 1][i]),
}));
