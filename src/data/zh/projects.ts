import type { Layer } from '../../i18n';
import type { FavoriteProject, Project } from '../projects';

// Chinese text for the homepage folders and the Favorite Projects menu, in the same order as src/data/projects.ts.
export const zhProjects: Layer<Project[]> = [
  { name: '智慧採購', tag: 'AI 採購', title: '把 AI 的鮮奶叫貨建議，變成咖啡廳和飲料店看得懂的明確決策',
    story: {
      role: '產品設計師，負責所有頁面 · 我 + 1 位工程師 · 兩週',
      problem: 'AI 能建議每間店該叫多少鮮奶，但畫面塞滿數字，看完也不知道下一步該做什麼。',
      did: '重新設計供應商端與店家端的每一頁，以表格整理數字，讓每則建議都對應一個明確的決策；過程中用 Claude 和 Figma MCP 快速迭代。',
      result: '兩週內完成可實際操作的原型，把每則 AI 建議變成可以直接執行的決策。專案仍在和客戶進行中。',
    },
  },
  { name: 'POS 平板改版', tag: '平板 POS', title: '把我們的 POS 重新設計成給餐飲與零售店使用的簡單平板 App',
    story: {
      role: '產品設計師 · 我 + 1 位前端工程師',
      problem: '店家想要一套能在平板上使用的簡單 POS，而且要同時適用餐飲和零售兩種店型。',
      did: '不直接照搬常見的 POS 版面，而是先質疑它們是否真的最好用，設計出一套平板 App，並為零售店另外規劃直式版面。',
      result: '內部測試中，團隊幾乎不需要學習就能完成結帳。',
    },
  },
  { name: '超市 App', tag: 'LINE App', title: '把超市 App 搬進 LINE：從首頁、結帳、票券到會員帳戶',
    story: {
      role: '產品設計師，負責整個顧客端 · 4 個月 · 2–3 位工程師',
      problem: '舊 App 難用、看起來過時，iOS 和 Android 要分開維護，而且很多顧客是年長者。',
      did: '把購物體驗搬進 LINE，不用下載 App；重新設計從首頁、結帳、票券到會員帳戶，並把票券和一次性訂單分開。',
      result: '2026 年 1 月上線，結帳更快，會員條碼也更容易找到；舊 App 最讓人困惑的部分變清楚了，客戶也很滿意。',
    },
  },
  { name: '高爾夫自助結帳', tag: '自助機', title: '一台讓各年齡層球友都能順利完成結帳的自助機' },
  { name: '進貨驗收', tag: '倉儲', title: '逐項比對每一批到貨和它的訂單',
    story: {
      role: '產品設計師 · 我 + 1 位工程師',
      problem: '收貨人員要確認每一項到貨的品項和數量都和訂單相符，而我從來沒接觸過進貨驗收。',
      did: '透過競品分析、訪談和 AI 研究從零學習這個領域，再設計出從到貨通知到逐項確認的完整流程。',
      result: '完成一套經過測試的完整設計。公司最後決定不販售，因此這個案例著重在過程與設計決策。',
    },
  },
  { name: '公司官網', tag: '網頁設計', title: '一個網站講清楚三種截然不同的業務，並讓人留下印象',
    story: {
      role: '產品設計師兼前端開發 · 個人專案',
      problem: '舊網站讓一間 40 多年的公司看起來像停滯不前，還要同時講清楚三種截然不同的業務。',
      did: '簡化網站架構，讓每個產品頁都使用相同的版型，在 Figma 設計後，自己用 Astro 和 Tailwind 開發。',
      result: '上線超過一年，價格和內容都能快速更新，我也持續新增頁面。',
    },
  },
  { name: '線上點餐系統', tag: '網路點餐', title: '更現代、更有引導性的餐飲點餐方式',
    story: {
      role: '產品設計師 + 前端 CSS · 我 + 3 位工程師',
      problem: '原本的點餐系統看起來過時，也沒有引導顧客一步步完成點餐。',
      did: '重新設計從菜單到訂單追蹤的每一步，讓每頁都有清楚的下一步，並自己撰寫響應式 CSS。',
      result: '我在公司設計的第一個複雜系統：更現代的點餐流程，在任何螢幕尺寸上都能引導顧客完成訂單。',
    },
  },
];

export const zhFavorites: Layer<FavoriteProject[]> = [
  { category: 'LINE App', name: '超市 App' },
  { category: '系統', name: 'POS 平板改版' },
  { category: '系統', name: '智慧採購' },
  { category: '系統', name: '進貨驗收' },
];
