import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './core/Guard/authGuard';
import { LayoutComponent } from './components/layout/layout.component';
import { ProductsComponent } from './components/products/products.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' },

    {
        path: 'home', component: LayoutComponent, canActivate: [AuthGuard], children: [
            { path: '', component: ProductsComponent },
            { path: 'product/:id', component: ProductDetailsComponent },


        ],
    }
];
