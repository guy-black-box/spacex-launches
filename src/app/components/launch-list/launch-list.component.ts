import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { switchMap, tap, takeUntil } from 'rxjs/operators';
import { LaunchService } from '../../services/launch.service';
import { LaunchCardComponent } from '../launch-card/launch-card.component';
import { Launch } from '../../models/launch.model';

@Component({
  selector: 'app-launch-list',
  standalone: true,
  imports: [CommonModule, FormsModule, LaunchCardComponent],
  templateUrl: './launch-list.component.html',
  styleUrl: './launch-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LaunchListComponent implements OnInit, OnDestroy {
  private allLaunches = signal<Launch[]>([]);
  searchText = signal('');
  loading = signal(false);
  error = signal<string | null>(null);
  dir = signal<'ltr' | 'rtl'>('ltr');

  private refreshTrigger$ = new Subject<void>();
  private destroy$ = new Subject<void>();

  filteredLaunches = computed(() => {
    const launches = this.allLaunches();
    const search = this.searchText().toLowerCase();
    return launches.filter((launch) =>
      launch.name.toLowerCase().includes(search)
    );
  });

  constructor(private launchService: LaunchService) {
    this.refreshTrigger$
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
        }),
        switchMap(() => this.launchService.getLaunches()),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (launches) => {
          this.allLaunches.set(launches);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set('Failed to fetch launches. Please try again later.');
          this.loading.set(false);
          console.error('Error fetching launches:', err);
        },
      });
  }

  ngOnInit(): void {
    this.refreshTrigger$.next();
  }

  ngOnDestroy(): void {
    this.refreshTrigger$.complete();
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleDirection(): void {
    this.dir.update((d) => (d === 'ltr' ? 'rtl' : 'ltr'));
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchText.set(target.value);
  }

  refresh(): void {
    this.searchText.set('');
    this.refreshTrigger$.next();
  }
}
