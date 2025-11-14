import { ActivityCard } from '@/components/activity-card';
import { activities } from '@/lib/data';

export default function ThingsToDoPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        Unforgettable Experiences
      </h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        From the Sahara dunes to the bustling souks, Morocco offers a lifetime of adventures. Discover day trips, experiences, and activities to make your AFCON trip truly special.
      </p>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {activities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
}
