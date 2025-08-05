// @fileOverview A Genkit Flow for analyzing raw PDF streams.
//
// - analyzeRawPdfStream - A function that handles the analysis of raw PDF streams.
// - AnalyzeRawPdfStreamInput - The input type for the analyzeRawPdfStream function.
// - AnalyzeRawPdfStreamOutput - The return type for the analyzeRawPdfStream function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeRawPdfStreamInputSchema = z.object({
  rawPdfStream: z.string().describe('The raw PDF stream to analyze.'),
});

export type AnalyzeRawPdfStreamInput = z.infer<typeof AnalyzeRawPdfStreamInputSchema>;

const AnalyzeRawPdfStreamOutputSchema = z.object({
  extractedText: z.string().describe('The extracted readable text from the PDF stream.'),
  suspiciousIndicators: z.array(z.string()).describe('A list of suspicious indicators found in the PDF stream.'),
  analysisSummary: z.string().describe('A summary of the analysis performed on the PDF stream.'),
});

export type AnalyzeRawPdfStreamOutput = z.infer<typeof AnalyzeRawPdfStreamOutputSchema>;

export async function analyzeRawPdfStream(input: AnalyzeRawPdfStreamInput): Promise<AnalyzeRawPdfStreamOutput> {
  return analyzeRawPdfStreamFlow(input);
}

const analyzeRawPdfStreamPrompt = ai.definePrompt({
  name: 'analyzeRawPdfStreamPrompt',
  input: {schema: AnalyzeRawPdfStreamInputSchema},
  output: {schema: AnalyzeRawPdfStreamOutputSchema},
  prompt: `You are an expert in analyzing raw PDF streams to extract readable text and identify suspicious indicators of tampering.

  Analyze the following raw PDF stream:
  {{rawPdfStream}}

  Your goal is to:
  1. Extract any human-readable text from the stream.
  2. Identify any suspicious indicators that might suggest the PDF has been tampered with, such as unusual font encodings, embedded scripts, or inconsistencies in the stream structure.
  3. Provide a summary of your analysis.

  Return the extracted text, a list of suspicious indicators, and the analysis summary in the following JSON format:
  {
    "extractedText": "...",
    "suspiciousIndicators": ["...", "..."],
    "analysisSummary": "..."
  }
`,
});

const analyzeRawPdfStreamFlow = ai.defineFlow(
  {
    name: 'analyzeRawPdfStreamFlow',
    inputSchema: AnalyzeRawPdfStreamInputSchema,
    outputSchema: AnalyzeRawPdfStreamOutputSchema,
  },
  async input => {
    const {output} = await analyzeRawPdfStreamPrompt(input);
    return output!;
  }
);
