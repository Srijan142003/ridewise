import type { OptimalRouteOutput } from "@/ai/flows/optimal-route-suggestion";
import type { RideTypeEstimationOutput } from "@/ai/flows/ride-type-estimation";

export type MockRide = {
  provider: {
    id: string;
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
};
