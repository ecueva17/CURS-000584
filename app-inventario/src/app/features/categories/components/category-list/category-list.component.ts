import { Component, inject, signal, TemplateRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import { Router, RouterLink } from '@angular/router';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CategoryService } from '../../services/category.service';
import { CategoryDto } from '../../models/category.dto';
import Swal from 'sweetalert2';
import { ProductService } from '../../../products/services/product.service';

@Component({
  selector: 'app-category-list.component',
  imports: [
    FormsModule,
    PaginationModule,
    RouterLink
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss',
})
export class CategoryListComponent {
  private readonly categoryService = inject(CategoryService);
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly modalService = inject(BsModalService);
  public name: string = '';

  public categories = signal<CategoryDto[]>([]);

  public categoriesItemsPage = signal<CategoryDto[]>([]);

  public categorySelected = signal<CategoryDto | undefined>(undefined);

  public readonly itemsPerPage: number = 3;

  modalRef?: BsModalRef;

  ngOnInit(): void {
    this.list();
  }

  list() {
    this.categoryService.getAll().subscribe({
      next: (res) => {
        console.log(res);
        this.categories.set(res);
        this.categoriesItemsPage.set(res.slice(0, this.itemsPerPage));
      },
      error(err) {console.error(err)},
      complete() {},
    });
  }

  search() {
    console.log(this.name);
    this.categoryService.search(this.name).subscribe({
      next: (res) => {
        this.categories.set(res);
        this.categoriesItemsPage.set(this.categories().slice(0, this.itemsPerPage));
      },
      error(err) {},
      complete() {},
    });
  }

  new() {
    this.router.navigate(['modules/categories/details']);
  }

  delete(category: CategoryDto) {
     this.productService.getAll().subscribe({
      next: (productos) => {
          const tieneProductos = productos.some(p => p.categoriaId === category.id);
          if (tieneProductos) {
            Swal.fire({
              title: 'No se puede eliminar',
              html: `La categoría <b>"${category.nombre}"</b> contiene productos asignados. Reasigna o elimina los productos primero.`,
              icon: 'error',
              confirmButtonColor: '#3085d6',
              confirmButtonText: 'Entendido'
            });
            return;
          }

          Swal.fire({
            title: `Esta seguro de eliminar la categoría: ${category.nombre}?`,
            text: "¡No podrás revertir esto!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            cancelButtonText: 'No',
            confirmButtonText: 'Si',
          }).then((result) => {
            if (result.isConfirmed)
              this.categoryService.delete(category.id).subscribe({
                next: (res) => {
                  Swal.fire({
                    title: 'Eliminado!',
                    text: 'La categoría ha sido eliminada.',
                    icon: 'success',
                  });
                  this.search();
                },
                error(err) {},
                complete() {},
              });
          });
      },
      error: (err) => console.error('Error al validar productos:', err)
    });
  }

  clear() {
    this.name = '';
    this.search();
  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * this.itemsPerPage; //0*10->0 - 1*10->10
    const endItem = event.page * this.itemsPerPage; // 1*10->10 - 2*10->20
    this.categoriesItemsPage.set(this.categories().slice(startItem, endItem));
  }

  view(template: TemplateRef<void>, category: CategoryDto) {
    if (category) {
      this.categoryService.findById(category.id).subscribe({
        next: (res) => {
          this.categorySelected.set(res)
        },
        error: (err) => console.error('Error al buscar el registro', err),
      });
      this.modalRef = this.modalService.show(template);
    }
  }

  closeView() {
    if (!this.modalRef) {
      return;
    }
    this.modalRef.hide();
  }
}
