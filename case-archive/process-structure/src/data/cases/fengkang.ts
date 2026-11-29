import coverBanner from '../../assets/cases/fengkang/cover-banner-v10.png';
import competitorBoard from '../../assets/cases/fengkang/research/competitor-home-screens.webp';
import oldAppAudit from '../../assets/cases/fengkang/old-app-audit-v2.webp';
import richMenuPair from '../../assets/cases/fengkang/experiments/rich-menu-pair.jpg';
import preorderPair from '../../assets/cases/fengkang/experiments/preorder-pair.jpg';
import redeemPair from '../../assets/cases/fengkang/experiments/redeem-pair.jpg';
import refundSketch from '../../assets/cases/fengkang/experiments/refund-flow-1.jpg';
import myPageSketch from '../../assets/cases/fengkang/experiments/my-page-1.jpg';
import oldMyTickets from '../../assets/cases/fengkang/old/my-tickets-v2.webp';
import oldRecords from '../../assets/cases/fengkang/old/records-v2.webp';
import oldShop from '../../assets/cases/fengkang/old/shop-v3.webp';
import oldMyPage from '../../assets/cases/fengkang/old/my-page-v3.webp';
import newMyVouchers from '../../assets/cases/fengkang/new/my-vouchers.webp';
import newTicketHistory from '../../assets/cases/fengkang/new/ticket-history.webp';
import newShop from '../../assets/cases/fengkang/new/shop.webp';
import newMyPage from '../../assets/cases/fengkang/new/my-page.webp';
import finalPhones from '../../assets/cases/fengkang/final/phones-upright-v2.png';
import cropRichMenu from '../../assets/cases/fengkang/final/crop-rich-menu.png';
import cropVoucherActions from '../../assets/cases/fengkang/final/crop-voucher-actions.png';
import mascotNothingPending from '../../assets/cases/fengkang/final/mascots/nothing-pending.webp';
import mascotPurchaseSuccess from '../../assets/cases/fengkang/final/mascots/purchase-success.webp';
import mascotPurchaseFailed from '../../assets/cases/fengkang/final/mascots/purchase-failed.webp';
import mascotVoucherSent from '../../assets/cases/fengkang/final/mascots/voucher-sent.webp';
import mascotNumberNotFound from '../../assets/cases/fengkang/final/mascots/number-not-found.webp';
import mascotRefundSent from '../../assets/cases/fengkang/final/mascots/refund-sent.webp';
import cropEmptyTickets from '../../assets/cases/fengkang/final/crop-empty-tickets-v5.png';
import type { ImageMetadata } from 'astro';
import type { CaseStudy, FlowStep } from '../case-types';

// Prototype screens, cropped one per file from the flow strips in prototypes/ (e.g. steps/refund-3.webp).
const stepImages = import.meta.glob<{ default: ImageMetadata }>('../../assets/cases/fengkang/prototypes/steps/*.webp', {
  eager: true,
});
/** steps('refund', ['caption 1', 'caption 2', ...]); start a caption with "or:" for an alternative outcome. */
const steps = (flow: string, captions: string[]): FlowStep[] =>
  captions.map((c, i) => ({
    image: stepImages[`../../assets/cases/fengkang/prototypes/steps/${flow}-${i + 1}.webp`].default,
    caption: c.replace(/^or:\s*/, ''),
    or: c.startsWith('or:'),
  }));

/*
 * Supermarket app (client name shown for now): real client work.
 * The old native app was moved into a LINE app opened from the official account's
 * rich menu, so shoppers no longer download a separate app.
 */
