// Cropped from older boards: the earlier payment layouts, and one handwritten note beside the final screen.
import paymentBefore from '../../assets/cases/pos-tablet/v2/payment-before.webp';
import coverBanner from '../../assets/cases/pos-tablet/cover-banner-v3.png';
import competitorSheets from '../../assets/cases/pos-tablet/competitor-sheets.webp';
import oldPosAudit from '../../assets/cases/pos-tablet/old-pos-marked.webp';
import retailVertical from '../../assets/cases/pos-tablet/experiments/retail-vertical-v3.webp';
import beforeMain from '../../assets/cases/pos-tablet/before-main.webp';
import heroScreen from '../../assets/cases/pos-tablet/cover/pos-main-3x.webp';
// First frame of the header video (empty order), shown until the video loads.
import overviewStart from '../../assets/cases/pos-tablet/cover/overview-start.jpg';
import finalTablets from '../../assets/cases/pos-tablet/final/tablets-v2.png';
import cropSearchResults from '../../assets/cases/pos-tablet/final/crop-search-results.png';
import cropItemActions from '../../assets/cases/pos-tablet/final/crop-item-actions.png';
import cropOrderPopup from '../../assets/cases/pos-tablet/final/crop-order-popup.png';
import type { ImageMetadata } from 'astro';
import aiFirstDraft from '../../assets/cases/pos-tablet/experiments/ai-first-draft-v2.webp';
import retailFinal from '../../assets/cases/pos-tablet/final/retail-3x.webp';
import paymentFirstSketches from '../../assets/cases/pos-tablet/experiments/payment-first-sketches.webp';
import paymentIdeaSketches from '../../assets/cases/pos-tablet/experiments/payment-idea-sketches.webp';
import paymentLayoutSketches from '../../assets/cases/pos-tablet/experiments/payment-layout-sketches.webp';
import bulkOrderSketches from '../../assets/cases/pos-tablet/experiments/bulk-order-sketches.webp';
import mainScreenSketches from '../../assets/cases/pos-tablet/experiments/main-screen-sketches.webp';
import type { CaseStudy, FlowStep } from '../case-types';

// Prototype screens, cropped one per file from the flow strips in prototypes/ (e.g. steps/bulk-order-2.webp).
const stepImages = import.meta.glob<{ default: ImageMetadata }>('../../assets/cases/pos-tablet/prototypes/steps/*.webp', {
  eager: true,
});
/**
 * steps('bulk-order', ['caption 1', 'caption 2', ...]); start a caption with "or:" for an alternative outcome.
 * To show only some screens, give their file numbers too: steps('flow', ['a', 'b'], [1, 4]) uses flow-1 and flow-4.
 */
const steps = (flow: string, captions: string[], files?: number[]): FlowStep[] =>
  captions.map((c, i) => ({
    image: stepImages[`../../assets/cases/pos-tablet/prototypes/steps/${flow}-${files?.[i] ?? i + 1}.webp`].default,
    caption: c.replace(/^or:\s*/, ''),
    or: c.startsWith('or:'),
  }));

/*
 * POS Tablet Redesign: the company's own POS, redesigned as a tablet version.
 * One takeaway runs through it: I question the usual layout and design around how cashiers really work.
 */
