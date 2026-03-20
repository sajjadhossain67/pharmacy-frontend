export interface Medicine {
  id: string;
  name: string;
  generic_name: string;
  barcode?: string;
  brand?: string;
  category?: string;
  unit: string;
  price: number;
  stock_quantity: number;
  discount_percent: number;
  discount_flat: number;
  vat_percent: number;
  is_active: boolean;
  expire_date?: string;
}

export interface MedicineFilterParams {
  search?: string;
  brand?: string;
  stock_status?: 'in_stock' | 'out_of_stock';
  has_discount?: boolean;
  page?: number;
  limit?: number;
}

export interface CreateMedicineDto {
  name: string;
  generic_name: string;
  barcode?: string;
  brand?: string;
  category?: string;
  unit: string;
  price: number;
  stock_quantity: number;
  discount_percent?: number;
  discount_flat?: number;
  vat_percent?: number;
  expire_date?: string;
}

export type UpdateMedicineDto = Partial<CreateMedicineDto>;
