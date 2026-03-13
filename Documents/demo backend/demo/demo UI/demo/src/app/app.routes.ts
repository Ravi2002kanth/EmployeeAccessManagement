import { Routes } from '@angular/router';

import { HomeComponent } from './components/pages/home/home.component';
import { LoginComponent } from './components/pages/login/login.component';
import { ProfileComponent } from './components/pages/profile/profile.component';
import { NotFoundComponent } from './components/pages/not-found/not-found.component';

import { AdminLayoutComponent } from './components/pages/admin/admin-layout.component';
import { AdminDashboardComponent } from './components/pages/admin/admin-dashboard.component';
import { UserListComponent } from './components/pages/admin/user-list.component';
import { AssignProductComponent } from './components/pages/admin/assign-products.component';
import { ProductsListComponent } from './components/pages/products/products-list.component';
import { ProductsFormComponent } from './components/pages/products/products-form.component';

import { UserDashboardComponent } from './components/pages/user/user-dashboard.component';
import { UserProductsComponent } from './components/pages/user/user-products.component';

import { CreateUserComponent } from './components/pages/admin/create-user.component';

import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'register',
    loadComponent: () =>
      import('./components/pages/register/register.component')
        .then(m => m.RegisterComponent)
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard, adminGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'users', component: UserListComponent },
      { path:'users/new',component:CreateUserComponent},
      { path: 'assign', component: AssignProductComponent },
      { path: 'products', component: ProductsListComponent },
      { path: 'products/new', component: ProductsFormComponent }
    ]
  },
  {
    path: 'dashboard',
    component: UserDashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'dashboard/products',
    component: UserProductsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard]
  },

  { path: '**', component: NotFoundComponent }

];