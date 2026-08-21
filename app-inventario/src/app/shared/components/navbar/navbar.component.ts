import { Component, inject, OnInit, signal } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { MenuItem } from '../../models/menu.model';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Usuario } from '../../models/usuario.model';


@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  menuSections: MenuItem[] = [];
  protected authService = inject(AuthService);
  public usuario = signal<Usuario | null>(null);

  private router = inject(Router);


  constructor(private menuService: MenuService) { }
  ngOnInit() {
    this.menuSections = this.menuService.getMenuSections();
    this.authService.getDatosUsuario().subscribe({
      next: (datos) => {
        this.usuario.set(datos);
      },
      error(err) {console.error(err)},
      complete() {},
    });
  }

  logout(): void {
    localStorage.removeItem('jwt_token'); // Remueve el token [1]
    localStorage.clear(); // Limpia cualquier residuo en caché
    console.log('Sesión destruida con éxito.');

    this.router.navigate(['/auth']);
  }
}
