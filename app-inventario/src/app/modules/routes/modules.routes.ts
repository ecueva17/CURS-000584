import { Routes } from "@angular/router";

export const MODULES_ROUTES: Routes = [
  {
    path: '', loadComponent: () => import("../modules/modules.component").then(m => m.ModulesComponent), children: [
      {
        path: 'products',
        loadComponent: () => import('../../features/products/components/product-list/product-list.component').then(m => m.ProductListComponent)
      },
      {
        path: 'products/details',
        loadComponent: () => import('../../features/products/components/product-details/product-details.component').then(m => m.ProductDetailsComponent)
      },
      {
        path: 'products/details/:id',
        loadComponent: () => import('../../features/products/components/product-details/product-details.component').then(m => m.ProductDetailsComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('../../features/categories/components/category-list/category-list.component').then(m => m.CategoryListComponent)
      },
      {
        path: 'categories/details',
        loadComponent: () => import('../../features/categories/components/category-details/category-details.component').then(m => m.CategoryDetailsComponent)
      },
      {
        path: 'categories/details/:id',
        loadComponent: () => import('../../features/categories/components/category-details/category-details.component').then(m => m.CategoryDetailsComponent)
      },
      {
        path: 'moves',
        loadComponent: () => import('../../features/moves/components/move-list/move-list.component').then(m => m.MoveListComponent)
      },
      {
        path: 'moves/details',
        loadComponent: () => import('../../features/moves/components/move-details/move-details.component').then(m => m.MoveDetailsComponent)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import("../dashboard/dashboard.component").then(m => m.DashboardComponent)
      }
    ]
  }
];
