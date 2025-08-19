import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SpotifyApi } from '../../core/services/spotify-api';
import { TrackSearch } from '../../core/interfaces/spotify-response';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search-page.html',
  styleUrls: ['./search-page.scss']
})
export class SearchPageComponent implements OnInit {
  query = '';
  results: TrackSearch[] = [];
  loading = false;
  error = '';

  constructor(
    private spotify: SpotifyApi,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.query = params['q'] || '';
      if (this.query) this.search();
    });
  }

  search() {
    if (!this.query.trim()) return;

    this.loading = true;
    this.error = '';

    this.spotify.searchTracks(this.query).subscribe(
      (tracks: TrackSearch[]) => {
        this.results = tracks;
        this.loading = false;
      },
      (err: any) => {
        console.error(err);
        this.error = 'Error buscando canciones';
        this.loading = false;
      }
    );
  }

  trackId(index: number, item: TrackSearch): string {
    return item.id;
  }
}
