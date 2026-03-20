import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'info' | 'neutral';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [ngClass]="cls" class="text-xs font-semibold px-2 py-0.5 rounded-full">
      <ng-content></ng-content>
    </span>
  `,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'neutral';
  get cls(): Record<string, boolean> {
    return {
      'bg-green-100 text-green-700':   this.variant === 'success',
      'bg-red-100 text-red-600':       this.variant === 'danger',
      'bg-yellow-100 text-yellow-700': this.variant === 'warning',
      'bg-blue-100 text-blue-700':     this.variant === 'info',
      'bg-gray-100 text-gray-600':     this.variant === 'neutral',
    };
  }
}
