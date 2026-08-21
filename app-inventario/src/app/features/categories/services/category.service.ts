import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { CategoryDto } from '../models/category.dto';

@Service()
export class CategoryService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.URL_BASE}/categorias`;

  getAll(): Observable<CategoryDto[]> {
    return this.httpClient.get<CategoryDto[]>(this.apiUrl);
  }

  findById(id: string): Observable<CategoryDto> {
    return this.httpClient.get<CategoryDto>(`${this.apiUrl}/${id}`);
  }

  search(name: string): Observable<CategoryDto[]> {
    const url_local = `${this.apiUrl}/search?nombre=${name}`;
    console.log(url_local);
    return this.httpClient.get<CategoryDto[]>(url_local);
  }

  getCategoriaConProductos(): Observable<CategoryDto[]> {
    return this.httpClient.get<CategoryDto[]>(`${this.apiUrl}/con-productos`);
  }

  create(category: Omit<CategoryDto, 'id'>): Observable<CategoryDto> {
    return this.httpClient.post<CategoryDto>(this.apiUrl, category);
  }

  update(id: string, category: CategoryDto): Observable<CategoryDto> {
    return this.httpClient.put<CategoryDto>(`${this.apiUrl}/${id}`, category);
  }

  delete(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiUrl}/${id}`);
  }
}
