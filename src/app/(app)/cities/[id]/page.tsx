import Image from 'next/image';
import { notFound } from 'next/navigation';
import { MapPin, Building, Utensils, Mountain } from 'lucide-react';
import Link from 'next/link';

import { cities, stadiums } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function CityDetailPage({ params }: { params: { id: string } }) {
  const city = cities.find((c) => c.id === params.id);

  if (!city) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === city.imageId);
  const stadium = stadiums.find((s) => s.id === city.stadiumId);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${city.mapLocation.lat},${city.mapLocation.lng}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          {placeholder && (
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src={placeholder.imageUrl}
                alt={placeholder.description}
                data-ai-hint={placeholder.imageHint}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </div>
        <div className="md:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-4xl font-bold font-headline">
                {city.name}
              </CardTitle>
              <CardDescription className="pt-2">{city.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <Button asChild className="w-full">
                <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2" /> View on Map
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-3xl font-bold font-headline mb-4">City Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Mountain /> Attractions</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {city.attractions.map(attr => <Badge key={attr} variant="secondary">{attr}</Badge>)}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Utensils /> Local Cuisine</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {city.food.map(food => <Badge key={food} variant="secondary">{food}</Badge>)}
                </CardContent>
            </Card>
            {stadium && (
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Building /> Stadium</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Home to <Link href={`/stadiums/${stadium.id}`} className="underline hover:text-accent">{stadium.name}</Link></p>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return cities.map((city) => ({
    id: city.id,
  }));
}
