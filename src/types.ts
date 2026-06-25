/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Vehicle {
  id: string;
  name: string;
  category: 'luxury' | 'business' | 'crossover';
  seats: number;
  luggage: number;
  hourlyRate: number; // EUR per hour
  perKmRate: number;  // EUR per km
  image: string;
  description: string;
}

export interface BookingDetails {
  pickUpAddress: string;
  dropOffAddress: string;
  pickUpDate: string;
  pickUpTime: string;
  vehicleId?: string;
  durationHours?: number;
  distanceKm?: number;
}

export interface ExtraService {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Reservation {
  id: string;
  booking: BookingDetails;
  selectedVehicle: Vehicle;
  selectedExtras: string[];
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
  createdAt: string;
}
