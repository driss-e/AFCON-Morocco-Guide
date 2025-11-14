import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, DollarSign } from 'lucide-react';
import type { Hotel } from '@/lib/types';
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
import { cities } from '@/lib/data';

interface HotelCardProps {
  hotel: Hotel;
}

function renderStars(rating: number) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
        stars.push(
        <Star
            key={i}
            className={`h-5 w-5 ${
            i < rating ? 'text-accent fill-accent' : 'text-muted-foreground'
            }`}
        />
        );
    }
    return stars;
}

export function HotelCard({ hotel }: HotelCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === hotel.imageId);
  const city = cities.find(c => c.id === hotel.cityId);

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
        <CardTitle className="font-headline text-2xl">{hotel.name}</CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {city && (
                <>
                    <MapPin className="h-4 w-4" />
                    <span>{city.name}</span>
                </>
            )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">{renderStars(hotel.rating)}</div>
            <Badge variant="secondary" className="capitalize">{hotel.price}</Badge>
        </div>
        
        <div className="flex items-center text-sm text-muted-foreground">
          <DollarSign className="mr-1 h-4 w-4" />
          <span>{hotel.distanceToStadium}km to stadium</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/hotels/${hotel.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
