import type { FurnitureTemplate } from '../types';

export const FURNITURE_TEMPLATES: FurnitureTemplate[] = [
  // Bedroom
  { id: 'bed-single', name: 'Single Bed', namePl: 'Łóżko pojedyncze', category: 'bedroom', width: 90, height: 200 },
  { id: 'bed-double', name: 'Double Bed', namePl: 'Łóżko podwójne', category: 'bedroom', width: 160, height: 200 },
  { id: 'wardrobe', name: 'Wardrobe', namePl: 'Szafa', category: 'bedroom', width: 120, height: 60 },
  { id: 'nightstand', name: 'Nightstand', namePl: 'Szafka nocna', category: 'bedroom', width: 45, height: 40 },

  // Living
  { id: 'sofa', name: 'Sofa', namePl: 'Kanapa', category: 'living', width: 200, height: 90 },
  { id: 'armchair', name: 'Armchair', namePl: 'Fotel', category: 'living', width: 80, height: 80 },
  { id: 'tv-stand', name: 'TV Stand', namePl: 'Szafka RTV', category: 'living', width: 150, height: 45 },
  { id: 'bookshelf', name: 'Bookshelf', namePl: 'Regał', category: 'living', width: 80, height: 35 },
  { id: 'coffee-table', name: 'Coffee Table', namePl: 'Stolik kawowy', category: 'living', width: 100, height: 60 },

  // Kitchen
  { id: 'stove', name: 'Stove', namePl: 'Kuchenka', category: 'kitchen', width: 60, height: 60 },
  { id: 'fridge', name: 'Fridge', namePl: 'Lodówka', category: 'kitchen', width: 60, height: 60 },
  { id: 'kitchen-sink', name: 'Kitchen Sink', namePl: 'Zlew', category: 'kitchen', width: 60, height: 50 },
  { id: 'counter', name: 'Counter', namePl: 'Blat', category: 'kitchen', width: 120, height: 60 },
  { id: 'dishwasher', name: 'Dishwasher', namePl: 'Zmywarka', category: 'kitchen', width: 60, height: 60 },

  // Bathroom
  { id: 'bathtub', name: 'Bathtub', namePl: 'Wanna', category: 'bathroom', width: 170, height: 70 },
  { id: 'shower', name: 'Shower', namePl: 'Prysznic', category: 'bathroom', width: 90, height: 90 },
  { id: 'toilet', name: 'Toilet', namePl: 'Toaleta', category: 'bathroom', width: 40, height: 65 },
  { id: 'bathroom-sink', name: 'Sink', namePl: 'Umywalka', category: 'bathroom', width: 50, height: 45 },
  { id: 'washing-machine', name: 'Washing Machine', namePl: 'Pralka', category: 'bathroom', width: 60, height: 60 },

  // Dining
  { id: 'dining-table', name: 'Dining Table', namePl: 'Stół jadalniany', category: 'dining', width: 140, height: 80 },
  { id: 'dining-table-round', name: 'Round Table', namePl: 'Stół okrągły', category: 'dining', width: 100, height: 100 },
  { id: 'chair', name: 'Chair', namePl: 'Krzesło', category: 'dining', width: 45, height: 45 },

  // Office
  { id: 'desk', name: 'Desk', namePl: 'Biurko', category: 'office', width: 120, height: 60 },
  { id: 'office-chair', name: 'Office Chair', namePl: 'Krzesło biurowe', category: 'office', width: 55, height: 55 },
];

export const CATEGORY_LABELS: Record<string, string> = {
  bedroom: 'Sypialnia',
  living: 'Salon',
  kitchen: 'Kuchnia',
  bathroom: 'Łazienka',
  dining: 'Jadalnia',
  office: 'Biuro',
};
