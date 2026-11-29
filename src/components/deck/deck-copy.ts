/**
 * Short text for the slide deck, cut down from each case study (src/data/cases), by slug.
 * When a case changes on the site, check its lines here too.
 */
interface DeckCopy {
  /** Cover: what the project is, in one or two sentences. */
  intro: string;
  /** Key findings: up to three. The case pages no longer list these. */
  findings: { insight: string; soWhat: string }[];
  /** Final design: one caption line. */
  final: string;
  /** Reflection: the one thing to remember. *Stars* mark the italic words. */
  takeaway: string;
  /** Reflection: the result, and what comes next. */
  note: string;
}

export const deckCopy: Record<string, DeckCopy> = {
  'smart-purchasing': {
    intro:
      'AI recommends how much each café or drink shop should order. I redesigned both sides, the supplier’s and the shops’, so each recommendation leads to a clear action.',
    findings: [
      {
        insight: 'Too much text.',
        soWhat: 'Keep only the words that help the decision.',
      },
      {
        insight: 'No sense of what matters most.',
        soWhat: 'Make the key number, like the suggested amount, the most visible.',
      },
      {
        insight: 'Technical names users don’t understand.',
        soWhat: 'Rename everything in plain words a shop owner already uses.',
      },
    ],
    final: 'Every suggestion comes with its circumstances and a clear next decision.',
    takeaway: 'Designing with AI works best when I tell it exactly what to *focus on.*',
    note: 'We had two weeks to show a working prototype. It’s still ongoing, so there are no results or client feedback yet. With more time, I’d refine the colors and style so the system feels more like its own.',
  },
  'pos-tablet': {
    intro:
      'Some store owners want a simple POS they can run on a tablet. I redesigned our existing one to work for both food & beverage and retail.',
    findings: [
      {
        insight: 'It was built for a bigger screen.',
        soWhat: 'Lay the screens out for a tablet, with larger buttons.',
      },
      {
        insight: 'Too many buttons for a first-time user.',
        soWhat: 'Show only what each step needs.',
      },
      {
        insight: 'The best competitors keep it simple.',
        soWhat: 'Fewer colors, clearer buttons, and one step at a time.',
      },
    ],
    final: 'Item actions sit in large round buttons, and a new online order pops up with a countdown to its pickup time.',
    takeaway: 'I challenged myself to question whether the *common* POS layouts are really the best.',
    note: 'In internal testing, our team could complete sales without much of a learning curve. Next, I’d like stores to clock in, add products and set discounts directly on the tablet.',
  },
  'supermarket-app': {
    intro:
      'The old app was hard to use and had to be maintained twice, for iOS and Android. I redesigned the customer side as a LINE app, with older shoppers in mind too.',
    findings: [
      {
        insight: 'The app was unstable.',
        soWhat: 'Move into LINE, so there’s nothing to download.',
      },
      {
        insight: 'The layout didn’t show the next step.',
        soWhat: 'One clear next step per screen, readable for older shoppers.',
      },
      {
        insight: 'Voucher logic was indirect.',
        soWhat: 'Show each voucher’s status clearly.',
      },
    ],
    final: 'The finished LINE app, launched at the end of January 2026.',
    takeaway: 'If I did it again, I would push harder to talk to *real shoppers.*',
    note: 'Checkout is faster and safer, with nothing to download, and both the client and I were happy with it. But we skipped interviews because time was tight. Even a few short talks, especially with older shoppers, would have given me better feedback than reviews and internal tests alone.',
  },
  'goods-receiving': {
    intro:
      'Warehouse and store staff check that every item and quantity matches the order. The company decided not to sell the system, so it wasn’t built. This case is about the process.',
    findings: [
      {
        insight: 'Receiving is one comparison.',
        soWhat: 'Put ordered and received side by side for every item.',
      },
      {
        insight: 'Scanning beats typing.',
        soWhat: 'Make scanning the main way in, with typing as a backup.',
      },
      {
        insight: 'Too many steps slow the work down.',
        soWhat: 'A fast flow with as few steps as possible, so no one gets stuck before the work is done.',
      },
    ],
    final: 'Scan a product, check its count, and scan the next one to confirm it. Undo and manual entry are always one tap away.',
    takeaway: 'Starting from zero, learning from what others *already do* helped the most.',
    note: 'I had never worked in receiving, so I had to learn it from scratch. Listening to people who do this job for real, and then finding a better way for them, made it a really fun project.',
  },
  'company-website': {
    intro:
      'My company works in government accounting, distribution and smart agriculture. I designed its official website and built it myself with Astro and Tailwind.',
    findings: [
      {
        insight: 'Every product jumped to a different site.',
        soWhat: 'One site with one navbar, and every product page on the same structure.',
      },
      {
        insight: 'All text, nothing to see.',
        soWhat: 'Lead each page with product and company visuals, and keep the text short.',
      },
      {
        insight: 'Functions weren’t explained.',
        soWhat: 'Give every product a clear section on its main functions.',
      },
    ],
    final: 'The homepage sends visitors straight to the three fields, and every product page follows the same structure.',
    takeaway: 'The old site made us look like a company that had *stopped moving.*',
    note: 'The hardest part was understanding the old site, then simplifying it into one structure for every product. That structure makes updates quick, and the site is still being updated more than a year after launch. Next, I’d add an animation to each system’s introduction.',
  },
  'online-order-system': {
    intro:
      'Customers pre-order for delivery or order in store. The system already existed, and I redesigned it to look more modern and guide them through each step.',
    findings: [
      {
        insight: 'No guidance on what to do next.',
        soWhat: 'Recommend the closest available store first, then give every page one clear next step.',
      },
      {
        insight: 'It looked too basic.',
        soWhat: 'Show a photo with every product, and a promo banner to make the menu feel alive.',
      },
      {
        insight: 'Too small for a phone.',
        soWhat: 'Design for the phone first, with bigger text and buttons that are easy to tap.',
      },
    ],
    final: 'The menu, promos and cart guide each order. Staff turn dishes on or off and accept new orders in one tap.',
    takeaway: 'A clear next step on every page mattered more than *any single screen.*',
    note: 'This was the first complex system I designed at my company. I also wrote the responsive CSS myself, which showed me how a design holds up on real screen sizes.',
  },
};
