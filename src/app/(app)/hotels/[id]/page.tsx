import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Star, MapPin, DollarSign, ExternalLink } from 'lucide-react';
import Link from 'next/link';

import { hotels, cities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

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
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${hotel.mapLocation.lat},${hotel.mapLocation.lng}`;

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
          <Card className="flex flex-col h-full">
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
            <CardContent className="space-y-4 flex-grow">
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
            <CardFooter className="flex-col items-stretch space-y-2">
                 <Button asChild className="w-full">
                    <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                        View on Map <ExternalLink className="ml-2" />
                    </Link>
                </Button>
                <Button className="w-full" disabled>Request Reservation (coming soon)</Button>
            </CardFooter>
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
