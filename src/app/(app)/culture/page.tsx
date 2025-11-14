import { CultureCard } from '@/components/culture-card';
import { cultureItems } from '@/lib/data';

export default function CulturePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        Immerse Yourself in Moroccan Culture
      </h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        From the art of hospitality to ancient traditions, Moroccan culture is rich and diverse. Explore these cultural highlights to deepen your understanding and enhance your trip.
      </p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {cultureItems.map((item) => (
          <CultureCard key={item.id} cultureItem={item} />
        ))}
      </div>
    </div>
  );
}
