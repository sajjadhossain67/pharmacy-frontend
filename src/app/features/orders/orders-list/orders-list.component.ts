import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrderService } from '../order.service';
import { Order } from '../../../models';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { CurrencyBdPipe } from '../../../shared/pipes/currency-bd.pipe';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CommonModule, RouterModule, SpinnerComponent, CurrencyBdPipe],
  templateUrl: './orders-list.component.html',
})
export class OrdersListComponent implements OnInit {
  private svc = inject(OrderService);
  orders: Order[] = [];
  loading = false; total = 0;

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.svc.getOrders({ limit: 50 }).subscribe({
      next: res => { this.orders = res.data; this.total = res.meta.total; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  statusCls(s: string): string {
    const map: Record<string, string> = {
      confirmed: 'bg-green-100 text-green-700',
      draft:     'bg-yellow-100 text-yellow-700',
      returned:  'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-600',
    };
    return map[s] ?? 'bg-gray-100 text-gray-600';
  }
}
