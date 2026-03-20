import { Customer } from './customer.model';

export type OrderStatus = 'draft' | 'confirmed' | 'returned' | 'cancelled';

export interface OrderItem {
  id: string;
  medicine_id: string;
  medicine_name: string;
  unit: string;
  price: number;
  quantity: number;
  discount_percent: number;
  subtotal: number;
}

export interface Order {
  id: string;
  order_number: string;
  customer?: Customer;
  items: OrderItem[];
  subtotal: number;
  discount_total: number;
  vat_total: number;
  adjustment: number;
  total: number;
  status: OrderStatus;
  payment_method?: 'cash' | 'card' | 'mfs';
  notes?: string;
  created_at: string;
  updated_at?: string;
}

export interface CreateOrderDto {
  customer_id?: string;
  items: {
    medicine_id: string;
    unit: string;
    price: number;
    quantity: number;
    discount_percent: number;
  }[];
  global_discount: number;
  global_discount_type: 'percent' | 'flat';
  adjustment: number;
  status: OrderStatus;
  notes?: string;
}

export interface OrderFilterParams {
  status?: OrderStatus;
  from_date?: string;
  to_date?: string;
  customer_id?: string;
  page?: number;
  limit?: number;
}
