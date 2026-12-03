import type { Layer } from '../../i18n';
import type { FavoriteProject, Project } from '../projects';

// Chinese text for the homepage folders and the Favorite Projects menu, in the same order as src/data/projects.ts.
export const zhProjects: Layer<Project[]> = [
  { name: '智慧採購', tag: 'AI 採購', title: '將 AI 叫貨建議轉化為明確決策，協助鮮奶供應商與店家做出判斷',
    story: {
      role: '產品設計師，負責所有頁面 · 我與 1 位工程師 · 兩週',
      problem: 'AI 能算出每間店該叫多少鮮奶，但畫面充斥大量數字，使用者看完仍不清楚下一步該怎麼做。',
      did: '重新規劃供應商端與店家端的操作介面，透過表格清楚呈現數據，讓每項建議都有明確的決策依據，並運用 Claude 與 Figma MCP 加速設計與優化流程。',
      result: '兩週內完成可實際操作的原型，讓每項 AI 建議都能直接轉化為決策。專案目前持續與客戶合作推進中。',
    },
  },
  { name: 'POS 平板改版', tag: '平板 POS', title: '依每筆交易需求呈現必要資訊的平板 POS',
    story: {
      role: '產品設計師 · 我與 1 位前端工程師',
      problem: '店家需要一套能在平板上使用的簡易 POS，並同時適用於餐飲與零售兩種店型。',
      did: '不直接沿用市面上常見的 POS 版面，而是先檢視其實際使用上的問題，再規劃出一套平板 App，並為零售店另外設計直式版面。',
      result: '內部測試中，團隊成員幾乎不需學習即可順利完成結帳。',
    },
  },
  { name: '超市 App', tag: 'LINE App', title: '在 LINE 上即可購物的超市 App，讓每個步驟都清楚明瞭',
    story: {
      role: '產品設計師，負責整體顧客端 · 4 個月 · 2–3 位工程師',
      problem: '舊版 App 操作不便、介面老舊，iOS 與 Android 需分別維護，且許多顧客為年長者。',
      did: '將購物流程整合至 LINE，免下載即可使用；全面重新規劃首頁、結帳、票券與會員帳號，並將票券與單次訂單分開處理。',
      result: '已於 2026 年 1 月上線，結帳更快速，會員條碼也更容易找到；舊版最令人困惑的部分變得清楚易懂，客戶也相當滿意。',
    },
  },
  { name: '高爾夫自助結帳', tag: '自助機', title: '讓各年齡層球友都能獨立順利完成結帳的自助機' },
  { name: '進貨驗收系統', tag: '倉儲', title: '從零了解進貨驗收作業，規劃更簡便的點收流程',
    story: {
      role: '產品設計師 · 我與 1 位工程師',
      problem: '收貨人員需確認每批到貨的品項與數量皆與訂單相符，而我先前從未接觸過進貨驗收。',
      did: '透過競品分析、訪談與 AI 研究，從零建立對此領域的理解，再規劃出從到貨到逐項確認的完整流程。',
      result: '完成一套經過測試的完整設計。公司最終決定不推出此產品，因此本案例著重於設計過程與決策。',
    },
  },
  { name: '公司官網', tag: '網頁設計', title: '以單一網站清楚介紹三種截然不同的業務，並留下深刻印象',
    story: {
      role: '產品設計師暨前端開發 · 獨立完成',
      problem: '舊網站讓一間有 40 年歷史的公司顯得停滯不前，同時還需清楚說明三種截然不同的業務。',
      did: '簡化網站架構，讓所有產品頁採用一致的版型；於 Figma 完成設計後，再以 Astro 與 Tailwind 自行開發。',
      result: '網站已上線一年多，價格與內容皆可快速更新，我也持續新增頁面。',
    },
  },
  { name: '線上點餐系統', tag: '線上點餐', title: '逐步引導顧客完成點餐的線上點餐系統',
    story: {
      role: '產品設計師暨前端 CSS · 我與 3 位工程師',
      problem: '原有的點餐系統介面老舊，也未能逐步引導顧客完成每個步驟。',
      did: '重新規劃從菜單到訂單追蹤的每個步驟，讓每一頁都有明確的下一步，並自行撰寫響應式 CSS。',
      result: '這是我設計的第一個複雜系統：點餐流程更加現代，無論螢幕尺寸大小，都能引導顧客順利完成訂單。',
    },
  },
];

export const zhFavorites: Layer<FavoriteProject[]> = [
  { category: 'LINE App', name: '超市 App' },
  { category: '系統', name: 'POS 平板改版' },
  { category: '系統', name: '智慧採購' },
  { category: '系統', name: '進貨驗收系統' },
];
