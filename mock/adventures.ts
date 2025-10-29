export type Adventure = {
  id: string;
  title: string;
  days: number;
  distanceKm: number;
  rating: number;
  image: string;
};

export const ADVENTURES: Adventure[] = [
  { id: 'a1', title: "Weekend in the Rockies", days: 13, distanceKm: 10, rating: 9, image: 'splash-icon.png' },
  { id: 'a2', title: "Mediterranean Escape", days: 13, distanceKm: 10, rating: 8, image: 'splash-icon.png' },
  { id: 'a3', title: "Cip Adventure", days: 12, distanceKm: 9, rating: 8, image: 'splash-icon.png' },
];


