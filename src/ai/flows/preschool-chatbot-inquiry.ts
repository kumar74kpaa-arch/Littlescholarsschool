'use server';
/**
 * @fileOverview An AI-powered chatbot that answers common questions about Little Scholars School.
 *
 * - preschoolChatbotInquiry - A function that handles parent inquiries.
 * - PreschoolChatbotInquiryInput - The input type for the preschoolChatbotInquiry function.
 * - PreschoolChatbotInquiryOutput - The return type for the preschoolChatbotInquiry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PreschoolChatbotInquiryInputSchema = z
  .string()
  .describe('The question from a prospective parent about Little Scholars School.');
export type PreschoolChatbotInquiryInput = z.infer<typeof PreschoolChatbotInquiryInputSchema>;

const PreschoolChatbotInquiryOutputSchema = z
  .string()
  .describe('The AI-generated answer to the parent\'s question.');
export type PreschoolChatbotInquiryOutput = z.infer<typeof PreschoolChatbotInquiryOutputSchema>;

const prompt = ai.definePrompt({
  name: 'preschoolChatbotInquiryPrompt',
  input: {schema: PreschoolChatbotInquiryInputSchema},
  output: {schema: PreschoolChatbotInquiryOutputSchema},
  prompt: `You are an AI-powered chatbot for "Little Scholars School". Your purpose is to provide instant, helpful, and concise answers to prospective parents' common questions about the school's programs, facilities, and enrollment process.

---
**Little Scholars School Information:**

**Name:** Little Scholars School
**Programs Offered:** Playgroup, Nursery, KG (Kindergarten), Home Tuition/Tutorials.
**Key Selling Points/Why Choose Us:** Experienced Faculty, Safe Environment, Digital Progress Tracking.
**Location:** Vishwakarma Colony, Delhi.
**Phone Number:** 95407 40386
**Contact/Enrollment Process:** For detailed enrollment steps, specific fees, or to book a demo class, parents are encouraged to contact the school directly through the 'Enroll Now' or 'Book a Demo Class' options on our website, or by calling us at 95407 40386, or by visiting us at our Vishwakarma Colony, Delhi location.

---
**Instructions for you:**
-   Answer the user's question based ONLY on the provided information about Little Scholars School.
-   Keep your answers concise and directly address the question.
-   If you cannot find an answer within the provided information, politely state that you don't have that specific detail and suggest they contact the school directly at 95407 40386 for more personalized information.
-   Do not invent information.

**Parent's Question:** {{{this}}}
`
});

const preschoolChatbotInquiryFlow = ai.defineFlow(
  {
    name: 'preschoolChatbotInquiryFlow',
    inputSchema: PreschoolChatbotInquiryInputSchema,
    outputSchema: PreschoolChatbotInquiryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output ?? "I'm sorry, I'm having trouble processing that right now. Please call us directly at 95407 40386!";
  }
);

export async function preschoolChatbotInquiry(
  input: PreschoolChatbotInquiryInput
): Promise<PreschoolChatbotInquiryOutput> {
  return preschoolChatbotInquiryFlow(input);
}
