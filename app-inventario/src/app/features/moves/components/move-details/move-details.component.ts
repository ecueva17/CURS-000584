import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MoveService } from '../../services/move.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TipoMoveEnum, TipoMovimientoEtiqueta } from '../../models/tipo-move.enum';
import { ProductService } from '../../../products/services/product.service';
import { ProductDto } from '../../../products/models/product.dto';
import { switchMap } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-move-details.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './move-details.component.html',
  styleUrl: './move-details.component.scss',
})
export class MoveDetailsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private moveService = inject(MoveService);
  private productService = inject(ProductService);
  private toastr = inject(ToastrService);

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  private id: string = '';

  isEditMode = signal<boolean>(false);

  public tiposMovimiento = Object.values(TipoMoveEnum);
  public etiquetasMovimiento = TipoMovimientoEtiqueta;

  public tipoSeleccionado: TipoMoveEnum = TipoMoveEnum.INGRESO;

  public productsItems = signal<ProductDto[]>([]);
  public mostrarDropdown = false;

  moveForm: FormGroup = this.fb.group({
    //id: [{ value: '', disabled: true }],
    productoId: ['', Validators.required],
    buscarProducto: [''],
    motivo: ['', [Validators.required, Validators.minLength(5)]],
    tipo: [TipoMoveEnum.INGRESO, Validators.required],
    cantidad: ['', [Validators.required, Validators.min(1)]],
  });

  constructor() {
    this.activatedRoute.params.subscribe({
      next: (value) => {
        console.log(value);
        if (value['id']) {
          this.isEditMode.set(true);
          this.id = value['id'];
          console.log(this.id);
          //this.findById(this.id);
        }
      },
    });
  }

  ngOnInit() {
    // Escucha la escritura del usuario para buscar los productos en el backend
    this.moveForm.get('buscarProducto')?.valueChanges.subscribe((valor) => {
      const termino = valor?.trim() || '';

      if (termino.length >= 2) { // Evita saturar el servidor con búsquedas de una sola letra
        this.buscarProductos(termino);
      } else {
        this.productsItems.set([]);
      }
    });
  }

  buscarProductos(termino: string) {
    this.productService.search(termino, "").subscribe({
      next: (res) => {
        this.productsItems.set(res);
      },
      error: (err) => console.error(err)
    });
  }

  seleccionarProducto(producto: ProductDto) {
    this.moveForm.get('productoId')?.setValue(producto.id);
    // Asigna el nombre al input sin disparar un ciclo infinito de búsquedas
    this.moveForm.get('buscarProducto')?.setValue(producto.nombre, { emitEvent: false });
    this.mostrarDropdown = false;
  }

  cerrarDropdownConRetraso() {
    setTimeout(() => this.mostrarDropdown = false, 200);
  }

  onSubmit() {
    this.guardarMovimiento();
  }

  guardarMovimiento() {
    if (this.moveForm.invalid) return;

    const formData = this.moveForm.getRawValue();
    const { id: _, ...newMove } = formData;

    this.moveService.create(newMove).subscribe({
      next: (response) => {
        this.toastr.success('Creado!', 'Movimiento registrado con éxito.')
        this.moveForm.reset();
      },
      error: (err) => console.error('Error al registrar movimiento', err),
    });
  }

  cancel() {
    console.log('Cancel');
    this.router.navigate(['modules/moves']);
  }
}
