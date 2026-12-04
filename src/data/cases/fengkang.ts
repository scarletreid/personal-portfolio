import coverBanner from '../../assets/cases/fengkang/cover-banner-v10.png';
import competitorBoard from '../../assets/cases/fengkang/research/competitor-home-screens.webp';
import oldAppAudit from '../../assets/cases/fengkang/old-app-audit-v2.webp';
import richMenuPair from '../../assets/cases/fengkang/experiments/rich-menu-pair.jpg';
import oldMyTickets from '../../assets/cases/fengkang/old/my-tickets-v2.webp';
import oldRecords from '../../assets/cases/fengkang/old/records-v2.webp';
import oldShop from '../../assets/cases/fengkang/old/shop-v3.webp';
import oldMyPage from '../../assets/cases/fengkang/old/my-page-v3.webp';
import newMyVouchers from '../../assets/cases/fengkang/new/my-vouchers-3x.webp';
import newTicketHistory from '../../assets/cases/fengkang/new/ticket-history.webp';
import newShop from '../../assets/cases/fengkang/new/shop-3x.webp';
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
import twoPurchaseColors from '../../assets/cases/fengkang/experiments/two-purchase-colors.webp';
import twoTabsEarly from '../../assets/cases/fengkang/experiments/two-tabs-early.webp';
import voucherPagePair from '../../assets/cases/fengkang/experiments/voucher-page-pair.webp';
import lineChatBarcode from '../../assets/cases/fengkang/cover/line-rich-menu-v2.png';
import newMyPage from '../../assets/cases/fengkang/new/my-page.webp';
import myPageSketch from '../../assets/cases/fengkang/experiments/my-page-1.jpg';
import type { CaseStudy, FlowStep } from '../case-types';

