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

// Mock geocoding function to get coordinates from a location name
export async function geocode(location: string): Promise<[number, number]> {
  await new Promise(resolve => setTimeout(resolve, 200));

  const locations: { [key: string]: [number, number] } = {
    "midtown, new york": [40.7549, -73.984],
    "jfk airport": [40.6413, -73.7781],
    "empire state building": [40.7484, -73.9857],
    "downtown, los angeles": [34.0522, -118.2437],
    "lax airport": [33.9416, -118.4085],
    "central park, new york": [40.785091, -73.968285],
    "times square, new york": [40.7580, -73.9855],
    "santa monica pier, california": [34.0103, -118.4962],
    "navy pier, chicago": [41.8927, -87.6094],
    "statue of liberty": [40.6892, -74.0445],
    "the met museum": [40.7794, -73.9632],
    "hollywood sign": [34.1341, -118.3215],
    "venice beach": [33.9850, -118.4695],
    "disneyland park": [33.8121, -117.9190],
    "golden gate bridge": [37.8199, -122.4783],
    "yosemite national park": [37.8651, -119.5383],
    "millennium park": [41.8826, -87.6226],
    "willis tower": [41.8789, -87.6359],
    "the art institute of chicago": [41.8796, -87.6237],
    "main airport": [40.7128, -74.0060], // Default to NYC area
    "city center": [40.7128, -74.0060],
    "convention center": [40.7128, -74.0060],
  };

  const lowerCaseLocation = location.toLowerCase();
  
  // Find a matching key
  const matchedKey = Object.keys(locations).find(key => lowerCaseLocation.includes(key));

  if (matchedKey) {
    return locations[matchedKey];
  }
  
  // Return a random location if no match is found
  const locationKeys = Object.keys(locations);
  const randomKey = locationKeys[Math.floor(Math.random() * locationKeys.length)];
  return locations[randomKey];
}
