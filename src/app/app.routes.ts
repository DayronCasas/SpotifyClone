import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { AuthPageComponent } from './feature/auth-page/auth-page';

export const routes: Routes = [
  {
    path: 'auth',
    component: AuthPageComponent
  },
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: 'albums',
        loadComponent: () =>
          import('./feature/album-page/album-page').then(c => c.AlbumPageComponent)
      },
      {
        path: 'albums/:id', 
        loadComponent: () =>
          import('./feature/album-detail-page/album-detail-page').then(c => c.AlbumDetailPageComponent)
      },
      {
        path: 'search',
        loadComponent: () =>
          import('./feature/search-page/search-page').then(c => c.SearchPageComponent)
      },
      {
        path: '',
        redirectTo: 'albums',
        pathMatch: 'full'
      }
    ]
  }
];
