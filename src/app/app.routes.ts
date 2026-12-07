import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    title: 'Főoldal | Településadatok',
    loadComponent: () => import('./home/home').then(module => module.Home),
  },
  {
    path: 'about',
    title: 'Névjegy | Településadatok',
    loadComponent: () => import('./about/about').then(module => module.About),
  },
  {
    path: 'cities',
    title: 'Települések | Településadatok',
    loadComponent: () => import('./cities/cities').then(module => module.Cities),
  },
  { path: '**', redirectTo: 'home' },
];
