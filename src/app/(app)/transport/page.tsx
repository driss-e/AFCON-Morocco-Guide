import { TransportCard } from '@/components/transport-card';
import { transportOptions } from '@/lib/data';
import { RoutePlanner } from '@/components/route-planner';

export default function TransportPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        Getting Around Morocco
      </h1>
      <p className="text-muted-foreground mb-8 max-w-3xl">
        Navigating Morocco is part of the adventure. From modern high-speed trains to traditional petit taxis, here’s a guide to the best ways to travel within and between cities during your AFCON trip.
      </p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="md:col-span-2">
          <RoutePlanner />
        </div>
        {transportOptions.map((option) => (
          <TransportCard key={option.id} transportOption={option} />
        ))}
      </div>
    </div>
  );
}
