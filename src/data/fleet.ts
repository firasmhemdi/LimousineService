/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle, ExtraService } from '../types';

import sClassImg from '../assets/images/limousine_hero_1780008558536.png';
import vClassImg from '../assets/images/mercedes_vclass_1780008584023.png';
import audiImg from '../assets/images/audi_a8_fleet_1780008608472.png';
import sprinterImg from '../assets/images/black_sprinter_van_1780008624240.png';

const eClassImg = 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=800';
const bmwImg = 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?q=80&w=800';

export const VEHICLES: Vehicle[] = [
  {
    id: 's-class',
    name: 'Mercedes S Class',
    category: 'luxury',
    seats: 3,
    luggage: 3,
    hourlyRate: 150,
    perKmRate: 4.5,
    image: sClassImg,
    description: 'First-class comfort for VIP airport transfers, executive guests and discreet private travel.'
  },
  {
    id: 'e-class',
    name: 'Mercedes E Class',
    category: 'business',
    seats: 3,
    luggage: 3,
    hourlyRate: 100,
    perKmRate: 3.0,
    image: eClassImg,
    description: 'Elegant business-class sedan for airport transfers, hotel pickups and daily corporate mobility.'
  },
  {
    id: 'bmw-7',
    name: 'BMW 7 Series',
    category: 'luxury',
    seats: 3,
    luggage: 3,
    hourlyRate: 160,
    perKmRate: 5.0,
    image: bmwImg,
    description: 'Executive lounge comfort with a quiet cabin, premium presence and long-distance reliability.'
  },
  {
    id: 'v-class',
    name: 'Mercedes V Class',
    category: 'business',
    seats: 7,
    luggage: 7,
    hourlyRate: 180,
    perKmRate: 5.5,
    image: vClassImg,
    description: 'The practical premium choice for families, business teams, hotel guests and small VIP groups.'
  },
  {
    id: 'audi-a8',
    name: 'Audi A8',
    category: 'luxury',
    seats: 3,
    luggage: 3,
    hourlyRate: 140,
    perKmRate: 4.0,
    image: audiImg,
    description: 'Quiet first-class travel with a refined cabin, strong road presence and premium technology.'
  },
  {
    id: 'sprinter-vip',
    name: 'VIP Sprinter',
    category: 'crossover',
    seats: 12,
    luggage: 10,
    hourlyRate: 250,
    perKmRate: 7.5,
    image: sprinterImg,
    description: 'Luxury high-roof transport for events, delegations, group transfers and VIP logistics.'
  }
];

export const EXTRA_SERVICES: ExtraService[] = [
  {
    id: 'meet-greet',
    name: 'Airport Meet & Greet',
    price: 45,
    description: 'Chauffeur waits at arrivals with a name sign and assists with the airport pickup.'
  },
  {
    id: 'flight-monitoring',
    name: 'Flight Monitoring',
    price: 0,
    description: 'Pickup timing can be adjusted when the flight is delayed or arrives early.'
  },
  {
    id: 'child-seat',
    name: 'Child Safety Seat',
    price: 20,
    description: 'Clean child seat prepared in the selected vehicle before pickup.'
  },
  {
    id: 'security',
    name: 'Security Chauffeur Request',
    price: 350,
    description: 'Optional executive protection request for high-profile guests and delegations.'
  }
];
