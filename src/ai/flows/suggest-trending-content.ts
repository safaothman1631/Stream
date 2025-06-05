'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting trending movies, anime, manga, or soundtracks.
 *
 * - suggestTrendingContent - A function that suggests trending content.
 * - SuggestTrendingContentInput - The input type for the suggestTrendingContent function.
 * - SuggestTrendingContentOutput - The return type for the suggestTrendingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTrendingContentInputSchema = z.object({
  contentType: z.enum(['movie', 'anime', 'manga', 'soundtrack']).describe('The type of content to suggest.'),
  numberOfSuggestions: z.number().int().min(1).max(10).default(3).describe('The number of trending content suggestions to return.'),
});
export type SuggestTrendingContentInput = z.infer<typeof SuggestTrendingContentInputSchema>;

const SuggestTrendingContentOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the trending content.'),
      description: z.string().describe('A brief description of the trending content.'),
      imageUrl: z.string().describe('A URL to an image representing the trending content.'),
    })
  ).describe('A list of trending content suggestions.'),
});
export type SuggestTrendingContentOutput = z.infer<typeof SuggestTrendingContentOutputSchema>;

export async function suggestTrendingContent(input: SuggestTrendingContentInput): Promise<SuggestTrendingContentOutput> {
  return suggestTrendingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTrendingContentPrompt',
  input: {schema: SuggestTrendingContentInputSchema},
  output: {schema: SuggestTrendingContentOutputSchema},
  prompt: `You are a content recommendation expert. Based on the content type requested, suggest trending content.

  Content Type: {{{contentType}}}
  Number of Suggestions: {{{numberOfSuggestions}}}

  Return the suggestions in the following JSON format:
  {
    "suggestions": [
      {
        "title": "Title of the content",
        "description": "Brief description of the content",
        "imageUrl": "URL to an image of the content"
      }
    ]
  }`,
});

const suggestTrendingContentFlow = ai.defineFlow(
  {
    name: 'suggestTrendingContentFlow',
    inputSchema: SuggestTrendingContentInputSchema,
    outputSchema: SuggestTrendingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
