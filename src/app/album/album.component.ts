import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MakeMetaService, MediaAlbumComponent } from 'lib';
import { Album, albums } from './albums';

@Component({
  selector: 'app-album',
  imports: [RouterModule, MediaAlbumComponent],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent implements OnInit {
  album?: Album;

  constructor(private route: ActivatedRoute, private router: Router, private meta: MakeMetaService) { }

  ngOnInit(): void {
    this.album = albums[this.route.snapshot.paramMap.get('id') ?? ''];
    if (!this.album) {
      this.router.navigateByUrl('/home');
      return;
    }
    this.meta.set(this.album.title, this.album.keywords, this.album.description, 'https://thegalaxyhouse.com/' + this.album.items[0].image);
  }
}
