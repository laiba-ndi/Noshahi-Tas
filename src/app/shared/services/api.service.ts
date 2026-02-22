import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  protected readonly baseUrl = 'http://localhost:5011/api';

  constructor(protected http: HttpClient) { }
}
