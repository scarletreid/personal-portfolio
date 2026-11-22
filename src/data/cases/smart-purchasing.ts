import firstHandTesting from '../../assets/cases/smart-purchasing/old/first-hand-testing-clean.webp';
import protoOverview from '../../assets/cases/smart-purchasing/final/dashboard-main-clean.webp';
// The two back-office strips, split one screen per file (prototypes/steps/).
import protoSuggestionsList from '../../assets/cases/smart-purchasing/prototypes/steps/purchase-suggestions-1-clean.webp';
import protoSuggestionsDetail from '../../assets/cases/smart-purchasing/prototypes/steps/purchase-suggestions-2-clean.webp';
import protoRemindersList from '../../assets/cases/smart-purchasing/prototypes/steps/order-reminders-crop-1-clean.webp';
import protoRemindersStock from '../../assets/cases/smart-purchasing/prototypes/steps/order-reminders-crop-2-clean.webp';
import protoDifferences from '../../assets/cases/smart-purchasing/prototypes/differences-clean.webp';
import protoShopHome from '../../assets/cases/smart-purchasing/prototypes/shop-home-clean.webp';
import protoShopProducts from '../../assets/cases/smart-purchasing/prototypes/shop-products-clean.webp';
import protoShopOrder from '../../assets/cases/smart-purchasing/prototypes/shop-order-clean.webp';
import overviewBefore from '../../assets/cases/smart-purchasing/compare/overview-before-clean2.webp';
import overviewAfter from '../../assets/cases/smart-purchasing/final/dashboard-main-clean.webp';
import suggestionsBefore from '../../assets/cases/smart-purchasing/compare/purchase-suggestions-before-clean2.webp';
import suggestionsAfter from '../../assets/cases/smart-purchasing/compare/purchase-suggestions-after-clean.webp';
import differencesBefore from '../../assets/cases/smart-purchasing/compare/differences-before-clean2.webp';
import differencesAfter from '../../assets/cases/smart-purchasing/compare/differences-after-clean.webp';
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
 * AI recommends how much each downstream customer should order. Filled in one section at a time;
 * every [bracketed] line is still to be written.
 */
