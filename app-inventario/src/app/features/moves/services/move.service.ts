import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { MoveDto } from '../models/move.dto';
import { Observable } from 'rxjs';

@Service()
export class MoveService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.URL_BASE}/movimientos`;

  getAll(): Observable<MoveDto[]> {
    return this.httpClient.get<MoveDto[]>(this.apiUrl);
  }

  findById(id: number): Observable<MoveDto> {
    return this.httpClient.get<MoveDto>(`${this.apiUrl}/${id}`);
  }

  search(productoNombre:string):Observable<MoveDto[]>{
    const url_local = `${this.apiUrl}/search?productoNombre=${productoNombre}`;
    console.log(url_local);
    return this.httpClient.get<MoveDto[]>(url_local);
  }

  create(move: Omit<MoveDto, 'id'>): Observable<MoveDto> {
    return this.httpClient.post<MoveDto>(this.apiUrl, move);
  }
}
