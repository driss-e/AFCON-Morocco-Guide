import { CultureCard } from '@/components/culture-card';
import { cultureItems } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function CulturePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 font-headline text-4xl font-bold tracking-tight">
        Immerse Yourself in Moroccan Culture
      </h1>
      <p className="mb-8 max-w-2xl text-muted-foreground">
        From the art of hospitality to ancient traditions, Moroccan culture is
        rich and diverse. Explore these cultural highlights to deepen your

        understanding and enhance your trip.
      </p>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {cultureItems.map((item) => (
            <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <CultureCard cultureItem={item} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
