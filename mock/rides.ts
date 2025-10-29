export type Ride = {
  id: string;
  origin: string;
  destination: string;
  time: string;
  price: number;
};

export const RIDES: Ride[] = [
  { id: 'r1', origin: 'London', destination: 'Bristol', time: 'Today, 3 PM', price: 15 },
  { id: 'r2', origin: 'Manchester', destination: 'Leeds', time: 'Today, 4 PM', price: 12 },
  { id: 'r3', origin: 'Bristol', destination: 'Bath', time: 'Tomorrow, 10 AM', price: 9 },
];


