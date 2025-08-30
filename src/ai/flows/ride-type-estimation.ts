'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting preferred ride types and estimating costs based on group size.
 *
 * - estimateRideTypeAndCost - A function that estimates the ride type and cost.
 * - RideTypeEstimationInput - The input type for the estimateRideTypeAndCost function.
 * - RideTypeEstimationOutput - The return type for the estimateRideTypeAndCost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RideTypeEstimationInputSchema = z.object({
  startLocation: z.string().describe('The starting location for the ride.'),
  destinationLocation: z.string().describe('The destination location for the ride.'),
  groupSize: z.number().int().min(1).describe('The number of people in the group.'),
});
export type RideTypeEstimationInput = z.infer<typeof RideTypeEstimationInputSchema>;

const RideTypeEstimationOutputSchema = z.object({
  suggestedRideTypes: z.array(
    z.object({
      rideType: z.string().describe('The type of ride (e.g., auto, bike, sedan, van).'),
      estimatedCost: z.number().describe('The estimated cost for the ride type.'),
      suitabilityScore: z.number().describe('A score indicating how suitable the ride type is for the group size (0-1).'),
    })
  ).describe('An array of suggested ride types with estimated costs and suitability scores.'),
});
export type RideTypeEstimationOutput = z.infer<typeof RideTypeEstimationOutputSchema>;

export async function estimateRideTypeAndCost(input: RideTypeEstimationInput): Promise<RideTypeEstimationOutput> {
  return rideTypeEstimationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rideTypeEstimationPrompt',
  input: {schema: RideTypeEstimationInputSchema},
  output: {schema: RideTypeEstimationOutputSchema},
  prompt: `You are a ride suggestion expert. Given the following information, suggest the best ride types and estimate their costs.

Start Location: {{{startLocation}}}
Destination Location: {{{destinationLocation}}}
Group Size: {{{groupSize}}}

Consider recent travel data to determine the most suitable ride types and their estimated costs.
Provide a suitability score (0-1) indicating how well each ride type fits the group size.
`, safetySettings: [
    {
      category: 'HARM_CATEGORY_HATE_SPEECH',
      threshold: 'BLOCK_ONLY_HIGH',
    },
    {
      category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
      threshold: 'BLOCK_NONE',
    },
    {
      category: 'HARM_CATEGORY_HARASSMENT',
      threshold: 'BLOCK_MEDIUM_AND_ABOVE',
    },
    {
      category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
      threshold: 'BLOCK_LOW_AND_ABOVE',
    },
  ],
});

const rideTypeEstimationFlow = ai.defineFlow(
  {
    name: 'rideTypeEstimationFlow',
    inputSchema: RideTypeEstimationInputSchema,
    outputSchema: RideTypeEstimationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
