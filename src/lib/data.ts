import type { Stadium, City, Hotel, Restaurant, Article, Activity, TransportOption, CultureInfo } from './types';
import { Train, Bus, TramFront, Car, Smartphone } from 'lucide-react';
import React from 'react';

export const transportOptions: TransportOption[] = [
    {
        id: 'train',
        name: 'Trains (ONCF)',
        description: 'Ideal for comfortable travel between major cities like Casablanca, Rabat, Marrakech, and Tangier. The Al-Boraq high-speed train connects Tangier and Casablanca.',
        icon: React.createElement(Train),
    },
    {
        id: 'bus',
        name: 'Buses (CTM & Supratours)',
        description: 'An extensive and reliable network that covers almost the entire country, including smaller towns and areas not served by trains. A great budget-friendly option.',
        icon: React.createElement(Bus),
    },
    {
        id: 'tram',
        name: 'Trams',
        description: 'Modern and efficient tramway systems operate in Casablanca and Rabat, making it easy to navigate within these bustling cities.',
        icon: React.createElement(TramFront),
    },
    {
        id: 'taxi',
        name: 'Taxis (Petit & Grand)',
        description: 'Petit Taxis (small taxis) are for inner-city travel and are metered. Grand Taxis (large taxis) operate on fixed routes between cities or to airports.',
        icon: React.createElement(Car),
    },
    {
        id: 'ride-sharing',
        name: 'Ride-Sharing',
        description: 'Services like Careem and inDriver are available in major cities, offering a convenient alternative to traditional taxis.',
        icon: React.createElement(Smartphone),
    },
];

export const stadiums: Stadium[] = [
  {
    id: 'agadir',
    name: 'Adrar Stadium',
    city: 'Agadir',
    capacity: 45480,
    description: 'A modern multi-purpose stadium in Agadir, primarily used for football matches. It is home to Hassania Agadir.',
    gates: 'Main Gates A, B, C, D',
    transport: 'Bus lines 10, 11. Special shuttles on match days.',
    mapLocation: { lat: 30.38, lng: -9.51 },
    imageId: 'stadium-agadir',
  },
  {
    id: 'casablanca',
    name: 'Mohammed V Stadium',
    city: 'Casablanca',
    capacity: 45891,
    description: 'Part of a large athletic complex, this stadium is the home of Raja CA and Wydad AC.',
    gates: 'East, West, North, South Stands',
    transport: 'Tramway Line T2. Close to Casa-Voyageurs train station.',
    mapLocation: { lat: 33.58, lng: -7.65 },
    imageId: 'stadium-casablanca',
  },
  {
    id: 'rabat',
    name: 'Prince Moulay Abdellah Stadium',
    city: 'Rabat',
    capacity: 53000,
    description: 'Home of the Moroccan national football team and FAR Rabat, this stadium has hosted many international events.',
    gates: 'Gates 1 to 16',
    transport: 'City bus lines 8, 12. Taxis readily available.',
    mapLocation: { lat: 33.95, lng: -6.87 },
    imageId: 'stadium-rabat',
  },
  {
    id: 'marrakech',
    name: 'Marrakech Stadium',
    city: 'Marrakech',
    capacity: 45240,
    description: 'Known for its stunning architecture, this stadium is located on the outskirts of Marrakech.',
    gates: 'Entrances 1, 2, 3, 4',
    transport: 'Shuttle buses from city center. Taxis available.',
    mapLocation: { lat: 31.69, lng: -8.03 },
    imageId: 'stadium-marrakech',
  },
];

