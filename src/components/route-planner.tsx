'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Map } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { cities } from '@/lib/data';

export function RoutePlanner() {
  const [fromCityId, setFromCityId] = useState('');
  const [toCityId, setToCityId] = useState('');
  const router = useRouter();

  const handlePlanRoute = () => {
    const fromCity = cities.find((c) => c.id === fromCityId);
    const toCity = cities.find((c) => c.id === toCityId);

    if (fromCity && toCity) {
      const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${fromCity.mapLocation.lat},${fromCity.mapLocation.lng}&destination=${toCity.mapLocation.lat},${toCity.mapLocation.lng}`;
      window.open(googleMapsUrl, '_blank');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="bg-accent text-accent-foreground p-3 rounded-lg">
            <Map />
          </div>
          <div>
            <CardTitle className="font-headline text-2xl">
              Plan Your Route
            </CardTitle>
            <CardDescription>
              Get directions between host cities.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <Select onValueChange={setFromCityId} value={fromCityId}>
            <SelectTrigger>
              <SelectValue placeholder="From" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  {city.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select onValueChange={setToCityId} value={toCityId}>
            <SelectTrigger>
              <SelectValue placeholder="To" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.id} value={city.id}>
                  {city.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          onClick={handlePlanRoute}
          disabled={!fromCityId || !toCityId || fromCityId === toCityId}
          className="w-full"
        >
          View Route on Map <ArrowRight className="ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
}
