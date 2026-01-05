import { Component, ChangeDetectionStrategy } from '@angular/core';
import { LaunchListComponent } from './components/launch-list/launch-list.component';

@Component({
  selector: 'app-root',
  imports: [LaunchListComponent],
  template: '<app-launch-list></app-launch-list>',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
