import { AlbumItem, Images } from 'lib';

export interface AlbumSection {
  title?: string;
  items: AlbumItem[];
}

export interface Album {
  title: string;
  keywords: string;
  description: string;
  tags: string;
  hero: Images[]; // 上方幻燈片，固定 3 張（三角形切換點）
  sections: AlbumSection[];
  more: { label: string; link: string };
}

const CATERING = 'images/album/catering/';
const VENUE = 'images/album/venue/';

// 場地素材依「實際空間」分組，每張只登記一次；各方案的相簿再挑需要的空間組合
const FLOOR1: AlbumItem[] = [
  { title: '一樓座位區', image: VENUE + '1f-lounge-v1.jpg', width: 1477, height: 1108 },
  { title: '一樓環境影片', image: VENUE + '1f-tour-v1-poster.jpg', width: 720, height: 1280, video: VENUE + '1f-tour-v1.mp4' },
  { title: '一樓沙發區', image: VENUE + '1f-sofa-v1.jpg', width: 1100, height: 690 },
  { title: '一樓圓桌區', image: VENUE + '1f-round-table-v1.jpg', width: 924, height: 958 },
  { title: '一樓皮沙發區', image: VENUE + '1f-chesterfield-v1.jpg', width: 1600, height: 715 },
  { title: '一樓桌菜', image: VENUE + '1f-dinner-v1.jpg', width: 662, height: 496 },
  { title: '門口招牌', image: VENUE + '1f-sign-v1.jpg', width: 1600, height: 1067 },
];

const B1: AlbumItem[] = [
  { title: 'B1 沙發區', image: VENUE + 'b1-sofa-v1.jpg', width: 1186, height: 930 },
  { title: 'B1 環境影片', image: VENUE + 'b1-tour-v1-poster.jpg', width: 720, height: 1280, video: VENUE + 'b1-tour-v1.mp4' },
  { title: 'B1 KTV 歡唱區', image: VENUE + 'b1-lounge-v1.jpg', width: 1477, height: 1108 },
  { title: 'B1 包廂', image: VENUE + 'b1-ktv-v1.jpg', width: 1477, height: 1108 },
];

const TABLE: AlbumItem[] = [
  { title: 'B1 長桌', image: VENUE + 'table-room-v1.jpg', width: 1477, height: 1108 },
  { title: '長桌環境影片', image: VENUE + 'table-tour-v1-poster.jpg', width: 720, height: 1280, video: VENUE + 'table-tour-v1.mp4' },
  { title: '長桌餐具擺設', image: VENUE + 'table-set-v1.jpg', width: 1200, height: 1600 },
];

const MEAL: AlbumItem[] = [
  { title: '中式餐點', image: VENUE + 'meal-buffet-v1.jpg', width: 1600, height: 1200 },
  { title: '中式餐點影片', image: VENUE + 'meal-chinese-v1-poster.jpg', width: 720, height: 1280, video: VENUE + 'meal-chinese-v1.mp4' },
  { title: 'Buffet 與飲品桶', image: VENUE + 'meal-drinks-v1.jpg', width: 1476, height: 1060 },
  { title: '整桌餐點', image: VENUE + 'meal-dishes-v1.jpg', width: 960, height: 1280 },
  { title: '西式輕食影片', image: VENUE + 'meal-brunch-v1-poster.jpg', width: 1280, height: 720, video: VENUE + 'meal-brunch-v1.mp4' },
  { title: '宴會餐點', image: VENUE + 'meal-party-v1.jpg', width: 960, height: 1280 },
  { title: '甜點桌影片', image: VENUE + 'meal-dessert-v1-poster.jpg', width: 540, height: 958, video: VENUE + 'meal-dessert-v1.mp4' },
];

const CIGAR_ROOM: AlbumItem[] = [
  { title: '雪茄包廂', image: VENUE + 'room-sofa-v1.jpg', width: 1600, height: 794 },
  { title: '雪茄包廂影片', image: VENUE + 'room-tour-v1-poster.jpg', width: 540, height: 654, video: VENUE + 'room-tour-v1.mp4' },
];

const S_FLOOR1: AlbumSection = { title: '一樓', items: FLOOR1 };
const S_B1: AlbumSection = { title: 'B1', items: [...B1, ...TABLE] };
const S_MEAL: AlbumSection = { title: '餐點', items: MEAL };
const S_CIGAR_ROOM: AlbumSection = { title: '雪茄包廂', items: CIGAR_ROOM };

