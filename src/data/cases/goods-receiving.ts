import competitorBoards from '../../assets/cases/goods-receiving/research/competitor-boards.webp';
import featureMap from '../../assets/cases/goods-receiving/research/feature-map.webp';
import dashboardSketch from '../../assets/cases/goods-receiving/experiments/dashboard.webp';
import incomingSketch from '../../assets/cases/goods-receiving/experiments/incoming.webp';
import addOrderSketch from '../../assets/cases/goods-receiving/experiments/add-order.webp';
import checkItemsSketch from '../../assets/cases/goods-receiving/experiments/check-items.webp';
import confirmSketch from '../../assets/cases/goods-receiving/experiments/confirm.webp';
import itemsSketch from '../../assets/cases/goods-receiving/experiments/items.webp';
import finalPhones from '../../assets/cases/goods-receiving/final/phones-v3.png';
// Portrait crop of the Final Design image, used as the header until this case gets its own video.
import heroPortrait from '../../assets/cases/goods-receiving/final/hero-portrait.png';
import type { ImageMetadata } from 'astro';
import type { CaseStudy, FlowStep } from '../case-types';

// Prototype screens, cropped one per file from the wireframe strips in prototypes/ (e.g. steps/items-2.webp).
const stepImages = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/cases/goods-receiving/prototypes/steps/*.webp',
  { eager: true },
);
/** steps('items', ['caption 1', 'caption 2', ...]); start a caption with "or:" for an alternative outcome. */
const steps = (flow: string, captions: string[]): FlowStep[] =>
  captions.map((c, i) => ({
    image: stepImages[`../../assets/cases/goods-receiving/prototypes/steps/${flow}-${i + 1}.webp`].default,
    caption: c.replace(/^or:\s*/, ''),
    or: c.startsWith('or:'),
  }));

/*
 * Receiving Inspection System (進貨驗收系統): designed, but not built or released — the company decided not to sell it.
 * Filled in one section at a time; every [bracketed] line is still to be written.
 */
