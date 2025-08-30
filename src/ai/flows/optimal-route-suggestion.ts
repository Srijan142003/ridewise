'use server';

/**
 * @fileOverview A flow to suggest an optimal travel route based on real-time traffic and cost.
 *
 * - suggestOptimalRoute - A function that suggests an optimal travel route.
 * - OptimalRouteInput - The input type for the suggestOptimalRoute function.
 * - OptimalRouteOutput - The return type for the suggestOptimalRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimalRouteInputSchema = z.object({
  startLocation: z.string().describe('The starting location of the trip.'),
  destinationLocation: z.string().describe('The destination location of the trip.'),
  providers: z.array(z.string()).describe('The ride-offering companies to compare (e.g., Uber, Ola, Rapido).'),
});
export type OptimalRouteInput = z.infer<typeof OptimalRouteInputSchema>;

const RouteOptionSchema = z.object({
  provider: z.string().describe('The ride-offering company.'),
  estimatedCost: z.number().describe('The estimated cost of the trip in USD.'),
  estimatedDurationMinutes: z.number().describe('The estimated duration of the trip in minutes.'),
  trafficConsiderations: z.string().describe('Consideration of traffic conditions.'),
});

const OptimalRouteOutputSchema = z.object({
  optimalRoute: RouteOptionSchema.describe('The optimal route suggestion.'),
  alternatives: z.array(RouteOptionSchema).describe('Alternative routes with their details.'),
  reasoning: z.string().describe('The reasoning behind the optimal route suggestion.'),
});
export type OptimalRouteOutput = z.infer<typeof OptimalRouteOutputSchema>;

export async function suggestOptimalRoute(input: OptimalRouteInput): Promise<OptimalRouteOutput> {
  return optimalRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimalRoutePrompt',
  input: {schema: OptimalRouteInputSchema},
  output: {schema: OptimalRouteOutputSchema},
  prompt: `You are a trip planning expert. Given the following information, suggest the optimal travel route.  Consider whether time saved due to traffic on one provider compensates for slightly increased costs.

Start Location: {{{startLocation}}}
Destination Location: {{{destinationLocation}}}
Available Providers: {{#each providers}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Respond with a detailed explanation of your reasoning.`,
});

const optimalRouteFlow = ai.defineFlow(
  {
    name: 'optimalRouteFlow',
    inputSchema: OptimalRouteInputSchema,
    outputSchema: OptimalRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
