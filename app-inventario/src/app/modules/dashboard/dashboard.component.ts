import { Component, computed, inject, signal } from '@angular/core';
import { ProductService } from '../../features/products/services/product.service';
import { MoveService } from '../../features/moves/services/move.service';
import { ProductDto } from '../../features/products/models/product.dto';
import { MoveDto } from '../../features/moves/models/move.dto';
import { forkJoin } from 'rxjs';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private productService = inject(ProductService);
  private movimientoService = inject(MoveService);

  // Estados base encapsulados en Signals
  public productos = signal<ProductDto[]>([]);
  public movimientos = signal<MoveDto[]>([]);

  // 1. Productos registrados
  public totalProductos = computed(() => this.productos().length);

  // 2. Conteo de movimientos realizados del día
  public totalMovimientosHoy = computed(() => {
    // 1. Obtiene la fecha de hoy en formato local YYYY-MM-DD
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    const hoyLocal = `${año}-${mes}-${dia}`; // Ejemplo: "2026-08-04"

    // 2. Filtra usando la propiedad correcta "fecha" de tu API
    return this.movimientos().filter(m => m.fecha?.startsWith(hoyLocal)).length;
  });

  // 3. Capital Monetario Total Invertido (Suma de precio * stock)
  public valorInventario = computed(() => {
    return this.productos().reduce((total, p) => total + (Number(p.precio || 0) * Number(p.stock || 0)), 0);
  });

  // 4. Alerta producto con stock bajo (Menor o igual a 30 unidades)
  public productosBajos = computed(() => {
    return this.productos().filter(p => Number(p.stock || 0) <= 30).length;
  });

  ngOnInit(): void {
    // Carga paralela de colecciones de json-server
    forkJoin({
      prods: this.productService.getAll(),
      moves: this.movimientoService.getAll()
    }).subscribe({
      next: ({ prods, moves }) => {
        this.productos.set(prods);
        this.movimientos.set(moves);
      },
      error: (err) => console.error('Error al poblar el dashboard:', err)
    });
  }
}
