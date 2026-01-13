import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ServiceModel {
  id: number;
  nm: string;
  rate: number;
}

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private apiUrl = 'https://localhost:7126/api/services';

  constructor(private http: HttpClient) { }

  getAll(): Observable<ServiceModel[]> {
    return this.http.get<ServiceModel[]>(this.apiUrl);
  }

  getById(id: number): Observable<ServiceModel> {
    return this.http.get<ServiceModel>(`${this.apiUrl}/${id}`);
  }

  create(service: ServiceModel): Observable<ServiceModel> {
    return this.http.post<ServiceModel>(this.apiUrl, service);
  }

  update(service: ServiceModel): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${service.id}`, service);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
