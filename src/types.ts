export interface Property {
  id: 'villa' | 'loft';
  name: string;
  tagline: string;
  description: string;
  sleeps: string;
  bedrooms: number;
  bathrooms: number;
  priceNight: number;
  features: string[];
  image: string;
}

export interface Amenity {
  id: string;
  iconName: string;
  name: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
  source: 'TripAdvisor' | 'Google' | 'Airbnb' | 'Guestbook';
  avatarInitials: string;
}

export interface GuestbookNote {
  id: string;
  date: string;
  author: string;
  text: string;
  rotation: string; // Tailwind class e.g., 'rotate-[-1.5deg]'
}

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
}
