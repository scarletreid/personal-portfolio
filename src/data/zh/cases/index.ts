import type { Layer } from '../../../i18n';
import type { CaseStudy } from '../../case-types';
import { zhFengkang } from './fengkang';
import { zhPosTablet } from './pos-tablet';
import { zhSmartPurchasing } from './smart-purchasing';
import { zhGoodsReceiving } from './goods-receiving';
import { zhOnlineOrder } from './online-order';
import { zhCompanyWebsite } from './company-website';
import { zhGolfSelfCheckout } from './golf-self-checkout';

// Chinese text for each written case, by slug. A case without one stays in English.
// Each file mirrors its English case in src/data/cases/: when you change the English text or add a
// section, tab or slide there, update the matching Chinese file too (the build stops if they don't line up).
export const zhCases: Record<string, Layer<CaseStudy>> = {
  'supermarket-app': zhFengkang,
  'pos-tablet': zhPosTablet,
  'smart-purchasing': zhSmartPurchasing,
  'goods-receiving': zhGoodsReceiving,
  'online-order-system': zhOnlineOrder,
  'company-website': zhCompanyWebsite,
  'golf-self-checkout': zhGolfSelfCheckout,
};
