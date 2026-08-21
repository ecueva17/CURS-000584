import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { LoginRequestDto } from '../models/login.request.dto';
import { LoginResponseDto } from '../models/login.response.dto';

@Service()
export class LoginService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.URL_BASE}/auth/login`;

  login(loginRequest: LoginRequestDto): Observable<LoginResponseDto> {
    return this.httpClient.post<LoginResponseDto>(`${this.apiUrl}`, loginRequest);
  }
}
