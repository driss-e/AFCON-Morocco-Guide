'use server';

/**
 * @fileOverview A Genkit flow for suggesting a tourist itinerary for visiting Morocco during the AFCON tournament.
 *
 * - suggestTouristItinerary - A function that generates a personalized itinerary based on user preferences.
 * - SuggestTouristItineraryInput - The input type for the suggestTouristItinerary function.
 * - SuggestTouristItineraryOutput - The return type for the suggestTouristItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTouristItineraryInputSchema = z.object({
  interests: z
    .string()
    .describe(
      'A comma-separated list of the user interests, e.g., history, food, nightlife.'
    ),
  duration: z
    .number()
    .describe('The number of days the user will be visiting Morocco.'),
  city: z.string().describe('The city the user will be visiting.'),
  budget: z.string().describe('The users budget (low, medium, or high).'),
});
export type SuggestTouristItineraryInput = z.infer<
  typeof SuggestTouristItineraryInputSchema
>;

const SuggestTouristItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A detailed itinerary for the user.'),
});
export type SuggestTouristItineraryOutput = z.infer<
  typeof SuggestTouristItineraryOutputSchema
>;

export async function suggestTouristItinerary(
  input: SuggestTouristItineraryInput
): Promise<SuggestTouristItineraryOutput> {
  return suggestTouristItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTouristItineraryPrompt',
  input: {schema: SuggestTouristItineraryInputSchema},
  output: {schema: SuggestTouristItineraryOutputSchema},
  prompt: `You are an expert travel guide for Morocco, specializing in creating personalized itineraries for tourists visiting during the African Cup of Nations (AFCON).

  Based on the user's interests, duration of stay, city, and budget, create a detailed itinerary that includes:

  - Must-see attractions
  - Recommended restaurants and dishes
  - Cultural experiences
  - Transportation tips
  - Safety information
  - Activities related to AFCON, if applicable

  Interests: {{{interests}}}
  Duration: {{{duration}}} days
  City: {{{city}}}
  Budget: {{{budget}}}
  `,
});

const suggestTouristItineraryFlow = ai.defineFlow(
  {
    name: 'suggestTouristItineraryFlow',
    inputSchema: SuggestTouristItineraryInputSchema,
    outputSchema: SuggestTouristItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
