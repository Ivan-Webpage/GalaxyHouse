import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { AlbumItem } from '../../interface/album';

/** 照片＋影片相簿：外觀比照 lib-floating-block，另外支援影片與點開放大。影片點開才下載。 */
@Component({
  selector: 'lib-media-album',
  imports: [],
  templateUrl: './media-album.component.html',
  styleUrl: './media-album.component.scss'
})
export class MediaAlbumComponent {
  @Input() items: AlbumItem[] = [];
  @Input() backgroundColor: string = 'rgb(140, 79, 40)';
  @ViewChild('viewer') viewer!: ElementRef<HTMLDialogElement>;

  index: number = -1;

  get current(): AlbumItem | undefined {
    return this.items[this.index];
  }

  open(index: number): void {
    this.index = index;
    this.viewer.nativeElement.showModal();
  }

  move(step: number): void {
    this.index = (this.index + step + this.items.length) % this.items.length;
  }

  onClosed(): void {
    // close 事件是非同步的：關閉後立刻點下一張時，視窗已重新打開，不可清掉內容
    if (!this.viewer.nativeElement.open) {
      this.index = -1; // 移除影片元素，停止播放
    }
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === this.viewer.nativeElement) {
      this.viewer.nativeElement.close();
    }
  }
}
