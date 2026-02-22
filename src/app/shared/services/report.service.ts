import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportService extends ApiService {
  getHoursByProject(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/reports/by-project`);
  }

  getHoursByUser(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/reports/by-user`);
  }
}
