import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { ReactiveForm } from './pages/forms/reactive-form/reactive-form';
import { Dashboard } from './layout/main-layout/dashboard/dashboard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },

    {
        path: 'login',
        loadComponent: () => import('./auth-pages/login/login').then(m => m.Login)
    },


    {
        path: 'signup',
        loadComponent: () => import('./auth-pages/signup/signup').then(m => m.Signup)
    },

    {
        path: 'roughwork',
        loadComponent: () => import('./auth-pages/roughwork/roughwork').then(m => m.Roughwork)
    },

    {
        path: 'home',
        loadComponent: () => import('./layout/main-layout/main-layout').then(m => m.MainLayout),
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () =>
                    import('./layout/main-layout/dashboard/dashboard').then(m => m.Dashboard)
            },
            {
                path: 'products',
                loadComponent: () =>
                    import('./layout/main-layout/products/products').then(m => m.Products)
            }
        ]

    },
];
