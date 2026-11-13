import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { ReactiveForm } from './pages/forms/reactive-form/reactive-form';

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
        path: 'app',
        component: MainLayout,
        children: [
            { path: 'dashboard', component: Dashboard },
            { path: 'reactive-form', component: ReactiveForm },
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

        ]
    },
];
