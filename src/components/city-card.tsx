import Image from 'next/image';
import Link from 'next/link';
import type { City } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from './ui/button';

interface CityCardProps {
  city: City;
}

export function CityCard({ city }: CityCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === city.imageId);

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/cities/${city.id}`}>
        {placeholder && (
          <div className="relative h-48 w-full">
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              data-ai-hint={placeholder.imageHint}
              fill
              className="object-cover"
            />
          </div>
        )}
      </Link>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          <Link href={`/cities/${city.id}`}>{city.name}</Link>
        </CardTitle>
        <CardDescription>{city.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild className="w-full">
          <Link href={`/cities/${city.id}`}>Explore {city.name}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
