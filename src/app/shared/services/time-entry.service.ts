import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TimeEntryService extends ApiService {
  getTimeEntries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/timeentries`);
  }

  getUserTimeEntries(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/timeentries/user/${userId}`);
  }

  createTimeEntry(entry: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/timeentries`, entry);
  }

  updateTimeEntry(id: number, entry: any): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/timeentries/${id}`, entry);
  }
}
