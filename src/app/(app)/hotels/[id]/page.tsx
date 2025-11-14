import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, MapPin, DollarSign } from 'lucide-react';

import { hotels, cities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function renderStars(rating: number) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        stars.push(
        <Star
            key={i}
            className={`h-5 w-5 ${
            i < rating ? 'text-accent fill-accent' : 'text-muted'
            }`}
        />
        );
    }
    return stars;
}

export default function HotelDetailPage({ params }: { params: { id: string } }) {
  const hotel = hotels.find((h) => h.id === params.id);

  if (!hotel) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === hotel.imageId);
  const city = cities.find(c => c.id === hotel.cityId);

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
              <CardTitle className="text-4xl font-bold font-headline">{hotel.name}</CardTitle>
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
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">{renderStars(hotel.rating)}</div>
                    <Badge variant="secondary" className="capitalize text-lg">{hotel.price}</Badge>
                </div>

                <Separator />
                
                <CardDescription>{hotel.description}</CardDescription>
                
                <div className="flex items-center text-muted-foreground">
                    <DollarSign className="mr-2 h-4 w-4" />
                    <span>{hotel.distanceToStadium}km to stadium</span>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return hotels.map((hotel) => ({
    id: hotel.id,
  }));
}
