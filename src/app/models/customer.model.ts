export interface Customer {
  id: string;
  customer_type: 'individual' | 'business';
  salutation?: string;
  name: string;
  display_name: string;
  phone: string;
  email?: string;
  billing_address?: string;
}

export interface CreateCustomerDto {
  customer_type: 'individual' | 'business';
  salutation?: string;
  name: string;
  display_name: string;
  phone: string;
  email?: string;
  billing_address?: string;
}

export type UpdateCustomerDto = Partial<CreateCustomerDto>;
