import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen"
         class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
         (click)="onOverlay()">
      <div class="bg-white rounded-2xl shadow-2xl w-full mx-4 animate-fade-slide-in overflow-hidden"
           [style.max-width]="maxWidth"
           (click)="$event.stopPropagation()">
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h3 class="text-base font-bold text-gray-800">{{ title }}</h3>
            <p *ngIf="subtitle" class="text-xs text-gray-500 mt-0.5">{{ subtitle }}</p>
          </div>
          <button (click)="close.emit()"
                  class="text-gray-400 hover:text-gray-600 transition p-1">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="overflow-y-auto" style="max-height:82vh">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class ModalComponent {
  @Input() isOpen   = false;
  @Input() title    = '';
  @Input() subtitle = '';
  @Input() maxWidth = '520px';
  @Input() closeOnOverlay = true;
  @Output() close = new EventEmitter<void>();

  onOverlay(): void {
    if (this.closeOnOverlay) this.close.emit();
  }
}
