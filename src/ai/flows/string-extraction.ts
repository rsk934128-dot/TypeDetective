// String extraction
'use server';
/**
 * @fileOverview A tool for extracting readable strings from a font table.
 *
 * - extractStrings - A function that extracts readable strings from a font table.
 * - StringExtractionInput - The input type for the extractStrings function.
 * - StringExtractionOutput - The return type for the extractStrings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StringExtractionInputSchema = z.object({
  fontTable: z
    .string()
    .describe('The font table data from which to extract strings.'),
});
export type StringExtractionInput = z.infer<typeof StringExtractionInputSchema>;

const StringExtractionOutputSchema = z.object({
  extractedStrings: z
    .string()
    .describe('The readable strings extracted from the font table.'),
});
export type StringExtractionOutput = z.infer<typeof StringExtractionOutputSchema>;

export async function extractStrings(input: StringExtractionInput): Promise<StringExtractionOutput> {
  return extractStringsFlow(input);
}

const extractStringsPrompt = ai.definePrompt({
  name: 'extractStringsPrompt',
  input: {schema: StringExtractionInputSchema},
  output: {schema: StringExtractionOutputSchema},
  prompt: `You are a tool that extracts readable strings from a font table.

  Font Table:
  {{fontTable}}

  Extract all human-readable strings from the font table and return them as a single string.
  Do not include any formatting or special characters in the output.`,
});

const extractStringsFlow = ai.defineFlow(
  {
    name: 'extractStringsFlow',
    inputSchema: StringExtractionInputSchema,
    outputSchema: StringExtractionOutputSchema,
  },
  async input => {
    const {output} = await extractStringsPrompt(input);
    return output!;
  }
);
