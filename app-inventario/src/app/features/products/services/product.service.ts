import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { ProductDto } from '../models/product.dto';
import { Observable } from 'rxjs';
import { ProductCategoryDto } from '../models/product-category.dto';


@Service()
export class ProductService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.URL_BASE}/productos`;

  getAll(): Observable<ProductCategoryDto[]> {
    return this.httpClient.get<ProductCategoryDto[]>(this.apiUrl);
  }

  findById(id: string): Observable<ProductCategoryDto> {
    return this.httpClient.get<ProductCategoryDto>(`${this.apiUrl}/${id}`);
  }

  search(name:string, categoriaId:string):Observable<ProductCategoryDto[]>{
    const url_local=`${this.apiUrl}/search?nombre=${name}&categoriaId=${categoriaId}`
    console.log(url_local)
    return this.httpClient.get<ProductCategoryDto[]>(url_local)
  }

  create(product: Omit<ProductDto, 'id'>): Observable<ProductDto> {
    return this.httpClient.post<ProductDto>(this.apiUrl, product);
  }

  update(id: string, product: ProductDto): Observable<ProductDto> {
    return this.httpClient.put<ProductDto>(`${this.apiUrl}/${id}`, product);
  }

  delete(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiUrl}/${id}`);
  }
}
