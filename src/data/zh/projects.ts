import type { Layer } from '../../i18n';
import type { FavoriteProject, Project } from '../projects';

// Chinese text for the homepage folders and the Favorite Projects menu, in the same order as src/data/projects.ts.
export const zhProjects: Layer<Project[]> = [
  { name: '智慧採購', tag: 'AI 採購', title: '將 AI 叫貨建議轉化為明確決策，協助鮮奶供應商與店家做出判斷',
    story: {
      role: '我是產品設計師，所有頁面都由我負責，和工程師一起在兩週內完成。',
      problem: 'AI 已經能算出每間店該叫多少鮮奶，但是畫面上充滿數字，使用者看完仍不清楚下一步該怎麼做。',
      did: '我重新規劃供應商端和店家端的畫面，以表格清楚呈現數據，讓每一項建議都能看到背後的依據；另外，也運用 Claude 和 Figma MCP 加快設計和修改的速度。',
      result: '兩週內完成可實際操作的原型，讓每一項 AI 建議都能直接作為決策依據，目前也持續與客戶合作中。',
    },
  },
  { name: 'POS 平板改版', tag: '平板 POS', title: '依每筆交易需求呈現必要資訊的平板 POS',
    story: {
      role: '我是產品設計師，和前端工程師一起合作。',
      problem: '店家需要一套能在平板上使用的簡易 POS，而且必須同時適用於餐飲和零售兩種店型。',
      did: '我沒有直接沿用市面上常見的 POS 版面，而是先找出它們實際使用上的問題，再規劃整套平板 App，並另外為零售店設計直式版面。',
      result: '內部測試時，團隊成員幾乎不需學習，就能順利完成結帳。',
    },
  },
  { name: '超市 App', tag: 'LINE App', title: '在 LINE 上即可購物的超市 App，讓每個步驟都清楚明瞭',
    story: {
      role: '我是產品設計師，負責整個顧客端，與工程師合作開發了 4 個月。',
      problem: '舊版 App 操作不便、介面老舊，iOS 和 Android 還需要分開維護，而且許多顧客都是年長者。',
      did: '我將購物流程整合到 LINE，顧客不用下載就能使用；首頁、結帳、票券和會員帳號也全面重新規劃，並將票券和單次訂單分開處理。',
      result: '已於 2026 年 1 月上線，結帳更加快速，會員條碼也更容易找到；舊版最令人困惑的部分變得清楚易懂，也獲得客戶肯定。',
    },
  },
  { name: '高爾夫自助結帳', tag: '自助機', title: '讓各年齡層球友都能獨立順利完成結帳的自助機' },
  { name: '進貨驗收系統', tag: '倉儲', title: '從零了解進貨驗收作業，規劃更簡便的點收流程',
    story: {
      role: '我是產品設計師，和工程師一起合作。',
      problem: '收貨人員需要確認每批到貨的品項和數量都與訂單相符，但是我在這之前從未接觸過進貨驗收。',
      did: '因此我從競品分析、訪談和 AI 研究著手，逐步建立對這個領域的理解，再規劃出從到貨到逐項確認的完整流程。',
      result: '最後完成了一套經過測試的完整設計，不過公司決定不推出這項產品，因此這個案例著重在設計過程和我做的決策。',
    },
  },
  { name: '公司官網', tag: '網頁設計', title: '以單一網站清楚介紹三種截然不同的業務，並留下深刻印象',
    story: {
      role: '我是產品設計師，也負責前端開發，從設計到上線都是我獨立完成。',
      problem: '舊網站讓一間有 40 年歷史的公司看起來停滯不前，而且同一個網站還必須清楚說明三種截然不同的業務。',
      did: '我先簡化網站架構，讓所有產品頁採用同一套版型；在 Figma 完成設計後，再以 Astro 和 Tailwind 自行開發。',
      result: '網站已經上線一年多，價格和內容都能即時更新，我也持續新增頁面。',
    },
  },
  { name: '線上點餐系統', tag: '線上點餐', title: '逐步引導顧客完成點餐的線上點餐系統',
    story: {
      role: '我是產品設計師，也負責前端 CSS，和工程師一起合作。',
      problem: '原本的點餐系統介面老舊，也無法逐步引導顧客完成每個步驟。',
      did: '我重新規劃從菜單到訂單追蹤的每一個步驟，讓每一頁都有清楚的下一步，響應式 CSS 也由我自行撰寫。',
      result: '這是我設計的第一個複雜系統，點餐流程變得更現代，無論螢幕大小，都能引導顧客順利完成訂單。',
    },
  },
];

export const zhFavorites: Layer<FavoriteProject[]> = [
  { category: 'LINE App', name: '超市 App' },
  { category: '系統', name: 'POS 平板改版' },
  { category: '系統', name: '智慧採購' },
  { category: '系統', name: '進貨驗收系統' },
];
