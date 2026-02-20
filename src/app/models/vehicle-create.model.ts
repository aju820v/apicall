export interface VehicleCreate {
  vehicleId: number;
  customerId: number;
  vin: string;
  registrationNumber: string;
  make: string;
  model: string;
  variant: string;
  year: number;
  odometer: number;
  fuelType: string;
  vehicleType: string;
  createdOn: string;
  updatedOn: string;
  nextServiceDueKm: number;
  nextServiceDueDate: string;
  lastServiceDate: string;
}