"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

interface MapViewProps {
  startLocation: string;
  destination: string;
  mapUrl: string | null;
}

export function MapView({ startLocation, destination, mapUrl }: MapViewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Route Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-96 rounded-lg overflow-hidden border">
          {mapUrl ? (
            <Image
              src={mapUrl}
              alt="Map showing the route"
              fill
              style={{ objectFit: "cover" }}
              data-ai-hint="map route"
            />
          ) : (
            <Skeleton className="w-full h-full" />
          )}
          <div className="absolute top-4 left-4 bg-background/80 p-3 rounded-lg shadow-lg max-w-[50%]">
            <div className="flex items-start gap-2">
              <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">From</p>
                <p className="font-semibold leading-tight">{startLocation}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-4 right-4 bg-background/80 p-3 rounded-lg shadow-lg text-right max-w-[50%]">
            <div className="flex items-start gap-2 justify-end">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">To</p>
                <p className="font-semibold leading-tight">{destination}</p>
              </div>
               <MapPin className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
