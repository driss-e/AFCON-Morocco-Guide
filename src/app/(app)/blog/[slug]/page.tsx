import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

import { articles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === article.imageId);

  return (
    <article className="container mx-auto max-w-3xl px-4 py-8">
      <div className="space-y-4 text-center">
        <Badge variant="secondary">{article.category}</Badge>
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          {article.title}
        </h1>
        <div className="flex justify-center gap-6 text-sm text-muted-foreground">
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
        </div>
      </div>

      {placeholder && (
        <div className="relative my-8 h-96 w-full overflow-hidden rounded-lg">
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

      <div className="prose prose-lg mx-auto mt-8 max-w-none dark:prose-invert">
        <p>{article.content}</p>
      </div>
    </article>
  );
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}
