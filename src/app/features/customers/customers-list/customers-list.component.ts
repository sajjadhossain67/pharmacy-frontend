import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { CustomerService } from '../customer.service';
import { Customer } from '../../../models';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, SpinnerComponent],
  templateUrl: './customers-list.component.html',
})
export class CustomersListComponent implements OnInit {
  private svc = inject(CustomerService);
  customers: Customer[] = [];
  loading    = false;
  total      = 0;
  searchCtrl = new FormControl('');

  ngOnInit(): void {
    this.load();
    this.searchCtrl.valueChanges.pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(q => q ? this.svc.search(q).subscribe(r => { this.customers = r; this.total = r.length; this.loading = false; }) : this.load());
  }

  load(): void {
    this.loading = true;
    this.svc.getAll().subscribe({
      next: res => { this.customers = res.data; this.total = res.meta.total; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  delete(id: string, name: string): void {
    if (!confirm('Delete "' + name + '"?')) return;
    this.svc.delete(id).subscribe({ next: () => this.load() });
  }
}
