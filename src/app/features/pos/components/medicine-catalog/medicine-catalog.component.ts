import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';
import { Medicine } from '../../../../models';
import { MedicineService } from '../../../medicines/medicine.service';
import { CartService } from '../../services/cart.service';
import { SpinnerComponent } from '../../../../shared/components/spinner/spinner.component';
import { CurrencyBdPipe } from '../../../../shared/pipes/currency-bd.pipe';

type FilterTab = 'all' | 'instock' | 'outstock' | 'discount';

@Component({
  selector: 'app-medicine-catalog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent, CurrencyBdPipe],
  templateUrl: './medicine-catalog.component.html',
})
export class MedicineCatalogComponent implements OnInit, OnDestroy {
  private svc     = inject(MedicineService);
  private cart    = inject(CartService);
  private destroy$ = new Subject<void>();

  medicines: Medicine[] = [];
  brands:    string[]   = [];
  loading    = false;
  activeTab: FilterTab  = 'all';
  cartQty: Record<string, number> = {};

  searchCtrl  = new FormControl('');
  brandFilter = new FormControl('');

  readonly tabs: { key: FilterTab; label: string }[] = [
    { key: 'all',      label: 'All Medicine' },
    { key: 'instock',  label: 'In Stock' },
    { key: 'outstock', label: 'Out of Stock' },
    { key: 'discount', label: 'Discount' },
  ];

  ngOnInit(): void {
    this.load();
    this.searchCtrl.valueChanges.pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe(() => this.load());
    this.brandFilter.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe(() => this.load());
    this.cart.items.pipe(takeUntil(this.destroy$)).subscribe(items => {
      this.cartQty = {};
      items.forEach(i => this.cartQty[i.medicine.id] = i.quantity);
    });
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  setTab(tab: FilterTab): void { this.activeTab = tab; this.load(); }

  load(): void {
    this.loading = true;
    const params: any = {
      search: this.searchCtrl.value || undefined,
      brand:  this.brandFilter.value || undefined,
    };
    if (this.activeTab === 'instock')  params['stock_status'] = 'in_stock';
    if (this.activeTab === 'outstock') params['stock_status'] = 'out_of_stock';
    if (this.activeTab === 'discount') params['has_discount'] = true;

    this.svc.getAll(params).subscribe({
      next: res => {
        this.medicines = res.data;
        this.brands = [...new Set(res.data.map(m => m.brand).filter(Boolean) as string[])];
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  addToCart(m: Medicine): void {
    if (m.stock_quantity === 0) return;
    this.cart.addItem(m);
  }

  effectivePrice(m: Medicine): number {
    if (m.discount_percent > 0) return m.price * (1 - m.discount_percent / 100);
    if (m.discount_flat    > 0) return m.price - m.discount_flat;
    return m.price;
  }

  discountLabel(m: Medicine): string | null {
    if (m.discount_percent > 0) return m.discount_percent + '% Off';
    if (m.discount_flat    > 0) return 'Tk. ' + m.discount_flat + ' Off';
    return null;
  }
}
