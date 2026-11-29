// Hand sketches (scanned, turned upright, scanner marks removed): five of the 43 pages, in the order a visitor meets them.
import homepageSketch from '../../assets/cases/company-website/experiments/homepage.webp';
import departmentSketch from '../../assets/cases/company-website/experiments/department.webp';
import productPageSketch from '../../assets/cases/company-website/experiments/product-page.webp';
import ourClientsSketch from '../../assets/cases/company-website/experiments/our-clients.webp';
import subsidySketch from '../../assets/cases/company-website/experiments/subsidy.webp';
// Final design screens from Figma (Official Web (Team)): the homepage on desktop and phone, a product page and the subsidy page.
import finalHome from '../../assets/cases/company-website/final/home-v1.png';
// Portrait crop of the Final Design image, used as the header until this case gets its own video.
import heroPortrait from '../../assets/cases/company-website/final/hero-portrait.png';
import productIfa from '../../assets/cases/company-website/final/product-ifa.webp';
import subsidyPage from '../../assets/cases/company-website/final/subsidy.webp';
// Old site: three long pages (home, 團購, 享訂) for research; Before & After pairs cropped to the same shape.
import oldPages from '../../assets/cases/company-website/before/old-pages-v1.webp';
import oldHome from '../../assets/cases/company-website/before/old-home-v4.webp';
import newHome from '../../assets/cases/company-website/before/new-home.webp';
import oldProduct from '../../assets/cases/company-website/before/old-product.webp';
import newProduct from '../../assets/cases/company-website/before/new-product.webp';
// Figma design iterations: an early homepage, hero versions, 享訂 product page, POS page and pricing.
import iterEarlyHome from '../../assets/cases/company-website/iterations/early-homepage.webp';
import iterHero from '../../assets/cases/company-website/iterations/homepage-hero.webp';
import iterProduct from '../../assets/cases/company-website/iterations/product-page.webp';
import iterPos from '../../assets/cases/company-website/iterations/pos-page.webp';
import iterPricing from '../../assets/cases/company-website/iterations/pricing.webp';
import type { CaseStudy } from '../case-types';

/*
 * Company Official Website (國興資訊, www.ksi.com.tw): a redesign of the company's own site, designed and built solo.
 * Filled in one section at a time; every [bracketed] line is still to be written.
 * Figma: https://www.figma.com/design/tAyb31koqwxUOY76214RLL (read only when asked; the Figma plan has a call limit).
 */
