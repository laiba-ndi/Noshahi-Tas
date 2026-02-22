import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-screenshots',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './screenshots.component.html',
  styleUrl: './screenshots.component.scss'
})
export class ScreenshotsComponent implements OnInit {
  entry: any = null;
  screenshots: any[] = [];
  baseUrl: string = 'http://localhost:5011';

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state && navigation.extras.state['entry']) {
      this.entry = navigation.extras.state['entry'];
      this.screenshots = this.entry.screenshots || [];
    }
  }

  ngOnInit(): void {
    if (!this.entry) {
      this.router.navigate(['/admin']);
    }
  }

  goBack() {
    this.router.navigate(['/admin']);
  }
}
