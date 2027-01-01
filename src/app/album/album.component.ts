import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MakeMetaService, MediaAlbumComponent, TriangleSlideshowComponent } from 'lib';
import { Album, albums } from './albums';

@Component({
  selector: 'app-album',
  imports: [RouterModule, MediaAlbumComponent, TriangleSlideshowComponent],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent implements OnInit {
  album?: Album;

  get hasVideo(): boolean {
    return !!this.album?.sections.some((s) => s.items.some((i) => i.video));
  }

  constructor(private route: ActivatedRoute, private router: Router, private meta: MakeMetaService) { }

  ngOnInit(): void {
    this.album = albums[this.route.snapshot.paramMap.get('id') ?? ''];
    if (!this.album) {
      this.router.navigateByUrl('/home');
      return;
    }
    this.meta.set(this.album.title, this.album.keywords, this.album.description, 'https://thegalaxyhouse.com/' + this.album.sections[0].items[0].image);
  }
}
