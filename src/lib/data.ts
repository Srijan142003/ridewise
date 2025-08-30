import { Car, Bike } from "lucide-react";
import type { MockRide } from "./types";

const providerDetails = {
  uber: { name: "Uber", icon: Car },
  ola: { name: "Ola", icon: Car },
  rapido: { name: "Rapido", icon: Bike },
};

export const PROVIDERS = [
  { id: "uber", name: "Uber" },
  { id: "ola", name: "Ola" },
  { id: "rapido", name: "Rapido" },
];

const RIDE_TYPES_PER_PROVIDER: Record<string, string[]> = {
  uber: ["Sedan", "Van", "Bike"],
  ola: ["Sedan", "Auto", "Bike"],
  rapido: ["Bike", "Auto"],
};

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomFloat(min: number, max: number, decimals: number): number {
  const str = (Math.random() * (max - min) + min).toFixed(decimals);
  return parseFloat(str);
}

export function generateMockRides(
  start: string,
  dest: string,
  providers: string[]
): MockRide[] {
  const rides: MockRide[] = [];
  const baseCost = (start.length + dest.length) % 50; // pseudo-random base cost

  providers.forEach((providerId) => {
    const availableTypes = RIDE_TYPES_PER_PROVIDER[providerId] || ["Sedan"];
    const numRides = Math.floor(Math.random() * 2) + 1; // 1 to 2 ride types per provider

    for (let i = 0; i < numRides; i++) {
      const rideType = getRandomElement(availableTypes);
      let costMultiplier = 1;
      if (rideType === "Van") costMultiplier = 1.8;
      if (rideType === "Sedan") costMultiplier = 1.2;
      if (rideType === "Bike") costMultiplier = 0.6;
      if (rideType === "Auto") costMultiplier = 0.8;

      const cost =
        getRandomFloat(18, 35, 2) + baseCost * costMultiplier;
      const duration =
        Math.floor(getRandomFloat(15, 60, 0)) + Math.floor(baseCost / 2);

      rides.push({
        provider: providerDetails[providerId as keyof typeof providerDetails],
        type: rideType,
        cost,
        duration,
      });
    }
  });

  return rides.sort((a, b) => a.cost - b.cost);
}
