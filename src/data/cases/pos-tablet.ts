import coverBanner from '../../assets/cases/pos-tablet/cover-banner-v3.png';
import competitorSheets from '../../assets/cases/pos-tablet/competitor-sheets.webp';
import oldPosAudit from '../../assets/cases/pos-tablet/old-pos-marked.webp';
import aiFirstDraft from '../../assets/cases/pos-tablet/experiments/ai-first-draft-v2.webp';
import retailVertical from '../../assets/cases/pos-tablet/experiments/retail-vertical-v3.webp';
import paymentMethods from '../../assets/cases/pos-tablet/experiments/payment-methods.webp';
import multiplePayments from '../../assets/cases/pos-tablet/experiments/multiple-payments.webp';
import onlineOrders from '../../assets/cases/pos-tablet/experiments/online-orders.webp';
import bulkOrders from '../../assets/cases/pos-tablet/experiments/bulk-orders.webp';
import protoOnlineOrders from '../../assets/cases/pos-tablet/prototypes/online-orders.webp';
import beforeMain from '../../assets/cases/pos-tablet/before-main.webp';
import heroScreen from '../../assets/cases/pos-tablet/cover/pos-main.png';
// First frame of the header video (empty order), shown until the video loads.
import overviewStart from '../../assets/cases/pos-tablet/cover/overview-start.jpg';
import finalTablets from '../../assets/cases/pos-tablet/final/tablets-v2.png';
import cropSearchResults from '../../assets/cases/pos-tablet/final/crop-search-results.png';
import cropItemActions from '../../assets/cases/pos-tablet/final/crop-item-actions.png';
import cropOrderPopup from '../../assets/cases/pos-tablet/final/crop-order-popup.png';
import type { ImageMetadata } from 'astro';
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
 * Filled in one section at a time. Every [bracketed] line is still to be written.
 */
