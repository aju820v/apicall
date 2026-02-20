import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Vehicle } from '../models/vehicle.models';
import { Observable } from 'rxjs';
import { VehicleCreate } from '../models/vehicle-create.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://akhilachuthan-001-site1.anytempurl.com/api/v1/Vehicle';

  constructor(private http: HttpClient) {}

  getVehicles(pageIndex: number, pageSize: number): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(
      `${this.baseUrl}?pageIndex=${pageIndex}&pageSize=${pageSize}`
    );
  }
  addVehicle(vehicle: VehicleCreate): Observable<VehicleCreate> {
    return this.http.post<VehicleCreate>(this.baseUrl, vehicle);
  }
}
