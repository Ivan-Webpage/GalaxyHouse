export interface AlbumItem {
    title: string; // 標題
    image: string; // 照片位置；影片則是封面圖
    width: number; // 圖片原始寬（避免載入時版面跳動）
    height: number; // 圖片原始高
    video?: string; // 有填就是影片（無聲）
}
