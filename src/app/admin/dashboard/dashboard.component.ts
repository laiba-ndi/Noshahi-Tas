import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../shared/services/auth.service';
import { TimeEntryService } from '../../shared/services/time-entry.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule, MatTableModule, MatTooltipModule, MatChipsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  timeEntries: any[] = [];
  displayedColumns: string[] = ['user', 'project', 'task', 'startTime', 'endTime', 'totalHours', 'status', 'actions'];

  get totalHours(): number {
    return this.timeEntries.reduce((sum, e) => sum + (e.totalHours || 0), 0);
  }

  get activeEntries(): number {
    return this.timeEntries.filter(e => !e.endTime).length;
  }

  get uniqueUsers(): number {
    return new Set(this.timeEntries.map(e => e.userId)).size;
  }

  get totalEntries(): number {
    return this.timeEntries.length;
  }

  constructor(
    private authService: AuthService,
    private timeEntryService: TimeEntryService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/tasks']);
      return;
    }
    this.timeEntryService.getTimeEntries().subscribe({
      next: (data) => this.timeEntries = data,
      error: () => this.timeEntries = []
    });
  }

  viewScreenshots(entry: any) {
    this.router.navigate(['/admin/screenshots'], { state: { entry } });
  }
}
