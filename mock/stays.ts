export type Stay = {
  id: string;
  title: string;
  price: string;
  nights: number;
};

export const STAYS: Stay[] = [
  { id: 's1', title: 'The Green Oasis', price: '£85.00/night', nights: 3 },
  { id: 's2', title: 'City Loft', price: '£120.00/night', nights: 2 },
  { id: 's3', title: 'Cozy Cottage', price: '£70.00/night', nights: 4 },
];


