import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { TaskListComponent } from './user/task-list/task-list.component';
import { TimeEntryComponent } from './user/time-entry/time-entry.component';
import { AdminShellComponent } from './admin/admin-shell/admin-shell.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ReportsComponent } from './admin/reports/reports.component';
import { ScreenshotsComponent } from './admin/screenshots/screenshots.component';
import { authGuard } from './shared/guards/auth.guard';
import { adminGuard } from './shared/guards/admin.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'tasks', component: TaskListComponent, canActivate: [authGuard] },
    { path: 'time-entry', component: TimeEntryComponent, canActivate: [authGuard] },
    {
        path: 'admin',
        component: AdminShellComponent,
        canActivate: [authGuard, adminGuard],
        children: [
            { path: '', component: DashboardComponent },
            { path: 'reports', component: ReportsComponent },
            { path: 'screenshots', component: ScreenshotsComponent },
        ]
    },
    { path: '**', redirectTo: 'login' }
];
