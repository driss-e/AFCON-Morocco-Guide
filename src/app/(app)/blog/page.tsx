import Link from 'next/link';
import { articles } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 font-headline text-4xl font-bold tracking-tight">
        From the Sidelines
      </h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
