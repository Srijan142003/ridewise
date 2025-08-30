"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Skeleton } from "./ui/skeleton";

interface MapViewProps {
  startLocation: string;
  destination: string;
}

export function MapView({ startLocation, destination }: MapViewProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Route Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center w-full h-96 rounded-lg border bg-muted">
            <p className="text-muted-foreground">Map API key is missing.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodeURIComponent(
    destination
  )}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Route Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-96 rounded-lg overflow-hidden border">
          <iframe
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src={mapSrc}
          ></iframe>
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
