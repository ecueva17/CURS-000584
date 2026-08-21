import { Service } from '@angular/core';
import Swal from 'sweetalert2';

@Service()
export class NotificationService {
  showError(message: string): void {
    Swal.fire({
      title: 'Error de Negocio',
      text: message,
      icon: 'error',
      confirmButtonText: 'Aceptar',
      confirmButtonColor: '#d33'
    });
  }

  showWarning(message: string): void {
    Swal.fire({
      title: 'Atención',
      text: message,
      icon: 'warning',
      confirmButtonText: 'Entendido',
      confirmButtonColor: '#f8bb86'
    });
  }
}