export const fengkang: CaseStudy = {
  slug: 'supermarket-app',
  name: 'Supermarket App',
  year: 2026,
  tag: 'LINE App',
  title: 'Moving a supermarket app into LINE, from home to checkout, vouchers and account',
  // Made with: npm run cover -- scripts/covers/fengkang.json
  headerImage: coverBanner,
  // Shown instead of headerImage: a phone playing the recording, beside the title and meta squares.
  // Animated in Figma (file HGd5qZou21udhrpaS7GUWc, page "Hero Video", frame 2018:597; real 楓康 name and logos, clocks all 5:25), exported and compressed to ~2.4 MB.
  headerVideo: {
    src: '/videos/fengkang/hero-v4.mp4',
    poster: '/videos/fengkang/hero-v4.jpg',
    bg: 'radial-gradient(circle at 15% 15%, #1c5233 0, transparent 55%), radial-gradient(circle at 90% 90%, #1c5233 0, transparent 50%), #0a1f13',
  },
  meta: [
    { label: 'GOAL', value: 'Shop without downloading an app' },
    { label: 'CLIENT', value: 'Fengkang Supermarket, Taiwan' },
    { label: 'ROLE', value: 'Product Designer, customer side' },
    { label: 'TIMELINE', value: 'Oct 2025 – Jan 2026' },
    { label: 'TOOLS', value: 'Figma, ChatGPT (wording, mascots)' },
  ],
  summary:
    'The supermarket’s old mobile app was hard to use, felt dated, and had to be maintained twice, for iOS and Android. ' +
    'Since almost everyone in Taiwan already uses LINE, we moved the shopping experience into a LINE app opened from the ' +
    'official account’s rich menu: no download needed. Over four months I redesigned the whole customer side, from home ' +
    'to product, online ordering, vouchers and account, working with two to three engineers on the front end and back office. ' +
    'I designed around the client’s and stakeholders’ needs, and around the fact that many of its shoppers are older, ' +
    'not just young, tech-savvy users.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'In 2025 the old app was rated just 2.2 on the App Store and 2.8 on Google Play. With only four months from design to ' +
        'launch, there was no time for user interviews, so I studied competitor apps, read app store reviews, and used the old ' +
        'app myself to find its pain points.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: competitorBoard,
              imageAlt:
                'Whiteboard of supermarket and convenience store app home screens (7-Eleven, FamilyMart, PX Mart, Carrefour, ' +
                'Simple Mart and more) with sticky notes on what works and what doesn’t.',
              methods: ['Competitor', 'Reviews'],
              title: 'Competitor Research',
              summary:
                'Found the pros and cons of each app’s UX and UI myself, and read what people said about them on the App Store ' +
                'and Google Play. I learned the logic of the most-used apps, so shoppers don’t have to learn much when using ours.',
            },
            {
              image: oldAppAudit,
              imageAlt:
                'Two screens of the old app with problem spots outlined. My Vouchers: voucher status is hidden behind a small ' +
                'Records link. Transfer: the phone number field, the one next step, sits under a long block of warnings.',
              methods: ['Reviews', 'Self-testing'],
              title: 'Internal App Research',
              summary:
                'Read the old app’s reviews to find its pros and cons, and used it myself to find the pain points and define the ' +
                'problem.',
            },
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'The app was unstable.',
              evidence: 'Failed installs and sign-ups.',
              soWhat: 'Move into LINE, so there’s nothing to download.',
            },
            {
              insight: 'The layout didn’t show the next step.',
              evidence: 'Store clerks often had to teach older shoppers how to use the app and find the filters.',
              soWhat: 'One clear next step per screen, readable for older shoppers.',
            },
            {
              insight: 'Voucher logic was indirect.',
              evidence: 'Voucher status wasn’t clearly shown; it took time to work out what each page was telling you.',
              soWhat: 'Show each voucher’s status clearly.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview: 'The directions I explored before settling on the final design.',
      modules: [
        {
          type: 'carousel',
          // Hand sketches; where a digital version exists it sits on the right (the *-pair images).
          // More pages are saved in assets/cases/fengkang/experiments/.
          slides: [
            {
              title: 'Rich Menu',
              image: richMenuPair,
              description:
                '**The most-used buttons are placed where they’re most visible and easiest to reach for right-handed ' +
                'shoppers.** The menu is drawn in the style of the brand’s cute mascot and signature green, with colors ' +
                'taken from my in-store moodboard. ' +
                'Sketch on the left, digital on the right.',
            },
            {
              title: 'Vouchers & Online Orders',
              image: preorderPair,
              description:
                '**A clear separation between one-time purchases and vouchers** bought in bulk for later, so shoppers know there ' +
                'are two kinds of purchase and that each is used differently. Sketch on the left, digital on the right.',
            },
            {
              title: 'Redeeming Vouchers',
              image: redeemPair,
              description:
                '**Guiding shoppers step by step when they use a voucher**: which vouchers they have, how many uses are left, and ' +
                'clear success and error states, so sending a voucher or exchanging a coupon feels easy. ' +
                'The mascot illustrations on these screens were generated with ChatGPT.',
            },
            {
              title: 'Refund Flow',
              image: refundSketch,
              description:
                'The old app had no refunds at all. Now shoppers can **easily find the refund button from their order history**.',
            },
            {
              title: 'My Page',
              image: myPageSketch,
              description:
                'Arranging the member barcode, points, vouchers and settings so **the most important information and most-used ' +
                'items, such as points, come first**.',
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping',
      label: 'Prototyping',
      overview: 'The key flows, each prototyped in Figma and tested internally with the team.',
      modules: [
        {
          type: 'media-tabs',
          // One flow per tab; images go in assets/cases/fengkang/prototypes/.
          tabs: [
            {
              label: 'Redeem a Voucher',
              steps: steps('redeem-voucher', [
                'Open My Vouchers to see what you have',
                'Select one, set how many, then tap Redeem',
                'Show both barcodes in store before the timer runs out',
                'A friendly screen confirms it’s done',
              ]),
              description:
                'Pick a voucher and how many to use, tap Redeem, and show the barcode in store before the timer runs out. ' +
                'A friendly screen confirms it’s done.',
            },
            {
              label: 'Accept a Voucher',
              steps: steps('accept-voucher', [
                'Pending shows vouchers sent to you, to accept or decline',
                'Vouchers you sent show here too and can be recalled',
                'or: When nothing is pending, the empty state says so',
                'or: With no vouchers yet, it points shoppers to the shop',
              ]),
              description:
                'Vouchers sent to you wait in Pending, to accept or decline. Vouchers you sent show there too and can be ' +
                'recalled. When nothing is pending, the mascot says so.',
            },
            {
              label: 'Send a Voucher',
              steps: steps('send-voucher', [
                'Enter the other member’s mobile number',
                'Check the details and confirm',
                'Sent: the voucher reaches them automatically',
                'or: Sending failed, with a nudge to try again',
                'or: The number can’t be found, so check it again',
              ]),
              description:
                'Enter the other member’s mobile number, check the details and confirm. Clear screens for success, failure ' +
                'and a number that can’t be found.',
            },
            {
              label: 'Refund',
              steps: steps('refund', [
                'On the order details, tap Request a refund',
                'Pick the items and how many',
                'Give a reason; the money goes back to the original payment',
                'The request is sent and someone will follow up',
                'Order history marks the order as under review',
                'The order shows its refund request and status',
              ]),
              description:
                'From the order details, tap Request a refund, pick the items and how many, give a reason, and the money goes ' +
                'back to the original payment method. The order then shows its refund status in order history.',
            },
            {
              label: 'Purchase a Product',
              steps: steps('purchase-product', [
                'Browse the shop by category',
                'Open a product and add it to the cart',
                'Review the cart and check out',
                'Choose an invoice and a payment method, then confirm',
                'The purchase is successful',
                'or: The purchase failed, with a nudge to try again',
              ]),
              description:
                'Browse the shop, open a product, add it to the cart, then confirm the order with an invoice and a choice of ' +
                'LINE Pay, Apple Pay, JKOPAY or credit card. The purchase ends with a clear success or failure screen.',
            },
          ],
        },
      ],
    },
    {
      id: 'before-after',
      label: 'Before & After',
      overview: 'From a native app to LINE, screen by screen.',
      modules: [
        {
          type: 'compare-tabs',
          // Each old screen next to the new screen for the same task.
          tabs: [
            {
              label: 'My Vouchers',
              before: oldMyTickets,
              after: newMyVouchers,
              beforeText:
                'Every voucher had small Send and Redeem buttons side by side, and what happened to a voucher was hidden ' +
                'behind a Records link.',
              afterText:
                'Choose a voucher and how many first; Send and Redeem then appear as large buttons. Anything waiting on you ' +
                'is one tab away, in Pending.',
            },
            {
              label: 'Voucher History',
              before: oldRecords,
              after: newTicketHistory,
              beforeText:
                'Records listed the same voucher name and pickup date over and over, with gifts on a separate tab, so it was ' +
                'hard to tell what had happened to a voucher.',
              afterText:
                'Voucher History shows every purchase, redemption and gift in one list, each with a colored tag, its date and ' +
                'a clear + or − count. Tabs filter by type.',
            },
            {
              label: 'Shop',
              before: oldShop,
              after: newShop,
              beforeText:
                'Vouchers (bought in bulk, sent and picked up in batches) and one-time purchases sat side by side as two ' +
                'tabs, with nothing saying they were different kinds of purchase. They also shared one cart, so putting a ' +
                'voucher and a one-time purchase in it together ended in an error.',
              afterText:
                'A clear switch at the top separates one-time purchases, picked up at one chosen store, from vouchers, ' +
                'redeemed in batches at any store. The cart has its own tab for each, so the two never mix.',
            },
            {
              label: 'My Page',
              before: oldMyPage,
              after: newMyPage,
              beforeText:
                'Points sat in a thin bar, and everything else was a long list of seven rows that all looked equally ' +
                'important.',
              afterText:
                'Points come first, with what expires and when, and a button to send them. Pre-orders and batch vouchers ' +
                'show their counts right below, then purchase records and profile.',
            },
          ],
          notes: [
            {
              title: 'New: Refunds',
              body: 'The old app had no refunds at all. Now shoppers can request one from their order history.',
            },
            {
              title: 'Client Feedback',
              body:
                'The client was satisfied: the redesign is more direct. They asked to combine vouchers and one-time orders ' +
                'into one place. But when I tested their old app internally, people got confused about which coupon was for ' +
                'bulk vouchers and which was for a single purchase, so I suggested keeping them apart. They also kept their ' +
                'own page names.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview: 'The finished LINE app, launched at the end of January 2026.',
      modules: [
        {
          type: 'collage',
          // Phones made with: npm run cover -- scripts/covers/fengkang-final.json
          hero: finalPhones,
          heroAlt: 'Three upright phones on dark green: the cart, the LINE chat with the rich menu, and the voucher redeem barcodes.',
          pieces: [
            {
              image: cropRichMenu,
              alt: 'The LINE rich menu: six mascot tiles for account, shop, notifications, purchase records, member barcode and vouchers.',
            },
            {
              image: cropVoucherActions,
              alt: 'A selected voucher with its quantity stepper, above the large Send and Redeem buttons.',
            },
            {
              image: cropEmptyTickets,
              alt: 'Empty My Vouchers page: the drink cup mascot asks if you haven’t ordered a drink yet, below the Shop button.',
            },
          ],
        },
        {
          type: 'cards',
          // Cut from the prototype screens (prototypes/steps/).
          heading: 'Mascots',
          description:
            '**Cute mascots give the app more life and character.** Empty pages, successes and errors each get their own ' +
            'mascot, so even a failed purchase feels friendly instead of cold.',
          items: [
            { image: mascotPurchaseSuccess, caption: 'Purchase successful' },
            { image: mascotPurchaseFailed, caption: 'Purchase failed' },
            { image: mascotVoucherSent, caption: 'Voucher sent' },
            { image: mascotNumberNotFound, caption: 'Number not found' },
            { image: mascotRefundSent, caption: 'Refund sent' },
            { image: mascotNothingPending, caption: 'Nothing pending' },
          ],
        },
      ],
    },
  ],
  wrapUp:
    'The new LINE app gives shoppers a faster and safer checkout with more payment options, and quicker access to their ' +
    'account and barcodes without downloading anything. The system is now very direct, built around what shoppers ' +
    'actually need, and keeping vouchers and one-time orders apart made the most confusing part of the old app clear. ' +
    'Both the client and I were happy with how it turned out. ' +
    'If I did it again, I would push harder to talk to real shoppers. With the tight timeline, the team decided ' +
    'interviews weren’t worth the time, and I went along with it. Looking back, even a few short talks with shoppers, ' +
    'especially older ones, would have given me better feedback than reviews and internal tests alone.',
};
