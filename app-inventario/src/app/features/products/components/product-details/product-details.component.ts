import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { ToastrService } from 'ngx-toastr';
import { CategoryDto } from '../../../categories/models/category.dto';
import { CategoryService } from '../../../categories/services/category.service';

@Component({
  selector: 'app-product-details.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private toastr = inject(ToastrService);

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  private id: string = '';

  isEditMode = signal<boolean>(false);

  public categories = signal<CategoryDto[]>([]);

  productForm: FormGroup = this.fb.group({
    id: [{ value: '', disabled: true }],
    nombre: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required]],
    precio: [0, [Validators.required, Validators.min(0)]],
    categoriaId: ['', [Validators.required]],
    stock: [0, [Validators.required, Validators.min(0)]],
    //department: ['IT', [Validators.required]],
    //email: ['anovoa@galaxy.edu.pe', [Validators.required, Validators.email]],
  });

  constructor() {
    //this.findById('8Avx5cQr75g')
    //console.log(this.activatedRoute)
    this.activatedRoute.params.subscribe({
      next: (value) => {
        console.log(value);
        if (value['id']) {
          this.isEditMode.set(true);
          this.id = value['id'];
          this.productForm.get('stock')?.disable();
          console.log(this.id);
          this.findById(this.id);
        }else{
          this.productForm.get('stock')?.enable();
        }
      },
    });
  }

  ngOnInit(): void {
    this.listarCategorias();
  }

  listarCategorias() {
    this.categoryService.getAll().subscribe({
      next: (res) => {
        console.log(res);
        this.categories.set(res);
      },
      error(err) {console.error(err)},
      complete() {},
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      const formData = this.productForm.getRawValue();
      const id = formData.id;

      if (id) {
        this.productService.update(id, formData).subscribe({
          next: (response) => {
            this.toastr.success('Actualizado!', 'Producto actualizado con éxito.')
            //console.log('Servidor actualizado con éxito (PUT):', response);
          },
          error: (err) => console.error('Error al actualizar el registro', err),
        });
      } else {
        const { id: _, ...newProduct } = formData;

        this.productService.create(newProduct).subscribe({
          next: (response) => {
            this.toastr.success('Creado!', 'Producto creado con éxito.')
            this.productForm.reset();
          },
          error: (err) => console.error('Error al crear el nuevo producto', err),
        });
      }
    }
  }

  findById(id: string) {
    this.productService.findById(id).subscribe({
      next: (res) => {
        this.productForm.controls['id'].setValue(res.id);
        this.productForm.controls['nombre'].setValue(res.nombre);
        this.productForm.controls['descripcion'].setValue(res.descripcion);
        this.productForm.controls['precio'].setValue(res.precio);
        this.productForm.controls['categoriaId'].setValue(res.categoriaId);
        this.productForm.controls['stock'].setValue(res.stock);
      },
      error: (err) => console.error('Error al buscar el registro', err),
    });
  }

  cancel() {
    console.log('Cancel');
    this.router.navigate(['modules/products']);
  }
}

