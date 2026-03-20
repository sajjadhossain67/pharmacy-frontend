import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { Medicine, CartItem, Customer, CreateOrderDto } from '../../../models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items$      = new BehaviorSubject<CartItem[]>([]);
  private customer$   = new BehaviorSubject<Customer | null>(null);
  private discount$   = new BehaviorSubject<number>(0);
  private discType$   = new BehaviorSubject<'percent' | 'flat'>('percent');
  private adjustment$ = new BehaviorSubject<number>(0);

  readonly items      = this.items$.asObservable();
  readonly customer   = this.customer$.asObservable();
  readonly adjustment = this.adjustment$.asObservable();

  readonly subtotal$: Observable<number> = this.items$.pipe(
    map(items => items.reduce((s, i) => s + i.subtotal, 0))
  );

  readonly vatTotal$: Observable<number> = this.items$.pipe(
    map(items => items.reduce((s, i) => {
      const base = i.price * i.quantity * (1 - i.discount_percent / 100);
      return s + base * (i.medicine.vat_percent / 100);
    }, 0))
  );

  readonly discountTotal$: Observable<number> = combineLatest([
    this.subtotal$, this.discount$, this.discType$
  ]).pipe(
    map(([sub, disc, type]) =>
      type === 'percent' ? sub * (disc / 100) : Math.min(disc, sub)
    )
  );

  readonly total$: Observable<number> = combineLatest([
    this.subtotal$, this.vatTotal$, this.discountTotal$, this.adjustment$
  ]).pipe(
    map(([sub, vat, disc, adj]) => Math.max(0, sub + vat - disc + adj))
  );

  get itemsSnapshot(): CartItem[] { return this.items$.value; }

  addItem(medicine: Medicine): void {
    const items = [...this.items$.value];
    const idx   = items.findIndex(i => i.medicine.id === medicine.id);
    if (idx > -1) {
      const it = items[idx];
      items[idx] = { ...it, quantity: it.quantity + 1, subtotal: this.calcSubtotal({ ...it, quantity: it.quantity + 1 }) };
    } else {
      items.push({
        medicine, unit: medicine.unit, price: medicine.price,
        quantity: 1, discount_percent: 0,
        subtotal: this.effectivePrice(medicine),
      });
    }
    this.items$.next(items);
  }

  removeItem(medicineId: string): void {
    this.items$.next(this.items$.value.filter(i => i.medicine.id !== medicineId));
  }

  updateQuantity(medicineId: string, qty: number): void {
    this.items$.next(this.items$.value.map(i =>
      i.medicine.id === medicineId
        ? { ...i, quantity: Math.max(1, qty), subtotal: this.calcSubtotal({ ...i, quantity: Math.max(1, qty) }) }
        : i
    ));
  }

  updateLineDiscount(medicineId: string, pct: number): void {
    this.items$.next(this.items$.value.map(i =>
      i.medicine.id === medicineId
        ? { ...i, discount_percent: Math.min(100, Math.max(0, pct)), subtotal: this.calcSubtotal({ ...i, discount_percent: pct }) }
        : i
    ));
  }

  setCustomer(c: Customer | null): void { this.customer$.next(c); }
  setGlobalDiscount(amount: number, type: 'percent' | 'flat' = 'percent'): void {
    this.discount$.next(amount);
    this.discType$.next(type);
  }
  setAdjustment(amount: number): void { this.adjustment$.next(amount); }

  getCartQty(id: string): number {
    return this.items$.value.find(i => i.medicine.id === id)?.quantity ?? 0;
  }

  reset(): void {
    this.items$.next([]);
    this.customer$.next(null);
    this.discount$.next(0);
    this.adjustment$.next(0);
  }

  getSnapshot(): Partial<CreateOrderDto> {
    return {
      customer_id: this.customer$.value?.id,
      items: this.items$.value.map(i => ({
        medicine_id: i.medicine.id,
        unit: i.unit, price: i.price,
        quantity: i.quantity, discount_percent: i.discount_percent,
      })),
      global_discount: this.discount$.value,
      global_discount_type: this.discType$.value,
      adjustment: this.adjustment$.value,
      status: 'draft',
    };
  }

  private effectivePrice(m: Medicine): number {
    if (m.discount_percent > 0) return m.price * (1 - m.discount_percent / 100);
    if (m.discount_flat    > 0) return m.price - m.discount_flat;
    return m.price;
  }

  private calcSubtotal(i: CartItem): number {
    return this.effectivePrice(i.medicine) * i.quantity * (1 - i.discount_percent / 100);
  }
}
