"use server";

import {
  suggestOptimalRoute,
  type OptimalRouteInput,
} from "@/ai/flows/optimal-route-suggestion";
import {
  estimateRideTypeAndCost,
  type RideTypeEstimationInput,
} from "@/ai/flows/ride-type-estimation";
import { 
  generateMapImage, 
  type MapImageInput 
} from "@/ai/flows/map-image-generator";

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

export async function getMapImage(input: MapImageInput) {
  try {
    const result = await generateMapImage(input);
    return { data: result };
  } catch (error) {
    console.error("Error in getMapImage:", error);
    return { error: "Failed to get map image." };
  }
}
