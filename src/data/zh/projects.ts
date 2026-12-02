import type { Layer } from '../../i18n';
import type { FavoriteProject, Project } from '../projects';

// Chinese text for the homepage folders and the Favorite Projects menu, in the same order as src/data/projects.ts.
export const zhProjects: Layer<Project[]> = [
  { name: '智慧採購', tag: 'AI 採購', title: '讓鮮奶供應商和店家都看得懂 AI 叫貨建議，並據此做出決定',
    story: {
      role: '產品設計師，負責所有頁面 · 我 + 1 位工程師 · 兩週',
      problem: 'AI 能算出每間店該叫多少鮮奶，但畫面塞滿數字，看完還是不知道下一步要做什麼。',
      did: '重新設計供應商端和店家端的每一頁，用表格整理數字，讓每則建議都對應一個明確的決定；過程中搭配 Claude 和 Figma MCP 快速迭代。',
      result: '兩週內完成可實際操作的原型，每則 AI 建議都能直接轉成行動。專案目前仍在和客戶推進中。',
    },
  },
  { name: 'POS 平板改版', tag: '平板 POS', title: '每筆交易只顯示必要功能的平板 POS',
    story: {
      role: '產品設計師 · 我 + 1 位前端工程師',
      problem: '店家想要一套能在平板上用的簡單 POS，而且餐飲和零售兩種店型都要適用。',
      did: '不直接照搬常見的 POS 版面，而是先質疑它們是不是真的好用，再設計出一套平板 App，並替零售店另外規劃直式版面。',
      result: '內部測試中，團隊幾乎不用學就能完成結帳。',
    },
  },
  { name: '超市 App', tag: 'LINE App', title: '開在 LINE 裡的超市 App，每一步都知道該做什麼',
    story: {
      role: '產品設計師，負責整個顧客端 · 4 個月 · 2–3 位工程師',
      problem: '舊 App 難用又過時，iOS 和 Android 要分開維護，而且不少顧客是長輩。',
      did: '把購物搬進 LINE，免下載 App；從首頁、結帳、票券到會員帳號全面改版，並把票券和單次訂單分開。',
      result: '2026 年 1 月上線，結帳更快，會員條碼也更好找；舊 App 最讓人困惑的地方變清楚了，客戶也很滿意。',
    },
  },
  { name: '高爾夫自助結帳', tag: '自助機', title: '不分年齡，每位球友都能自己順利結帳的自助機' },
  { name: '進貨驗收系統', tag: '倉儲', title: '從零開始了解進貨驗收，設計更省事的點收方式',
    story: {
      role: '產品設計師 · 我 + 1 位工程師',
      problem: '收貨人員要確認每批到貨的品項和數量都和訂單相符，而我從沒接觸過進貨驗收。',
      did: '透過競品分析、訪談和 AI 研究從零摸清這個領域，再設計出從到貨通知到逐項確認的完整流程。',
      result: '完成一套經過測試的完整設計。公司最後決定不推出，因此這個案例著重在過程和設計決策。',
    },
  },
  { name: '公司官網', tag: '網頁設計', title: '一個網站，講清楚三種截然不同的業務，也讓人記得住',
    story: {
      role: '產品設計師兼前端開發 · 個人專案',
      problem: '舊網站讓一間 40 多年的公司看起來停滯不前，還得同時講清楚三種截然不同的業務。',
      did: '簡化網站架構，讓所有產品頁共用同一套版型；在 Figma 設計後，自己用 Astro 和 Tailwind 開發。',
      result: '上線一年多，價格和內容都能快速更新，我也持續新增頁面。',
    },
  },
  { name: '線上點餐系統', tag: '線上點餐', title: '一步步帶顧客完成點餐的線上點餐系統',
    story: {
      role: '產品設計師 + 前端 CSS · 我 + 3 位工程師',
      problem: '原本的點餐系統看起來過時，也沒有一步步引導顧客完成點餐。',
      did: '重新設計從菜單到訂單追蹤的每一步，讓每一頁都有清楚的下一步，響應式 CSS 也由我自己撰寫。',
      result: '這是我進公司後設計的第一個複雜系統：點餐流程更現代，不論螢幕大小，都能引導顧客完成訂單。',
    },
  },
];

export const zhFavorites: Layer<FavoriteProject[]> = [
  { category: 'LINE App', name: '超市 App' },
  { category: '系統', name: 'POS 平板改版' },
  { category: '系統', name: '智慧採購' },
  { category: '系統', name: '進貨驗收系統' },
];
