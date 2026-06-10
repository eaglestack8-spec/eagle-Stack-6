export type WineCategory =
  | 'home'
  | 'red-wine'
  | 'white-wine'
  | 'rose-wine'
  | 'sparkling-wine'
  | 'dessert-wine'
  | 'fortified-wine'
  | 'about'
  | 'contact';

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  location: string;
}

export interface WineItem {
  id: string;
  name: string;
  vintage: string;
  category: Exclude<WineCategory, 'home' | 'about' | 'contact'>;
  price: number;
  image: string;
  rating: number;
  description: string;
  detailedDescription: string;
  volume: string;
  alcoholByVolume: string; // e.g., '14.5%'
  grapeVariety: string;
  tastingNotes: string[];
  foodPairings: string[];
  reviews: Review[];
  stock: number;
}

export interface CartItem {
  wine: WineItem;
  quantity: number;
}
