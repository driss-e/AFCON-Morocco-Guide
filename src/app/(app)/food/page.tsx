import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FoodPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold tracking-tight font-headline mb-8">
        A Taste of Morocco
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Get ready to explore the rich flavors of Moroccan cuisine. Our guide to the best dishes and restaurants near each stadium is being prepared.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
