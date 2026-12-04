/*
 * Two languages: English at the plain paths (/projects) and Traditional Chinese under /zh (/zh/projects).
 * Interface text lives here; page content (cases, projects, About) has a Chinese layer per file that is
 * laid over the English one with `localize`.
 */

export type Lang = 'en' | 'zh';
export const langs: Lang[] = ['en', 'zh'];

/** Route params for pages under src/pages/[...lang]: English has no prefix. */
export const langParams = langs.map((lang) => ({ lang: lang === 'en' ? undefined : lang }));

export const langOf = (url: URL): Lang => (/^\/zh(\/|$)/.test(url.pathname) ? 'zh' : 'en');

/** A site path in the given language, e.g. href('zh', '/projects') → '/zh/projects'. */
export const href = (lang: Lang, path: string) => (lang === 'en' ? path : path === '/' ? '/zh' : `/zh${path}`);

/** The current page in the other language (keeps the hash and query). */
export const switchHref = (url: URL, to: Lang) => {
  const bare = url.pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  return href(to, bare);
};

const en = {
  htmlLang: 'en',
  siteTitle: 'Medelin Oslo — Portfolio',
  menu: 'Menu',
  closeMenu: 'Close menu',
  allProjects: 'All Projects',
  favoriteProjects: 'Favorite Projects',
  aboutMe: 'ABOUT ME',
  contact: 'CONTACT',
  updatedOn: 'updated on',
  basedIn: 'Based in Taiwan',
  works: 'Works',
  details: 'Details',
  lightMode: 'Switch to light mode',
  darkMode: 'Switch to dark mode',
  story: { role: 'My role', problem: 'The problem', did: 'What I did', result: 'Result' },
  others: 'Others',
  filters: { 'App Design': 'App Design', 'Web Design': 'Web Design' } as Record<string, string>,
  // Contact form
  contactTitle: 'Contact',
  close: 'Close',
  name: 'Name',
  email: 'Email',
  message: 'Message',
  send: 'Send',
  formNotConnected: "Sorry, this form isn't connected yet. Please try again later.",
  sending: 'Sending…',
  sent: 'Thanks! Your message has been sent.',
  sendFailed: 'Something went wrong. Please try again.',
  // Case pages
  introduction: 'Introduction',
  caseSections: 'Case sections',
  wrapUp: 'Wrap Up',
  finalSolution: 'Final solution',
  sketchesExperiments: 'Sketches & experiments',
  previousCase: 'Previous Case',
  nextCase: 'Next Case',
  moreCases: 'More cases',
  keyFindings: 'Key Findings:',
  whatISaw: 'WHAT I SAW',
  designDecision: 'DESIGN DECISION',
  whatIDid: 'WHAT I DID',
  before: 'Before',
  after: 'After',
  beforeCaps: 'BEFORE',
  afterCaps: 'AFTER',
  compare: (label: string) => `Compare ${label} before and after`,
  zoomIn: (title: string) => `Zoom in on ${title}`,
  zoomedImage: 'Zoomed image',
  previousSlide: 'Previous slide',
  nextSlide: 'Next slide',
  comingSoon: (title: string) => `${title} (image coming soon)`,
  then: 'then',
  or: 'or',
  header: (name: string) => `${name} header`,
  methods: {
    Competitor: 'Competitor',
    Reviews: 'Reviews',
    'Self-testing': 'Self-testing',
    Interviews: 'Interviews',
    'AI research': 'AI research',
  } as Record<string, string>,
};

export type UI = typeof en;

const zh: UI = {
  htmlLang: 'zh-Hant-TW',
  siteTitle: 'Medelin Oslo — 作品集',
  menu: '選單',
  closeMenu: '關閉選單',
  allProjects: '所有作品',
  favoriteProjects: '精選作品',
  aboutMe: '關於我',
  contact: '聯絡我',
  updatedOn: '更新於',
  basedIn: '現居台灣',
  works: '作品',
  details: '查看',
  lightMode: '切換到淺色模式',
  darkMode: '切換到深色模式',
  story: { role: '我的角色', problem: '遇到的問題', did: '我做了什麼', result: '成果' },
  others: '其他',
  filters: { 'App Design': 'App 設計', 'Web Design': '網頁設計' },
  contactTitle: '聯絡我',
  close: '關閉',
  name: '姓名',
  email: 'Email',
  message: '訊息',
  send: '送出',
  formNotConnected: '抱歉，表單目前尚未開放，請稍後再試。',
  sending: '傳送中…',
  sent: '感謝您的來信！訊息已成功送出。',
  sendFailed: '發生錯誤，請再試一次。',
  introduction: '簡介',
  caseSections: '案例目錄',
  wrapUp: '總結',
  finalSolution: '最終方案',
  sketchesExperiments: '草圖與設計探索',
  previousCase: '上一個案例',
  nextCase: '下一個案例',
  moreCases: '更多案例',
  keyFindings: '主要發現：',
  whatISaw: '我的觀察',
  designDecision: '設計決策',
  whatIDid: '我的做法',
  before: '改版前',
  after: '改版後',
  beforeCaps: '改版前',
  afterCaps: '改版後',
  compare: (label) => `比較「${label}」改版前後`,
  zoomIn: (title) => `放大「${title}」`,
  zoomedImage: '放大圖片',
  previousSlide: '上一張',
  nextSlide: '下一張',
  comingSoon: (title) => `${title}（圖片準備中）`,
  then: '接著',
  or: '或',
  header: (name) => `${name} 主視覺`,
  methods: {
    Competitor: '競品分析',
    Reviews: '使用者評價',
    'Self-testing': '實際操作測試',
    Interviews: '訪談',
    'AI research': 'AI 輔助研究',
  },
};

export const ui: Record<Lang, UI> = { en, zh };
export const t = (lang: Lang) => ui[lang];

type Deep<T> = T extends string ? string : T extends (infer U)[] ? (Deep<U> | undefined)[] : T extends object ? { [K in keyof T]?: Deep<T[K]> } : T;
/** A translation layer: same shape as the English data, with only its text. Skip array items with `{}`. */
export type Layer<T> = Deep<T>;

/**
 * Lay a translation over English data: strings in the layer replace the English ones; objects and arrays
 * are merged key by key and item by item. Anything the layer leaves out stays English.
 */
export function localize<T>(base: T, layer: Layer<T> | undefined, where = 'data'): T {
  if (layer === undefined || layer === null) return base;
  if (typeof layer === 'string') return layer as T;
  if (Array.isArray(base)) {
    const l = layer as unknown[];
    if (l.length > base.length) throw new Error(`Translation for ${where} has ${l.length} items, English has ${base.length}`);
    return base.map((b, i) => localize(b, l[i] as Layer<typeof b>, `${where}[${i}]`)) as T;
  }
  if (base && typeof base === 'object') {
    // Images and other imported assets are kept as they are.
    if ('src' in (base as object) && 'width' in (base as object)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(layer as Record<string, unknown>)) {
      if (!(k in out)) throw new Error(`Translation for ${where} has "${k}", which English doesn't`);
      out[k] = localize(out[k], v as Layer<unknown>, `${where}.${k}`);
    }
    return out as T;
  }
  return layer as T;
}
