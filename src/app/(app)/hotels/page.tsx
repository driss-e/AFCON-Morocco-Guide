import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HotelsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        Find Your Stay
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Our hotel listings with advanced filtering options are currently under construction. Please check back soon!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
