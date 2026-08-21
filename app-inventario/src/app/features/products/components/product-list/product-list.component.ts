import { Component, inject, OnInit, signal, TemplateRef } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductDto } from '../../models/product.dto';
import { ProductPipePipe } from '../../pipes/product.pipe-pipe';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router, RouterLink } from '@angular/router';
import { CategoryService } from '../../../categories/services/category.service';
import { ProductCategoryDto } from '../../models/product-category.dto';
import { forkJoin } from 'rxjs';
import { CategoryDto } from '../../../categories/models/category.dto';

@Component({
  selector: 'app-product-list',
  imports: [
    FormsModule,
    ProductPipePipe,
    PaginationModule,
    RouterLink
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly router = inject(Router);
  private readonly modalService = inject(BsModalService);
  public name: string = '';

  private categoryMap = new Map<string, string>();
  public categorias = signal<CategoryDto[]>([]);
  //public categoriaSeleccionada= signal<string | undefined>(undefined);
  public idCategoria: string = '';

  public products = signal<ProductCategoryDto[]>([]);

  public productsItemsPage = signal<ProductCategoryDto[]>([]);

  public productSelected = signal<ProductCategoryDto | undefined>(undefined);

  public readonly itemsPerPage: number = 3;

  modalRef?: BsModalRef;

  ngOnInit(): void {
    this.list();
  }

  list() {
    this.productService.getAll().subscribe({
      next: (res) => {
        console.log(res);
        this.products.set(res);
        this.productsItemsPage.set(res.slice(0, this.itemsPerPage));
      },
      error(err) {console.error(err)},
      complete() {},
    });

    this.categoryService.getCategoriaConProductos().subscribe({
      next: (res) => {
        console.log(res);
        this.categorias.set(res);
      },
      error(err) {console.error(err)},
      complete() {},
    });
  }

  search() {
    console.log(this.name);
    console.log(this.idCategoria);
    this.productService.search(this.name, this.idCategoria).subscribe({
      next: (res) => {
        this.products.set(res);
        this.productsItemsPage.set(res.slice(0, this.itemsPerPage));
      },
      error(err) { console.error(err); }
    });
  }

  new() {
    this.router.navigate(['modules/products/details']);
  }

  delete(product: ProductDto) {
    Swal.fire({
      title: `Esta seguro de eliminar el producto: ${product.nombre}?`,
      text: "¡No podrás revertir esto!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No',
      confirmButtonText: 'Si',
    }).then((result) => {
      if (result.isConfirmed)
        this.productService.delete(product.id).subscribe({
          next: (res) => {
            Swal.fire({
              title: 'Eliminado!',
              text: 'El producto ha sido eliminado.',
              icon: 'success',
            });
            this.search();
          },
          error(err) {},
          complete() {},
        });
    });
  }

  clear() {
    this.name = '';
    this.idCategoria = '';
    //this.employees.set([])
    this.search();
  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * this.itemsPerPage; //0*10->0 - 1*10->10
    const endItem = event.page * this.itemsPerPage; // 1*10->10 - 2*10->20
    this.productsItemsPage.set(this.products().slice(startItem, endItem));
  }

  view(template: TemplateRef<void>, product: ProductDto) {
    if (product) {
      this.productService.findById(product.id).subscribe({
        next: (res) => {
          this.productSelected.set(res);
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

  obtenerEstadoStock(stock: number) {
    if (stock === 0) {
      return { texto: 'Agotado', clases: 'bg-danger-subtle text-danger' };
    }
    if (stock <= 30) {
      return { texto: 'Stock Bajo', clases: 'bg-warning-subtle text-warning-emphasis' };
    }
    return { texto: 'Disponible', clases: 'bg-success-subtle text-success' };
  }
}
