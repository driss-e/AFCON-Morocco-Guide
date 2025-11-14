
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { MapPin, Users, Gate, Bus } from 'lucide-react';
import Link from 'next/link';

import { stadiums, cities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function StadiumDetailPage({ params }: { params: { id: string } }) {
  const stadium = stadiums.find((s) => s.id === params.id);

  if (!stadium) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === stadium.imageId);
  const city = cities.find(c => c.name === stadium.city);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${stadium.mapLocation.lat},${stadium.mapLocation.lng}`;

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
          <Card>
            <CardHeader>
              <CardTitle className="text-4xl font-bold font-headline">{stadium.name}</CardTitle>
               <div className="flex items-center gap-2 text-lg text-muted-foreground pt-2">
                {city && (
                    <>
                        <MapPin className="h-5 w-5" />
                        <span>{city.name}</span>
                    </>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <CardDescription>{stadium.description}</CardDescription>
              
              <Separator />

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>{stadium.capacity.toLocaleString()} Capacity</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gate className="h-4 w-4" />
                  <span>{stadium.gates}</span>
                </div>
                 <div className="flex items-center gap-2">
                  <Bus className="h-4 w-4" />
                  <span>{stadium.transport}</span>
                </div>
              </div>

              <Button asChild className="w-full">
                <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  View on Map
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return stadiums.map((stadium) => ({
    id: stadium.id,
  }));
}
