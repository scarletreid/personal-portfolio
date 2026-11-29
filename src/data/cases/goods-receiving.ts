import competitorBoards from '../../assets/cases/goods-receiving/research/competitor-boards.webp';
import featureMap from '../../assets/cases/goods-receiving/research/feature-map.webp';
import finalPhones from '../../assets/cases/goods-receiving/final/phones-v4.png';
// Portrait crop of the Final Design image, used as the header until this case gets its own video.
import heroPortrait from '../../assets/cases/goods-receiving/final/hero-portrait-v2.png';
import type { ImageMetadata } from 'astro';
// The full page that counts-card.webp was cropped from (Figma 2002:5096).
import countsPage from '../../assets/cases/goods-receiving/final/counts-page.webp';
// Figma 2002:5384, with the dark corners made transparent.
import returnReasons from '../../assets/cases/goods-receiving/final/return-reasons-v3.webp';
import type { CaseStudy, FlowStep } from '../case-types';

// Prototype screens, cropped one per file from the wireframe strips in prototypes/ (e.g. steps/items-2.webp).
const stepImages = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/cases/goods-receiving/prototypes/steps/*.webp',
  { eager: true },
);
/**
 * steps('items', ['caption 1', 'caption 2', ...]); start a caption with "or:" for an alternative outcome.
 * `first` is the number of the first screen, to show only part of a flow.
 */
const steps = (flow: string, captions: string[], first = 1): FlowStep[] =>
  captions.map((c, i) => ({
    image: stepImages[`../../assets/cases/goods-receiving/prototypes/steps/${flow}-${i + first}.webp`].default,
    caption: c.replace(/^or:\s*/, ''),
    or: c.startsWith('or:'),
  }));

/*
 * Receiving Inspection System (進貨驗收系統): designed, but not built or released — the company decided not to sell it.
 */
