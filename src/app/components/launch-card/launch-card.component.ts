import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { Launch } from '../../models/launch.model';

@Component({
  selector: 'app-launch-card',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './launch-card.component.html',
  styleUrl: './launch-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaunchCardComponent {
  launch = input.required<Launch>();

  getStatusClass(): string {
    const success = this.launch().success;
    if (success === true) return 'status-success';
    if (success === false) return 'status-failed';
    return 'status-unknown';
  }

  getStatusText(): string {
    const success = this.launch().success;
    if (success === true) return 'Success';
    if (success === false) return 'Failed';
    return 'Unknown';
  }

  getImageUrl(): string {
    return this.launch().links.patch.small || '';
  }
}