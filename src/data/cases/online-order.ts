// Final Design: the customer and store sides together, web in browser windows plus phones
// (npm run cover -- scripts/covers/online-order-all.json).
import finalAll from '../../assets/cases/online-order/final/all-v2.png';
// Hand sketches (scanned, turned upright, scanner marks removed): five of the ~30 pages.
import menuSelectionSketch from '../../assets/cases/online-order/experiments/menu-selection.webp';
// Prototype screens, cut from the Figma file 線上點餐系統 (前台 / 後台). The menus use a plain promo banner in
// place of the placeholder banner (another brand's ad).
import protoPhoneMenu from '../../assets/cases/online-order/prototypes/phone-1-menu-3x.webp';
import protoPhoneCart from '../../assets/cases/online-order/prototypes/phone-2-cart-3x.webp';
import protoPhoneConfirm from '../../assets/cases/online-order/prototypes/phone-3-confirm.webp';
import protoPhoneProgress from '../../assets/cases/online-order/prototypes/phone-4-progress.webp';
import protoWebBranch from '../../assets/cases/online-order/prototypes/web-1-branch.webp';
import protoWebMenu from '../../assets/cases/online-order/prototypes/web-2-menu-clean.webp';
import protoWebCart from '../../assets/cases/online-order/prototypes/web-3-cart.webp';
import protoWebCheckout from '../../assets/cases/online-order/prototypes/web-4-checkout.webp';
import protoWebProgress from '../../assets/cases/online-order/prototypes/web-5-progress.webp';
import protoPcNewOrders from '../../assets/cases/online-order/prototypes/pc-1-new-orders.webp';
import protoPcAccept from '../../assets/cases/online-order/prototypes/pc-2-accept-wide.webp';
import protoPcSendOut from '../../assets/cases/online-order/prototypes/pc-3-send-out-wide.webp';
import protoPcMenu from '../../assets/cases/online-order/prototypes/pc-4-menu.webp';
import protoPcSettings from '../../assets/cases/online-order/prototypes/pc-5-settings.webp';
import protoMobileNewOrders from '../../assets/cases/online-order/prototypes/mobile-1-new-orders.webp';
import protoMobileAccept from '../../assets/cases/online-order/prototypes/mobile-2-accept.webp';
import protoMobileSendOut from '../../assets/cases/online-order/prototypes/mobile-3-send-out.webp';
import protoMobileRushHour from '../../assets/cases/online-order/prototypes/mobile-4-rush-hour.webp';
import protoMobileMenu from '../../assets/cases/online-order/prototypes/mobile-5-menu.webp';
// Old system (享訂 share order): marketing mockups of the old phone screens; Before & After crops are the page area only.
// Competitor boards (你訂, Ocard, Oddle Eats) with my notes; brand and store logos covered.
import competitors from '../../assets/cases/online-order/research/competitors-v2.webp';
import oldPhones from '../../assets/cases/online-order/before/old-phones-v2.webp';
// The old system as one drink shop used it: shop logos removed (喫茶 → 飲料), its green swapped for the
// old 享訂 orange, and the promo banner replaced by a plain block.
import oldMenu from '../../assets/cases/online-order/old-drink-shop/menu.webp';
// The same shop's web pages, cleaned the same way; the new web screens are cropped from the top to their shape.
import oldWebStores from '../../assets/cases/online-order/old-drink-shop/web-stores.webp';
import oldWebMenu from '../../assets/cases/online-order/old-drink-shop/web-menu.webp';
import newWebBranch from '../../assets/cases/online-order/prototypes/web-1-branch-compare.webp';
import newWebMenu from '../../assets/cases/online-order/prototypes/web-2-menu-clean-compare.webp';
import menuDetailsSketch from '../../assets/cases/online-order/experiments/menu-details.webp';
import confirmationSketch from '../../assets/cases/online-order/experiments/confirmation.webp';
import orderTrackingSketch from '../../assets/cases/online-order/experiments/order-tracking.webp';
import type { CaseStudy } from '../case-types';

/*
 * Online Order System: redesign of the existing ordering system for food & beverage clients.
 */
