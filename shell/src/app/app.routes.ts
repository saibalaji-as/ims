import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
          import('superAdmin/Component').then(m => m.App)
    },
    {
        path: 'admin',
        loadComponent: () =>
          import('admin/Component').then(m => m.App)
    },
    {
        path: 'user',
        loadComponent: () =>
          import('user/Component').then(m => m.App)
    }
];
