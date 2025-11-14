import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        From the Sidelines
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Our blog with match schedules, fan tips, cultural insights, and travel hacks is being written. Stay tuned for updates!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
