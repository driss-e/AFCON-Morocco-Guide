import Image from 'next/image';
import type { CultureInfo } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from './ui/badge';

interface CultureCardProps {
  cultureItem: CultureInfo;
}

export function CultureCard({ cultureItem }: CultureCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === cultureItem.imageId);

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
        <Badge variant="secondary" className="w-fit">{cultureItem.category}</Badge>
        <CardTitle className="font-headline pt-2 text-2xl">{cultureItem.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{cultureItem.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
