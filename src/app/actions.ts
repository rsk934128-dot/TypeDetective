'use server';

import { fontModificationDetection, type FontModificationDetectionOutput } from '@/ai/flows/font-modification-detection';
import { extractStrings, type StringExtractionOutput } from '@/ai/flows/string-extraction';
import { analyzeTextContext, type TextContextAnalysisOutput } from '@/ai/flows/text-context-analysis';

export type AnalysisResult = {
    stringExtraction: StringExtractionOutput;
    fontModification: FontModificationDetectionOutput;
    textContext: TextContextAnalysisOutput;
};

export async function analyzeFontData(fontData: string): Promise<{ success: true; data: AnalysisResult } | { success: false; error: string }> {
    if (!fontData.trim()) {
        return { success: false, error: 'Font data cannot be empty.' };
    }

    try {
        // Run promises sequentially to avoid overwhelming the backend
        const stringExtraction = await extractStrings({ fontTable: fontData });
        const fontModification = await fontModificationDetection({ fontTable: fontData });
        const textContext = await analyzeTextContext({ fontTableData: fontData });

        return {
            success: true,
            data: {
                stringExtraction,
                fontModification,
                textContext,
            },
        };
    } catch (e) {
        console.error("Analysis failed:", e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
        return { success: false, error: errorMessage };
    }
}
