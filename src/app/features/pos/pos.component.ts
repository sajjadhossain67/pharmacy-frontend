import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormControl } from '@angular/forms';
import { MedicineCatalogComponent } from './components/medicine-catalog/medicine-catalog.component';
import { OrderCartComponent } from './components/order-cart/order-cart.component';
import { PaymentModalComponent } from './components/payment-modal/payment-modal.component';
import { AddCustomerModalComponent } from './components/add-customer-modal/add-customer-modal.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { CartService } from './services/cart.service';
import { inject } from '@angular/core';

@Component({
  selector: 'app-pos',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MedicineCatalogComponent,
    OrderCartComponent,
    PaymentModalComponent,
    AddCustomerModalComponent,
    ModalComponent,
  ],
  templateUrl: './pos.component.html',
})
export class PosComponent {
  private cartSvc = inject(CartService);

  @ViewChild(PaymentModalComponent)     paymentModal!: PaymentModalComponent;
  @ViewChild(AddCustomerModalComponent) addCustomerModal!: AddCustomerModalComponent;

  showDiscountModal = false;
  discTypeCtrl = new FormControl<'percent' | 'flat'>('percent');
  discValueCtrl = new FormControl<number>(0);

  openPayment():     void { this.paymentModal.open(); }
  openAddCustomer(): void { this.addCustomerModal.open(); }
  openDiscount():    void { this.showDiscountModal = true; this.discValueCtrl.setValue(0); }
  closeDiscount():   void { this.showDiscountModal = false; }

  applyDiscount(): void {
    const val  = this.discValueCtrl.value ?? 0;
    const type = this.discTypeCtrl.value ?? 'percent';
    this.cartSvc.setGlobalDiscount(val, type);
    this.closeDiscount();
  }
}