export const smartPurchasing: CaseStudy = {
  slug: 'smart-purchasing',
  name: 'Smart Purchasing',
  year: 2026,
  tag: 'AI Purchasing',
  title: 'Turning AI milk-order recommendations into clear decisions for cafés and drink shops',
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
    'A client project for a milk supplier whose downstream customers are cafés and drink shops. AI recommends how much each ' +
    'shop should order, based on how much it used and how much it usually orders, so less product goes to waste. Our ' +
    'company had started with a basic layout that ran the AI, but it was flooded with information and gave no direction ' +
    'on what to do next. Working with one engineer, I redesigned all the pages on both sides, the supplier’s and the ' +
    'shops’, to make them readable and to turn each recommendation into a clear decision and action. I explored with ' +
    'Claude and Claude Design, moved designs through the Figma MCP, and used Claude Code to change the layout directly ' +
    'in the system.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'The first version already ran the AI, but nobody had designed how people would read it. I used the system ' +
        'first-hand, without asking anyone to teach me, and found it so hard to follow that I had to go back to the team ' +
        'for explanations.',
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
                'I used every page without a guide. On purchase suggestions, a long formula explained each number and ' +
                'seven columns looked equally important, so I couldn’t tell which one to act on. The demand forecast ' +
                'opened with model terms like WAPE and BIAS, then a wide table of numbers. Both showed what the AI ' +
                'calculated, but never what to do next.',
            },
          ],
        },
        {
          type: 'research',
          items: [
            {
              textOnly: true,
              imageAlt: '',
              methods: ['Interviews'],
              title: 'Team Interview',
              summary:
                'I talked with our engineer, who also acted as PM. He explained what the client had asked for and what he ' +
                'had built so far. Showing everything at once sounded better, but it overwhelmed people and made the ' +
                'learning curve steep: the system needed to give a next action, or at least guide the user on what to do. ' +
                'AI was good for ideas, but as the people building the system we understood the context better, so the ' +
                'design had to be iterated from the supplier’s point of view.',
            },
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'Too much text.',
              evidence: 'Long formula sentences and rows of numbers on every page.',
              soWhat: 'Keep only the words that help the decision.',
            },
            {
              insight: 'No sense of what matters most.',
              evidence: 'Every number had the same weight, so the important one didn’t stand out.',
              soWhat: 'Make the key number, like the suggested amount, the most visible.',
            },
            {
              insight: 'Technical names users don’t understand.',
              evidence: 'Labels like WAPE, BIAS and 涵蓋需求 came from the AI model, not from how a shop owner talks.',
              soWhat: 'Rename everything in plain words a shop owner already uses.',
            },
            {
              insight: 'No decision to guide the user.',
              evidence: 'Even using it first-hand, I had to ask the team what to do next.',
              soWhat: 'Lead each page to one clear action, like confirm or adjust.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview:
        'After two quick paper sketches, I explored most directions in Claude Design, iterating until I found the one I ' +
        'wanted, and finished the details in Figma.',
      modules: [
        {
          type: 'carousel',
          // Versions shown left to right (top to bottom for the admin overview), ending with the final one.
          slides: [
            {
              title: 'Admin Overview',
              image: boardAdmin,
              description:
                'I worked out the **colors and style** on the supplier’s admin overview first. It started in green and ' +
                'gray, moved to **warm coffee browns** that suit a milk supplier and its cafés, and ended with a light ' +
                'page where **only today’s work stands out** in one dark panel: orders to confirm and AI suggestions.',
            },
            {
              title: 'Downstream: Home',
              image: boardHome,
              description:
                'I wanted **a table where shops see everything at once**: **how their stock is**, **when the next delivery ' +
                'comes**, and **how long the stock will last**. Each row is a product and each column a day, so a shop ' +
                'can tell at a glance what runs out before the next delivery.',
            },
            {
              title: 'Downstream: Products',
              image: boardProducts,
              description:
                'I looked for a way to make **the AI’s suggested quantity easy to review** before adding it to the cart, ' +
                'while also showing **how many are already on the way**, so shops **don’t order the same product twice**.',
            },
            {
              title: 'Downstream: Order History',
              image: boardOrderHistory,
              description:
                'An order is sometimes **sent in batches**. I wanted shops to see clearly **which product**, **how many ' +
                'have arrived**, and **a record of which batch was sent** and when. I compared two layouts, one card per ' +
                'batch or a count per product that opens its batches, and kept the second.',
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping',
      label: 'Prototyping',
      overview:
        'Prototyped in Figma for both sides: the supplier’s back office, where AI suggestions are reviewed, and the ' +
        'shops’ mobile ordering, where they become orders. Every page leads to one clear next step.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Overview',
              image: protoOverview,
              description:
                'The supplier’s home opens with **what needs doing today**: orders waiting for confirmation, urgent ones ' +
                'first, and AI purchase suggestions with **how many days until each product runs out**.',
            },
            {
              label: 'Purchase Suggestions',
              steps: [
                { image: protoSuggestionsList, caption: 'Pick a supplier; each product shows the amount, with the rule and AI numbers' },
                { image: protoSuggestionsDetail, caption: 'Open a product to see why, as one simple formula' },
              ],
              description:
                'Pick a supplier and see each product’s amount, with the **rule-based and AI numbers side by side**. Open a ' +
                'product to see why: the calculation laid out as **one simple formula**.',
            },
            {
              label: 'Order Reminders',
              steps: [
                { image: protoRemindersList, caption: 'Shops that should order soon, grouped by store, with a Contact button' },
                { image: protoRemindersStock, caption: 'See the stock estimate behind every reminder' },
              ],
              description:
                'Shops that should order soon are grouped by store, each item tagged low stock or overdue, with the ' +
                'suggested amount and date, and **a Contact button to act on it**.',
            },
            {
              label: 'Differences',
              image: protoDifferences,
              description:
                'Where a shop ordered more or less than the AI suggested, the difference is **labeled in plain words** and ' +
                '**confirmed with one tap**.',
            },
            {
              label: 'Downstream User Page',
              steps: [
                { image: protoShopHome, caption: 'The week view shows what runs out and when; add every AI suggestion in one tap' },
                { image: protoShopProducts, caption: 'Each product shows what’s on the way and the AI suggestion' },
                { image: protoShopOrder, caption: 'The order shows what has arrived, batch by batch' },
              ],
              description:
                'A **week view** shows which items will run out and when deliveries come, with a countdown to the order ' +
                'cutoff and **one button to add every AI suggestion** to the cart. Products show the AI suggestion, and ' +
                'orders show **what has arrived**, with batched deliveries listed one by one.',
            },
          ],
        },
      ],
    },
    {
      id: 'before-after',
      label: 'Before & After',
      overview: 'The same pages in the first AI-generated layout and after the redesign.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Overview',
              before: overviewBefore,
              after: overviewAfter,
              beforeText:
                'The first overview was filled with charts and numbers, but none of it said what needed doing, or ' +
                'whether anyone wanted to see it at all.',
              afterText:
                'The new overview opens with today’s work: orders waiting for confirmation, urgent ones first, and AI ' +
                'suggestions with how many days are left before each product runs out.',
            },
            {
              label: 'Purchase Suggestions',
              before: suggestionsBefore,
              after: suggestionsAfter,
              beforeText: 'A long formula sentence and seven number columns with the same weight, for every supplier.',
              afterText:
                'One amount per product to confirm, with the rule-based and AI numbers side by side; the calculation is ' +
                'one tap away.',
            },
            {
              label: 'Differences',
              before: differencesBefore,
              after: differencesAfter,
              beforeText: 'Summary numbers like an anomaly rate, then a long table to read through before acting.',
              afterText:
                'Plain-word labels (more, less, no AI suggestion, not ordered), tabs to filter by type, and a Confirm ' +
                'button on every row.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview:
        'The finished back office and downstream user page, redesigned around how the AI is shown. Every suggestion ' +
        'comes with its circumstances and a clear next decision: shops see the AI amount next to what is already on ' +
        'the way, the supplier sees exactly how the AI got its number, and every gap between the AI and the real ' +
        'order is labeled in plain words and confirmed with one tap.',
      modules: [
        {
          type: 'collage',
          // Screens made with: npm run cover -- scripts/covers/smart-purchasing-final.json
          hero: finalScreens,
          heroAlt: 'The back-office overview on a tablet beside the downstream user page’s home on a phone, with its AI restock week calendar, on dark brown.',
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
  ],
  wrapUp:
    'This was a client project with only two weeks to show a working prototype, and it’s still ongoing, so there are ' +
    'no results or client feedback yet. What I’ve learned so far: designing with AI works best when I give it clear ' +
    'instructions and tell it exactly what to focus on; then it turns out the result I have in mind. AI sped up my ' +
    'iteration and testing, letting me try many layouts quickly, but it sometimes got stuck before reaching the best ' +
    'solution, so some areas still needed manual work. The structure is my own: I relaid out every page around ' +
    'tables and clear decisions so the numbers are easy to read. I’m happy with the dashboard, but on the rest of ' +
    'the system the colors and style were recommended by AI, and they feel like many other systems. With more time, ' +
    'I would refine those pages so the system feels more like its own, and make it even easier to use while keeping ' +
    'it clean.',
};
