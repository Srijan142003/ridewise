"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { SearchResults } from "@/lib/types";
import {
  Car,
  Bike,
  Waypoints,
  Users,
  DollarSign,
  Clock,
  Sparkles,
  Lightbulb,
  Map,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { MapView } from "./map-view";
import dynamic from 'next/dynamic';

const DynamicMapView = dynamic(() => import('./map-view').then(mod => mod.MapView), {
  ssr: false,
  loading: () => <Skeleton className="h-96 w-full" />,
});


interface ResultsPanelProps {
  loading: boolean;
  results: SearchResults | null;
}

const rideTypeIcons = {
  default: Car,
  auto: Car,
  bike: Bike,
  sedan: Car,
  van: Users,
};

export function ResultsPanel({ loading, results }: ResultsPanelProps) {
  if (loading) {
    return <LoadingSkeletons />;
  }

  if (!results) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg border border-dashed">
        <div className="text-center p-8">
          <div className="mx-auto w-fit bg-secondary p-4 rounded-full mb-4">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Let's Find Your Ride
          </h2>
          <p className="mt-2 text-muted-foreground">
            Your ride comparisons and AI-powered suggestions will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Tabs defaultValue="all-rides" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="all-rides">
          <Car className="mr-2 h-4 w-4" /> All Rides
        </TabsTrigger>
        <TabsTrigger value="optimal-route">
          <Waypoints className="mr-2 h-4 w-4" /> Optimal Route
        </TabsTrigger>
        <TabsTrigger value="ride-types">
          <Users className="mr-2 h-4 w-4" /> Ride Types
        </TabsTrigger>
        <TabsTrigger value="map-view">
            <Map className="mr-2 h-4 w-4" /> Map
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all-rides" className="mt-4">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.rides.map((ride, index) => (
            <Card
              key={index}
              className="flex flex-col transition-all hover:shadow-md hover:-translate-y-1"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <ride.provider.icon className="h-6 w-6 text-muted-foreground" />
                  {ride.provider.name}
                </CardTitle>
                <Badge variant="secondary">{ride.type}</Badge>
              </CardHeader>
              <CardContent className="flex-grow flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tighter">
                    ${ride.cost.toFixed(2)}
                  </span>
                </div>
                <div className="flex flex-col items-end text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{ride.duration} min</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="optimal-route" className="mt-4">
        {results.optimalRoute ? (
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-primary/20 via-transparent to-transparent border-2 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Lightbulb className="h-6 w-6 text-primary" />
                  AI Optimal Route Suggestion
                </CardTitle>
                <CardDescription>
                  {results.optimalRoute.reasoning}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="font-semibold">{results.optimalRoute.optimalRoute.provider}</div>
                <div className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-muted-foreground"/> Est. Cost: ${results.optimalRoute.optimalRoute.estimatedCost.toFixed(2)}</div>
                <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-muted-foreground"/> Est. Duration: {results.optimalRoute.optimalRoute.estimatedDurationMinutes} min</div>
                <p className="text-sm text-muted-foreground sm:col-span-2">{results.optimalRoute.optimalRoute.trafficConsiderations}</p>
              </CardContent>
            </Card>
            {results.optimalRoute.alternatives.length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Alternative Routes</h3>
                    {results.optimalRoute.alternatives.map((alt, i) => (
                        <Card key={i}>
                            <CardContent className="p-4 grid sm:grid-cols-2 md:grid-cols-4 gap-4 items-center">
                                <div className="font-semibold">{alt.provider}</div>
                                <div className="flex items-center gap-2 text-sm"><DollarSign className="h-4 w-4 text-muted-foreground"/> ${alt.estimatedCost.toFixed(2)}</div>
                                <div className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-muted-foreground"/> {alt.estimatedDurationMinutes} min</div>
                                <p className="text-xs text-muted-foreground sm:col-span-2 md:col-span-1">{alt.trafficConsiderations}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
          </div>
        ) : <p>No optimal route suggestion available.</p>}
      </TabsContent>

      <TabsContent value="ride-types" className="mt-4">
        {results.rideTypeEstimate ? (
            <Card>
                <CardHeader>
                    <CardTitle>Suggested Ride Types for Your Group</CardTitle>
                    <CardDescription>Based on your group size, here are the most suitable options.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {results.rideTypeEstimate.suggestedRideTypes.map((rt, i) => {
                        const Icon = rideTypeIcons[rt.rideType.toLowerCase() as keyof typeof rideTypeIcons] || rideTypeIcons.default;
                        return (
                        <div key={i} className="space-y-2">
                            <div className="flex justify-between items-center gap-4">
                               <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 text-muted-foreground" />
                                <span className="font-medium">{rt.rideType}</span>
                               </div>
                               <span className="font-semibold text-primary">${rt.estimatedCost.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-muted-foreground w-[100px]">Suitability</span>
                                <Progress value={rt.suitabilityScore * 100} className="w-full" />
                            </div>
                        </div>
                    )})}
                </CardContent>
            </Card>
        ) : <p>No ride type estimations available.</p>}
      </TabsContent>

      <TabsContent value="map-view" className="mt-4">
        {results.searchParams.startCoords && results.searchParams.destinationCoords ? (
            <DynamicMapView
                startCoords={results.searchParams.startCoords}
                destinationCoords={results.searchParams.destinationCoords}
            />
        ) : <p>Could not load map. Location coordinates are missing.</p>}
      </TabsContent>
    </Tabs>
  );
}

function LoadingSkeletons() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-2 w-full max-w-xl mx-auto">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-16" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-1/2" />
            </CardContent>
            <CardFooter>
              <Skeleton className="h-10 w-full" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
