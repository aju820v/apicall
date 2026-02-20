import { Component, OnInit } from '@angular/core';
import { Vehicle } from '../models/vehicle.models';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
import { VehicleformComponent } from '../vehicleform/vehicleform.component';

@Component({
  selector: 'app-apicall',
  imports: [CommonModule, VehicleformComponent],
  templateUrl: './apicall.component.html',
  styleUrl: './apicall.component.css'
})
export class ApicallComponent implements OnInit{
  
  vehicles: Vehicle[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.fetchVehicles();
  }

  fetchVehicles(): void {
    this.loading = true;

    this.apiService.getVehicles(1, 10).subscribe({
      next: (data) => {
        this.vehicles = data;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load vehicles';
        console.error(error);
        this.loading = false;
      }
    });
  }

  showForm: boolean = false;

openForm(): void {
  this.showForm = true;
}

closeForm(): void {
  this.showForm = false;
}

refreshTable(): void {
  this.fetchVehicles(); 
}

}
