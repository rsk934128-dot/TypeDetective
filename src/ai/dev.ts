import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-raw-pdf-stream.ts';
import '@/ai/flows/font-modification-detection.ts';
import '@/ai/flows/string-extraction.ts';
import '@/ai/flows/text-context-analysis.ts';