export type MenuCategory = 'entradas' | 'platos_fuertes' | 'postres' | 'bebidas';

export interface AllergenTag {
  id: string;
  label: string;
  icon: string; // e.g. '🌿', '🌶️', '🌾', '⭐'
  color: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  isChefSpecial?: boolean;
  image?: string;
  tags?: string[]; // 'vegetariano', 'picante', 'sin_gluten', 'recomendado'
  calories?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'platillos' | 'ambiente' | 'equipo' | 'ingredientes';
  imageUrl: string;
  description: string;
  aspectRatio?: string;
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  rating: number;
  comment: string;
  date: string;
  platform: 'Google' | 'TripAdvisor' | 'Gastronómico';
  avatar?: string;
}

export interface ReservationFormData {
  date: string;
  time: string;
  guests: number;
  fullName: string;
  phone: string;
  email: string;
  specialRequests?: string;
  seatingPreference?: 'interior' | 'terraza' | 'barra';
}

export interface Statistic {
  label: string;
  value: string;
  iconName: string;
  description: string;
}
