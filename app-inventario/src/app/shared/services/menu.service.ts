import { inject, Injectable } from '@angular/core';

import { MenuItem } from '../models/menu.model';
//import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private menuClass = 'open_menu_movil';
  //private router = inject(Router);

  constructor() { }

  private menuSections: MenuItem[] = [
    { label: 'Categorías', route: '/modules/categories', icon: 'bi bi-tags me-1' },
    { label: 'Productos', route: '/modules/products', icon: 'bi bi-box-seam me-1' },
    { label: 'Movimientos', route: '/modules/moves', icon: 'bi bi-arrow-left-right me-1' },
    //{ label: 'Salir', route: '/auth' },
    /*{
      label: 'Salir',
      //route: '/auth',
      // Definimos la acción de destrucción que se llamará al hacer clic [1]
      action: () => this.logout()
    },*/
  ];

  getMenuSections(): MenuItem[] {
    return this.menuSections;
  }

  toggleMenu(): void {
    document.body.classList.toggle(this.menuClass);
  }
}
