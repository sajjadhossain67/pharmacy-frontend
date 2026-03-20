import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LayoutComponent } from './app.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'pos', pathMatch: 'full' },
      {
        path: 'pos',
        loadComponent: () =>
          import('./features/pos/pos.component').then(m => m.PosComponent),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./features/orders/orders-list/orders-list.component').then(m => m.OrdersListComponent),
      },
      {
        path: 'orders/:id',
        loadComponent: () =>
          import('./features/orders/order-detail/order-detail.component').then(m => m.OrderDetailComponent),
      },
      {
        path: 'medicines',
        loadComponent: () =>
          import('./features/medicines/medicines-list/medicines-list.component').then(m => m.MedicinesListComponent),
      },
      {
        path: 'medicines/new',
        loadComponent: () =>
          import('./features/medicines/medicine-form/medicine-form.component').then(m => m.MedicineFormComponent),
      },
      {
        path: 'medicines/:id/edit',
        loadComponent: () =>
          import('./features/medicines/medicine-form/medicine-form.component').then(m => m.MedicineFormComponent),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/customers/customers-list/customers-list.component').then(m => m.CustomersListComponent),
      },
      {
        path: 'customers/new',
        loadComponent: () =>
          import('./features/customers/customer-form/customer-form.component').then(m => m.CustomerFormComponent),
      },
      {
        path: 'customers/:id/edit',
        loadComponent: () =>
          import('./features/customers/customer-form/customer-form.component').then(m => m.CustomerFormComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
