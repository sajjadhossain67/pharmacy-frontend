import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'currencyBd', standalone: true })
export class CurrencyBdPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return 'Tk. 0.00';
    return 'Tk. ' + value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
}
