import { Component, OnInit, OnDestroy, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../../../models';
import { CurrencyBdPipe } from '../../../../shared/pipes/currency-bd.pipe';
import { CustomerSelectorComponent } from '../customer-selector/customer-selector.component';

@Component({
  selector: 'app-order-cart',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyBdPipe, CustomerSelectorComponent],
  templateUrl: './order-cart.component.html',
})
export class OrderCartComponent implements OnInit, OnDestroy {
  cartSvc  = inject(CartService);
  private destroy$ = new Subject<void>();

  @Output() openPayment     = new EventEmitter<void>();
  @Output() openAddCustomer = new EventEmitter<void>();
  @Output() openDiscount    = new EventEmitter<void>();

  items: CartItem[] = [];
  subtotal = 0; vatTotal = 0; discTotal = 0; total = 0;
  adjCtrl = new FormControl(0);

  ngOnInit(): void {
    this.cartSvc.items.pipe(takeUntil(this.destroy$)).subscribe(i => this.items = i);
    this.cartSvc.subtotal$.pipe(takeUntil(this.destroy$)).subscribe(v => this.subtotal = v);
    this.cartSvc.vatTotal$.pipe(takeUntil(this.destroy$)).subscribe(v => this.vatTotal = v);
    this.cartSvc.discountTotal$.pipe(takeUntil(this.destroy$)).subscribe(v => this.discTotal = v);
    this.cartSvc.total$.pipe(takeUntil(this.destroy$)).subscribe(v => this.total = v);
    this.adjCtrl.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe(v => this.cartSvc.setAdjustment(v ?? 0));
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  onBarcodeKey(e: KeyboardEvent, input: HTMLInputElement): void {
    if (e.key === 'Enter') {
      // In a real app: medicineService.getByBarcode(input.value).subscribe(m => cartSvc.addItem(m))
      console.log('Barcode scanned:', input.value.trim());
      input.value = '';
    }
  }

  updateQty(id: string, delta: number): void {
    const item = this.items.find(i => i.medicine.id === id);
    if (item) this.cartSvc.updateQuantity(id, item.quantity + delta);
  }

  setQty(id: string, val: string): void {
    this.cartSvc.updateQuantity(id, parseInt(val, 10) || 1);
  }

  setLineDisc(id: string, val: string): void {
    this.cartSvc.updateLineDiscount(id, parseFloat(val) || 0);
  }

  remove(id: string): void { this.cartSvc.removeItem(id); }

  reset(): void {
    if (!this.items.length) return;
    if (confirm('Clear the entire cart?')) {
      this.cartSvc.reset();
      this.adjCtrl.setValue(0, { emitEvent: false });
    }
  }

  saveDraft(): void {
    if (!this.items.length) return;
    console.log('Draft payload:', this.cartSvc.getSnapshot());
    alert('Draft saved — connect OrderService to persist.');
  }
}
