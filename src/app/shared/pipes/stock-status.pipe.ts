import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'stockStatus', standalone: true })
export class StockStatusPipe implements PipeTransform {
  transform(qty: number): 'in_stock' | 'low_stock' | 'out_of_stock' {
    if (qty <= 0)  return 'out_of_stock';
    if (qty <= 10) return 'low_stock';
    return 'in_stock';
  }
}
