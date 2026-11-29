import firstHandTesting from '../../assets/cases/smart-purchasing/old/first-hand-testing-clean.webp';
// The two back-office strips, split one screen per file (prototypes/steps/).
import protoShopHome from '../../assets/cases/smart-purchasing/prototypes/shop-home-clean.webp';
import protoShopProducts from '../../assets/cases/smart-purchasing/prototypes/shop-products-clean.webp';
import protoShopOrder from '../../assets/cases/smart-purchasing/prototypes/shop-order-clean.webp';
import overviewBefore from '../../assets/cases/smart-purchasing/compare/overview-before-clean2.webp';
import overviewAfter from '../../assets/cases/smart-purchasing/final/dashboard-main-clean.webp';
import suggestionsBefore from '../../assets/cases/smart-purchasing/compare/purchase-suggestions-before-clean2.webp';
import suggestionsAfter from '../../assets/cases/smart-purchasing/compare/purchase-suggestions-after-3x.webp';
import finalScreens from '../../assets/cases/smart-purchasing/final/screens-v4.png';
// Portrait crop of the Final Design image, used as the header until this case gets its own video.
import heroPortrait from '../../assets/cases/smart-purchasing/final/hero-portrait.png';
// Detail crops, all about the AI: its suggestion in the store app, how it got the number (from Figma),
// and how it compares with the real order.
import cropProductAi from '../../assets/cases/smart-purchasing/final/crop-product-ai.png';
import cropAiFormula from '../../assets/cases/smart-purchasing/final/crop-ai-formula.png';
import cropDifferencesAi from '../../assets/cases/smart-purchasing/final/crop-differences-tags.png';
// The main dashboard without its bottom row, for the device mockups (header).
// Experimentation: each image puts the versions of one page side by side (made from the screens in experimentation/).
import boardAdmin from '../../assets/cases/smart-purchasing/experimentation/board-admin.webp';
import boardHome from '../../assets/cases/smart-purchasing/experimentation/board-home.webp';
import boardProducts from '../../assets/cases/smart-purchasing/experimentation/board-products.webp';
import boardOrderHistory from '../../assets/cases/smart-purchasing/experimentation/board-order-history.webp';
import type { CaseStudy } from '../case-types';

/*
 * Smart Purchasing (first listed as "Smart Online Ordering"): a client project.
 * AI recommends how much each downstream customer should order. * every [bracketed] line is still to be written.
 */