export const goodsReceiving: CaseStudy = {
  slug: 'goods-receiving',
  name: 'Receiving Inspection System',
  year: 2025,
  tag: 'Warehouse',
  title: 'Checking every delivery against its order, item by item',
  // The home screen in a phone frame, beside the title and meta squares.
  // Final Design composite for now, until this case gets its own header video.
  headerTablet: {
    image: heroPortrait,
    alt: 'The final receiving app on three phones: the home screen, checking received quantities, and the order list.',
    device: 'none',
  },
  meta: [
    { label: 'GOAL', value: 'Make sure what arrives matches what was ordered' },
    { label: 'USERS', value: 'Warehouses and stores receiving deliveries' },
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TEAM', value: 'Me + engineer' },
    { label: 'TIMELINE', value: 'May 2025 – Jun 2025' },
    { label: 'TOOLS', value: 'Figma, ChatGPT' },
  ],
  summary:
    'When a delivery arrives, warehouse and store staff have to check that every item and quantity matches the order. ' +
    'I designed a system for that receiving check with our engineer, using ChatGPT for research and Figma for the ' +
    'design. In the end it wasn’t built: the company decided not to sell it, so this case focuses on the process ' +
    'and the decisions behind it.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'Receiving isn’t something most people see every day, and I didn’t know much about it either. So I learned it ' +
        'from three sides: the apps that already do it, in Taiwan and abroad; ChatGPT, for the basics of what this job ' +
        'looks like day to day; and convenience store interns, who told me how they actually do it.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: competitorBoards,
              imageAlt:
                'Research boards of receiving and inventory systems (CMT, Zoho Inventory, Odoo, ECount, BoxHero, ' +
                'Sortly, Ragic, GoWarehouse, two Taiwanese inventory apps and more), each rated good, okay or bad, with ' +
                'sticky notes.',
              methods: ['Competitor'],
              title: 'Competitor Research',
              summary:
                'Studied receiving and inventory systems from Taiwan and abroad, web and mobile, rated each one good, ' +
                'okay or bad, and noted what to learn from them and what to avoid.',
            },
            {
              image: featureMap,
              imageAlt:
                'A map of what users look at and what they act on in each part of an inventory app: dashboard, stock ' +
                'out, items, add items and orders.',
              methods: ['Interviews', 'AI research'],
              title: 'Interviews & AI Research',
              summary:
                'Asked ChatGPT the basic questions about the people who do this every day. Convenience store interns ' +
                'walked me through how they receive a delivery at work and how the system flow goes, step by step. Then ' +
                'I mapped what users look at and what they act on, screen by screen.',
            },
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'Receiving is one comparison.',
              evidence: 'The clearest apps show what was ordered right next to what actually arrived.',
              soWhat: 'Put ordered and received side by side for every item.',
            },
            {
              insight: 'Scanning beats typing.',
              evidence: 'Sortly, BoxHero and Zoho let staff scan a barcode to find and update an item.',
              soWhat: 'Make scanning the main way in, with typing as a backup.',
            },
            {
              insight: 'Too many steps slow the work down.',
              evidence: 'The apps I rated bad spread one delivery over many screens, buttons and fields.',
              soWhat: 'A fast flow with as few steps as possible, so no one gets stuck before the work is done.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview:
        'I spent most of my time sketching, then moved the strongest ideas into Figma. Every page answered the same ' +
        'question: how can a delivery be received without too many steps?',
      modules: [
        {
          type: 'carousel',
          // Hand sketches. Figma versions can be added beside them later.
          slides: [
            {
              title: 'Dashboard',
              image: dashboardSketch,
              description:
                'What does someone opening the app need first? **The dashboard leads with what’s coming in, what’s in ' +
                'stock and what’s running low, with quick actions to accept a new delivery.**',
            },
            {
              title: 'Incoming Deliveries',
              image: incomingSketch,
              description:
                'A list of every delivery on its way. **Status gets a strong color, because it’s what matters most, and ' +
                'tabs split incoming, late and received.**',
            },
            {
              title: 'Three Ways to Add an Order',
              image: addOrderSketch,
              description:
                'Not every delivery arrives with a digital order. **Scan the order’s QR code, let AI fill it in from a ' +
                'photo, or enter it by hand, with manual entry only for people who have permission.** If a scanned item ' +
                'comes with a different price, the app asks to confirm it.',
            },
            {
              title: 'Checking Each Item',
              image: checkItemsSketch,
              description:
                'The core of receiving. **Each item shows what was sent next to what’s on the invoice, with the received ' +
                'amount and a Confirm button. Scanning a product jumps straight to it in a long list.**',
            },
            {
              title: 'Confirm & Receive',
              image: confirmSketch,
              description:
                'Finishing should be quick. **Confirm All closes a matching delivery in one tap, unconfirmed items are ' +
                'gathered in one window, and a clear Package Received screen ends the job.**',
            },
            {
              title: 'Items',
              image: itemsSketch,
              description:
                'Finding a product among hundreds. **Items are grouped into folders, with search and scan at the top to ' +
                'find any product fast.**',
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping',
      label: 'Prototyping',
      overview:
        'The sketches became low-fidelity wireframes in Figma, covering the whole receiving flow. An intern tested them ' +
        'and gave feedback from her own experience receiving deliveries as a part-timer.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Home & Incoming',
              steps: steps('home-incoming', [
                'Home: what’s arriving, what’s late, stock counts and four big actions',
                'Incoming deliveries, split into arriving soon, delayed and received',
                'Add a new delivery with AI auto-fill or by hand',
              ]),
              description:
                'The home page counts what’s arriving soon, what’s late, what’s in stock and what’s running low, with ' +
                'four big actions and today’s deliveries below. A new delivery is added with AI auto-fill or by hand.',
            },
            {
              label: 'Add an Order',
              steps: steps('add-order', [
                'An empty order: details first, then the products',
                'Filled in, with a quantity on each product row',
                'Search for a product and add it to the order',
              ]),
              description:
                'Order details first, then the products. Each product is added by scanning or searching, with its ' +
                'quantity and a Confirm button on the same row.',
            },
            {
              label: 'Check & Return',
              steps: steps('check-return', [
                'Each item: what arrived next to what was invoiced',
                'Some items aren’t confirmed yet: confirm them all at once',
                'Amounts don’t match: return those items?',
                'Pick a reason for each item returned',
              ]),
              description:
                'Each item shows what actually arrived next to what was invoiced. Unconfirmed items can be confirmed all ' +
                'at once; if amounts don’t match, the app offers to return them and asks for a reason, like damaged, ' +
                'wrong item or too many.',
            },
            {
              label: 'Items',
              steps: steps('items', [
                'Products sit in folders, with search and scan',
                'Actions for a product or a folder',
                'Add a new product: photo, quantity, price and barcode',
                'The same form, filled in',
              ]),
              description:
                'Products sit in folders. Each one opens a short list of actions (update quantity, set a low-stock ' +
                'alert, history, edit), and new products are added with a photo, unit, price and barcode.',
            },
          ],
        },
        {
          type: 'findings',
          heading: 'Feedback:',
          feedback: true,
          // Her comments on the Figma file: the feedback, why she said it, and what I did.
          findings: [
            {
              insight: 'Maybe drop the “arriving soon” tab?',
              evidence: 'Fewer tabs could be simpler.',
              soWhat: 'Kept it as the first tab and on the home page, because knowing what’s coming helps the store plan.',
            },
            {
              insight: 'Add “contents damaged” as a return reason.',
              evidence: 'Sometimes the box arrives fine, but the items inside are broken.',
              soWhat: 'Added “contents damaged” as the first return reason.',
            },
            {
              insight: 'Scan to find the product.',
              evidence: 'At work, she scans a product to find it in the list, then taps Confirm by hand.',
              soWhat:
                'Took it one step further with an automatic mode: scan a product and check its count on the card. If ' +
                'it’s right, just scan the next product, which confirms the one before, so there’s no Confirm to tap. ' +
                'Manual mode is still there for typing counts.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview:
        'The final design, after the intern’s feedback. The home page shows what’s arriving and what’s late, and the ' +
        'incoming list splits deliveries into arriving soon, delayed and received. Receiving now works by scanning: ' +
        'scan a product, check its count on the card, and scan the next one to confirm it. Undo and a switch to ' +
        'manual entry are always one tap away.',
      modules: [
        {
          type: 'collage',
          // Phones made with: npm run cover -- scripts/covers/goods-receiving-final.json
          hero: finalPhones,
          heroAlt: 'Three phones on dark navy: the home page, auto-confirm mode with an undo button and a switch to manual, and the incoming deliveries list.',
          pieces: [],
        },
      ],
    },
  ],
  wrapUp:
    'I had never worked in receiving, used a receiving system or designed for this area before, so I had to learn ' +
    'it from scratch. Learning from what others already do helped the most: starting from zero, it’s easy to get ' +
    'stuck and spend a long time researching and testing, and studying existing apps sped up the whole flow. ' +
    'Listening to people who do this job for real, and then finding a better way for them, made it a really fun ' +
    'project. It wasn’t a case I chose myself: it was an idea the team wanted to show the company, and in the end ' +
    'the company decided not to sell it. Even so, it’s a case I enjoyed and learned a lot from.',
};