export const onlineOrder: CaseStudy = {
  slug: 'online-order-system',
  name: 'Online Order System',
  year: 2024,
  tag: 'Web Ordering',
  title: 'Online ordering that guides customers to the next step',
  // The menu page on a tablet, beside the title and meta squares. Screens exported from the Figma file
  // 線上點餐系統 (前台), with the placeholder banner (another brand's ad) replaced by a plain promo banner.
  // Looping phone video animated in Figma (線上點餐系統 file twN5cnnqNbMriS4vbnJBMt, page "Hero Video", frame "Overview").
  headerVideo: {
    src: '/videos/online-order/overview.mp4',
    poster: '/videos/online-order/overview.jpg',
    bg: 'radial-gradient(circle at 15% 15%, #1c3d9e 0, transparent 55%), radial-gradient(circle at 90% 90%, #1c3d9e 0, transparent 50%), #0a1233',
  },
  meta: [
    { label: 'GOAL', value: 'Guide customers through ordering' },
    { label: 'USERS', value: 'Customers of food & beverage stores' },
    { label: 'ROLE', value: 'Product Designer, plus front-end CSS and responsive layout' },
    { label: 'TEAM', value: 'Me + 2 front-end engineers + 1 back-end engineer' },
    { label: 'TIMELINE', value: 'May 2023 – May 2024' },
    { label: 'TOOLS', value: 'Figma, VS Code' },
  ],
  summary:
    'Everyone knows how online ordering works, so the challenge wasn’t the idea, but making it smooth and ' +
    'able to guide people. I redesigned our existing system for food & beverage stores, where customers ' +
    'can pre-order for delivery or order in store. I also wrote the responsive CSS, working with three ' +
    'engineers.',
  sections: [
    {
      id: 'context',
      label: 'Context',
      title: 'The old system worked, but didn’t show the next step',
      overview:
        'Customers had to choose a store before anything else, which was different from the ordering ' +
        'systems they knew. When I tested it, it took time to work out which button to press next. ' +
        'Products had no pictures, and on a phone, where most people order, some text and buttons were too ' +
        'small.',
      modules: [
        {
          type: 'research',
          items: [
            {
              image: oldPhones,
              imageAlt: 'Three phone screens of the old 享訂 share order system: sign in with a phone number, a menu of names and prices, and a checkout form.',
              methods: ['Self-testing'],
              title: 'Internal Testing',
              summary:
                'Went through the existing system myself. It took time to work out which button to press next, because ' +
                'nothing guided the way and the flow was different from what people are used to. Products had no ' +
                'pictures, and on a phone, where most people order, some text and buttons were too small to read or tap.',
            },
            {
              image: competitors,
              imageAlt:
                'Four boards of screenshots from three online ordering systems, with handwritten notes: find a brand ' +
                'or place, choose items in pop-up windows, then confirm; group ordering; and no sign-up needed.',
              methods: ['Competitor'],
              title: 'Competitor Research',
              summary:
                'Studied three online ordering systems: 你訂, Ocard and Oddle Eats. Most follow the same path: find a ' +
                'store, choose items in a pop-up, then confirm. Some let friends order together in one group, and one ' +
                'lets customers order without signing up.',
            },
          ],
        },
      ],
    },
    {
      id: 'final-design',
      label: 'Final Design',
      title: 'One system for customers and stores',
      overview:
        'On the left is the customer side, where the menu, promos and cart guide each order. On the right ' +
        'is the store side, where staff turn dishes on or off and accept new orders in one tap. These five ' +
        'decisions shaped the design.',
      modules: [
        {
          type: 'collage',
          hero: finalAll,
          heroAlt:
            'The whole system on dark blue: the customer menu in a web browser and on a phone, and the store’s new ' +
            'orders page in a web browser beside a new order with an Accept button on a phone.',
          pieces: [],
        },
      ],
    },
    {
      id: 'nearest-store',
      label: 'Nearest Store',
      kicker: 'Key decision 1',
      title: 'Suggest the nearest store instead of listing them all',
      overview:
        'On the old website, customers had to scroll through every store to find one nearby. Now they can ' +
        'enter an address or use their location, and the nearest store is suggested.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Web: Choose a Store',
              before: oldWebStores,
              after: newWebBranch,
              beforeText:
                'A long grid of every store, each with only an address, phone number and hours. Customers had to ' +
                'scroll and read through them to find one near them.',
              afterText:
                'Customers type an address or use their location. The nearest store is suggested, with its distance, ' +
                'hours and minimum order.',
            },
          ],
        },
      ],
    },
    {
      id: 'product-photos',
      label: 'Product Photos',
      kicker: 'Key decision 2',
      title: 'Show the products, not just names and prices',
      overview:
        'Without pictures, customers couldn’t imagine what they were ordering. I sketched different menu ' +
        'layouts, then gave every product a photo and a short description, and added a promo banner to ' +
        'make the menu feel alive.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Menu: Phone',
              before: oldMenu,
              after: protoPhoneMenu,
              beforeText:
                'A banner and category tabs, then a plain list of names and prices. Items had no pictures or ' +
                'descriptions, so customers couldn’t picture what they were ordering.',
              afterText:
                'The store and its address come first, then a promo banner, category tabs, and a photo, short ' +
                'description and price for every product, with the cart always at the bottom.',
            },
            {
              label: 'Menu: Web',
              before: oldWebMenu,
              after: newWebMenu,
              beforeText:
                'The store’s name on a colored bar and a large banner, then three columns of plain names and prices, ' +
                'with no pictures.',
              afterText:
                'The store’s details sit beside a promo banner, categories stay in a side list, and every product has ' +
                'a photo, a short description and its price.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Five layouts for the menu',
              image: menuSelectionSketch,
              description:
                'Beside the layouts, I listed what the page had to hold, like search, store information, ' +
                'promos, filters and group orders. **Each layout gives the store, promos and products a ' +
                'different amount of space.**',
            },
            {
              title: 'Product details',
              image: menuDetailsSketch,
              description:
                'Different ways to show one product. **The photo comes first, with the options below it.** I also sketched a version for products without a photo.',
            },
          ],
        },
      ],
    },
    {
      id: 'next-step',
      label: 'Next Step',
      kicker: 'Key decision 3',
      title: 'Keep the next step in view',
      overview:
        'On a phone, the button at the bottom leads customers from cart, to checkout, to confirming the ' +
        'order. On the web, the cart opens beside the menu instead of on a new page.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Customer: Phone',
              steps: [
                { image: protoPhoneMenu, caption: 'The store’s menu, with promos up top and the cart always at the bottom' },
                { image: protoPhoneCart, caption: 'The cart keeps each drink’s options, with delivery or take-out at the top' },
                { image: protoPhoneConfirm, caption: 'One page to confirm delivery, payment and the order before placing it' },
                { image: protoPhoneProgress, caption: 'The order’s status, progress bar and expected time' },
              ],
              description:
                'Ordering on a phone, from the menu to a placed order. **The next step stays at the bottom until the ' +
                'order is placed**, and **everything to confirm sits on one page**.',
            },
            {
              label: 'Customer: Web',
              columns: 3,
              steps: [
                { image: protoWebBranch, caption: 'Choose take-out or delivery and find a store near you' },
                { image: protoWebMenu, caption: 'The menu, with the store’s details and categories beside it' },
                { image: protoWebCart, caption: 'The cart slides in from the side, so the menu stays in view' },
                { image: protoWebCheckout, caption: 'Checkout in two columns: details on the left, the order on the right' },
                { image: protoWebProgress, caption: 'My Orders opens a window with the order’s progress' },
              ],
              description:
                'The same flow on a computer, using the wider screen. **The cart opens as a side panel** instead of a ' +
                'new page, and **an order’s progress opens in a window** over My Orders.',
            },
          ],
        },
      ],
      process: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Confirming an order',
              image: confirmationSketch,
              description:
                'I listed what customers need to check before ordering: **delivery or take-out, address, items, payment and total.** Then I tried different layouts.',
            },
            {
              title: 'Tracking an order',
              image: orderTrackingSketch,
              description:
                'Five ways to follow an order. I explored **how to show its progress, arrival time and delivery address**.',
            },
          ],
        },
      ],
    },
    {
      id: 'store-orders',
      label: 'Store Orders',
      kicker: 'Key decision 4',
      title: 'Show staff the actions each order needs',
      overview:
        'Store staff also need to know what to do next. They can accept or reject a new order. Once it’s ' +
        'in progress, they can notify the customer, send it out or cancel it. When it’s busy, they can ' +
        'also pause new orders for a set time.',
      modules: [
        {
          type: 'media-tabs',
          tabs: [
            {
              label: 'Store: PC',
              columns: 3,
              steps: [
                { image: protoPcNewOrders, caption: 'Orders split into new, in progress and booked, with a count on each' },
                { image: protoPcAccept, caption: 'A new order: check the items, then accept or reject' },
                { image: protoPcSendOut, caption: 'In progress: notify the customer, send it out, or cancel' },
                { image: protoPcMenu, caption: 'Turn items on or off when they sell out' },
                { image: protoPcSettings, caption: 'Settings: preparation time, order types, payment and delivery fees' },
              ],
              description:
                'The back of house on a computer. Orders are split into **three clear tabs: new, in progress and ' +
                'booked**, and each order shows **only the actions for its stage**.',
            },
            {
              label: 'Store: Phone',
              steps: [
                { image: protoMobileNewOrders, caption: 'New orders, in progress and booked, as tabs at the bottom' },
                { image: protoMobileAccept, caption: 'Each order lists its items by customer, then Accept' },
                { image: protoMobileSendOut, caption: 'Cancel, notify or send out from the order' },
                { image: protoMobileRushHour, caption: 'Rush hour mode: pause orders for 10 minutes to an hour' },
                { image: protoMobileMenu, caption: 'Turn menu items on or off' },
              ],
              description:
                'The store app on a phone, for staff on the move. Besides orders and the menu, **rush hour mode lets a ' +
                'busy store pause new orders** for a set time, and customers are told their order will take longer.',
            },
          ],
        },
      ],
    },
    {
      id: 'brand-colors',
      label: 'Brand Colors',
      kicker: 'Key decision 5',
      title: 'Make the colors easy to change for each brand',
      overview:
        'I wanted each client to have the freedom to use their own brand colors, so I set up primitive variables ' +
        'that are easy to update in both Figma and the code. For now, our team changes the colors for each store, ' +
        'and a café chain in Kaohsiung already uses the system in its own brand colors.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'The colors in my design',
              image: protoWebCheckout,
              description:
                'Most of the page stays white. **Blue is used for the section headings, and orange for the main ' +
                'button.**',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      label: 'Impact',
      title: 'Placing orders without confusion',
      overview:
        'Redesigned the online ordering system into a clear, mobile-first flow, so users could find key actions ' +
        'quickly and place orders without confusion.',
      modules: [
        {
          type: 'findings',
          heading: 'Why it matters:',
          feedback: true,
          findings: [
            {
              insight: 'In use today',
              evidence:
                'A café chain in Kaohsiung is using the redesigned system, with the colors customized to match ' +
                'its brand.',
            },
            {
              insight: 'For customers',
              evidence:
                'The nearest store is suggested first, every product has a photo, and the next step stays ' +
                'in view.',
            },
            {
              insight: 'For stores',
              evidence: 'Staff see the actions each order needs, and can turn off items when they sell out.',
            },
            {
              insight: 'For different screens',
              evidence:
                'I wrote the responsive CSS myself, which showed me how the design holds up on real screen ' +
                'sizes.',
            },
          ],
        },
      ],
    },
  ],
  wrapUpKicker: 'Reflections',
  wrapUpTitle: 'Design for how people actually move',
  wrapUp:
    'Working on this taught me to prioritize clarity and usability over packing in features, and to design ' +
    'for how people actually move through a task, not how I wish they’d move. Next, we want stores to be ' +
    'able to change their brand colors themselves in the back office.',
};
