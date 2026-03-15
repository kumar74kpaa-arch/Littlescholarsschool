'use server';
/**
 * @fileOverview A Genkit flow for suggesting personalized, age-appropriate learning activities.
 *
 * - suggestActivity - A function that handles the activity suggestion process.
 * - ParentActivitySuggesterInput - The input type for the suggestActivity function.
 * - ParentActivitySuggesterOutput - The return type for the suggestActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParentActivitySuggesterInputSchema = z.object({
  childAge: z
    .number()
    .int()
    .min(0)
    .max(10)
    .describe("The child's age in years."),
  programsOffered: z
    .array(z.string())
    .describe(
      'A list of programs offered by the preschool, e.g., Playgroup, Nursery, KG, Home Tuition.'
    ),
});
export type ParentActivitySuggesterInput = z.infer<
  typeof ParentActivitySuggesterInputSchema
>;

const ParentActivitySuggesterOutputSchema = z.object({
  activityIdeas: z
    .array(z.string())
    .describe("A list of personalized, age-appropriate learning activity ideas."),
  reasoning: z
    .string()
    .describe(
      'A brief explanation of why these activities were suggested based on the child\'s age and programs offered.'
    ),
});
export type ParentActivitySuggesterOutput = z.infer<
  typeof ParentActivitySuggesterOutputSchema
>;

export async function suggestActivity(
  input: ParentActivitySuggesterInput
): Promise<ParentActivitySuggesterOutput> {
  return parentActivitySuggesterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parentActivitySuggesterPrompt',
  input: {schema: ParentActivitySuggesterInputSchema},
  output: {schema: ParentActivitySuggesterOutputSchema},
  prompt: `You are an expert in early childhood education. Your task is to provide personalized, age-appropriate learning activity ideas for a child.

Based on the following information, suggest 3-5 engaging and educational activities that a parent can do at home with their child.
Consider the types of programs typically offered at a preschool like 'Little Scholars Preschool & Tutorials' and align the activities with those learning areas.

Child's Age: {{{childAge}}} years old
Programs Offered: {{{programsOffered}}}

Make sure the activities are practical and easy to implement at home.
`,
});

const parentActivitySuggesterFlow = ai.defineFlow(
  {
    name: 'parentActivitySuggesterFlow',
    inputSchema: ParentActivitySuggesterInputSchema,
    outputSchema: ParentActivitySuggesterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
