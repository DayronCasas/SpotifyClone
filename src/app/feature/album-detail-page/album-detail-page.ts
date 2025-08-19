import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { SpotifyAlbumApi } from '../../core/services/spotify-album-api';
import { Album, Track, Artist } from '../../core/interfaces/spotify-response';

@Component({
  selector: 'app-album-detail-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './album-detail-page.html',
})
export class AlbumDetailPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private albumApi = inject(SpotifyAlbumApi);

  album = signal<Album | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.albumApi.getAlbum(id).subscribe({
        next: res => this.album.set(res),
        error: err => console.error('Error al cargar el álbum:', err)
      });
    }
  }

  trackId(index: number, item: Track): string {
    return item.id;
  }

  formatArtists(artists?: Artist[]): string {
    if (!artists || artists.length === 0) return 'Desconocido';
    return artists.map(a => a.name).join(', ');
  }
}
