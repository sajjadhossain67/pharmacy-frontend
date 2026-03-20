import { Medicine } from './medicine.model';

export interface CartItem {
  medicine: Medicine;
  unit: string;
  price: number;
  quantity: number;
  discount_percent: number;
  subtotal: number;
}
