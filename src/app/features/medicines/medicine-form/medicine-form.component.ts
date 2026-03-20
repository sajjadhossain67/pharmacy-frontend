import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { MedicineService } from '../medicine.service';

@Component({
  selector: 'app-medicine-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './medicine-form.component.html',
})
export class MedicineFormComponent implements OnInit {
  private fb      = inject(FormBuilder);
  private svc     = inject(MedicineService);
  private router  = inject(Router);
  private route   = inject(ActivatedRoute);
  private toastr  = inject(ToastrService);

  isEdit  = false;
  editId  = '';
  loading = false;

  form = this.fb.group({
    name:             ['', [Validators.required, Validators.minLength(2)]],
    generic_name:     ['', Validators.required],
    barcode:          [''],
    brand:            [''],
    category:         [''],
    unit:             ['Pcs', Validators.required],
    price:            [0, [Validators.required, Validators.min(0)]],
    stock_quantity:   [0, [Validators.required, Validators.min(0)]],
    discount_percent: [0, [Validators.min(0), Validators.max(100)]],
    discount_flat:    [0, [Validators.min(0)]],
    vat_percent:      [0, [Validators.min(0), Validators.max(100)]],
    expire_date:      [''],
  });

  ngOnInit(): void {
    this.editId = this.route.snapshot.paramMap.get('id') ?? '';
    this.isEdit = !!this.editId;
    if (this.isEdit) {
      this.svc.getById(this.editId).subscribe(m => this.form.patchValue(m as any));
    }
  }

  isInvalid(f: string): boolean { const c = this.form.get(f); return !!(c?.invalid && c?.touched); }

  getError(f: string): string {
    const c = this.form.get(f);
    if (!c?.errors) return '';
    if (c.errors['required'])  return 'Required';
    if (c.errors['minlength']) return 'Min ' + c.errors['minlength'].requiredLength + ' chars';
    if (c.errors['min'])       return 'Min value: ' + c.errors['min'].min;
    if (c.errors['max'])       return 'Max value: ' + c.errors['max'].max;
    return 'Invalid';
  }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const val = this.form.value as any;
    const obs = this.isEdit ? this.svc.update(this.editId, val) : this.svc.create(val);
    obs.subscribe({
      next: () => {
        this.toastr.success('Medicine ' + (this.isEdit ? 'updated' : 'added') + '!');
        this.router.navigate(['/medicines']);
      },
      error: () => { this.loading = false; }
    });
  }
}
