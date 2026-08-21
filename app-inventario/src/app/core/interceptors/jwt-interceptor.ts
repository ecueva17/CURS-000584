import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // Busca el token que acabamos de guardar en el componente [1]
  const token = localStorage.getItem('jwt_token');

  // Si existe, lo clona e inyecta la cabecera "Authorization" [1]
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }

  return next(req);
};
