import { Images } from './images';

/**
 * 靜態資料原始格式（對照 public/data/*.json，取代原本的 Django API）
 */

export interface ArticleRecord {
  id: number;
  title: string;
  image: string;
  description: string;
  content: string;
  newTypeId: number;
  newTypeTitle: string;
  newTypeColor: string;
  newTypeEnglishName: string;
  branchShopId: number | null;
  branchShopEnglishName: string | null;
  state: number;
  expiration_date: string | null;
  create_date: string;
  create_time: string;
}

export interface NewsTypeRecord {
  id: number;
  title: string;
  englishName: string;
  image: string;
  color: string;
  description: string;
  state: number;
}

export interface BranchShop {
  id: number;
  title: string;
  englishName: string;
  images_list: string[];
  /** 空字串＝沒有電話，分店頁不顯示該列 */
  phone: string;
  location: string;
  openTime: string;
  /** 營業時間欄位的名稱，沒填就顯示「營業時間」 */
  openTimeLabel?: string;
  /** 每週固定公休的星期幾，0=週日...6=週六；沒填則用月曆預設（週一） */
  closedWeekdays?: number[];
  consumptionPattern: string;
  googleMapUrl: string;
  /** 空字串＝不顯示「馬上訂位」 */
  bookingUrl: string;
  /** 顯示在分店頁詳細資訊上方的公告，例如試營運 */
  notice?: string;
  instagramID?: string;
  facebookID?: string;
  lineID?: string;
}

export interface BranchMenu {
  title: string;
  image: string;
  unitLabel?: string;
  /** note：顯示在該品項下方的小字說明，例如套餐內容 */
  subMenu: { subTitle: string; price: number; priceAlt?: number; note?: string }[];
}

export interface BranchData {
  shop: BranchShop;
  menus: BranchMenu[];
  gallery: Images[];
}

/** 分店某一天已被訂走的時段，之後預計由 gh_finance 的活動管理資料同步過來 */
export interface ReservationBlock {
  /** YYYY-MM-DD */
  date: string;
  /** HH:mm */
  startTime: string;
  /** HH:mm */
  endTime: string;
  note?: string;
  /** 行事曆上顯示的文字，例如活動名稱「漫霧與音樂之約」或場地名稱「VIP包廂」；缺少時前端顯示「已預訂」 */
  label?: string;
  /** 來源系統（gh_finance 活動管理）的活動 id，供自動同步腳本比對要更新/刪除哪一筆 */
  sourceEventId?: string;
}

export interface ApplyData {
  title: string;
  branchShop_title: string;
  pay: string;
  detail: string;
  location: string;
  workTime: string;
  welfare_title: string[];
  how2Pay_title: string[];
}

export interface ApplyGroup {
  title: string;
  data: ApplyData[];
}
