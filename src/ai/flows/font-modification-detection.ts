'use server';

/**
 * @fileOverview This file defines a Genkit flow for detecting font modifications in a font table.
 *
 * - fontModificationDetection - A function that takes a font table as input and determines if the font has been modified.
 * - FontModificationDetectionInput - The input type for the fontModificationDetection function.
 * - FontModificationDetectionOutput - The return type for the fontModificationDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FontModificationDetectionInputSchema = z.object({
  fontTable: z
    .string()
    .describe('The font table to scan, as a string.'),
});
export type FontModificationDetectionInput = z.infer<typeof FontModificationDetectionInputSchema>;

const FontModificationDetectionOutputSchema = z.object({
  isModified: z.boolean().describe('Whether or not the font has been modified from the original.'),
  reason: z.string().describe('The reason for the determination.'),
});
export type FontModificationDetectionOutput = z.infer<typeof FontModificationDetectionOutputSchema>;

export async function fontModificationDetection(input: FontModificationDetectionInput): Promise<FontModificationDetectionOutput> {
  return fontModificationDetectionFlow(input);
}

const fontModificationDetectionPrompt = ai.definePrompt({
  name: 'fontModificationDetectionPrompt',
  input: {schema: FontModificationDetectionInputSchema},
  output: {schema: FontModificationDetectionOutputSchema},
  prompt: `You are an expert in font forensics.

You are given a font table as a string.

You will analyze the font table and determine whether or not the font has been modified from the original.

If the font has been modified, you will provide a reason for the determination.

Font Table: {{{fontTable}}}`,
});

const fontModificationDetectionFlow = ai.defineFlow(
  {
    name: 'fontModificationDetectionFlow',
    inputSchema: FontModificationDetectionInputSchema,
    outputSchema: FontModificationDetectionOutputSchema,
  },
  async input => {
    const {output} = await fontModificationDetectionPrompt(input);
    return output!;
  }
);
