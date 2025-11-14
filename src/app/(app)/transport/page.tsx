import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TransportPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        Getting Around Morocco
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            A comprehensive guide to all transportation options, including trams, buses, taxis, ride-sharing, trains, and stadium shuttles, is on its way.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
