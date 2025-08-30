"use server";

import {
  suggestOptimalRoute,
  type OptimalRouteInput,
} from "@/ai/flows/optimal-route-suggestion";
import {
  estimateRideTypeAndCost,
  type RideTypeEstimationInput,
} from "@/ai/flows/ride-type-estimation";

export async function getOptimalRoute(input: OptimalRouteInput) {
  try {
    const result = await suggestOptimalRoute(input);
    return { data: result };
  } catch (error) {
    console.error("Error in getOptimalRoute:", error);
    return { error: "Failed to get optimal route suggestion." };
  }
}

export async function getRideTypeEstimate(input: RideTypeEstimationInput) {
  try {
    const result = await estimateRideTypeAndCost(input);
    return { data: result };
  } catch (error) {
    console.error("Error in getRideTypeEstimate:", error);
    return { error: "Failed to get ride type estimation." };
  }
}
