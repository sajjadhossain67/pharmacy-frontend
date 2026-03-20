import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { Medicine, MedicineFilterParams, CreateMedicineDto, UpdateMedicineDto, PaginatedResponse } from '../../models';

@Injectable({ providedIn: 'root' })
export class MedicineService {
  private api = inject(ApiService);

  getAll(params?: MedicineFilterParams): Observable<PaginatedResponse<Medicine>> {
    return this.api.get<PaginatedResponse<Medicine>>('medicines', params as any);
  }
  getById(id: string): Observable<Medicine> {
    return this.api.get<Medicine>(`medicines/${id}`);
  }
  getByBarcode(code: string): Observable<Medicine> {
    return this.api.get<Medicine>(`medicines/barcode/${code}`);
  }
  create(dto: CreateMedicineDto): Observable<Medicine> {
    return this.api.post<Medicine>('medicines', dto);
  }
  update(id: string, dto: UpdateMedicineDto): Observable<Medicine> {
    return this.api.patch<Medicine>(`medicines/${id}`, dto);
  }
  delete(id: string): Observable<void> {
    return this.api.delete<void>(`medicines/${id}`);
  }
}
