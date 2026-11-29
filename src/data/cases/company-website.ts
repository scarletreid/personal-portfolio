// Hand sketches (scanned, turned upright, scanner marks removed): five of the 43 pages, in the order a visitor meets them.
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
// Figma design iterations: an early homepage, hero versions, 享訂 product page, POS page and pricing.
import iterProduct from '../../assets/cases/company-website/iterations/product-page.webp';
import sharedComponents from '../../assets/cases/company-website/final/shared-components-stacked.webp';
import type { CaseStudy } from '../case-types';

/*
 * Company Official Website (國興資訊, www.ksi.com.tw): a redesign of the company's own site, designed and built solo.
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
    'My company sells its systems to businesses in three very different fields: government accounting, ' +
    'distribution (流通) and smart agriculture. The website had to explain its products, keep the fields ' +
    'easy to tell apart, and still leave an impression. Smart agriculture has its own website, so this one ' +
    'only introduces it briefly. I designed the site in Figma and built it myself with Astro and Tailwind.',
  sections: [
    {
      id: 'context',
      label: 'Context',
      title: 'We were still moving forward, but our website looked like we’d stopped',
      overview:
        'The old site had no news or updates, but the only complaint was “it’s old”. When I reviewed it ' +
        'page by page, I found bigger problems. Products and divisions opened separate sites, the pages ' +
        'were all text, and they said little about what each product does. The site was also slow, scoring 39 ' +
        'on mobile and 48 on desktop in Google PageSpeed.',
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
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      title: 'A site that leads with 40 years of experience',
      overview:
        'The black, flowing homepage sends visitors straight to the three fields. Product pages ' +
        'follow the same structure, and each page is designed for the phone as carefully as for the ' +
        'computer. These two decisions shaped the design.',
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
    {
      id: 'first-look',
      label: 'First Look',
      kicker: 'Key decision 1',
      title: 'Stand out through layout, visuals and animation, not a new brand color',
      overview:
        'Most company websites use a white page with blue, so a basic layout in those colors leaves no ' +
        'impression. Our logo is blue, so blue had to stay. That meant the layout and visuals had to make ' +
        'the site memorable. I also added animation to make it more interactive.',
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
          ],
        },
      ],
    },
    {
      id: 'one-structure',
      label: 'One Structure',
      kicker: 'Key decision 2',
      title: 'Give product pages the same structure and components',
      overview:
        'On the old site, the navbar changed between products, and the only way back was the back button ' +
        'or the logo. I used one navbar across the site, and the same structure and components on the product ' +
        'pages. Visitors always know where they are, and the pages are easier to maintain and update.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'The same four parts on both pages',
              image: sharedComponents,
              description:
                '① Navbar, ② product, ③ headline and text, ④ buttons. **The components stay the same, and only the content changes**, so the pages are easier to maintain and update.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Online Order System',
              hideTitle: true,
              image: iterProduct,
              description:
                'I experimented with one product first, to find **a similar structure that every product could use**. Here, I tried three ways to show a restaurant’s problems before the solution.',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'A website that’s easier to update',
      overview:
        'Built a component-based website using Astro and Tailwind CSS, creating a reusable design system that ' +
        'makes future updates, page creation, and handoffs easier while maintaining design consistency.',
      modules: [
        {
          type: 'findings',
          heading: 'Why it matters:',
          feedback: true,
          findings: [
            {
              insight: 'For visitors',
              evidence: 'They can go straight to their field, and find every product explained in the same order.',
            },
            {
              insight: 'For the company',
              evidence:
                'The site leads with our 40 years of experience, instead of making us look like we’ve ' +
                'stopped moving.',
            },
            {
              insight: 'For future updates',
              evidence:
                'The site is live and still being updated more than a year later. I keep adding pages, like the ' +
                'news page, and improving the wording for SEO. AI now makes that work much faster.',
            },
          ],
        },
      ],
    },
  ],
  wrapUpKicker: 'Reflections',
  wrapUpTitle: 'Think beyond individual screens',
  wrapUp:
    'This project challenged me to explore front-end development more deeply, especially CSS and responsive ' +
    'design. I enjoyed figuring out how to adapt complex website structures into mobile layouts while ' +
    'preserving their visual hierarchy and usability. It taught me to think beyond individual screen designs ' +
    'and consider how an experience translates across different devices.',
};