export const smartPurchasing: CaseStudy = {
  slug: 'smart-purchasing',
  name: 'Smart Purchasing',
  year: 2026,
  tag: 'AI Purchasing',
  title: 'Turning AI order suggestions into clear decisions for a milk supplier and its customers',
  // The back-office overview in a desktop frame, beside the title and meta squares.
  // Final Design composite for now, until this case gets its own header video.
  headerTablet: {
    image: heroPortrait,
    alt: 'The final SmartHub designs: the back-office overview on a tablet and the purchasing app on a phone.',
    device: 'none',
  },
  meta: [
    { label: 'GOAL', value: 'Guide users to order without waste, using AI' },
    { label: 'USERS', value: 'A milk supplier and its cafés & drink shops' },
    { label: 'ROLE', value: 'Product Designer, all pages' },
    { label: 'TEAM', value: 'Me + 1 engineer' },
    { label: 'TIMELINE', value: 'Nov 1 – 13, 2026' },
    { label: 'TOOLS', value: 'Claude, Claude Design, Figma MCP, Claude Code' },
  ],
  summary:
    'AI could already suggest how much each café or drink shop should order, but **the system had too much ' +
    'information and no clear next step**. With one engineer, I redesigned every page for the supplier and its ' +
    'customers, so **each AI suggestion leads to a clear decision**.',
  sections: [
    {
      id: 'context',
      label: 'Context',
      title: 'The AI gave numbers, but not what to do next',
      overview:
        'The AI looks at what each shop has used and usually orders, to help reduce waste. But nobody had ' +
        'designed how people would read its suggestions. Talking with our engineer, who also acted as PM, made ' +
        'the goal clear: guide people to their next action instead of showing everything at once.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: firstHandTesting,
              imageAlt:
                'Two old pages with problem spots outlined. Purchase suggestions: a long formula sentence and seven ' +
                'number columns with the same weight. Demand forecast: summary cards with terms like WAPE and BIAS, and ' +
                'a wide table of numbers with no clear next step.',
              methods: ['Self-testing'],
              title: 'First-Hand Testing',
              summary:
                'I used every page without a guide, and had to ask the team to explain it. Purchase suggestions had ' +
                'a long formula and seven columns that looked equally important. The demand forecast opened with AI ' +
                'terms like WAPE and BIAS.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      title: 'Each AI suggestion leads to a clear decision',
      overview:
        'Shops see the AI’s amount next to what’s already on the way. The supplier can see how the AI got ' +
        'its number, and confirm any difference between its suggestion and the real order with one tap. ' +
        'These three decisions shaped the design.',
      modules: [
        {
          type: 'collage',
          // Screens made with: npm run cover -- scripts/covers/smart-purchasing-final.json
          hero: finalScreens,
          heroAlt: 'The back-office overview on a tablet beside the shop app’s home on a phone, with its AI restock week calendar, on dark brown.',
          pieces: [
            {
              image: cropProductAi,
              alt: 'A product in the store app: Jasmine green tea with a quantity stepper, 4 cases already on the way, and an AI suggestion of 2 cases with an info button.',
            },
            {
              image: cropAiFormula,
              alt: 'Why the AI suggests 654 cases of oat milk: rule 588 vs AI 654 (+11%), then daily use 48.6 × 10 days + 94 ordered + 74 safety stock = 654.',
            },
            {
              image: cropDifferencesAi,
              alt: 'Differences: for each product, the AI suggestion next to the real order, tagged ordered too much (+6), too little (−9), no AI suggestion, or suggested but not ordered.',
            },
          ],
        },
      ],
    },
    {
      id: 'todays-work',
      label: 'Today’s Work',
      kicker: 'Key decision 1',
      title: 'Make today’s work stand out',
      overview:
        'The first overview was full of charts and numbers, but none of them said what needed doing. I put ' +
        'orders to confirm and AI suggestions in one dark panel, so today’s work stands out.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Overview',
              before: overviewBefore,
              after: overviewAfter,
              beforeText: 'Charts and numbers, but no clear next step.',
              afterText: 'Urgent orders come first, then AI suggestions with the days left before each product runs out.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Four versions of the overview',
              image: boardAdmin,
              description:
                'I experimented with four versions, moving from green and gray to warm coffee browns. **The last version puts today’s work in one dark panel**, so it stands out.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai-numbers',
      label: 'AI Numbers',
      kicker: 'Key decision 2',
      title: 'Show the amount first, and the AI’s reasoning one tap away',
      overview:
        'The first version had a long formula and seven columns that all looked equally important. Now each ' +
        'product has one amount to confirm. The trade-off is that the full calculation takes one extra tap. I ' +
        'also replaced AI terms like WAPE, BIAS and 涵蓋需求 with names that are easier to understand.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Purchase Suggestions',
              before: suggestionsBefore,
              after: suggestionsAfter,
              beforeText: 'A long formula and seven columns with the same weight.',
              afterText: 'One amount to confirm, with the rule-based and AI numbers beside it. The calculation is one tap away.',
            },
          ],
        },
      ],
    },
    {
      id: 'shop-orders',
      label: 'Shop Orders',
      kicker: 'Key decision 3',
      title: 'Help shops restock without ordering twice',
      overview:
        'Shops need to know what will run out before the next delivery, and what’s already on the way. So ' +
        'the AI’s suggestion sits beside the amount on the way, and shops can review both before ordering.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Shop App',
              steps: [
                { image: protoShopHome, caption: 'Home: see what will run out this week' },
                { image: protoShopProducts, caption: 'Products: check what’s on the way and the AI suggestion' },
                { image: protoShopOrder, caption: 'Order: see what has arrived and what’s still coming' },
              ],
              description:
                'Shops can see **what will run out**, **what’s already on the way** and **what has arrived**.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Home: what will run out?',
              image: boardHome,
              description:
                'AI suggested the first version on the left. **I decided to add a calendar, so I asked AI to add one.** Now shops can see what will run out and when deliveries come. When I still wasn’t satisfied, I made changes by hand. With only two weeks, those were just colors and small details.',
            },
            {
              title: 'Products: what’s already on the way?',
              image: boardProducts,
              description:
                'AI suggested the first version on the left, and I kept iterating from there. **The last version adds the amount on the way and the AI suggestion**, so shops don’t order the same product twice.',
            },
            {
              title: 'Orders: what has arrived?',
              image: boardOrderHistory,
              description:
                'Some orders arrive in batches. I compared one card per batch with one count per product, and **kept the count per product**, which opens to show its batches.',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'From AI recommendations to clear actions',
      overview:
        'Developed a working prototype in two weeks, translating AI-powered recommendations into actionable ' +
        'workflows for both suppliers and shops. The prototype enables faster design iteration and further ' +
        'validation of the proposed experience. Internal testing showed that the new design was ' +
        'clearer and made the next steps easier to understand.',
      modules: [
        {
          type: 'findings',
          heading: 'Why it matters:',
          feedback: true,
          findings: [
            {
              insight: 'For the supplier',
              evidence:
                'Today’s work stands out, and the reasoning behind each suggested amount is easy to check.',
            },
            {
              insight: 'For cafés & drink shops',
              evidence: 'They can see what will run out and what’s on the way before they order.',
            },
            {
              insight: 'For less waste',
              evidence:
                'The goal is for clear AI suggestions to help shops order what they need, so less product ' +
                'goes to waste.',
            },
          ],
        },
      ],
    },
  ],
  wrapUpKicker: 'Reflections',
  wrapUpTitle: 'AI still needs my design judgment',
  wrapUp:
    'This project taught me how to collaborate more effectively with AI by providing clear context and ' +
    'design direction. While AI helped me explore ideas and iterate faster, I learned that it doesn’t always ' +
    'produce the best solutions. Knowing when to step away and explore ideas manually, then refining ' +
    'AI-generated designs with my own design judgment, is essential to creating a better user experience.',
};
