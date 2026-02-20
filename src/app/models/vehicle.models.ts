export interface Vehicle {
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
}