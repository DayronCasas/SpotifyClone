import { Component, inject } from '@angular/core';
import { SpotifyAuthApi } from '../../core/services/spotify-auth-api';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FormsModule
  ],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.scss']
})
export class MainLayout {
  authApi = inject(SpotifyAuthApi);
  router = inject(Router);

  query: string = '';

  login(): void {
    this.authApi.login();
  }

  search(): void {
    if (this.query.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.query } });
      this.query = '';
    }
  }
}
