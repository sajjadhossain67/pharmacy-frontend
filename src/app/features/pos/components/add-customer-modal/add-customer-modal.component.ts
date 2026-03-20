import { Component, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CustomerService } from '../../../customers/customer.service';
import { Customer, CreateCustomerDto } from '../../../../models';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-add-customer-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent],
  templateUrl: './add-customer-modal.component.html',
})
export class AddCustomerModalComponent {
  private fb      = inject(FormBuilder);
  private svc     = inject(CustomerService);
  private toastr  = inject(ToastrService);

  @Output() customerAdded = new EventEmitter<Customer>();
  @Output() closed        = new EventEmitter<void>();

  isOpen  = false;
  loading = false;

  form = this.fb.group({
    customer_type:   ['individual', Validators.required],
    salutation:      [''],
    name:            ['', [Validators.required, Validators.minLength(2)]],
    display_name:    ['', [Validators.required, Validators.minLength(2)]],
    phone:           ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
    email:           ['', Validators.email],
    billing_address: [''],
  });

  open():  void { this.isOpen = true;  this.form.reset({ customer_type: 'individual' }); }
  close(): void { this.isOpen = false; this.closed.emit(); }

  isInvalid(f: string): boolean {
    const c = this.form.get(f);
    return !!(c?.invalid && c?.touched);
  }

  getError(f: string): string {
    const c = this.form.get(f);
    if (!c?.errors) return '';
    if (c.errors['required'])  return f.replace('_', ' ') + ' is required';
    if (c.errors['minlength']) return 'Minimum ' + c.errors['minlength'].requiredLength + ' characters';
    if (c.errors['pattern'])   return 'Enter a valid phone number (10-15 digits)';
    if (c.errors['email'])     return 'Enter a valid email address';
    return 'Invalid value';
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    this.svc.create(this.form.value as CreateCustomerDto).subscribe({
      next: customer => {
        this.toastr.success('Customer "' + customer.name + '" added!');
        this.customerAdded.emit(customer);
        this.close();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}
