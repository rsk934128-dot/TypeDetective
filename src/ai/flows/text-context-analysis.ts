'use server';

/**
 * @fileOverview Analyzes the text context of a font table to determine the document type.
 *
 * - analyzeTextContext - A function that analyzes the text context and determines the document type.
 * - TextContextAnalysisInput - The input type for the analyzeTextContext function.
 * - TextContextAnalysisOutput - The return type for the analyzeTextContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TextContextAnalysisInputSchema = z.object({
  fontTableData: z
    .string()
    .describe('The raw data of the font table to be analyzed.'),
});
export type TextContextAnalysisInput = z.infer<typeof TextContextAnalysisInputSchema>;

const TextContextAnalysisOutputSchema = z.object({
  documentType: z
    .string()
    .describe('The likely type of document the font table is from.'),
  confidence: z
    .number()
    .describe('A confidence score between 0 and 1 indicating the certainty of the document type identification.'),
});
export type TextContextAnalysisOutput = z.infer<typeof TextContextAnalysisOutputSchema>;

export async function analyzeTextContext(input: TextContextAnalysisInput): Promise<TextContextAnalysisOutput> {
  return analyzeTextContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'textContextAnalysisPrompt',
  input: {schema: TextContextAnalysisInputSchema},
  output: {schema: TextContextAnalysisOutputSchema},
  prompt: `You are an expert in document analysis. You will analyze the provided font table data and determine the type of document it most likely originates from. Provide a confidence score between 0 and 1 to indicate the certainty of your identification.

Font Table Data: {{{fontTableData}}}`,
});

const analyzeTextContextFlow = ai.defineFlow(
  {
    name: 'analyzeTextContextFlow',
    inputSchema: TextContextAnalysisInputSchema,
    outputSchema: TextContextAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
