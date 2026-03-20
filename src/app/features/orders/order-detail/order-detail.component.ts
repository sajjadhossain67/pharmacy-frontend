import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { OrderService } from '../order.service';
import { Order } from '../../../models';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { CurrencyBdPipe } from '../../../shared/pipes/currency-bd.pipe';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, SpinnerComponent, CurrencyBdPipe],
  templateUrl: './order-detail.component.html',
})
export class OrderDetailComponent implements OnInit {
  private svc   = inject(OrderService);
  private route = inject(ActivatedRoute);
  order: Order | null = null;
  loading = true;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.svc.getById(id).subscribe({
      next: o  => { this.order = o;  this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
