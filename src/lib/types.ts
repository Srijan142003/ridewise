import type { z } from "zod";
import type { OptimalRouteOutput } from "@/ai/flows/optimal-route-suggestion";
import type { RideTypeEstimationOutput } from "@/ai/flows/ride-type-estimation";
import type { searchSchema } from "@/components/ride-finder";

export type MockRide = {
  provider: {
    name: string;
    icon: React.ComponentType<{ className?: string }>;
  };
  type: string;
  cost: number;
  duration: number;
};

export type SearchResults = {
  rides: MockRide[];
  optimalRoute: OptimalRouteOutput | null;
  rideTypeEstimate: RideTypeEstimationOutput | null;
  searchParams: z.infer<typeof searchSchema>;
  mapUrl: string | null;
};
