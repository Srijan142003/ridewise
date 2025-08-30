// This is a mock geocoding service.
// In a real application, you would use a service like Google Maps Geocoding API.

export async function reverseGeocode(coords: {
  latitude: number;
  longitude: number;
}): Promise<string> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Return a mock address. In a real app, you'd use the coords to get a real address.
  const mockLocations = [
    "Central Park, New York",
    "Times Square, New York",
    "Downtown, Los Angeles",
    "Santa Monica Pier, California",
    "Navy Pier, Chicago",
  ];
  return mockLocations[Math.floor(Math.random() * mockLocations.length)];
}

export async function getSuggestedDestinations(
  startLocation: string
): Promise<string[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Mock suggestions based on start location
  if (startLocation.includes("New York")) {
    return [
      "JFK Airport",
      "Empire State Building",
      "Statue of Liberty",
      "The MET Museum",
    ];
  }
  if (startLocation.includes("Los Angeles")) {
    return ["LAX Airport", "Hollywood Sign", "Venice Beach"];
  }
  if (startLocation.includes("California")) {
    return ["Disneyland Park", "Golden Gate Bridge", "Yosemite National Park"];
  }
  if (startLocation.includes("Chicago")) {
    return ["Millennium Park", "Willis Tower", "The Art Institute of Chicago"];
  }
  return ["Main Airport", "City Center", "Convention Center"];
}
