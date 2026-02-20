import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VehicleCreate } from '../models/vehicle-create.model';
import { Output, EventEmitter } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-vehicleform',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicleform.component.html',
  styleUrl: './vehicleform.component.css'
})

export class VehicleformComponent {

  @Output() close = new EventEmitter<void>();
  @Output() refresh = new EventEmitter<void>();

  vehicleForm: FormGroup;

  constructor(private fb: FormBuilder, private vehicleService: ApiService) {
    this.vehicleForm = this.fb.group({
      vin: ['', Validators.required],
      registrationNumber: ['', Validators.required],
      make: ['', Validators.required],
      model: ['', Validators.required],
      variant: ['', Validators.required ],
      year: ['', Validators.required],
      odometer: ['', Validators.required],
      fuelType: ['', Validators.required],
      vehicleType: ['', Validators.required],
      nextServiceDueKm: ['', Validators.required],
      nextServiceDueDate: ['', Validators.required],
      lastServiceDate: ['', Validators.required]
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.vehicleForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  submit() {

    if (this.vehicleForm.invalid) {
      this.vehicleForm.markAllAsTouched();
      return;
    }

    const now = new Date().toISOString();

    const payload: VehicleCreate = {
      vehicleId: 0,
      customerId: 53,
      createdOn: now,
      updatedOn: now,
      ...this.vehicleForm.value
    };

    this.vehicleService.addVehicle(payload).subscribe({
      next: () => {
        alert('Vehicle Added Successfully');
        this.refresh.emit();
        this.close.emit();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  closePopup() {
    this.close.emit();
  }
}