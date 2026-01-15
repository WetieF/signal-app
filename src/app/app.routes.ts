import { Routes } from '@angular/router';
import { PageNavigationEnum } from './core/enum/page-navigation-enum';

export const routes: Routes = [
    {
        path: PageNavigationEnum.NEUIGKEITEN,
        loadComponent: () => import('./pages/news/news').then(m => m.News)
    },
    {
        path: PageNavigationEnum.EINSTELLUNGEN,
        loadComponent: () => import('./pages/settings/settings').then(m => m.Settings)
    },
    {
        path: PageNavigationEnum.PROFIL,
        loadComponent: () => import('./pages/profil/profil').then(m => m.Profil)
    },
    {
        path: '',
        redirectTo: PageNavigationEnum.NEUIGKEITEN,
        pathMatch: 'full'
    }
];
