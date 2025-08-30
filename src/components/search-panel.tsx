"use client";

import { useFormContext } from "react-hook-form";
import { MapPin, Users, Filter, Sparkles, LocateFixed, Loader2, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { searchSchema } from "./ride-finder";
import { PROVIDERS } from "@/lib/data";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { reverseGeocode } from "@/lib/geocoding";
import { Badge } from "./ui/badge";

interface SearchPanelProps {
  loading: boolean;
  onLocationUpdate: (location: string) => void;
  suggestions: string[];
}

export function SearchPanel({ loading, onLocationUpdate, suggestions }: SearchPanelProps) {
  const form = useFormContext<z.infer<typeof searchSchema>>();
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();

  const handleUseMyLocation = () => {
    setIsLocating(true);
    if (!navigator.geolocation) {
      toast({
        variant: "destructive",
        title: "Geolocation not supported",
        description: "Your browser does not support geolocation.",
      });
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const address = await reverseGeocode({ latitude, longitude });
          form.setValue("startLocation", address, { shouldValidate: true });
          onLocationUpdate(address);
          toast({
            title: "Location Found!",
            description: "Your starting point has been set.",
          });
        } catch (error) {
           toast({
            variant: "destructive",
            title: "Could not get address",
            description: "Failed to fetch address for your location.",
          });
        } finally {
            setIsLocating(false);
        }
      },
      (error) => {
        let description = "An unknown error occurred.";
        if (error.code === error.PERMISSION_DENIED) {
            description = "Please allow location access to use this feature.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
            description = "Your location could not be determined.";
        }
        toast({
          variant: "destructive",
          title: "Could not get location",
          description,
        });
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  const handleSuggestionClick = (suggestion: string) => {
    form.setValue("destination", suggestion, { shouldValidate: true });
  }

  return (
    <Card className="lg:sticky lg:top-24">
      <CardHeader>
        <CardTitle>Find Your Perfect Ride</CardTitle>
        <CardDescription>
          Enter your trip details to compare prices and find the best route.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="startLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Starting Point</FormLabel>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <FormControl>
                    <Input className="pl-9 pr-28" placeholder="e.g., Downtown" {...field} />
                  </FormControl>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 px-2 text-muted-foreground hover:bg-transparent hover:text-foreground"
                    onClick={handleUseMyLocation}
                    disabled={isLocating}
                  >
                    {isLocating ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <LocateFixed className="h-4 w-4" />
                    )}
                    <span className="ml-2">My Location</span>
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="destination"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Destination</FormLabel>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <FormControl>
                    <Input className="pl-9" placeholder="e.g., Main Airport" {...field} />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        {suggestions.length > 0 && (
          <div className="space-y-3">
             <FormLabel className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-muted-foreground" />
                Suggestions for you
              </FormLabel>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                    <Badge key={s} variant="outline" className="cursor-pointer hover:bg-accent" onClick={() => handleSuggestionClick(s)}>{s}</Badge>
                ))}
              </div>
          </div>
        )}

        <FormField
          control={form.control}
          name="groupSize"
          render={({ field: { value, onChange } }) => (
            <FormItem>
              <FormLabel className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  Group Size
                </span>
                <span className="font-mono text-primary">{value}</span>
              </FormLabel>
              <FormControl>
                <Slider
                  min={1}
                  max={10}
                  step={1}
                  defaultValue={[value]}
                  onValueChange={(vals) => onChange(vals[0])}
                  disabled={loading}
                />
              </FormControl>
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="providers"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  Providers
                </FormLabel>
                <FormDescription>
                  Select the services you want to compare.
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {PROVIDERS.map((item) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="providers"
                  render={({ field }) => {
                    return (
                      <FormItem
                        key={item.id}
                        className="flex flex-row items-start space-x-3 space-y-0"
                      >
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...(field.value || []), item.id])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item.id
                                    )
                                  );
                            }}
                            disabled={loading}
                          />
                        </FormControl>
                        <FormLabel className="font-normal">
                          {item.name}
                        </FormLabel>
                      </FormItem>
                    );
                  }}
                />
              ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? "Searching..." : "Find Rides"}
          <Sparkles className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
