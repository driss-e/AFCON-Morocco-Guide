import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Utensils, DollarSign } from 'lucide-react';
import type { Restaurant } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === restaurant.imageId);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${restaurant.mapLocation.lat},${restaurant.mapLocation.lng}`;

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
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
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{restaurant.name}</CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{restaurant.location}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Utensils className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{restaurant.cuisine}</span>
            </div>
            <Badge variant="secondary" className="capitalize">{restaurant.priceRange}</Badge>
        </div>
        
        <div className="flex items-center text-sm text-muted-foreground">
          <DollarSign className="mr-1 h-4 w-4" />
          <span>{restaurant.stadiumProximity}km to stadium</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
            View on Map
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
