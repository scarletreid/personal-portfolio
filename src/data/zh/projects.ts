import type { Layer } from '../../i18n';
import type { FavoriteProject, Project } from '../projects';

// Chinese text for the homepage folders and the Favorite Projects menu, in the same order as src/data/projects.ts.
export const zhProjects: Layer<Project[]> = [
  { name: '智慧採購', tag: 'AI 採購', title: '把 AI 的鮮奶叫貨建議，變成咖啡廳和飲料店看得懂的明確決策' },
  { name: 'POS 平板改版', tag: '平板 POS', title: '把我們的 POS 重新設計成給餐飲與零售店使用的簡單平板 App' },
  { name: '超市 App', tag: 'LINE App', title: '把超市 App 搬進 LINE：從首頁、結帳、票券到會員帳戶' },
  { name: '高爾夫自助結帳', tag: '自助機', title: '一台讓各年齡層球友都能順利完成結帳的自助機' },
  { name: '進貨驗收', tag: '倉儲', title: '逐項比對每一批到貨和它的訂單' },
  { name: '公司官網', tag: '網頁設計', title: '一個網站講清楚三種截然不同的業務，並讓人留下印象' },
  { name: '線上點餐系統', tag: '網路點餐', title: '更現代、更有引導性的餐飲點餐方式' },
];

export const zhFavorites: Layer<FavoriteProject[]> = [
  { category: 'LINE App', name: '超市 App' },
  { category: '系統', name: 'POS 平板改版' },
  { category: '系統', name: '智慧採購' },
  { category: '系統', name: '進貨驗收' },
];
