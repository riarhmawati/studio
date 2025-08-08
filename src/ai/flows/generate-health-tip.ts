'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized foot health tips tailored to a workout category.
 *
 * It includes:
 * - generateHealthTip - An asynchronous function that takes a workout category as input and returns a personalized foot health tip.
 * - GenerateHealthTipInput - The input type for the generateHealthTip function.
 * - GenerateHealthTipOutput - The output type for the generateHealthTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHealthTipInputSchema = z.object({
  workoutCategory: z
    .string()
    .describe(
      'The workout category for which to generate a personalized health tip.'
    ),
  progressStatus: z
    .string()
    .optional()
    .describe(
      'The progress status of the user in the specified workout category (e.g., slow, moderate, fast).'
    ),
});
export type GenerateHealthTipInput = z.infer<typeof GenerateHealthTipInputSchema>;

const GenerateHealthTipOutputSchema = z.object({
  healthTip: z.string().describe('A personalized foot health tip.'),
});
export type GenerateHealthTipOutput = z.infer<typeof GenerateHealthTipOutputSchema>;

export async function generateHealthTip(input: GenerateHealthTipInput): Promise<GenerateHealthTipOutput> {
  return generateHealthTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHealthTipPrompt',
  input: {schema: GenerateHealthTipInputSchema},
  output: {schema: GenerateHealthTipOutputSchema},
  prompt: `You are a foot health expert providing personalized advice.

  Generate a foot health tip tailored to the following workout category:
  {{workoutCategory}}

  {% if progressStatus === 'slow' %}
  Since the user is showing slow progress in this category, focus the tip on addressing potential challenges or areas for improvement.
  {% endif %}
  `,
});

const generateHealthTipFlow = ai.defineFlow(
  {
    name: 'generateHealthTipFlow',
    inputSchema: GenerateHealthTipInputSchema,
    outputSchema: GenerateHealthTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
