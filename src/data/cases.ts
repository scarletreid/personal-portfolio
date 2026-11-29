import researchImage from '../assets/cases/research.png';
import introHeader from '../assets/cases/intro-header.jpg';
import type { CaseMeta, CaseSection, CaseStudy, Finding, ResearchItem } from './case-types';
import { favorites, projects } from './projects';
import { fengkang } from './cases/fengkang';
import { posTablet } from './cases/pos-tablet';
import { smartPurchasing } from './cases/smart-purchasing';
import { goodsReceiving } from './cases/goods-receiving';
import { onlineOrder } from './cases/online-order';
import { companyWebsite } from './cases/company-website';
import { golfSelfCheckout } from './cases/golf-self-checkout';

// ---- Template content (placeholder copy until each case is written) ----

const finding: Finding = {
  insight: 'Users abandon checkout at the address step.',
  evidence: 'Where this came from: reviews, competitor, audit or AI session.',
  soWhat: 'The design implication of this finding.',
};

const researchItem = (n: number): ResearchItem => ({
  image: researchImage,
  imageAlt: 'Team sketching wireframes with sticky notes around a laptop',
  methods: ['Competitor', 'Reviews'],
  title: `Market Research Number ${n}`,
  summary: 'Research conclusion, whats the main point gotten. and what should we do in this cases.',
});

const description = 'Description to write what am I aiming the experimentation layout for.';
const noteBody = 'Where this came from: reviews, competitor, audit or AI session.';

const templateSections: CaseSection[] = [
  {
    id: 'research',
    label: 'Research',
    overview: 'Research Overview, whats the goal and how to do it.',
    modules: [
      { type: 'research', items: [researchItem(1), researchItem(2)] },
      { type: 'findings', findings: [finding, finding, finding] },
    ],
  },
  {
    id: 'experimentation',
    label: 'Experimentation',
    overview: 'Experimentation Overview, whats the goal of the experimentation.',
    modules: [
      {
        type: 'carousel',
        // Temporary images: swap in the real experiment screenshots when ready.
        slides: [
          { title: 'Homepage', description, image: introHeader },
          { title: 'Checkout', description, image: researchImage },
          { title: 'Voucher', description, image: introHeader },
        ],
      },
    ],
  },
  {
    id: 'prototyping',
    label: 'Prototyping',
    overview: 'Prototyping Overview, whats the goal of the experimentation.',
    modules: [
      {
        type: 'media-tabs',
        tabs: [
          { label: 'Purchasing', description },
          { label: 'Redeem Voucher', description },
        ],
      },
    ],
  },
  {
    id: 'iteration',
    label: 'Iteration',
    overview: 'Iteration Overview, whats the goal of the experimentation.',
    modules: [
      {
        type: 'compare-tabs',
        tabs: [{ label: 'Main Page' }, { label: 'Voucher Page' }],
        notes: [
          { title: 'Feedback', body: noteBody },
          { title: 'What Changed', body: noteBody },
          { title: 'Why', body: noteBody },
        ],
      },
    ],
  },
  {
    id: 'final-design',
    label: 'Final Design',
    overview: 'Final Design Overview, whats the goal of the experimentation.',
    modules: [{ type: 'gallery', images: Array(8).fill(undefined) }],
  },
];

const templateMeta: CaseMeta[] = [
  { label: 'GOALS', value: 'Design Goals' },
  { label: 'CLIENT', value: 'Riverside Commons Co.' },
  { label: 'ROLE', value: 'Product Design (solo)' },
  { label: 'TEAM', value: 'Q2 2026' },
  { label: 'TOOLS', value: 'Figma, Framer' },
];

// ---- Cases ----

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * When a case ended, as a sortable number (YYYYMMDD), read from its English TIMELINE, e.g.
 * "Jun – Oct 2024", "Nov 1 – 13, 2026" or "Oct 2025 – Jan 2026". Falls back to the case year.
 * Months only by default; days are for projects shorter than a month.
 */
export const endedOn = (c: CaseStudy) => {
  const timeline = c.meta.find((m) => m.label === 'TIMELINE')?.value ?? '';
  const [start, end = start] = timeline.split(/\s+[–-]\s+/);
  const monthIn = (s: string) => MONTHS.findIndex((m) => s.toLowerCase().includes(m));
  const year = Number(end.match(/\d{4}/)?.[0] ?? start.match(/\d{4}/)?.[0] ?? c.year);
  const month = monthIn(end) >= 0 ? monthIn(end) : Math.max(0, monthIn(start));
  const day = Number(end.replace(/\d{4}/, '').match(/\b\d{1,2}\b/)?.[0] ?? 28);
  return year * 10000 + (month + 1) * 100 + day;
};

/**
 * Cases written out in full, each in its own file under src/data/cases/.
 * Sorted newest first, so Previous / Next follows the same order as All Projects.
 */
// golfSelfCheckout is left out while the project is hidden (see `hidden` in projects.ts); add it back with it.
export const written: CaseStudy[] = [fengkang, posTablet, smartPurchasing, goodsReceiving, onlineOrder, companyWebsite].sort(
  (a, b) => endedOn(b) - endedOn(a),
);
void golfSelfCheckout;

/**
 * Every project and favorite gets a case page. Written cases replace the template;
 * the rest share it for now.
 */
export const cases: CaseStudy[] = [
  ...projects.map(({ slug, name, year, tag, title }) => ({ slug, name, year, tag, title })),
  ...favorites.map(({ slug, name, category }) => ({ slug, name, year: 2026, tag: category, title: name })),
].map((c) => ({
  ...c,
  headerImage: introHeader,
  meta: templateMeta,
  summary:
    'Etiam eu nisl metus. In tortor libero, pulvinar vitae vulputate at, hendrerit non justo. Morbi mattis tempor ornare. Fusce feugiat porttitor molestie. Cras eleifend purus in mi pulvinar, vitae scelerisque elit tristique.',
  sections: templateSections,
  wrapUp: 'Write about what my personal think, what i could do better, what i wish I could do.',
})).map((c) => written.find((w) => w.slug === c.slug) ?? c);

// ---- Language versions (Chinese text per case is in src/data/zh/cases/) ----
import { localize, type Lang } from '../i18n';
import { zhCases } from './zh/cases';

const inLang = (lang: Lang) => (c: CaseStudy) => (lang === 'zh' ? localize(c, zhCases[c.slug], c.slug) : c);
export const casesFor = (lang: Lang) => cases.map(inLang(lang));
export const writtenFor = (lang: Lang) => written.map(inLang(lang));
