"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { getOptimalRoute, getRideTypeEstimate, getMapImage } from "@/app/actions";
import { generateMockRides, PROVIDERS } from "@/lib/data";
import type { SearchResults } from "@/lib/types";
import { SearchPanel } from "@/components/search-panel";
import { ResultsPanel } from "@/components/results-panel";
import { getSuggestedDestinations } from "@/lib/geocoding";

export const searchSchema = z.object({
  startLocation: z.string().min(3, "Please enter a valid start location."),
  destination: z.string().min(3, "Please enter a valid destination."),
  groupSize: z.number().min(1).max(10),
  providers: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: "You have to select at least one provider.",
    }),
});

export function RideFinder() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      startLocation: "Midtown, New York",
      destination: "",
      groupSize: 1,
      providers: PROVIDERS.map((p) => p.id),
    },
  });

  const handleLocationUpdate = async (location: string) => {
    if (location.length > 2) {
      setSuggestions(await getSuggestedDestinations(location));
    } else {
      setSuggestions([]);
    }
  };
  
  async function onSubmit(values: z.infer<typeof searchSchema>) {
    setLoading(true);
    setResults(null);
    setSuggestions([]);

    const commonInput = {
      startLocation: values.startLocation,
      destinationLocation: values.destination,
    };

    const mapInput = {
        startLocation: values.startLocation,
        destination: values.destination,
    }

    try {
      const [optimalRouteRes, rideTypeRes, mapImageRes] = await Promise.all([
        getOptimalRoute({ ...commonInput, providers: values.providers }),
        getRideTypeEstimate({ ...commonInput, groupSize: values.groupSize }),
        getMapImage(mapInput),
      ]);

      if (optimalRouteRes.error || rideTypeRes.error || mapImageRes.error) {
        throw new Error(optimalRouteRes.error || rideTypeRes.error || mapImageRes.error);
      }
      
      const mockRides = generateMockRides(
        values.startLocation,
        values.destination,
        values.providers
      );

      setResults({
        rides: mockRides,
        optimalRoute: optimalRouteRes.data,
        rideTypeEstimate: rideTypeRes.data,
        searchParams: values,
        mapUrl: mapImageRes.data?.mapUrl || null,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-[400px_1fr] lg:gap-8 xl:gap-12">
          <SearchPanel loading={loading} onLocationUpdate={handleLocationUpdate} suggestions={suggestions} />
          <ResultsPanel loading={loading} results={results} />
        </div>
      </form>
    </Form>
  );
}
