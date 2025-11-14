import { RestaurantCard } from '@/components/restaurant-card';
import { restaurants } from '@/lib/data';

export default function FoodPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        A Taste of Morocco
      </h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        From aromatic tagines to savory couscous, Moroccan cuisine is a feast for the senses. Explore our curated selection of restaurants to experience the best flavors near the stadiums.
      </p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}