export const posTablet: CaseStudy = {
  slug: 'pos-tablet',
  name: 'POS Tablet Redesign',
  year: 2026,
  tag: 'Tablet POS',
  title: 'Redesigning our POS as a simple tablet app for food & beverage and retail stores',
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
    { label: 'TIMELINE', value: 'Jun 2026 – Jul 2026' },
    { label: 'TOOLS', value: 'Figma, Figma MCP, Claude' },
  ],
  summary:
    'Our company sells a POS for store owners who want something simple and would rather run it on a tablet. ' +
    'I redesigned our existing POS into a tablet version that works for two kinds of stores, food & beverage and ' +
    'retail, working with one front-end engineer. I designed in Figma, and used Claude with the Figma MCP along the way.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'Tablet POS is very common in Taiwan: many store owners would rather not buy a full POS system and use their own ' +
        'tablet instead, which costs less and does other jobs too. Our POS, though, was designed for a bigger POS screen. ' +
        'I tested it on a tablet myself, saw how our own team struggled with it, and studied tablet POS apps from Taiwan ' +
        'and abroad.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: competitorSheets,
              imageAlt:
                'Five printed A4 sheets of Taiwanese and international tablet POS apps (Square, Toast, iCHEF and more), ' +
                'with handwritten pros and cons and highlighted ideas on each.',
              methods: ['Competitor', 'Reviews'],
              title: 'Competitor Research',
              summary:
                'Printed each Taiwanese and international tablet POS on A4, wrote its pros and cons by hand, and read what ' +
                'people said about it online, to learn what makes a good tablet POS.',
            },
            {
              image: oldPosAudit,
              imageAlt:
                'The old POS on a tablet with problem spots outlined: bright mixed-color keys, fifteen small function ' +
                'buttons, product tiles with cut-off names, and tiny scroll arrows.',
              methods: ['Self-testing'],
              title: 'Internal Testing',
              summary:
                'Used our existing POS on a tablet myself, and outlined what got in the way: fifteen small function ' +
                'buttons at once, bright colors that meant nothing, cut-off product names and tiny scroll arrows. Even our ' +
                'customer service team and engineers, testing it every day, had trouble finding the button they needed.',
            },
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'It was built for a bigger screen.',
              evidence: 'On a tablet, the layout became too compact and the buttons too small to tap comfortably.',
              soWhat: 'Lay the screens out for a tablet, with larger buttons.',
            },
            {
              insight: 'Too many buttons for a first-time user.',
              evidence: 'Even our own customer service and engineers struggled to find the button they wanted.',
              soWhat: 'Show only what each step needs.',
            },
            {
              insight: 'The best competitors keep it simple.',
              evidence: 'Clear buttons, few colors, and a step-by-step flow that never overwhelms the user.',
              soWhat: 'Fewer colors, clearer buttons, and one step at a time.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview:
        'I sketched layouts on paper, used Figma AI for a quick first draft, then refined every screen by hand. ' +
        'Sketch on the left, digital on the right.',
      modules: [
        {
          type: 'carousel',
          // Each image: hand sketches (turned upright) on the left, Figma screens on the right.
          slides: [
            {
              title: 'A First Draft with Figma AI',
              image: aiFirstDraft,
              description:
                'I described the structure to Figma AI: a vertical icon navbar, an order column with total and pay, and ' +
                'product cards colored by category. **AI is great for a simple starting layout; for the details I ' +
                'iterate by hand, because when AI can’t reach what I imagine, it’s often faster to do it myself.**',
            },
            {
              title: 'A Vertical Layout for Retail',
              image: retailVertical,
              description:
                'Our engineer told me most retail stores scan products with a barcode scanner instead of tapping, and ' +
                'want room to see everything scanned. **So I turned the layout vertical: a long list of scanned items, ' +
                'and a smaller touch area just for products without a barcode.**',
            },
            {
              title: 'Payment Methods & Invoice',
              image: paymentMethods,
              description:
                'Every method works differently: tap a card, type the cash received and confirm, or scan for LINE Pay and ' +
                'JKOPAY. **Common cash amounts show first as quick buttons, and the invoice type is picked on the same ' +
                'screen as the payment.**',
            },
            {
              title: 'Multiple Payments',
              image: multiplePayments,
              description:
                'After the first payment design, our engineer asked for multiple payments, so I went back to it. ' +
                '**Cash, vouchers and gift cards can be split, but card, LINE Pay and JKOPAY always settle the rest.** ' +
                'Entering less than the total clearly switches the screen to multiple payments.',
            },
            {
              title: 'Online Orders',
              image: onlineOrders,
              description:
                'Orders arrive from Foodpanda, Uber Eats, our own online ordering and self-delivery. **Each source has its ' +
                'own color and tab, new and accepted orders sit in separate columns, and the order number, pickup time ' +
                'and items can be read at a glance.**',
            },
            {
              title: 'Bulk Orders in the POS',
              image: bulkOrders,
              description:
                'We wanted bulk (group-buy) orders inside the POS, but how would a cashier know a customer has one? ' +
                '**When the cashier enters the member, a reminder shows their waiting bulk orders with a quick add to ' +
                'cart, and a safeguard asks again before checkout so they aren’t forgotten.**',
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping',
      label: 'Prototyping',
      overview:
        'I made the multiple-payment flow clickable, using Figma AI to prototype it quickly, and tested it with our ' +
        'engineers and customer service team. Their feedback shaped the flows below.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Multiple Payments',
              // 4 of the 8 screens: invoice type, carrier, the split payment, and done.
              steps: steps(
                'multiple-payments',
                [
                  'Pick the invoice type on the same screen as the payment',
                  'For a mobile carrier, scan the customer’s barcode or type it in',
                  'Cash and vouchers can pay part; card, LINE Pay or JKOPAY pays the rest',
                  'Paid, with the change shown clearly',
                ],
                [1, 2, 5, 7],
              ),
              columns: 3,
              description:
                'Cashiers won’t get step-by-step instructions, so I tested whether people could split a payment without ' +
                'being taught. I tried several payment layouts to find the one that confused people least. Engineers ' +
                'added that some of our clients need to mix payment types.',
            },
            {
              label: 'Bulk Order Pickup',
              steps: steps('bulk-order', [
                'The cashier enters the member at checkout',
                'A reminder says their bulk order has arrived',
                'Find the customer by the last digits of their phone',
                'Tick the orders that arrived and add them to the cart',
              ]),
              description:
                'When a member with a bulk order is entered, a reminder pops up. The cashier finds the customer by the ' +
                'last digits of their phone number, picks the orders that have arrived and adds them to the cart.',
            },
            {
              label: 'Online Orders',
              image: protoOnlineOrders,
              description:
                'One screen for every delivery platform: a colored edge shows the source, new and accepted orders sit in ' +
                'two columns, and each card leads with the order number, pickup time and items.',
            },
          ],
        },
      ],
    },
    {
      id: 'before-after',
      label: 'Before & After',
      overview:
        'The full POS isn’t going away: it stays with stores that use POS hardware. This compares how it looked on a ' +
        'tablet with the new tablet version, a simpler option for owners who use their own tablet.',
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
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview:
        'The finished tablet POS, for food & beverage and retail stores. Search results show each item’s category ' +
        'color and price, item actions sit in large round buttons, and a new online order pops up with a countdown ' +
        'to its pickup time.',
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
  ],
  wrapUp:
    'There are a lot of POS designs out there, and many share a similar layout, yet not every one is simple and easy to ' +
    'use. With this project I challenged myself to question whether those common layouts are really the best. Because ' +
    'of time limits, this first version covers the basic POS functions, kept simple. In internal testing, our team ' +
    'could complete sales without much of a learning curve, which I count as the real success. Next, I’d like to bring ' +
    'more into the tablet itself, like clocking in, adding products and setting discounts directly in the POS instead ' +
    'of the back office, so a store can run everything from one tablet.',
};
