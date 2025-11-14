import { Sparkles } from 'lucide-react';
import { ItineraryForm } from './itinerary-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'Plan Your Trip with AI',
  description: 'Generate a personalized travel itinerary for your AFCON trip to Morocco using our AI-powered assistant.',
};

export default function PlanTripPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-3xl text-center">
        <Sparkles className="mx-auto h-12 w-12 text-accent" />
        <h1 className="mt-4 text-4xl font-bold tracking-tight font-headline sm:text-5xl">
          AI-Powered Itinerary Planner
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Let our AI assistant craft the perfect Moroccan adventure for you during AFCON. Just tell us your preferences, and we'll handle the rest!
        </p>
      </div>
      <Card className="mx-auto mt-10 max-w-3xl">
        <CardHeader>
            <CardTitle>Create Your Itinerary</CardTitle>
            <CardDescription>Fill out the form below to get started.</CardDescription>
        </CardHeader>
        <CardContent>
            <ItineraryForm />
        </CardContent>
      </Card>
    </div>
  );
}