export const goodsReceiving: CaseStudy = {
  slug: 'goods-receiving',
  name: 'Receiving Inspection System',
  year: 2025,
  tag: 'Warehouse',
  title: 'Learning an unfamiliar job to design a simpler way to check deliveries',
  // The home screen in a phone frame, beside the title and meta squares.
  // Final Design composite for now, until this case gets its own header video.
  headerTablet: {
    image: heroPortrait,
    alt: 'The final receiving app on three phones: return reasons, checking received quantities, and the order list.',
    device: 'none',
  },
  meta: [
    { label: 'GOAL', value: 'Make sure what arrives matches what was ordered' },
    { label: 'USERS', value: 'Warehouses and stores receiving deliveries' },
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TEAM', value: 'Me + 1 engineer' },
    { label: 'TIMELINE', value: 'May – Jun 2025' },
    { label: 'TOOLS', value: 'Figma, ChatGPT' },
  ],
  summary:
    'I had never worked in receiving, so I learned the job before designing for it. I studied existing ' +
    'apps, asked ChatGPT about the basics, and talked to convenience store interns about how they receive ' +
    'deliveries. Then I worked with our engineer on a system that checks every item and quantity against ' +
    'the order. The company decided not to sell it, so it wasn’t built. This case focuses on the decisions ' +
    'behind the design.',
  sections: [
    {
      id: 'context',
      label: 'Context',
      title: 'Every delivery has to match its order, and I’d never done this job',
      overview:
        'When a delivery arrives, warehouse and store staff check every item and quantity. The apps I ' +
        'rated bad spread one delivery over many screens, buttons and fields. So each page had to answer ' +
        'one question: how can a delivery be received without too many steps?',
      modules: [
        {
          type: 'research',
          items: [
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
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      title: 'Scan, check the count, then scan the next item',
      overview:
        'To check a delivery, staff scan a product, check its count, and scan the next one to confirm it. ' +
        'Undo and manual entry are always one tap away. If something needs to go back, they pick a reason ' +
        'from a list. If there’s no invoice, they add the products themselves. These four decisions shaped ' +
        'the design.',
      modules: [
        {
          type: 'collage',
          // Phones made with: npm run cover -- scripts/covers/goods-receiving-final.json
          hero: finalPhones,
          heroAlt: 'Three phones on dark navy: the list of return reasons, auto-confirm mode with an undo button and a switch to manual, and the incoming deliveries list.',
          pieces: [],
        },
      ],
    },
    {
      id: 'scan-to-confirm',
      label: 'Scan to Confirm',
      kicker: 'Key decision 1',
      title: 'Let the next scan confirm the last item',
      overview:
        'An intern who tested the wireframes scans products to find them at work, then taps Confirm by ' +
        'hand. I took that one step further. If the count is right, scanning the next product confirms ' +
        'the one before. Undo and a switch to manual entry are always one tap away.',
      modules: [
        {
          type: 'media-tabs',
          // Figma 2002:3688, 3735, 3787, 3839 (automatic) and 4059, 4168 (manual), cropped to one phone screen
          tabs: [
            {
              label: 'Automatic (Blue)',
              steps: steps('mode-auto', [
                'Open the order and tap to start scanning',
                'Scan the first product',
                'Its card moves to the top, so the count is easy to check',
                'Scan the next product to confirm the last one; Undo appears',
              ]),
              description:
                'Blue means **automatic mode**. The message at the top tells workers what to do next.',
            },
            {
              label: 'Manual (Green)',
              steps: steps('mode-manual', [
                'Scan to find the product, check its count, then tap Confirm',
                'Once it’s done, it leaves the unconfirmed list',
              ]),
              description:
                'Green means **manual mode**, so workers can tell which mode they’re in. The yellow button switches ' +
                'between the two.',
            },
          ],
        },
      ],
    },
    {
      id: 'compare-counts',
      label: 'Compare Counts',
      kicker: 'Key decision 2',
      title: 'Show both counts together',
      overview:
        'Receiving is one comparison. The clearest apps I studied show what was ordered right next to ' +
        'what arrived. In my design, each item shows what arrived next to what was invoiced, with the ' +
        'received amount and a Confirm button.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Both amounts on one card',
              image: countsPage,
              description:
                'The incoming amount (進貨) and the checked amount (驗收) are **always in the same place**, so ' +
                'they’re easier to check and track. Workers only need to look to the right to compare them, and ' +
                '**the big button is right below** if they really don’t match.',
            },
          ],
        },
      ],
    },
    {
      id: 'return-reasons',
      label: 'Return Reasons',
      kicker: 'Key decision 3',
      title: 'Pick a return reason without retyping it',
      overview:
        'When something needs to go back, workers shouldn’t have to type out the reason each time. They ' +
        'choose from a list of reasons and enter how many to return. They only add a new reason if it’s ' +
        'not on the list.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Return reasons',
              image: returnReasons,
              description:
                'Each reason has its own box for **how many to return**, and the total is at the top. A missing reason can be added below the list (新增原因).',
            },
          ],
        },
      ],
    },
    {
      id: 'add-an-order',
      label: 'Add an Order',
      kicker: 'Key decision 4',
      title: 'Let workers add the order when there’s no invoice',
      overview:
        'Sometimes the invoice isn’t there. Workers can still receive the delivery by adding the order ' +
        'themselves. They scan or search for each product, then enter how many arrived.',
      modules: [
        {
          type: 'media-tabs',
          // Figma 2002:5008, 5299, 5369, 3607 and 5344 (add-color-1 to 5)
          tabs: [
            {
              label: 'Add by Scan',
              steps: steps('add-color', [
                'Start a new order and choose to scan',
                'Scan the products',
                'Check the scanned products and confirm them all',
                'Enter how many arrived, then confirm',
              ]),
              description: 'Workers **scan the products** to add them, so they only need to enter how many arrived.',
            },
            {
              label: 'Add by Search',
              steps: [
                ...steps('add-color', ['Start a new order and choose to search']),
                ...steps('add-color', ['Search for a product and add it'], 5),
                ...steps('add-color', ['Enter how many arrived, then confirm'], 4),
              ],
              description: 'Workers can also **search for a product** and pick it from the results.',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'A more efficient way to check deliveries',
      overview:
        'Designed a warehouse inspection system that streamlines the delivery verification process, helping ' +
        'workers check received quantities against the invoice, make sure they match what was ordered, and ' +
        'identify discrepancies more efficiently. ' +
        'The company decided not to sell it, so it wasn’t built.',
      modules: [
        {
          type: 'findings',
          heading: 'Why it matters:',
          feedback: true,
          findings: [
            {
              insight: 'Less tapping',
              evidence:
                'In automatic mode, the next scan confirms the last item, so staff don’t need to tap ' +
                'Confirm each time.',
            },
            {
              insight: 'Easier comparing',
              evidence: 'Both counts are on the right side of the card, so workers know where to look.',
            },
            {
              insight: 'Closer to the real job',
              evidence:
                '“Contents damaged” is now the first return reason, because a box can arrive fine with ' +
                'broken items inside.',
            },
          ],
        },
      ],
    },
  ],
  wrapUpKicker: 'Reflections',
  wrapUpTitle: 'Approach unfamiliar fields with curiosity',
  wrapUp:
    'This project challenged me to explore an unfamiliar industry and understand its workflows through ' +
    'independent research. I learned to translate complex operational processes into structured system ' +
    'requirements and design solutions, strengthening my ability to approach unfamiliar domains with ' +
    'curiosity and adaptability.',
};
