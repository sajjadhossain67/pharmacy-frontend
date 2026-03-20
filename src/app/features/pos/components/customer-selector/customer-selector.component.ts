import { Component, OnInit, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CustomerService } from '../../../customers/customer.service';
import { CartService } from '../../services/cart.service';
import { Customer } from '../../../../models';

@Component({
  selector: 'app-customer-selector',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customer-selector.component.html',
})
export class CustomerSelectorComponent implements OnInit {
  private customerSvc = inject(CustomerService);
  private cartSvc     = inject(CartService);

  @Output() addNewCustomer = new EventEmitter<void>();

  searchCtrl = new FormControl('');
  results: Customer[]      = [];
  selected: Customer | null = null;
  showDropdown = false;
  loading      = false;

  ngOnInit(): void {
    this.searchCtrl.valueChanges.pipe(
      debounceTime(250), distinctUntilChanged()
    ).subscribe(q => {
      if (!q || q.length < 1) { this.results = []; this.showDropdown = false; return; }
      this.loading = true;
      this.customerSvc.search(q).subscribe({
        next: r => { this.results = r; this.showDropdown = true; this.loading = false; },
        error: () => { this.loading = false; }
      });
    });
  }

  select(c: Customer): void {
    this.selected = c;
    this.cartSvc.setCustomer(c);
    this.searchCtrl.setValue(c.display_name, { emitEvent: false });
    this.showDropdown = false;
  }

  clear(): void {
    this.selected = null;
    this.cartSvc.setCustomer(null);
    this.searchCtrl.setValue('', { emitEvent: false });
    this.results = [];
    this.showDropdown = false;
  }
}
