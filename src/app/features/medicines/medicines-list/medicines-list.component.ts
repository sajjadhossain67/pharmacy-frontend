import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { MedicineService } from '../medicine.service';
import { Medicine } from '../../../models';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { CurrencyBdPipe } from '../../../shared/pipes/currency-bd.pipe';

@Component({
  selector: 'app-medicines-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, SpinnerComponent, CurrencyBdPipe],
  templateUrl: './medicines-list.component.html',
})
export class MedicinesListComponent implements OnInit {
  private svc = inject(MedicineService);
  medicines: Medicine[] = [];
  loading    = false;
  total      = 0;
  searchCtrl = new FormControl('');

  ngOnInit(): void {
    this.load();
    this.searchCtrl.valueChanges.pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.load());
  }

  load(): void {
    this.loading = true;
    this.svc.getAll({ search: this.searchCtrl.value || undefined }).subscribe({
      next: res => { this.medicines = res.data; this.total = res.meta.total; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  delete(id: string, name: string): void {
    if (!confirm('Delete "' + name + '"?')) return;
    this.svc.delete(id).subscribe({ next: () => this.load() });
  }
}
