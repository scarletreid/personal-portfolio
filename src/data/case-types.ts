import type { ImageMetadata } from 'astro';

/*
 * A case study is an intro, any number of sections, and a wrap-up.
 * Each section is an overview line plus a list of modules, so a case only
 * includes the sections and modules it actually needs, in any order.
 * Images are optional wherever a placeholder makes sense.
 */

export type ResearchMethod = 'Competitor' | 'Reviews' | 'Self-testing' | 'Interviews' | 'AI research';

export interface ResearchItem {
  /** Leave out until the image is ready; a gray placeholder shows instead. */
  image?: ImageMetadata;
  /** For research with nothing to show (e.g. a conversation): no image and no placeholder. */
  textOnly?: boolean;
  imageAlt: string;
  methods: ResearchMethod[];
  title: string;
  summary: string;
}

export interface Finding {
  insight: string;
  /** Optional for feedback cards, where the title can say it all. */
  evidence?: string;
  /** Leave out while it isn't known yet; the DESIGN DECISION block is then hidden. */
  soWhat?: string;
}

export interface Slide {
  title: string;
  /** Don't show the title on the page; it still names the image for screen readers and the zoom button. */
  hideTitle?: boolean;
  description: string;
  image?: ImageMetadata;
}

export interface MediaTab {
  label: string;
  description: string;
  image?: ImageMetadata;
  /** A flow as separate screens with arrows between them; shown instead of `image`. */
  steps?: FlowStep[];
  /** Screens per row on wide panels (tablet screens default to 2). */
  columns?: 3;
  /**
   * Crop every screen to this shape from the top, e.g. '4 / 3' for web pages of different heights.
   * Screens are then laid out like landscape tablets; the zoomed view still shows the whole page.
   */
  aspect?: string;
}

export interface FlowStep {
  image: ImageMetadata;
  /** What the user does on this screen, shown under it. */
  caption: string;
  /** An alternative outcome to the step before (e.g. a failure screen): joined by "or" instead of an arrow. */
  or?: boolean;
}

export interface CompareTab {
  label: string;
  before?: ImageMetadata;
  after?: ImageMetadata;
  /** What was wrong in the old screen, and what changed in the new one. */
  beforeText?: string;
  afterText?: string;
}

/** A phone screen in the showcase: a screen recording (.mp4 / .webm), a GIF or an image. */
export interface ShowcaseItem {
  label: string;
  /** Path under /public, e.g. '/videos/fengkang/home.mp4'. A placeholder shows until set. */
  media?: string;
  /** Still image shown until the video loads, e.g. '/videos/fengkang/home.jpg'. */
  poster?: string;
}

/** A detail crop in a collage, shown under the collage's hero image. */
export interface CollagePiece {
  image: ImageMetadata;
  alt: string;
}

/** One image in a row of small square cards, with a caption under it. */
export interface CardItem {
  image: ImageMetadata;
  caption: string;
}

export interface Note {
  title: string;
  body: string;
}

export type CaseModule =
  /** Image cards with method tags, title and summary (two per row). */
  | { type: 'research'; items: ResearchItem[] }
  /** Insight / evidence / so-what cards. */
  /** `feedback`: cards read as someone's feedback (no WHAT I SAW label; DESIGN DECISION becomes WHAT I DID). */
  | { type: 'findings'; heading?: string; feedback?: boolean; findings: Finding[] }
  /** Stacked-prints carousel with shuffle and click-to-zoom. */
  | { type: 'carousel'; slides: Slide[] }
  /** Tabs, each with a description and one image. */
  | { type: 'media-tabs'; tabs: MediaTab[] }
  /** Tabs, each with a before/after slider, plus optional note cards. */
  | { type: 'compare-tabs'; tabs: CompareTab[]; notes?: Note[] }
  /** 1 wide, 2 half and 5 small images; placeholders fill any gaps. */
  | { type: 'gallery'; images: (ImageMetadata | undefined)[] }
  /** Up to 3 phone-shaped frames that play a screen recording or GIF each. */
  | { type: 'showcase'; items: ShowcaseItem[] }
  /** A hero image (e.g. phones in a fan) above a tidy grid of detail crops; no background. */
  /** A short intro (supports **bold**) above a row of small square image cards, e.g. mascot states. */
  | { type: 'cards'; heading?: string; description?: string; items: CardItem[] }
  | { type: 'collage'; hero: ImageMetadata; heroAlt: string; pieces: CollagePiece[] };

export interface CaseSection {
  id: string;
  /** Name in the section menu; also the heading when there's no `title`. */
  label: string;
  /** A headline that states the point of the section, with a small line above it (`kicker`, or the label). */
  title?: string;
  kicker?: string;
  overview: string;
  /** The section's content. With `process`, this is the first tab ("Final solution"). */
  modules: CaseModule[];
  /** Sketches, experiments and wireframes behind a decision, kept in a second tab. */
  process?: CaseModule[];
}

export interface CaseMeta {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  year: number;
  tag: string;
  title: string;
  /** Banner at the top of the Introduction. */
  headerImage?: ImageMetadata;
  /**
   * Screen recording shown in a phone frame beside the title, subtitle and meta squares
   * (replaces headerImage). src/poster are paths under /public; bg is the panel background (CSS).
   */
  headerVideo?: { src: string; poster?: string; bg?: string };
  /**
   * A screen shown in a landscape tablet frame beside the title, subtitle and meta squares
   * (replaces headerImage; for tablet cases without a recording). bg is the panel background (CSS).
   */
  headerTablet?: {
    image: ImageMetadata;
    alt: string;
    bg?: string;
    /** Frame around the screen: 'tablet' (default, landscape), 'phone', or 'desktop' for a web page. */
    /** 'none': a finished composite image (e.g. the Final Design shot) that fills the panel without a frame. */
    device?: 'tablet' | 'phone' | 'desktop' | 'none';
    /**
     * Looping hero video in the same frame, e.g. '/videos/pos-tablet/hero.mp4' (path under /public).
     * `image` is shown as its poster until it loads. Export it at the screen's aspect ratio.
     */
    video?: string;
  };
  meta: CaseMeta[];
  summary: string;
  sections: CaseSection[];
  /** Heading for the closing text, instead of "Wrap Up", with an optional small line above it. */
  wrapUpKicker?: string;
  wrapUpTitle?: string;
  wrapUp: string;
}
