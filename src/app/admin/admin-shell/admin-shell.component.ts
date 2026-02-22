import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatRippleModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../shared/services/auth.service';

@Component({
    selector: 'app-admin-shell',
    standalone: true,
    imports: [CommonModule, RouterModule, RouterOutlet, MatIconModule, MatButtonModule, MatRippleModule, MatTooltipModule],
    templateUrl: './admin-shell.component.html',
    styleUrl: './admin-shell.component.scss'
})
export class AdminShellComponent {
    sidebarCollapsed = signal(false);
    currentUser: any;
    today = new Date();

    navItems = [
        { label: 'Dashboard', icon: 'dashboard', route: '/admin' },
        { label: 'Time Entries', icon: 'schedule', route: '/admin/time-entries' },
        { label: 'Reports', icon: 'bar_chart', route: '/admin/reports' },
        { label: 'Screenshots', icon: 'photo_library', route: '/admin/screenshots' },
        { label: 'Users', icon: 'group', route: '/admin/users' },
    ];

    constructor(private authService: AuthService, private router: Router) {
        this.currentUser = this.authService.getCurrentUser();
    }

    toggleSidebar() {
        this.sidebarCollapsed.set(!this.sidebarCollapsed());
    }

    logout() {
        this.authService.logout();
        this.router.navigate(['/login']);
    }

    isActive(route: string): boolean {
        return this.router.url === route;
    }
}
