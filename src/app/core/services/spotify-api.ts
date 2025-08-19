import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment as env } from '../../../environments/environment';
import { TrackSearch, SpotifyPage, Album, Artist } from '../interfaces/spotify-response';

@Injectable({
  providedIn: 'root'
})
export class SpotifyApi {
  #http = inject(HttpClient);

  private get headers(): HttpHeaders {
    const token = 'TU_TOKEN_DE_SPOTIFY_AQUI'; 
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  searchTracks(query: string, limit = 10): Observable<TrackSearch[]> {
    const url = `${env.spotify.apiUrl}/search`;
    const params = { q: query, type: 'track', limit: limit.toString() };

    return this.#http
      .get<{ tracks: SpotifyPage<TrackSearch> }>(url, { headers: this.headers, params })
      .pipe(
        map(res => res.tracks.items),
        catchError((err: any) => {
          console.error('Error en searchTracks:', err);
          return throwError(() => err);
        })
      );
  }

  searchAlbums(query: string, limit = 10): Observable<Album[]> {
    const url = `${env.spotify.apiUrl}/search`;
    const params = { q: query, type: 'album', limit: limit.toString() };

    return this.#http
      .get<{ albums: SpotifyPage<Album> }>(url, { headers: this.headers, params })
      .pipe(
        map(res => res.albums.items),
        catchError((err: any) => {
          console.error('Error en searchAlbums:', err);
          return throwError(() => err);
        })
      );
  }

  searchArtists(query: string, limit = 10): Observable<Artist[]> {
    const url = `${env.spotify.apiUrl}/search`;
    const params = { q: query, type: 'artist', limit: limit.toString() };

    return this.#http
      .get<{ artists: SpotifyPage<Artist> }>(url, { headers: this.headers, params })
      .pipe(
        map(res => res.artists.items),
        catchError((err: any) => {
          console.error('Error en searchArtists:', err);
          return throwError(() => err);
        })
      );
  }
}
