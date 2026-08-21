import { inject, Service, signal } from '@angular/core';
import { Usuario } from '../models/usuario.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Service()
export class AuthService {

  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.URL_BASE}/usuarios`;

  private getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  getDatosUsuario():Observable<Usuario>{
    const url_local=`${this.apiUrl}/me`
    console.log(url_local)
    return this.httpClient.get<Usuario>(url_local)
  }
}
