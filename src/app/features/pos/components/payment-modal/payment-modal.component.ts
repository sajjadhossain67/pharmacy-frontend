import { Component, OnInit, OnDestroy, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../../orders/order.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';
import { CurrencyBdPipe } from '../../../../shared/pipes/currency-bd.pipe';
import { PaymentMethod } from '../../../../models';

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent, CurrencyBdPipe],
  templateUrl: './payment-modal.component.html',
})
export class PaymentModalComponent implements OnInit, OnDestroy {
  private cart   = inject(CartService);
  private orders = inject(OrderService);
  private toastr = inject(ToastrService);
  private destroy$ = new Subject<void>();

  @Output() orderSaved = new EventEmitter<void>();

  isOpen      = false;
  loading     = false;
  orderTotal  = 0;
  payMethod: PaymentMethod = 'cash';
  amountCtrl  = new FormControl<number | null>(null);

  taken  = 0; paid   = 0; change = 0; due = 0;
  status: 'Paid' | 'Partial' | '' = '';

  ngOnInit(): void {
    this.cart.total$.pipe(takeUntil(this.destroy$)).subscribe(t => this.orderTotal = t);
    this.amountCtrl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.recalc());
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }

  open():  void { this.isOpen = true;  this.amountCtrl.reset(); this.recalc(); }
  close(): void { this.isOpen = false; }

  setMethod(m: PaymentMethod): void { this.payMethod = m; }

  recalc(): void {
    const t    = this.amountCtrl.value ?? 0;
    this.taken  = t;
    this.paid   = Math.min(t, this.orderTotal);
    this.change = Math.max(0, t - this.orderTotal);
    this.due    = Math.max(0, this.orderTotal - t);
    this.status = t === 0 ? '' : this.due === 0 ? 'Paid' : 'Partial';
  }

  save(withReceipt = false): void {
    if (!this.amountCtrl.value) {
      this.toastr.warning('Enter the payment amount first.');
      return;
    }
    this.loading = true;
    const dto = this.cart.getSnapshot();
    this.orders.confirm(dto).subscribe({
      next: order => {
        this.toastr.success('Order #' + order.order_number + ' confirmed!');
        this.cart.reset();
        this.close();
        this.orderSaved.emit();
        this.loading = false;
        if (withReceipt) window.print();
      },
      error: () => { this.loading = false; }
    });
  }
}
