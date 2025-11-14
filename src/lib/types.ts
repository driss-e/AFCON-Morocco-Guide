export type NavItem = {
  title: string;
  href: string;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export interface Stadium {
  id: string;
  name: string;
  city: string;
  capacity: number;
  description: string;
  gates: string;
  transport: string;
  mapLocation: {
    lat: number;
    lng: number;
  };
  imageId: string;
}

export interface City {
  id: string;
  name: string;
  description: string;
  attractions: string[];
  food: string[];
  culture: string;
  transport: string;
  stadiumId: string;
  imageId: string;
  mapLocation: {
    lat: number;
    lng: number;
  };
}

export interface Hotel {
  id: string;
  name: string;
  description: string;
  price: 'budget' | 'mid-range' | 'luxury';
  rating: number;
  distanceToStadium: number;
  cityId: string;
  imageId: string;
  mapLocation: {
    lat: number;
    lng: number;
  };
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  priceRange: 'budget' | 'mid-range' | 'luxury';
  location: string;
  stadiumProximity: number;
  imageId: string;
  mapLocation: {
    lat: number;
    lng: number;
  };
}

export interface Article {
  slug: string;
  title: string;
  author: string;
  date: string;
  content: string;
  category: 'Match schedules' | 'Fan tips' | 'Moroccan culture' | 'Travel hacks';
  imageId: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: 'Day trips' | 'Experiences' | 'Adventure' | 'Relaxation' | 'Shopping';
  imageId: string;
}

export interface TransportOption {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

export interface CultureInfo {
  id: string;
  title: string;
  description: string;
  category: 'Tradition' | 'Music' | 'Art' | 'Etiquette';
  imageId: string;
}