// Prototype screens, cropped one per file from the flow strips in prototypes/ (e.g. steps/send-voucher-3.webp).
const stepImages = import.meta.glob<{ default: ImageMetadata }>('../../assets/cases/fengkang/prototypes/steps/*.webp', {
  eager: true,
});
/** steps('send-voucher', ['caption 1', 'caption 2', ...]); start a caption with "or:" for an alternative outcome. */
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
  title: 'A supermarket app in LINE that makes the next step clear',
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
    'Many of this supermarket’s shoppers are older, so I couldn’t design only for young, tech-savvy users. ' +
    'Over four months, I redesigned the whole customer side as a LINE app, from home to checkout, vouchers ' +
    'and account, with a clear next step on each screen. I worked with two to three engineers on the front ' +
    'end and back office.',
  sections: [
    {
      id: 'context',
      label: 'Context',
      title: 'Unfamiliar names and a messy structure confused shoppers',
      overview:
        'In 2025, the old app was rated 2.2 on the App Store and 2.8 on Google Play. Store clerks often had to ' +
        'teach older shoppers how to use it, so each screen needed one clear next step. Almost everyone in Taiwan ' +
        'already uses LINE, so we moved shopping there, with no download needed. With only four months from ' +
        'design to launch, there was no time to interview our client’s real customers. We did internal user ' +
        'interviews instead, and I read reviews, studied competitor apps and tested the old app myself.',
      modules: [
        {
          type: 'research',
          items: [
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
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      title: 'The finished LINE app, launched in January 2026',
      overview:
        'It opens from the LINE chat, keeps vouchers and one-time orders apart, and gives each voucher ' +
        'large, clear actions. These five decisions shaped the design.',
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
    {
      id: 'two-purchases',
      label: 'Two Purchases',
      kicker: 'Key decision 1',
      title: 'Keep vouchers and one-time orders apart',
      overview:
        'The client asked to combine them in one place. But when I tested their old app internally, people ' +
        'got confused about which was which. I shared this with the client and suggested keeping them apart, ' +
        'with simpler names so people understand what each button is for.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Shop',
              before: oldShop,
              after: newShop,
              beforeText: 'Two similar tabs, with one shared cart.',
              afterText: 'A clear switch at the top separates them. Each has its own tab in the cart, so the two never mix.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Early idea: two tabs',
              image: twoTabsEarly,
              description:
                'Sketches on the left, early digital screens on the right. I tried two tabs at the top, one for all products and one for drinks. **At first, both were green.**',
            },
            {
              title: 'Green and orange',
              image: twoPurchaseColors,
              description:
                '**One-time orders are green, and vouchers are orange.** The different colors make it easier for shoppers to see that they’re two different kinds of purchase.',
            },
          ],
        },
      ],
    },
    {
      id: 'member-barcode',
      label: 'Member Barcode',
      kicker: 'Key decision 2',
      title: 'Show the member barcode in the LINE chat',
      overview:
        'Shoppers need their member barcode at checkout, so they shouldn’t have to open a new page to find ' +
        'it. Now they tap one button in the LINE menu, and their barcode and points appear in the chat.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'The member barcode in the LINE chat',
              image: lineChatBarcode,
              description:
                '**One tap in the LINE menu** shows the barcode and points in the chat.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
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
          ],
        },
      ],
    },
    {
      id: 'voucher-status',
      label: 'Voucher Status',
      kicker: 'Key decision 3',
      title: 'Choose the voucher first, then what to do with it',
      overview:
        'Before, the Send and Redeem buttons were too small, and all one-time orders and vouchers were ' +
        'combined in one place. Now shoppers choose a voucher and how many. Only then do Send and Redeem ' +
        'appear, as large buttons. Anything waiting on them is one tab away, in Pending.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'My Vouchers',
              before: oldMyTickets,
              after: newMyVouchers,
              beforeText:
                'Every voucher had small Send and Redeem buttons side by side, and what happened to a voucher was hidden ' +
                'behind a Records link.',
              afterText:
                'Choose a voucher and how many first, and Send and Redeem then appear as large buttons. Anything waiting on you ' +
                'is one tab away, in Pending.',
            },
          ],
        },
        {
          type: 'media-tabs',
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
              label: 'Accept a Voucher',
              steps: steps('accept-voucher', [
                'Pending shows vouchers sent to you, to accept or decline',
                'Vouchers you sent show here too and can be recalled',
                'or: When nothing is pending, the empty state says so',
                'or: With no vouchers yet, it points shoppers to the shop',
              ]),
              description:
                'Vouchers sent to you wait in Pending, to accept or decline, and vouchers you sent show there too and can be ' +
                'recalled. When nothing is pending, the mascot says so.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Sketches and button designs',
              image: voucherPagePair,
              description:
                'Sketches on the left, early digital designs on the right. I tried different ways to choose a voucher and how many to use, then send or redeem it. **In the final design, Send and Redeem appear only after shoppers choose a voucher.**',
            },
          ],
        },
      ],
    },
    {
      id: 'voucher-history',
      label: 'Voucher History',
      kicker: 'Key decision 4',
      title: 'Put every voucher’s history in one list',
      overview:
        'The old records repeated the same voucher name and date, with gifts on a separate tab. It was hard ' +
        'to tell what had happened. Now each purchase, redemption and gift has a colored tag, a date and a ' +
        'clear + or − count.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Voucher History',
              before: oldRecords,
              after: newTicketHistory,
              beforeText: 'The same details repeated, with gifts on a separate tab.',
              afterText: 'One list, with a tag and count for each. Tabs filter by type.',
            },
          ],
        },
      ],
    },
    {
      id: 'my-account',
      label: 'My Account',
      kicker: 'Key decision 5',
      title: 'Show points and order counts right away in My Account',
      overview:
        'In the old page, points were in a thin bar, and shoppers had to open other pages to check their ' +
        'orders. I redesigned it to be easier to understand, so they can see their points and how many ' +
        'orders they have without opening each page.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'My Account',
              before: oldMyPage,
              after: newMyPage,
              beforeText: 'Points in a thin bar, above a long list of similar rows.',
              afterText: 'Points come first and are easy to see. The numbers of pre-orders and vouchers are right below.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'My Account sketches',
              image: myPageSketch,
              description:
                'I tried different ways to arrange the member barcode, points, vouchers and settings, so **the most important and most-used items come first**.',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'Launched in January 2026, with a satisfied client',
      overview:
        'Shoppers get faster, safer checkout and quicker access to their account and barcodes, with nothing to ' +
        'download. Keeping vouchers and one-time orders apart made the most confusing part of the old app clear.',
      modules: [
        {
          type: 'findings',
          heading: 'Other results:',
          feedback: true,
          findings: [
            { insight: 'Client feedback', evidence: 'The client found the redesign more direct.' },
            { insight: 'More ways to pay', evidence: 'Checkout has more payment options than before.' },
          ],
        },
      ],
    },
  ],
  wrapUpKicker: 'Reflections',
  wrapUpTitle: 'Test assumptions with customers earlier',
  wrapUp:
    'This project showed me the gap between stakeholder assumptions and how people actually understand an ' +
    'app. Next time, I’d advocate for earlier customer testing to validate those assumptions.',
};
