import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { TimeEntryService } from '../../shared/services/time-entry.service';
import { ScreenshotService } from '../../shared/services/screenshot.service';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-time-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatToolbarModule, MatIconModule],
  templateUrl: './time-entry.component.html',
  styleUrl: './time-entry.component.scss'
})
export class TimeEntryComponent implements OnInit, OnDestroy {
  task: any = null;
  user: any = null;
  activeTimeEntry: any = null;
  isActive: boolean = false;

  entryForm: FormGroup;
  timerDisplay: string = '00:00:00';
  private timerInterval: any;
  private startTime: Date | null = null;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private timeEntryService: TimeEntryService,
    private screenshotService: ScreenshotService,
    private authService: AuthService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state && navigation.extras.state['task']) {
      this.task = navigation.extras.state['task'];
    }

    this.user = this.authService.getCurrentUser();

    this.entryForm = this.fb.group({
      output: [''] // User fills this out when they stop the task
    });
  }

  ngOnInit(): void {
    if (!this.task || !this.user) {
      this.router.navigate(['/tasks']);
    }
  }

  ngOnDestroy(): void {
    if (this.isActive) {
      this.stopTask();
    }
  }

  async startTask() {
    this.startTime = new Date();

    const entryData = {
      userId: this.user.id,
      taskId: this.task.id,
      startTime: this.startTime.toISOString(),
      output: ''
    };

    // Create the time entry FIRST to get an ID for screenshots
    this.timeEntryService.createTimeEntry(entryData).subscribe({
      next: async (res) => {
        this.activeTimeEntry = res;
        this.isActive = true;

        // Start random screenshots
        await this.screenshotService.startCaptureSession(this.activeTimeEntry.id);

        // Start local timer display
        this.startTimerDisplay();
      },
      error: (err) => console.error('Error starting time entry', err)
    });
  }

  stopTask() {
    if (!this.activeTimeEntry || !this.isActive) return;

    const endTime = new Date();
    this.activeTimeEntry.endTime = endTime.toISOString();
    this.activeTimeEntry.output = this.entryForm.value.output;

    // Update backend with end time and output
    this.timeEntryService.updateTimeEntry(this.activeTimeEntry.id, this.activeTimeEntry).subscribe({
      next: () => {
        this.isActive = false;
        this.screenshotService.stopCaptureSession();
        this.stopTimerDisplay();
        this.router.navigate(['/tasks']);
      },
      error: (err) => console.error('Error stopping time entry', err)
    });
  }

  private startTimerDisplay() {
    this.timerInterval = setInterval(() => {
      if (!this.startTime) return;
      const now = new Date();
      const diff = now.getTime() - this.startTime.getTime();

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      this.timerDisplay = `${this.pad(hours)}:${this.pad(mins)}:${this.pad(secs)}`;
    }, 1000);
  }

  private stopTimerDisplay() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  private pad(num: number): string {
    return num < 10 ? '0' + num : num.toString();
  }

  goBack() {
    if (!this.isActive) {
      this.router.navigate(['/tasks']);
    }
  }
}
