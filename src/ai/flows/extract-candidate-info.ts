'use server';

/**
 * @fileOverview A flow to extract candidate information (Name, Email, Phone Number) from a PDF resume.
 *
 * - extractCandidateInfo - A function that handles the candidate information extraction process.
 * - ExtractCandidateInfoInput - The input type for the extractCandidateInfo function.
 * - ExtractCandidateInfoOutput - The return type for the extractCandidateInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractCandidateInfoInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      'A PDF resume as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
});
export type ExtractCandidateInfoInput = z.infer<typeof ExtractCandidateInfoInputSchema>;

const ExtractCandidateInfoOutputSchema = z.object({
  name: z.string().describe('The name of the candidate.'),
  email: z.string().email().describe('The email address of the candidate.'),
  phoneNumber: z.string().describe('The phone number of the candidate.'),
});
export type ExtractCandidateInfoOutput = z.infer<typeof ExtractCandidateInfoOutputSchema>;

export async function extractCandidateInfo(input: ExtractCandidateInfoInput): Promise<ExtractCandidateInfoOutput> {
  return extractCandidateInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractCandidateInfoPrompt',
  input: {schema: ExtractCandidateInfoInputSchema},
  output: {schema: ExtractCandidateInfoOutputSchema},
  prompt: `You are an expert HR assistant. Your task is to extract candidate information from a resume.

  Specifically, extract the following information:
  - Name
  - Email Address
  - Phone Number

  Here is the resume:
  {{media url=resumeDataUri}}

  Return the information in JSON format.
  `,
});

const extractCandidateInfoFlow = ai.defineFlow(
  {
    name: 'extractCandidateInfoFlow',
    inputSchema: ExtractCandidateInfoInputSchema,
    outputSchema: ExtractCandidateInfoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

