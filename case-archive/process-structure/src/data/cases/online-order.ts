// Final Design: the customer and store sides together, web in browser windows plus phones
// (npm run cover -- scripts/covers/online-order-all.json).
import finalAll from '../../assets/cases/online-order/final/all-v2.png';
// Hand sketches (scanned, turned upright, scanner marks removed): five of the ~30 pages.
import menuSelectionSketch from '../../assets/cases/online-order/experiments/menu-selection.webp';
import menuDetailsSketch from '../../assets/cases/online-order/experiments/menu-details.webp';
import groupCartSketch from '../../assets/cases/online-order/experiments/group-cart.webp';
import confirmationSketch from '../../assets/cases/online-order/experiments/confirmation.webp';
import orderTrackingSketch from '../../assets/cases/online-order/experiments/order-tracking.webp';
// Prototype screens, cut from the Figma file 線上點餐系統 (前台 / 後台). The menus use a plain promo banner in
// place of the placeholder banner (another brand's ad).
import protoPhoneMenu from '../../assets/cases/online-order/prototypes/phone-1-menu.webp';
import protoPhoneCart from '../../assets/cases/online-order/prototypes/phone-2-cart.webp';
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
// Owner's back office, Menu Edit (Figma page 後台 - 設定); the customization window is padded to the screens' shape.
import protoOfficeMenuList from '../../assets/cases/online-order/prototypes/office-1-menu-list.webp';
import protoOfficeMenuItems from '../../assets/cases/online-order/prototypes/office-2-menu-items.webp';
import protoOfficeAdditional from '../../assets/cases/online-order/prototypes/office-3-additional.webp';
import protoOfficeCustomization from '../../assets/cases/online-order/prototypes/office-4-customization.webp';
import protoOfficeOptions from '../../assets/cases/online-order/prototypes/office-5-options.webp';
// Old system (享訂 share order): marketing mockups of the old phone screens; Before & After crops are the page area only.
// Competitor boards (你訂, Ocard, Oddle Eats) with my notes; brand and store logos covered.
import competitors from '../../assets/cases/online-order/research/competitors-v2.webp';
import oldPhones from '../../assets/cases/online-order/before/old-phones-v2.webp';
// The old system as one drink shop used it: shop logos removed (喫茶 → 飲料), its green swapped for the
// old 享訂 orange, and the promo banner replaced by a plain block.
import oldMenu from '../../assets/cases/online-order/old-drink-shop/menu.webp';
import oldPickupChoice from '../../assets/cases/online-order/old-drink-shop/pickup-choice.webp';
// The same shop's web pages, cleaned the same way; the new web screens are cropped from the top to their shape.
import oldWebStores from '../../assets/cases/online-order/old-drink-shop/web-stores.webp';
import oldWebMenu from '../../assets/cases/online-order/old-drink-shop/web-menu.webp';
import newWebBranch from '../../assets/cases/online-order/prototypes/web-1-branch-compare.webp';
import newWebMenu from '../../assets/cases/online-order/prototypes/web-2-menu-clean-compare.webp';
import type { CaseStudy } from '../case-types';

/*
 * Online Order System: redesign of the existing ordering system for food & beverage clients.
 * Filled in one section at a time; every [bracketed] line is still to be written.
 */
