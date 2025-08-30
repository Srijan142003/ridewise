'use server';

/**
 * @fileOverview A flow to generate a map image for a given route.
 * 
 * - generateMapImage - A function that creates a map image.
 * - MapImageInput - The input type for the generateMapImage function.
 * - MapImageOutput - The return type for the generateMapImage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import fetch from 'node-fetch';

const MapImageInputSchema = z.object({
  startLocation: z.string().describe('The starting location for the route.'),
  destination: z.string().describe('The destination location for the route.'),
});
export type MapImageInput = z.infer<typeof MapImageInputSchema>;

const MapImageOutputSchema = z.object({
  mapUrl: z.string().describe('The data URI of the generated map image.'),
});
export type MapImageOutput = z.infer<typeof MapImageOutputSchema>;

export async function generateMapImage(input: MapImageInput): Promise<MapImageOutput> {
  return mapImageGeneratorFlow(input);
}

const mapImageGeneratorFlow = ai.defineFlow(
  {
    name: 'mapImageGeneratorFlow',
    inputSchema: MapImageInputSchema,
    outputSchema: MapImageOutputSchema,
  },
  async (input) => {
    const prompt = `A map showing the route from ${input.startLocation} to ${input.destination}. The map should be clear, highlighting the start and end points.`;
    
    const { media } = await ai.generate({
      model: googleAI.model('imagen-4.0-fast-generate-001'),
      prompt: prompt,
      config: {
        aspectRatio: '4:3'
      }
    });

    const imageUrl = media.url;
    if (!imageUrl) {
        throw new Error('Image generation failed to return a URL.');
    }
    
    return { mapUrl: imageUrl };
  }
);
