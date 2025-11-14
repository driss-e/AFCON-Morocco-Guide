import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowRight, Calendar, User } from 'lucide-react';

import type { Article } from '@/lib/types';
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

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === article.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      {placeholder && (
        <Link href={`/blog/${article.slug}`} className="block">
          <div className="relative h-48 w-full">
            <Image
              src={placeholder.imageUrl}
              alt={placeholder.description}
              data-ai-hint={placeholder.imageHint}
              fill
              className="object-cover"
            />
          </div>
        </Link>
      )}
      <CardHeader>
        <Badge variant="secondary" className="w-fit">
          {article.category}
        </Badge>
        <CardTitle className="pt-2 font-headline text-2xl">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span>{article.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <time dateTime={article.date}>
            {format(new Date(article.date), 'PPP')}
          </time>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/blog/${article.slug}`}>
            Read More <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
