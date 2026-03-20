import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { Order, CreateOrderDto, OrderFilterParams, PaginatedResponse } from '../../models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private api = inject(ApiService);

  getOrders(filters?: OrderFilterParams): Observable<PaginatedResponse<Order>> {
    return this.api.get<PaginatedResponse<Order>>('orders', filters as any);
  }
  getById(id: string): Observable<Order> {
    return this.api.get<Order>(`orders/${id}`);
  }
  createDraft(dto: Partial<CreateOrderDto>): Observable<Order> {
    return this.api.post<Order>('orders', { ...dto, status: 'draft' });
  }
  confirm(dto: Partial<CreateOrderDto>): Observable<Order> {
    return this.api.post<Order>('orders', { ...dto, status: 'confirmed' });
  }
  processReturn(orderId: string): Observable<Order> {
    return this.api.patch<Order>(`orders/${orderId}`, { status: 'returned' });
  }
}
