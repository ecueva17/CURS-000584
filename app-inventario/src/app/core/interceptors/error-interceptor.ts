import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { BusinessError } from '../models/business-error';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Validamos si es un error de negocio enviado
      if (error.status === 422 && error.error) {
        const businessError = error.error as BusinessError;

        // Aquí manejas el error visualmente según su código
        /*if (businessError.code === 'EMAIL_DUPLICATED') {
          notificationService.showWarning('Registra otro correo electrónico.');
        } else {*/
          notificationService.showError(businessError.message);
        //}
      } else {
        // Errores técnicos genéricos (500, 404, problemas de red)
        notificationService.showError('Ocurrió un error inesperado en el servidor.');
      }

      return throwError(() => error);
    })
  );
};
