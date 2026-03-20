import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { Customer, CreateCustomerDto, UpdateCustomerDto, PaginatedResponse } from '../../models';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private api = inject(ApiService);

  getAll(): Observable<PaginatedResponse<Customer>> {
    return this.api.get<PaginatedResponse<Customer>>('customers');
  }
  search(query: string): Observable<Customer[]> {
    return this.api.get<Customer[]>('customers', { search: query });
  }
  getById(id: string): Observable<Customer> {
    return this.api.get<Customer>(`customers/${id}`);
  }
  create(dto: CreateCustomerDto): Observable<Customer> {
    return this.api.post<Customer>('customers', dto);
  }
  update(id: string, dto: UpdateCustomerDto): Observable<Customer> {
    return this.api.patch<Customer>(`customers/${id}`, dto);
  }
  delete(id: string): Observable<void> {
    return this.api.delete<void>(`customers/${id}`);
  }
}
