import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CustomerService } from '../customer.service';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './customer-form.component.html',
})
export class CustomerFormComponent implements OnInit {
  private fb     = inject(FormBuilder);
  private svc    = inject(CustomerService);
  private router = inject(Router);
  private route  = inject(ActivatedRoute);
  private toastr = inject(ToastrService);

  isEdit = false; editId = ''; loading = false;

  form = this.fb.group({
    customer_type:   ['individual', Validators.required],
    salutation:      [''],
    name:            ['', [Validators.required, Validators.minLength(2)]],
    display_name:    ['', [Validators.required, Validators.minLength(2)]],
    phone:           ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
    email:           ['', Validators.email],
    billing_address: [''],
  });

  ngOnInit(): void {
    this.editId = this.route.snapshot.paramMap.get('id') ?? '';
    this.isEdit = !!this.editId;
    if (this.isEdit) this.svc.getById(this.editId).subscribe(c => this.form.patchValue(c as any));
  }

  isInvalid(f: string): boolean { const c = this.form.get(f); return !!(c?.invalid && c?.touched); }

  getError(f: string): string {
    const c = this.form.get(f);
    if (!c?.errors) return '';
    if (c.errors['required'])  return 'Required';
    if (c.errors['minlength']) return 'Min ' + c.errors['minlength'].requiredLength + ' chars';
    if (c.errors['pattern'])   return 'Enter a valid phone number (10-15 digits)';
    if (c.errors['email'])     return 'Enter a valid email address';
    return 'Invalid';
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const val = this.form.value as any;
    const obs = this.isEdit ? this.svc.update(this.editId, val) : this.svc.create(val);
    obs.subscribe({
      next: () => { this.toastr.success('Customer ' + (this.isEdit ? 'updated' : 'added') + '!'); this.router.navigate(['/customers']); },
      error: () => { this.loading = false; }
    });
  }
}
