import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SpotifyApi } from '../../core/services/spotify-api';
import { Album } from '../../core/interfaces/spotify-response';

@Component({
  selector: 'app-album-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './album-page.html',
  styleUrls: ['./album-page.scss']
})
export class AlbumPageComponent implements OnInit {
  albumsDisplay: {
    name: string;
    artists: string;  
    release_date: string;
    images: string[];
    id: string;
  }[] = [];

  loading = false;
  error = '';
  searchQuery = '';

  private spotify = inject(SpotifyApi);

  ngOnInit() {
    // this.fetchAlbums('eminem');
  }

  fetchAlbums(query: string) {
    if (!query.trim()) return;
    this.loading = true;
    this.error = '';

    this.spotify.searchAlbums(query).subscribe({
      next: albums => {
        this.albumsDisplay = albums.map(a => ({
          name: a.name,
          artists: a.artists.map(ar => ar.name).join(', '), 
          release_date: a.release_date,
          images: a.images.map(img => img.url),
          id: a.id
        }));
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.error = 'Error cargando álbumes';
        this.loading = false;
      }
    });
  }
}
