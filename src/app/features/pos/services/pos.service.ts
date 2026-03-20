import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { CreatePaymentDto } from '../../../models';

@Injectable({ providedIn: 'root' })
export class PosService {
  private api = inject(ApiService);

  processPayment(dto: CreatePaymentDto): Observable<{ success: boolean }> {
    return this.api.post<{ success: boolean }>('payments', dto);
  }
}
