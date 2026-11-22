import type { Layer } from '../../i18n';
import type { FavoriteProject, Project } from '../projects';

// Chinese text for the homepage folders and the Favorite Projects menu, in the same order as src/data/projects.ts.
export const zhProjects: Layer<Project[]> = [
  { name: '線上點餐系統', tag: '網路點餐', title: '更現代、更有引導性的餐飲點餐方式' },
  { name: '公司官網', tag: '網頁設計', title: '一個網站講清楚三種截然不同的業務，並讓人留下印象' },
  { name: '高爾夫自助結帳', tag: '自助機', title: '一台讓各年齡層球友都能順利完成結帳的自助機' },
];

export const zhFavorites: Layer<FavoriteProject[]> = [
  { category: 'LINE App', name: '超市 App' },
  { category: '系統', name: 'POS 平板改版' },
  { category: '系統', name: '智慧採購' },
  { category: '系統', name: '進貨驗收' },
];
