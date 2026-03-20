import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="center ? 'flex items-center justify-center p-8' : ''">
      <div class="inline-block rounded-full border-2 border-gray-200 border-t-primary animate-spin"
           [style.width]="size" [style.height]="size"></div>
    </div>
  `,
})
export class SpinnerComponent {
  @Input() size   = '24px';
  @Input() center = false;
}