export const cities: City[] = [
  {
    id: 'marrakech',
    name: 'Marrakech',
    description: 'The vibrant "Red City", famous for its souks, palaces, and the lively Jemaa el-Fnaa square.',
    attractions: ['Jemaa el-Fnaa', 'Majorelle Garden', 'Bahia Palace', 'Koutoubia Mosque'],
    food: ['Tanjia', 'Mechoui', 'Various tagines'],
    culture: 'A hub of traditional Moroccan craftsmanship and storytelling.',
    transport: 'Well-served by taxis, buses, and horse-drawn carriages (calèches).',
    stadiumId: 'marrakech',
    imageId: 'city-marrakech',
    mapLocation: { lat: 31.6295, lng: -7.9811 },
  },
  {
    id: 'casablanca',
    name: 'Casablanca',
    description: 'Morocco\'s economic capital, a bustling metropolis with a blend of modern and traditional architecture.',
    attractions: ['Hassan II Mosque', 'Old Medina', 'Corniche', 'Rick\'s Café'],
    food: ['Fresh seafood', 'International cuisine'],
    culture: 'A modern city with a rich colonial heritage and vibrant arts scene.',
    transport: 'Features a modern tramway system, extensive bus network, and train connections.',
    stadiumId: 'casablanca',
    imageId: 'city-casablanca',
    mapLocation: { lat: 33.5731, lng: -7.5898 },
  },
  {
    id: 'rabat',
    name: 'Rabat',
    description: 'The capital city of Morocco, known for its landmarks that speak to its Islamic and French-colonial heritage.',
    attractions: ['Kasbah of the Udayas', 'Hassan Tower', 'Mausoleum of Mohammed V', 'Chellah Necropolis'],
    food: ['Couscous', 'Fish Tagine'],
    culture: 'A more relaxed atmosphere with historical sites and beautiful gardens.',
    transport: 'Efficient tramway and bus systems. Easy to navigate.',
    stadiumId: 'rabat',
    imageId: 'city-rabat',
    mapLocation: { lat: 34.0209, lng: -6.8417 },
  },
   {
    id: 'agadir',
    name: 'Agadir',
    description: 'A major modern city on the coast of the Atlantic Ocean, known for its beautiful beaches and seaside promenade.',
    attractions: ['Agadir Beach', 'Souk El Had', 'Kasbah (Agadir Oufella)', 'Marina'],
    food: ['Grilled sardines', 'Seafood pastilla'],
    culture: 'A resort town with a focus on beach life and water sports.',
    transport: 'Mainly served by buses and taxis.',
    stadiumId: 'agadir',
    imageId: 'city-agadir',
    mapLocation: { lat: 30.4278, lng: -9.5981 },
  },
];

export const hotels: Hotel[] = [
  { id: 'h1', name: 'Royal Mansour', description: 'An opulent oasis offering private riads, three Michelin-starred restaurants, and a world-class spa, representing the pinnacle of Moroccan luxury.', price: 'luxury', rating: 5, distanceToStadium: 5.2, cityId: 'marrakech', imageId: 'hotel-1', mapLocation: { lat: 31.6247, lng: -7.9947 } },
  { id: 'h2', name: 'Ibis Budget', description: 'A clean, modern, and affordable option for travelers, providing essential comfort and convenience near the city center.', price: 'budget', rating: 3, distanceToStadium: 2.1, cityId: 'casablanca', imageId: 'hotel-2', mapLocation: { lat: 33.5855, lng: -7.6133 } },
  { id: 'h3', name: 'Sofitel Jardin des Roses', description: 'A luxurious hotel set in a vast garden, featuring elegant rooms, a magnificent spa, and several gourmet restaurants.', price: 'luxury', rating: 5, distanceToStadium: 3.5, cityId: 'rabat', imageId: 'hotel-1', mapLocation: { lat: 33.9850, lng: -6.8493 } },
  { id: 'h4', name: 'Hotel Riu Palace Tikida', description: 'An all-inclusive beachfront resort with multiple pools, themed restaurants, and direct access to Agadir\'s sandy shores.', price: 'mid-range', rating: 4, distanceToStadium: 4.0, cityId: 'agadir', imageId: 'hotel-3', mapLocation: { lat: 30.4074, lng: -9.6200 } },
  { id: 'h5', name: 'Kenzi Tower Hotel', description: 'Located in one of Casablanca\'s twin towers, this hotel offers panoramic city views, a premium spa, and sophisticated dining options.', price: 'mid-range', rating: 4, distanceToStadium: 1.5, cityId: 'casablanca', imageId: 'hotel-3', mapLocation: { lat: 33.5901, lng: -7.6337 } },
];

