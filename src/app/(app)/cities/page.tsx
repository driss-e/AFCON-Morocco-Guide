import { CityCard } from '@/components/city-card';
import { cities } from '@/lib/data';

export default function CitiesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        Explore the Host Cities
      </h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {cities.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>
    </div>
  );
}
