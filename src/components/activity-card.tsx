import Image from 'next/image';
import type { Activity } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from './ui/badge';

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === activity.imageId);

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
        <Badge variant="secondary" className="w-fit">{activity.category}</Badge>
        <CardTitle className="font-headline pt-2 text-2xl">{activity.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{activity.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
