import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { StadiumCard } from '@/components/stadium-card';
import { CityCard } from '@/components/city-card';
import { ActivityCard } from '@/components/activity-card';
import { stadiums, cities, activities } from '@/lib/data';

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-image');

  return (
    <div className="flex flex-col gap-16">
      <section className="relative h-[60vh] w-full rounded-lg overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground">
          <div className="bg-black/50 p-8 rounded-lg backdrop-blur-sm">
            <h1 className="text-5xl font-extrabold tracking-tight font-headline text-white md:text-7xl">
              Explore Morocco During AFCON
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200 md:text-xl">
              Your ultimate guide to stadiums, cities, culture, and more for the
              African Cup of Nations 2025.
            </p>
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/plan-trip">
                <Sparkles className="mr-2 h-5 w-5" />
                Plan Your Trip with AI
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline">Stadium Highlights</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stadiums.slice(0, 4).map((stadium) => (
            <StadiumCard key={stadium.id} stadium={stadium} />
          ))}
        </div>
        <div className="mt-6 text-center">
            <Button asChild variant="outline">
                <Link href="/stadiums">View All Stadiums <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </section>
      
      <section>
        <h2 className="text-3xl font-bold font-headline">Host Cities</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cities.slice(0, 4).map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>
         <div className="mt-6 text-center">
            <Button asChild variant="outline">
                <Link href="/cities">View All Cities <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline">Things to Do</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activities.slice(0, 3).map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
         <div className="mt-6 text-center">
            <Button asChild variant="outline">
                <Link href="/things-to-do">More Activities <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