export const onlineOrder: CaseStudy = {
  slug: 'online-order-system',
  name: 'Online Order System',
  year: 2024,
  tag: 'Web Ordering',
  title: 'A more modern, more guiding way to order from food & beverage stores',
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
    'An online ordering system for our food & beverage clients: customers can pre-order for delivery or order in ' +
    'store. The system already existed, and I redesigned it to look more modern and to guide customers through each ' +
    'step of ordering.',
  sections: [
    {
      id: 'research',
      label: 'Research',
      overview:
        'The existing system worked, but it was very basic, and its flow was different from what customers know: they ' +
        'had to choose a store before anything else. I studied the online ordering systems of many different kinds of ' +
        'stores to see how they guide customers.',
      modules: [
        {
          type: 'research',
          items: [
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
          ],
        },
        {
          type: 'findings',
          findings: [
            {
              insight: 'No guidance on what to do next.',
              evidence:
                'It took time to understand which button to press, and the flow was different from the ordering systems ' +
                'people already know.',
              soWhat: 'Recommend the closest available store first, then give every page one clear next step.',
            },
            {
              insight: 'It looked too basic (陽春).',
              evidence: 'Products had no pictures, so customers couldn’t imagine what they were ordering.',
              soWhat: 'Show a photo with every product, and a promo banner to make the menu feel alive.',
            },
            {
              insight: 'Too small for a phone.',
              evidence: 'Most customers order on their phone, but some text and buttons were too small to read or tap.',
              soWhat: 'Design for the phone first, with bigger text and buttons that are easy to tap.',
            },
          ],
        },
      ],
    },
    {
      id: 'experimentation',
      label: 'Experimentation',
      overview:
        'I sketched every step of ordering on paper, from choosing a menu to following an order, trying several layouts ' +
        'for each page before taking one into Figma.',
      modules: [
        {
          type: 'carousel',
          slides: [
            {
              title: 'Menu Selection',
              image: menuSelectionSketch,
              description:
                'Six layouts for the store’s menu page, next to a list of what it had to hold: search, store ' +
                'information, promos, view options, filters, group orders and reviews. **The store and its promos come ' +
                'first, and Check Cart stays at the bottom of every layout.**',
            },
            {
              title: 'Menu Details',
              image: menuDetailsSketch,
              description:
                'Different ways to show one product. **The photo leads, the options sit below it, and Add to Cart stays ' +
                'at the bottom**, with a version for products without a photo and a panel for extra options.',
            },
            {
              title: 'Group Order Cart',
              image: groupCartSketch,
              description:
                'The cart for a group order’s leader. **Everyone’s order sits in its own row, marked paid or unpaid, and ' +
                'the leader locks the cart before checking out**, so nobody adds anything at the last second. Notes ' +
                'beside it ask what happens when someone is still choosing.',
            },
            {
              title: 'Confirmation',
              image: confirmationSketch,
              description:
                'Layouts for the last step, with a list of what it had to cover: **delivery, take-out or dine-in, ' +
                'address, order list, payment method, promo code and the total, all on one page before confirming.**',
            },
            {
              title: 'Order Tracking',
              image: orderTrackingSketch,
              description:
                'Five ways to follow an order. **The status and arrival time lead, then where it’s going**, and in a ' +
                'group order, everyone in the group shows below, so the leader can see who’s in.',
            },
          ],
        },
      ],
    },
    {
      id: 'prototyping',
      label: 'Prototyping',
      overview:
        'Prototyped in Figma for both sides: the front of house, where customers order on their phone or the web, and ' +
        'the back of house, where the store receives and prepares orders on a computer or a phone.',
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
                'Ordering on a phone, from the menu to a placed order. **Check out stays at the bottom of every page**, ' +
                'and **everything to confirm sits on one page**, so customers always know their next step.',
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
                'The back of house on a computer. Orders move through **three clear tabs: new, in progress and booked**, ' +
                'and each order has **one main action at a time**: accept, then notify, then send out.',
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
            {
              label: 'Store: Menu Edit',
              columns: 3,
              steps: [
                { image: protoOfficeMenuList, caption: 'Menus by time of day, each with its categories and hours' },
                { image: protoOfficeMenuItems, caption: 'A menu’s items with photo, price and availability, edited in a side panel' },
                { image: protoOfficeAdditional, caption: 'Add-ons like toppings, shared across products' },
                { image: protoOfficeCustomization, caption: 'Set how many choices are required, and which products include it' },
                { image: protoOfficeOptions, caption: 'Each option with its extra price and availability' },
              ],
              description:
                'The owner’s back office, where the menu customers see is built. **Every product gets a photo, price and ' +
                'availability**, and **add-ons are set up once with their rules**, like choosing exactly two toppings, then ' +
                'shared across products.',
            },
          ],
        },
      ],
    },
    {
      id: 'before-after',
      label: 'Before & After',
      overview:
        'The old system, as one drink shop used it, next to the redesign, on a phone, where most customers order, and ' +
        'on the web. Drag the slider to compare.',
      modules: [
        {
          type: 'compare-tabs',
          tabs: [
            {
              label: 'Menu',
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
              label: 'Take-Out or Delivery',
              before: oldPickupChoice,
              after: protoPhoneCart,
              beforeText:
                'A pop-up blocked the menu until customers chose take-out or delivery.',
              afterText:
                'Customers choose take-out or delivery on the same page as their store, so no pop-up interrupts the menu. ' +
                'Their choice then shows at the top of the cart, right above their drinks and options.',
            },
            {
              label: 'Web: Choose a Store',
              before: oldWebStores,
              after: newWebBranch,
              beforeText:
                'A long grid of every store, each with only an address, phone number and hours. Customers had to ' +
                'scroll and read through them to find one near them.',
              afterText:
                'Customers choose take-out or delivery, type an address or use their location, and the nearest store ' +
                'is picked for them, with its distance, hours and minimum order.',
            },
            {
              label: 'Web: Menu',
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
    },
    {
      id: 'final-design',
      label: 'Final Design',
      overview:
        'The finished system, on the web and on a phone. On the left, the customer side, where the menu, promos and ' +
        'cart guide each order; on the right, the store side, where staff turn dishes on or off and accept new orders ' +
        'in one tap.',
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
  ],
  wrapUp:
    'This was the first complex system I designed at my company. Everyone has used an online ordering system and ' +
    'knows how one works, so the challenge wasn’t the idea, but making it smooth and able to guide people. Helping ' +
    'customers finish what they came to do, with a clear next step on every page, mattered more than any single ' +
    'screen. Besides the design, I also wrote the responsive CSS myself, which showed me ' +
    'how a design holds up on real screen sizes.',
};
