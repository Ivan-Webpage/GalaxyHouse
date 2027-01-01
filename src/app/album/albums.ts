import { AlbumItem } from 'lib';

export interface Album {
  title: string;
  keywords: string;
  description: string;
  items: AlbumItem[];
}

const CATERING = 'images/album/catering/';

/** 相簿內容。網址是 /album/<代號>；新增相簿時 scripts/site-routes.js 也要加上路徑。 */
export const albums: Record<string, Album> = {
  catering: {
    title: '外燴作品',
    keywords: '台北外燴作品照片 中西式百匯 商務茶會點心 派對甜點桌',
    description: 'Galaxy House 銀河會所外燴作品照片與影片，包含中式、西式餐點與甜點。',
    items: [
      { title: '甜點桌', image: CATERING + 'dessert-table-v1.jpg', width: 1108, height: 1262 },
      { title: '茶會點心', image: CATERING + 'tea-party-v1-poster.jpg', width: 720, height: 900, video: CATERING + 'tea-party-v1.mp4' },
      { title: '中式外燴', image: CATERING + 'chinese-buffet-v1.jpg', width: 1070, height: 454 },
      { title: '輕食外燴', image: CATERING + 'light-meal-v1-poster.jpg', width: 720, height: 900, video: CATERING + 'light-meal-v1.mp4' },
      { title: '西式點心', image: CATERING + 'finger-food-v1.jpg', width: 920, height: 1226 },
    ],
  },
};
