import { Routes } from '@angular/router';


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
        loadComponent: () => import('./main-layout/main-layout').then(m => m.MainLayout),
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            {
                path: 'dashboard',
                loadComponent: () =>
                    import('./main-layout/body/dashboard/dashboard').then(m => m.Dashboard)
            },
            {
                path: 'products',
                loadComponent: () =>
                    import('./main-layout/body/products/products').then(m => m.Products)
            }
        ]

    },
];
