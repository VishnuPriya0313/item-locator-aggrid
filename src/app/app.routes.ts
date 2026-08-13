import { Routes } from '@angular/router';
import { adminGuard } from './components/admin.guard';

export const routes: Routes = [
    {
        path: 'items',
        canActivate: [adminGuard],
        loadComponent: () =>
            import ('./components/itemsPage/itemsPage').then(
                (component) => component.ItemsPage
            )
    },
    {
        path: 'register',
        loadComponent: () =>
            import ('./components/registerPage/registerPage').then(
                (component) => component.RegisterPage
            )
    },
    {
        path: 'login',
        loadComponent: () =>
            import ('./components/loginPage/loginPage').then(
                (component) => component.LoginPage
            )
    },
     {
        path: '',
        loadComponent: () =>
            import ('./components/homePage/homePage').then(
                (component) => component.HomePage
            )
    },
    {
        path: '**',
        redirectTo: ''
    }
];