export const restaurants: Restaurant[] = [
  { id: 'r1', name: 'Nomad', cuisine: 'Modern Moroccan', priceRange: 'mid-range', location: 'Marrakech Medina', stadiumProximity: 6, imageId: 'food-tagine', mapLocation: { lat: 31.6258, lng: -7.9863 } },
  { id: 'r2', name: 'La Sqala', cuisine: 'Traditional Moroccan', priceRange: 'mid-range', location: 'Casablanca', stadiumProximity: 3, imageId: 'food-couscous', mapLocation: { lat: 33.6062, lng: -7.6205 } },
  { id: 'r3', name: 'Dinarjat', cuisine: 'Fine Dining Moroccan', priceRange: 'luxury', location: 'Rabat Medina', stadiumProximity: 5, imageId: 'food-rfissa', mapLocation: { lat: 34.0272, lng: -6.8346 } },
];

export const articles: Article[] = [
  { slug: 'afcon-match-schedule', title: 'Complete AFCON 2025 Match Schedule', author: 'AFCON Guide Staff', date: '2024-10-15', category: 'Match schedules', imageId: 'stadium-rabat', content: 'Detailed content about the match schedule...' },
  { slug: 'fan-tips-for-stadiums', title: 'Top 10 Tips for Fans at the Stadium', author: 'Said Alaoui', date: '2024-10-18', category: 'Fan tips', imageId: 'hero-image', content: 'Detailed content with tips for fans...' },
  { slug: 'understanding-moroccan-culture', title: 'A Guide to Moroccan Culture & Etiquette', author: 'Fatima Zahra', date: '2024-10-20', category: 'Moroccan culture', imageId: 'city-marrakech', content: 'Detailed content about Moroccan culture...' },
];

export const activities: Activity[] = [
    { id: 'a1', title: 'Sahara Desert Trips', description: 'Experience the magic of the Sahara with a 3-day trip from Marrakech.', category: 'Day trips', imageId: 'activity-sahara'},
    { id: 'a2', title: 'Medina Guided Tours', description: 'Get lost in the history and culture of Morocco\'s ancient cities.', category: 'Experiences', imageId: 'activity-medina'},
    { id: 'a3', title: 'Quad Biking in the Palm Grove', description: 'An adrenaline-filled adventure in the palm groves of Marrakech.', category: 'Adventure', imageId: 'stadium-marrakech'},
    { id: 'a4', title: 'Surfing in Taghazout', description: 'Ride the waves of the Atlantic in one of the world\'s best surfing spots.', category: 'Adventure', imageId: 'activity-surfing'},
    { id: 'a5', title: 'Traditional Hammam & Spa', description: 'Relax and rejuvenate with a traditional Moroccan spa experience.', category: 'Relaxation', imageId: 'hotel-1'},
    { id: 'a6', title: 'Shopping in the Souks', description: 'Find unique crafts, spices, and souvenirs in the bustling markets.', category: 'Shopping', imageId: 'city-marrakech'},
];

