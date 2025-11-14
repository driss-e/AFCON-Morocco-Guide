import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users } from 'lucide-react';
import type { Stadium } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from './ui/button';

interface StadiumCardProps {
  stadium: Stadium;
}

export function StadiumCard({ stadium }: StadiumCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === stadium.imageId);

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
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
        <CardTitle className="font-headline text-2xl">{stadium.name}</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          {stadium.city}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{stadium.capacity.toLocaleString()} Capacity</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed line-clamp-2">{stadium.description}</p>
        <Button asChild className="mt-4 w-full">
          <Link href={`/stadiums/${stadium.id}`}>View Details</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
