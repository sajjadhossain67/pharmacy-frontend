export type PaymentMethod = 'cash' | 'card' | 'mfs';

export interface CreatePaymentDto {
  order_id: string;
  method: PaymentMethod;
  amount_tendered: number;
  amount_paid: number;
  change_returned: number;
  due: number;
}