export const cultureItems: CultureInfo[] = [
  { id: 'c1', title: 'The Art of the Riad', description: 'Discover the beauty and tranquility of traditional Moroccan courtyard houses.', category: 'Art', imageId: 'culture-riad' },
  { id: 'c2', title: 'Mint Tea Ceremony', description: 'Learn about the rituals and importance of hospitality associated with Moroccan mint tea.', category: 'Tradition', imageId: 'culture-tea' },
  { id: 'c3', title: 'Gnawa Music', description: 'Explore the mystical sounds and spiritual roots of Gnawa music, a cornerstone of Moroccan heritage.', category: 'Music', imageId: 'culture-music' },
  { id: 'c4', title: 'Greetings and Etiquette', description: 'A guide to polite greetings and social etiquette to navigate interactions with respect.', category: 'Etiquette', imageId: 'culture-etiquette' },
  { id: 'c5', title: 'The Flavor of Tagine', description: 'Delve into the world of Tagine, the iconic slow-cooked stew that is a staple of Moroccan cuisine.', category: 'Tradition', imageId: 'food-tagine' },
  { id: 'c6', title: 'Souks & Bargaining', description: 'Experience the vibrant marketplace culture and learn the friendly art of bargaining.', category: 'Tradition', imageId: 'activity-medina' },
  { id: 'c7', title: 'Zellige Tilework', description: 'Admire the intricate and colorful geometric tilework that adorns many Moroccan buildings.', category: 'Art', imageId: 'culture-zellige' },
  { id: 'c8', title: 'Hammam Experience', description: 'Understand the cultural significance of the public bathhouse, a place for cleansing and socializing.', category: 'Tradition', imageId: 'culture-hammam' },
  { id: 'c9', title: 'The Fantasia', description: 'Witness the exhilarating traditional equestrian performance that simulates a military charge.', category: 'Art', imageId: 'culture-fantasia' },
  { id: 'c10', title: 'Leather Tanneries', description: 'Discover the ancient and pungent process of tanning leather in cities like Fes.', category: 'Tradition', imageId: 'culture-tannery' },
  { id: 'c11', title: 'The Moroccan Caftan', description: 'Explore the elegance and history of the Caftan, a traditional Moroccan garment worn for special occasions.', category: 'Tradition', imageId: 'culture-caftan' },
  { id: 'c12', title: 'Amazigh (Berber) Heritage', description: 'Learn about the indigenous Amazigh people, their language, and their rich cultural contributions to Morocco.', category: 'Tradition', imageId: 'culture-amazigh' },
  { id: 'c13', title: 'Henna Art', description: 'Discover the tradition of Henna, a form of temporary body art used for celebrations and blessings.', category: 'Art', imageId: 'culture-henna' },
  { id: 'c14', title: 'Storytelling in Jemaa el-Fnaa', description: 'Experience the ancient art of storytelling (Hikayat) that comes alive in Marrakech\'s main square.', category: 'Art', imageId: 'culture-storytelling' },
  { id: 'c15', title: 'Argan Oil Production', description: 'Learn how the famous Argan oil is traditionally produced by local cooperatives, a process unique to Morocco.', category: 'Tradition', imageId: 'culture-argan' },
  { id: 'c16', title: 'Moroccan Carpets', description: 'Unravel the stories woven into intricate Berber carpets, each with unique regional patterns and colors.', category: 'Art', imageId: 'culture-carpets' },
  { id: 'c17', title: 'Ras el Hanout', description: 'Explore the "head of the shop" spice blend, a complex mix that can contain over 30 ingredients.', category: 'Tradition', imageId: 'culture-spices' },
  { id: 'c18', title: 'Pottery and Ceramics', description: 'Discover the vibrant, hand-painted pottery from cities like Safi and Fes.', category: 'Art', imageId: 'culture-pottery' },
  { id: 'c19', title: 'Moroccan Wedding', description: 'Learn about the elaborate, multi-day celebrations that are a cornerstone of family and community life.', category: 'Tradition', imageId: 'culture-wedding' },
  { id: 'c20', title: 'The Doors of Morocco', description: 'Admire the ornate and symbolic doors that grace the entrances to riads, mosques, and homes.', category: 'Art', imageId: 'culture-doors' },
  { id: 'c21', title: 'Moroccan Lanterns', description: 'Discover the intricate craftsmanship of traditional Moroccan lanterns that cast mesmerizing patterns of light.', category: 'Art', imageId: 'culture-lanterns' },
  { id: 'c22', title: 'Andalusian Music', description: 'Listen to the classical music of Morocco, a legacy of the Moorish period in Spain, featuring ouds, violins, and drums.', category: 'Music', imageId: 'culture-andalusian' },
  { id: 'c23', title: 'Arabic Calligraphy', description: 'Appreciate the beauty of Arabic calligraphy, an art form that adorns everything from manuscripts to architecture.', category: 'Art', imageId: 'culture-calligraphy' },
];

    

