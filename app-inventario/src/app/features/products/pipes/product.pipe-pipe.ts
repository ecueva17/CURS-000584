import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'productPipe',
})
export class ProductPipePipe implements PipeTransform {

  transform(value: number | string | null | undefined): string {
    if (value === null || value === undefined || isNaN(Number(value))) {
      return 'S/ 0.00';
    }

    // Convierte el número a 2 decimales fijados por punto
    const numeroFormateado = Number(value).toFixed(2);

    return `S/ ${numeroFormateado}`;
  }
}