/** 桌菜頁用的 B1 空間照片 */
export const b1Items: AlbumItem[] = S_B1.items;

function hero(title: string, folder: string, names: string[]): Images[] {
  return names.map((name) => ({ image: `${folder}${name}.jpg`, title, description: `Galaxy House 銀河會所 ${title}` }));
}

function venue(title: string, tags: string, heroNames: string[], sections: AlbumSection[]): Album {
  return {
    title,
    keywords: '台北松山區包場 場地租借 私人包廂 聚會場地',
    description: `Galaxy House 銀河會所 松山店「${title}」場地照片。`,
    tags,
    hero: hero(title, VENUE, heroNames),
    sections,
    more: { label: '松山店資訊', link: '/branchShop/Songshan' },
  };
}

/** 相簿內容。網址是 /album/<代號>；新增相簿時 scripts/site-routes.js 也要加上路徑。 */
export const albums: Record<string, Album> = {
  catering: {
    title: '外燴作品',
    keywords: '台北外燴作品照片 中西式百匯 商務茶會點心 派對甜點桌',
    description: 'Galaxy House 銀河會所外燴作品照片與影片，包含中式、西式餐點與甜點。',
    tags: '#外燴 #客製化 #派對宴客',
    hero: hero('外燴作品', CATERING, ['dessert-table-v1', 'chinese-buffet-v1', 'finger-food-v1']),
    sections: [{ items: [
      { title: '甜點桌', image: CATERING + 'dessert-table-v1.jpg', width: 1108, height: 1262 },
      { title: '茶會點心', image: CATERING + 'tea-party-v1-poster.jpg', width: 720, height: 900, video: CATERING + 'tea-party-v1.mp4' },
      { title: '中式外燴', image: CATERING + 'chinese-buffet-v1.jpg', width: 1070, height: 454 },
      { title: '輕食外燴', image: CATERING + 'light-meal-v1-poster.jpg', width: 720, height: 900, video: CATERING + 'light-meal-v1.mp4' },
      { title: '西式點心', image: CATERING + 'finger-food-v1.jpg', width: 920, height: 1226 },
    ] }],
    more: { label: '外燴服務說明', link: '/catering' },
  },
  // 代號與 LINE「場地租借」卡片一致
  'venue-all': venue('全場兩層包場', '#約70人 #一樓與B1', ['1f-lounge-v1', 'b1-sofa-v1', 'meal-buffet-v1'], [S_FLOOR1, S_B1, S_CIGAR_ROOM, S_MEAL]),
  'venue-1f': venue('一樓包場', '#約40人 #一樓整層 #私人包場', ['1f-lounge-v1', '1f-sofa-v1', '1f-chesterfield-v1'], [{ items: FLOOR1 }]),
  'venue-b1': venue('B1 整層包場', '#最多27人 #獨立廁所 #私人包場', ['b1-sofa-v1', 'b1-lounge-v1', 'table-room-v1'], [{ items: S_B1.items }]),
  'venue-table': venue('B1 長桌', '#10-12人 #獨立廁所 #聚餐會議', ['table-room-v1', 'table-set-v1', 'table-hero-v1'], [{ items: TABLE }]),
  'venue-meal': venue('B1 餐點包場', '#10-25人 #獨立廁所 #派對宴客', ['meal-buffet-v1', 'b1-sofa-v1', 'meal-drinks-v1'], [S_B1, S_MEAL]),
  // 官網用，LINE 目前沒有對應卡片
  'cigar-room': venue('雪茄包廂', '#獨立包廂 #私密空間', ['room-sofa-v1', 'room-hero-v1', 'room-hero-2-v1'], [{ items: CIGAR_ROOM }]),
};

/** 松山店頁「場地租借」區塊 */
export const venuePlans = [
  { id: 'venue-all', note: '約 70 人', cover: 'images/line/venue-all-v1.jpg' },
  { id: 'venue-1f', note: '約 40 人', cover: VENUE + '1f-lounge-v1.jpg' },
  { id: 'venue-b1', note: '最多 27 人', cover: 'images/line/venue-b1-v1.jpg' },
  { id: 'venue-table', note: '10–12 人', cover: 'images/line/venue-table-v1.jpg' },
  { id: 'venue-meal', note: '10–25 人', cover: 'images/line/venue-meal-v1.jpg' },
  { id: 'cigar-room', note: '獨立包廂', cover: VENUE + 'room-sofa-v1.jpg' },
].map((plan) => ({ ...plan, title: albums[plan.id].title }));