export const posTablet: CaseStudy = {
  slug: 'pos-tablet',
  name: 'POS Tablet Redesign',
  year: 2026,
  tag: 'Tablet POS',
  title: 'A tablet POS that shows cashiers only what each sale needs',
  // Made with: npm run cover -- scripts/covers/pos-tablet.json
  headerImage: coverBanner,
  // Shown instead of headerImage: the main POS screen in a tablet frame, beside the title and meta squares.
  // Looping video animated in Figma: POS2026 (Team) file 7iJAW5FqckreplSlnVGtDG, page "Hero Video", frame "Overview" (151:2730).
  headerTablet: {
    image: overviewStart,
    video: '/videos/pos-tablet/overview.mp4',
    alt: 'The tablet POS taking an order: a latte is customized and added, paid by credit card with a paper invoice, and the payment completes.',
    bg: 'radial-gradient(circle at 15% 15%, #2b2775 0, transparent 55%), radial-gradient(circle at 90% 90%, #2b2775 0, transparent 50%), #0a0920',
  },
  meta: [
    { label: 'GOAL', value: 'A simple POS that runs on a tablet' },
    { label: 'USERS', value: 'Food & beverage and retail stores' },
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TEAM', value: 'Me + 1 front-end engineer' },
    { label: 'TIMELINE', value: 'Jun – Jul 2026' },
    { label: 'TOOLS', value: 'Figma, Figma MCP, Claude' },
  ],
  summary:
    'Many POS systems share a similar layout, but not all of them are easy to use. When I redesigned our POS for ' +
    'tablets, I questioned that layout and designed around how cashiers really work, in both food & beverage and ' +
    'retail stores.',
  sections: [
    {
      id: 'context',
      label: 'Context',
      title: 'Store owners wanted a tablet, but our POS was built for a bigger screen.',
      overview:
        'In Taiwan, many store owners would rather use their own tablet than buy a full POS system: it costs less and ' +
        'does other jobs too. But on a tablet, our POS became cramped and hard to tap. If our own team struggled with ' +
        'it, a first-time cashier would too. I also pay attention when cashiers check out my items. Sometimes I ' +
        'watch what they tap or click, and how they get around the system to complete a task.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: oldPosAudit,
              imageAlt:
                'The old POS on a tablet with problem spots outlined: bright mixed-color keys, fifteen small function ' +
                'buttons, product tiles with cut-off names, and tiny scroll arrows.',
              methods: ['Self-testing'],
              title: 'Even our own team got lost',
              summary:
                'I used our POS on a tablet and outlined what got in the way. Our customer service team and engineers ' +
                'tested it every day, and still had trouble finding the button they needed.',
            },
            {
              image: competitorSheets,
              imageAlt:
                'Five printed A4 sheets of Taiwanese and international tablet POS apps (Square, Toast, iCHEF and more), ' +
                'with handwritten pros and cons and highlighted ideas on each.',
              methods: ['Competitor', 'Reviews'],
              title: 'The best ones keep it simple',
              summary:
                'I compared Taiwanese and international tablet POS apps and read their reviews. The best had clear ' +
                'buttons, few colors and one step at a time.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      title: 'One simple POS for two kinds of stores',
      overview:
        'Large product cards, a clear order column and one Pay button. Search results show each item’s category color ' +
        'and price, item actions sit in large round buttons, and a new online order pops up with a countdown to its ' +
        'pickup time. These four decisions shaped the design.',
      modules: [
        {
          type: 'collage',
          // Tablets made with: npm run cover -- scripts/covers/pos-tablet-final.json
          hero: finalTablets,
          heroAlt: 'Two tablets on dark navy: the main POS screen with coffee products, and the online orders screen.',
          // Parts not already visible on the two tablets above.
          pieces: [
            {
              image: cropSearchResults,
              alt: 'Search results for coffee: four products with photos, colored category tags and prices.',
            },
            {
              image: cropItemActions,
              alt: 'Item actions in round buttons: delete, check price, set unit price, discount and quantity.',
            },
            {
              image: cropOrderPopup,
              alt: 'A new order popup: order #LC-0155 with three items, a 20-minute countdown to 12:15, the total, and Reject and Accept buttons.',
            },
          ],
        },
      ],
    },
    {
      id: 'fewer-buttons',
      label: 'Fewer Buttons',
      kicker: 'Key decision 1',
      title: 'Show only what a sale needs, not every function',
      overview:
        'The full POS put fifteen function buttons on the main screen. Making them all bigger wouldn’t fix the real ' +
        'problem: there was too much to choose from. So I kept what a sale needs and moved everything else into More. ' +
        'The trade-off is an extra tap for those functions. The full POS is still there for stores that use POS hardware.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Main Screen',
              before: beforeMain,
              // Same screen as the Final Design tablets.
              after: heroScreen,
              beforeText:
                'On a tablet, the full POS showed everything at once: fifteen small function buttons, product names cut ' +
                'off inside crowded tiles, and bright colors that didn’t mean anything.',
              afterText:
                'The tablet version keeps only what a sale needs: large product cards colored by category, a clear order ' +
                'column and one Pay button. Everything else moves into More.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Main screen sketches',
              image: mainScreenSketches,
              description:
                'I put the products on the right, **where cashiers tap most and right-handed users can reach easily**. The order is on the left, where they only need a quick look. Product types are along the bottom for easier reach, with **colors to help cashiers tell them apart and remember them**.',
            },
            {
              title: 'From sketches to AI',
              image: aiFirstDraft,
              description:
                'I told Figma AI what I wanted and kept iterating until it matched my sketches. **Then I worked on the details by hand.**',
            },
          ],
        },
      ],
    },
    {
      id: 'split-payments',
      label: 'Split Payments',
      kicker: 'Key decision 2',
      title: 'Make split payments easy to learn',
      overview:
        'After my first payment design, our engineers explained that some clients need to mix payment types. Cashiers ' +
        'won’t get step-by-step instructions, so the screen itself had to make it clear. I went back and tried several ' +
        'layouts to find the one that confused people least.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Multiple Payments',
              // Exported from Figma at 3x, with the corrected amounts.
              steps: steps('split-payment', [
                'Pick the invoice type on the same screen as the payment',
                'For a mobile carrier, scan the customer’s barcode or type it in',
                'Enter NT$100 in cash, and NT$195 is left to pay',
                'After cash and a gift voucher, the card pays the last NT$95',
              ]),
              columns: 3,
              description:
                '**Enter less than the total, and the screen clearly switches to multiple payments.** I used Figma ' +
                'AI to make this flow clickable. Internal testing confirmed that people could split a ' +
                'payment **after a little learning, and were faster once they knew how.**',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'First sketches',
              image: paymentFirstSketches,
              description:
                'I started on paper, trying **different ways to arrange the invoice types, payment methods and keypad**.',
            },
            {
              title: 'Early designs: choose the payment type first',
              image: paymentBefore,
              description:
                'My early designs had a button to choose single or multiple payments (單筆付款 / 多筆付款). I tried it in different places, but cashiers still had to notice it or be guided to it. **I wanted to remove this extra step.**',
            },
            {
              title: 'The idea: let the amount decide',
              image: paymentIdeaSketches,
              description:
                'While sketching, I thought of a way to remove that step: **if the amount entered is less than the total, it means multiple payments**. The screen also had to show clearly when it changed.',
            },
            {
              title: 'Trying different payment layouts',
              image: paymentLayoutSketches,
              description:
                'I experimented with ways to arrange the invoice types, payment types and keypad. **Dividing the screen into three areas is closest to the final design.**',
            },
          ],
        },
      ],
    },
    {
      id: 'retail-layout',
      label: 'Retail Layout',
      kicker: 'Key decision 3',
      title: 'Retail stores scan, so I turned the layout vertical',
      overview:
        'A grid of product cards works when cashiers tap each item. Our engineer told me most retail stores scan ' +
        'barcodes instead, so for them the list of scanned items matters more than the product cards.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'The retail layout',
              image: retailFinal,
              description:
                '**The scanned list gets the most room.** The smaller touch area is for products without a barcode.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'More room for the list, less for tapping',
              image: retailVertical,
              description:
                'I sketched different ways to divide the screen (left), then designed the retail version (right). ' +
                '**A long list shows everything scanned, and a smaller touch area is there just for products without ' +
                'a barcode.**',
            },
          ],
        },
      ],
    },
    {
      id: 'bulk-orders',
      label: 'Bulk Orders',
      kicker: 'Key decision 4',
      title: 'Let the POS remember bulk orders, not the cashier',
      overview:
        'We wanted bulk (group-buy) orders inside the POS. But a button only helps if the cashier already knows the ' +
        'customer has an order waiting. So the POS brings it up when the cashier enters the member.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Bulk Order Pickup',
              steps: steps('bulk-pickup', [
                'The cashier enters the member at checkout',
                'A reminder says their bulk order has arrived',
                'Find the customer by the last digits of their phone',
                'Tick the orders that arrived and add them to the cart',
              ]),
              description:
                'From the reminder to the cart: the cashier finds the customer by the last digits of their phone ' +
                'number, then picks the orders that have arrived. **If the cashier has entered the member but goes to ' +
                'check out without checking their bulk order, a safeguard reminds them again.**',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'From a button to a reminder',
              image: bulkOrderSketches,
              description:
                'Bulk orders needed a button. But cashiers could still miss an order, so I thought of a safeguard: **when they enter the member, the POS reminds them about the bulk order.**',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'Our team could complete sales without much of a learning curve',
      overview:
        'That was the result of our internal testing. It matters because owners get a simpler option on their ' +
        'own tablet, without buying a full POS system.',
      modules: [
        {
          type: 'findings',
          heading: 'Why it matters:',
          feedback: true,
          findings: [
            {
              insight: 'For cashiers',
              evidence: 'Each step shows only what’s needed, so there is less to learn and less to search through.',
            },
            {
              insight: 'For our company',
              evidence:
                'A tablet option for food & beverage and retail, alongside the full POS for stores that use POS hardware.',
            },
          ],
        },
      ],
    },
  ],
  wrapUpKicker: 'Reflections',
  wrapUpTitle: 'Rethink what “simple” really means',
  wrapUp:
    'When you’re used to designing for another device, it’s easy to miss real usability problems. We tested ' +
    'internally with our customer service team, who work with customers the most, and with people who had ' +
    'used a POS before. Those tests, and watching people use POS systems in supermarkets, made me question ' +
    'my assumptions. I learned to make the POS simpler to use, not just simpler to look at. I also learned ' +
    'to rethink and question existing POS designs before following them.',
};
