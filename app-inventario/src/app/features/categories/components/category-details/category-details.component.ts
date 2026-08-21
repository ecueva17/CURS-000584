import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category-details.component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.scss',
})
export class CategoryDetailsComponent {
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);
  private toastr = inject(ToastrService);

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  private id: string = '';

  isEditMode = signal<boolean>(false);

  categoryForm: FormGroup = this.fb.group({
    id: [{ value: '', disabled: true }],
    nombre: ['', [Validators.required, Validators.minLength(5)]],
    descripcion: ['', [Validators.required]],
  });

  constructor() {
    this.activatedRoute.params.subscribe({
      next: (value) => {
        console.log(value);
        if (value['id']) {
          this.isEditMode.set(true);
          this.id = value['id'];
          console.log(this.id);
          this.findById(this.id);
        }
      },
    });
  }

  onSubmit() {
    if (this.categoryForm.valid) {
      const formData = this.categoryForm.getRawValue();
      const id = formData.id;

      if (id) {
        this.categoryService.update(id, formData).subscribe({
          next: (response) => {
            this.toastr.success('Actualizado!', 'Categoría actualizada con éxito.')
          },
          error: (err) => console.error('Error al actualizar el registro', err),
        });
      } else {
        const { id: _, ...newCategory } = formData;

        this.categoryService.create(newCategory).subscribe({
          next: (response) => {
           this.toastr.success('Creado!', 'Categoría creada con éxito.')
            this.categoryForm.reset();
          },
          error: (err) => console.error('Error al crear la categoría', err),
        });
      }
    }
  }

  findById(id: string) {
    this.categoryService.findById(id).subscribe({
      next: (res) => {
        this.categoryForm.controls['id'].setValue(res.id);
        this.categoryForm.controls['nombre'].setValue(res.nombre);
        this.categoryForm.controls['descripcion'].setValue(res.descripcion);
      },
      error: (err) => console.error('Error al buscar el registro', err),
    });
  }

  cancel() {
    console.log('Cancel');
    this.router.navigate(['modules/categories']);
  }
}