export const companyWebsite: CaseStudy = {
  slug: 'company-website',
  name: 'Company Official Website',
  year: 2024,
  tag: 'Web Design',
  title: 'One website that explains three very different businesses, and leaves an impression',
  // The homepage in a desktop frame, beside the title and meta squares.
  // Final Design composite for now, until this case gets its own header video.
  headerTablet: {
    image: heroPortrait,
    alt: 'The final homepage on a phone, with the desktop version behind it: “40 years of experiences” on a black, flowing background.',
    device: 'none',
  },
  meta: [
    { label: 'GOAL', value: 'Explain the company and its products clearly, and leave an impression' },
    { label: 'USERS', value: 'Business customers (B2B) looking for our systems' },
    { label: 'ROLE', value: 'Product Designer and front-end developer' },
    { label: 'TEAM', value: 'Solo project' },
    { label: 'TIMELINE', value: 'Jun – Oct 2024' },
    { label: 'TOOLS', value: 'Figma, VS Code, Astro, Tailwind' },
  ],
  summary:
    'A redesign of my company’s official website, with more complete content. We sell our systems to businesses ' +
    '(B2B), and the company works in three quite different fields: government accounting, distribution (流通) and ' +
    'smart agriculture. Smart agriculture has its own website, so the official site gives it a short introduction ' +
    'and focuses on the rest. The site had to be visual and detailed enough to explain every product, keep the ' +
    'three fields easy to tell apart, and still leave an impression. I designed it in Figma and built it myself ' +
    'with Astro and Tailwind; it’s live, and I keep adding pages, like the news page, now with AI helping to speed ' +
    'up the coding.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'The old site was built in plain HTML and CSS. Nobody had complaints beyond “it’s old”, so I reviewed it page ' +
        'by page myself, and looked at how other tech companies present their products.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: oldPages,
              imageAlt:
                'Three long pages of the old site: the home page with a blue tech banner and product photo cards, the ' +
                '團購 group-buying page, and the 享訂 online ordering page.',
              methods: ['Self-testing'],
              title: 'Reviewing the Old Site',
              summary:
                'Each product or division, like POS, government or agriculture, opened a separate site with a ' +
                'different navbar, so the only way back was the back button or the logo. Pages were all text, with no ' +
                'product pictures, little about what each product does, and a heavy load time.',
            },
            {
              imageAlt: 'Websites of other tech companies, for reference.',
              methods: ['Competitor'],
              // No screenshots of the reference sites, so this card is text only.
              textOnly: true,
              title: 'Other Company Websites',
              summary:
                'Most company websites use a white page with blue, so a basic layout in those colors blends in and ' +
                'leaves no impression. Our logo is blue, so blue had to stay, which meant the impression had to come ' +
                'from the layout and visuals instead.',
            },
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'Every product jumped to a different site.',
              evidence:
                'POS, government and agriculture each opened their own site with a different navbar; the page ' +
                'structure changed, and only the back button or the logo led back.',
              soWhat: 'One site with one navbar, and every product page on the same structure.',
            },
            {
              insight: 'All text, nothing to see.',
              evidence: 'No product pictures and few of our own photos, so nothing convinced a visitor at a glance.',
              soWhat: 'Lead each page with product and company visuals, and keep the text short.',
            },
            {
              insight: 'Functions weren’t explained.',
              evidence: 'Product pages said little about what each system actually does.',
              soWhat: 'Give every product a clear section on its main functions.',
            },
            {
              insight: 'It looked like any other company site.',
              evidence: 'A basic structure in white and blue, seen everywhere, that left no impression.',
              soWhat: 'Keep the logo’s blue, but make the layout and visuals memorable.',
            },
            {
              insight: 'Slow to load, hard to update.',
              evidence:
                'Google PageSpeed scored the old site 39 on mobile and 48 on desktop; on a phone, the main content ' +
                'took 14.3 s to appear, and the layout kept shifting as it loaded. Plain HTML and CSS also made every ' +
                'change manual.',
              soWhat:
                'Rebuild with Astro for fast loading and reusable components, and Tailwind for a consistent layout.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview:
        'I sketched the site section by section on paper, trying several layouts for each, then designed it in Figma ' +
        'and tried versions of the key sections there before building it.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Homepage',
              image: homepageSketch,
              description:
                'Ideas for showing our products on the home page. **Tabs switch between situations, like golf or dining, ' +
                'and only the background changes**, so one section shows how the same systems fit many kinds of business.',
            },
            {
              title: 'Department Introduction',
              image: departmentSketch,
              description:
                'Layouts for introducing each department, here restaurants. **Every department shares one structure, ' +
                'with its products as cards**, so the fields look related but are easy to tell apart.',
            },
            {
              title: 'Product Page',
              image: productPageSketch,
              description:
                'One structure for every product, here 團購 (group buying): **a brief overview, the problems it solves, ' +
                'what you get, then the price**. Every product page follows the same order, so visitors never get lost.',
            },
            {
              title: 'Our Clients',
              image: ourClientsSketch,
              description:
                'Eight ways to show the companies we work with: a scrolling row, a grid, circles and more. **For a B2B ' +
                'company, the clients are the proof**, so they needed a section that’s easy to scan.',
            },
            {
              title: 'Government Subsidy',
              image: subsidySketch,
              description:
                'Versions of the subsidy banner. **The key numbers, 50% and up to 100,000, come first and largest**, with ' +
                'a clear button to the details.',
            },
          ],
        },
        {
          type: 'carousel',
          // Figma versions, each board left to right (top to bottom for the hero).
          slides: [
            {
              title: 'Early Homepage',
              image: iterEarlyHome,
              description:
                'An early direction with purple gradients and line art, then **a row of client logos as proof**, and ' +
                'product cards with each product’s screen. The later versions kept the logos and cards, and moved ' +
                'the products into the first screen.',
            },
            {
              title: 'Homepage Hero',
              image: iterHero,
              description:
                'Three versions of the first screen, with flowing tubes or a dotted wave behind “40 years of ' +
                'experiences”. **The three fields stay on the right as large buttons in every version**, so visitors ' +
                'can go straight to theirs.',
            },
            {
              title: 'Product Page: 享訂',
              image: iterProduct,
              description:
                'Three ways to show the problems a restaurant faces before the solution: tags in a row, tags in a ' +
                'speech box, or a red list like a draining battery. **Problems first, then “let us help you solve ' +
                'them” (讓我們幫你解決)**.',
            },
            {
              title: 'Product Page: POS',
              image: iterPos,
              description:
                'The POS page follows the same structure: **the device and two buttons up top**, then each key ' +
                'function with a screenshot beside a short explanation.',
            },
            {
              title: 'Pricing',
              image: iterPricing,
              description:
                'Four layouts for the plans: cards, stacked rows, or one full table. **The price changes with the ' +
                'number of orders each month**, so every version lets visitors pick their range first, and the ' +
                'one-time setup fee sits on its own.',
            },
          ],
        },
      ],
    },
    // Hidden until it is written. Uncomment it here and in src/data/zh/cases/company-website.ts together (they match by position).
    // {
    //   id: 'prototyping',
    //   label: 'Prototyping',
    //   overview: '[Prototyping: the key pages.]',
    //   modules: [],
    // },
    {
      id: 'before-after',
      label: 'Before & After',
      overview: 'The old site next to the redesign. Drag the slider to compare.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Homepage',
              before: oldHome,
              after: newHome,
              beforeText:
                'A blue tech banner with a general slogan, 科技引領未來, and four tags, like many other company sites. ' +
                'The products came after, as stock photos with one line each.',
              afterText:
                'A black, flowing homepage that leads with 40 years of experience and the numbers behind it, with ' +
                'buttons straight to the three fields.',
            },
            {
              label: 'Product Page',
              before: oldProduct,
              after: newProduct,
              beforeText:
                'Each product opened with a full-screen stock photo and a title, here the e-invoice center ' +
                '(電子加值中心), with nothing showing what the system looks like or does.',
              afterText:
                'Every product page now opens with a short headline and the system itself on a laptop, with its key ' +
                'functions called out around it.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview:
        'The finished site leads with a black, flowing homepage that says “40 years of experiences” and sends ' +
        'visitors straight to the three fields. Every product page follows the same structure, and each page is ' +
        'designed for the phone as carefully as for the computer.',
      modules: [
        {
          type: 'collage',
          // Screens made with: npm run cover -- scripts/covers/company-website-final.json
          hero: finalHome,
          heroAlt:
            'The homepage on a desktop browser and a phone, on deep blue: “40 years of experiences”, 99+ clients, and ' +
            'buttons for the three product fields.',
          pieces: [
            {
              image: productIfa,
              alt: 'The IFA smart accounting product page: a short headline, then the system on a laptop with its key functions called out.',
            },
            {
              image: subsidyPage,
              alt: 'The government subsidy page: 50% subsidy, up to NT$100,000, with the application dates and a clear apply button.',
            },
          ],
        },
      ],
    },
  ],
  wrapUp:
    'The website is the front of our company image. The old one made us look like a company that had stopped ' +
    'moving, with no news and no updates, when we are still running, improving and following the trends. I wanted ' +
    'the new site to show a professional company with more than 40 years of experience. The hardest part came ' +
    'first: understanding the old site, then working out how to simplify it, and giving every product the same ' +
    'structure so it’s easy to maintain. Throughout, I had to balance visuals and content, and keep the site just ' +
    'as impressive on a phone as on a computer. Building it myself meant learning Astro and Tailwind; I knew basic ' +
    'CSS, but a new framework was a steep learning curve at first, and once I got through it, it sped my work up a ' +
    'lot. I also challenged myself with animation, working out the effects I wanted with ChatGPT, then writing the ' +
    'code in myself. Since launch, most feedback has been about updating prices and content, which the new ' +
    'component structure now makes quick to do. More than a year after launch, the site is still being updated, ' +
    'mostly the wording for SEO, and with AI, that website work has become much faster. Given more time, I would ' +
    'add an animation to each system’s introduction, to show how easy each product is to use, and keep improving ' +
    'the interaction and animation across the site.',
};
