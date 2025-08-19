import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SpotifyAuthApi } from '../../core/services/spotify-auth-api';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth-page.html',
})
export class AuthPageComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authApi = inject(SpotifyAuthApi);

  ngOnInit(): void {
    const code = this.route.snapshot.queryParams['code'];
    if (!code) return;

    this.authApi.exchangeCodeForToken(code).subscribe(res => {
      console.log('Spotify token response:', res);
      this.router.navigate(['/']).then();
    });
  }
}
