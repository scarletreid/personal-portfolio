// Hand sketches (scanned, turned upright, scanner marks removed): five of the 13 pages.
import customerFlowSketch from '../../assets/cases/golf-self-checkout/experiments/customer-flow.webp';
import checkoutFlowSketch from '../../assets/cases/golf-self-checkout/experiments/checkout-flow.webp';
import invoiceTypeSketch from '../../assets/cases/golf-self-checkout/experiments/invoice-type.webp';
import errorStatesSketch from '../../assets/cases/golf-self-checkout/experiments/error-states.webp';
import leavingWithBagsSketch from '../../assets/cases/golf-self-checkout/experiments/leaving-with-bags.webp';
// Final Design: six kiosk screens from Figma (自助結帳系統 page), in order (npm run cover -- scripts/covers/golf-final.json).
import finalFlow from '../../assets/cases/golf-self-checkout/final/flow-v2.png';
import type { CaseStudy } from '../case-types';

/*
 * Golf Self-Checkout (高爾夫球自助結帳): the company's own product, a new touchscreen kiosk, now in use.
 * Figma: https://www.figma.com/design/ntARxGCDP7JGGTSL1LFuNM (read only when asked; the Figma plan has a call limit).
 * Filled in one section at a time; every [bracketed] line is still to be written.
 */
export const golfSelfCheckout: CaseStudy = {
  slug: 'golf-self-checkout',
  name: 'Golf Self-Checkout',
  year: 2025,
  tag: 'Kiosk',
  // Final Design flow for now, until this case gets its own header video.
  headerImage: finalFlow,
  title: 'A self-checkout kiosk that golfers of every age can finish without getting stuck',
  meta: [
    { label: 'GOAL', value: 'Let golfers of every age check out on their own, quickly and clearly' },
    { label: 'USERS', value: 'Golfers paying before they leave the course' },
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TEAM', value: 'Me + 1 front-end engineer + 1 back-end engineer' },
    { label: 'TIMELINE', value: 'Nov 25 – Dec 18, 2025' },
    { label: 'TOOLS', value: 'Figma' },
  ],
  summary:
    'A new self-checkout kiosk, built as our company’s own product and now in use at golf courses. When golfers ' +
    'finish their round, they pay for everything on one touchscreen before they leave: green fees, range balls, ' +
    'rentals, and even the restaurant. Golfers of all ages use it, often only once, so there was no time for a ' +
    'learning curve. The design focused on being simple and direct, so nobody gets stuck wondering what’s next, ' +
    'while staying transparent about every charge.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'There were no kiosks yet: the courses paid with a POS at the front desk. So we went to a course and asked ' +
        'everyone involved how checkout works today, and I mapped the current flow step by step.',
      modules: [
        {
          type: 'research',
          // Images still to come: the current user flow, and the golf references.
          items: [
            {
              imageAlt: 'The current checkout flow at the golf course, mapped step by step.',
              methods: ['Interviews'],
              title: 'Site Visit & Staff Interviews',
              summary:
                'I visited a course and talked with the staff and receptionists. Each area, like the range, rentals ' +
                'and the restaurant, records its own charges in the POS, and golfers pay them all at the front desk ' +
                'when they finish. I mapped the current flow to count how many steps one payment takes.',
            },
            {
              imageAlt: 'Self-checkout and payment screens from other golf courses, for reference.',
              methods: ['Competitor'],
              title: 'Other Golf Courses',
              summary:
                'Looked at how other golf courses handle checkout and self-service payment, to see what golfers ' +
                'might already be used to.',
            },
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'Everyone pays at the same time.',
              evidence: 'Golfers finish around the same time and pay at one POS counter, so they end up waiting in line.',
              soWhat: 'Let golfers pay on their own at a kiosk, so there’s no line to wait in.',
            },
            {
              insight: 'Staff spend their time taking payments.',
              evidence:
                'Receptionists handle every payment by hand, instead of the work that needs a person.',
              soWhat: 'Self-checkout handles the routine payments, and staff step in only when something goes wrong.',
            },
            {
              insight: 'Charges are spread across areas.',
              evidence:
                'Each area records its own charges, and the current flow takes many steps to complete one payment.',
              soWhat: 'Bring every charge onto one bill that golfers scan once, with as few steps as possible.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview:
        'I mapped the golfer’s whole day first, then sketched each kiosk screen, paying as much attention to what ' +
        'happens when something goes wrong as to the happy path.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Customer Flow',
              image: customerFlowSketch,
              description:
                'The golfer’s day, from a LINE reminder and express check-in, to rentals, score tracking and ordering ' +
                'food. **Every charge is recorded to one account for the day**, so a single checkout covers everything.',
            },
            {
              title: 'Checkout Flow',
              image: checkoutFlowSketch,
              description:
                'Scan the QR code on the bill, choose an invoice, choose how to pay, then tap the card. **One step per ' +
                'screen, with one clear button**, so nobody stops to wonder what’s next.',
            },
            {
              title: 'Invoice Type',
              image: invoiceTypeSketch,
              description:
                'Layouts for choosing the invoice (發票) type. **The default is ready and on top**, so most golfers just ' +
                'confirm and move on.',
            },
            {
              title: 'When Something Goes Wrong',
              image: errorStatesSketch,
              description:
                'What if the card is charged but the system fails? **Every error says what happened and what to do ' +
                'next**, usually to contact staff right away, and shows the transaction details staff need.',
            },
            {
              title: 'Leaving With Your Bags',
              image: leavingWithBagsSketch,
              description:
                'Golfers can only take their bags home once they’ve paid. **The receipt doubles as proof of payment**, ' +
                'so the caddie can hand over the right bags.',
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping',
      label: 'Prototyping',
      overview: '[Prototyping: the checkout flow.]',
      modules: [],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview:
        'The finished kiosk, from start to finish: start the payment, scan the QR code on the fee card, check the ' +
        'bill, choose an invoice, pay by card, and collect the receipt. Every screen has one main button, and the ' +
        'last one reminds golfers to bring the receipt to collect their golf bags.',
      modules: [
        {
          type: 'collage',
          hero: finalFlow,
          heroAlt:
            'Six kiosk screens in a row on dark green: the start screen, scan your fee card, the bill (TWD 4272), ' +
            'invoice options, payment by card, and payment complete with a reminder to take the receipt.',
          pieces: [],
        },
      ],
    },
  ],
  wrapUp: '[Wrap-up: the result, and what I learned.]',
};
