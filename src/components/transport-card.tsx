import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { TransportOption } from '@/lib/types';

interface TransportCardProps {
    transportOption: TransportOption;
}

export function TransportCard({ transportOption }: TransportCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                    {transportOption.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{transportOption.name}</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>{transportOption.description}</CardDescription>
            </CardContent>
        </Card>
    );
}
