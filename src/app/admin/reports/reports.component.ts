import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ReportService } from '../../shared/services/report.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatTableModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent implements OnInit {
  projectHours: any[] = [];
  userHours: any[] = [];
  projectCols: string[] = ['project', 'totalHours'];
  userCols: string[] = ['user', 'totalHours'];

  constructor(private reportService: ReportService) { }

  ngOnInit(): void {
    this.reportService.getHoursByProject().subscribe({ next: d => this.projectHours = d, error: () => { } });
    this.reportService.getHoursByUser().subscribe({ next: d => this.userHours = d, error: () => { } });
  }

  getPercent(val: number, list: any[]): number {
    const max = Math.max(...list.map(x => x.totalHours || 0));
    return max > 0 ? Math.round((val / max) * 100) : 0;
  }
}
